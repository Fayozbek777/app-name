import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";

interface Props {
  onSuccess: () => void;
  onBack: () => void;
}

const CODE_LENGTH = 6;

export function VerifyInviteStep({ onSuccess, onBack }: Props) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLFormElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const rippleLayerRef = useRef<HTMLSpanElement>(null);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const [code, setCode] = useState<string[]>(() =>
    Array.from({ length: CODE_LENGTH }, () => ""),
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const filledCode = useMemo(() => code.join(""), [code]);
  const isComplete = filledCode.length === CODE_LENGTH;

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".vi-item", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: "power3.out",
          delay: 0.1,
        });
        const titleEl = root.querySelector<HTMLElement>(".vi-title");
        if (titleEl) {
          const words = titleEl.textContent?.trim().split(/\s+/) ?? [];
          titleEl.innerHTML = words
            .map(
              (w) =>
                `<span class="vi-word inline-block will-change-transform">${w}</span>`,
            )
            .join(" ");
          gsap.from(".vi-word", {
            yPercent: 120,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "expo.out",
            delay: 0.15,
            onComplete: () => gsap.set(".vi-word", { willChange: "auto" }),
          });
        }
        const underline =
          root.querySelector<SVGPathElement>(".vi-underline path");
        if (underline) {
          const len = underline.getTotalLength();
          gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(underline, {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: "power2.inOut",
            delay: 0.55,
          });
        }
        gsap.from(".vi-otp-cell", {
          y: 10,
          opacity: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: "power2.out",
          delay: 0.3,
        });
      }, root);
      return () => ctx.revert();
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(".vi-item, .vi-word, .vi-otp-cell", { clearProps: "all" });
      const underline =
        root.querySelector<SVGPathElement>(".vi-underline path");
      if (underline) underline.style.strokeDashoffset = "0";
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const btn = submitRef.current;
    if (!btn) return;
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!mq.matches) return;

    const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3" });
    const onMove = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      const relX = (e.clientX - r.left) / r.width - 0.5;
      const relY = (e.clientY - r.top) / r.height - 0.5;
      xTo(relX * 8);
      yTo(relY * 6);
      btn.style.setProperty("--mx", `${(relX + 0.5) * 100}%`);
      btn.style.setProperty("--my", `${(relY + 0.5) * 100}%`);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };
    btn.addEventListener("pointermove", onMove);
    btn.addEventListener("pointerleave", onLeave);
    return () => {
      btn.removeEventListener("pointermove", onMove);
      btn.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(btn);
      gsap.set(btn, { x: 0, y: 0 });
    };
  }, []);

  const spawnRipple = useCallback((clientX: number, clientY: number) => {
    const layer = rippleLayerRef.current;
    const btn = submitRef.current;
    if (!layer || !btn) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 1.6;
    const dot = document.createElement("span");
    dot.className =
      "pointer-events-none absolute rounded-full bg-white/30 will-change-transform";
    dot.style.width = dot.style.height = `${size}px`;
    dot.style.left = `${clientX - r.left - size / 2}px`;
    dot.style.top = `${clientY - r.top - size / 2}px`;
    layer.appendChild(dot);
    gsap.fromTo(
      dot,
      { scale: 0, opacity: 0.7 },
      {
        scale: 1,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        onComplete: () => dot.remove(),
      },
    );
  }, []);

  const shakeOtp = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const group = containerRef.current?.querySelector<HTMLElement>(".vi-otp");
    if (!group) return;
    gsap.fromTo(
      group,
      { x: 0 },
      { x: -6, duration: 0.06, repeat: 3, yoyo: true, ease: "power1.inOut" },
    );
  }, []);

  const setAt = (i: number, v: string) =>
    setCode((prev) => {
      const next = prev.slice();
      next[i] = v;
      return next;
    });
  const focusCell = (i: number) => {
    const el = inputsRef.current[i];
    if (el) {
      el.focus();
      el.select();
    }
  };

  const handleChange = (i: number, raw: string) => {
    const ch = raw
      .replace(/[^a-zA-Z0-9]/g, "")
      .toUpperCase()
      .slice(-1);
    if (!ch) {
      setAt(i, "");
      return;
    }
    setAt(i, ch);
    if (i < CODE_LENGTH - 1) focusCell(i + 1);
  };

  const handleKeyDown = (
    i: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace") {
      if (code[i]) setAt(i, "");
      else if (i > 0) {
        e.preventDefault();
        setAt(i - 1, "");
        focusCell(i - 1);
      }
      return;
    }
    if (e.key === "ArrowLeft" && i > 0) {
      e.preventDefault();
      focusCell(i - 1);
    }
    if (e.key === "ArrowRight" && i < CODE_LENGTH - 1) {
      e.preventDefault();
      focusCell(i + 1);
    }
    if (e.key === "Home") {
      e.preventDefault();
      focusCell(0);
    }
    if (e.key === "End") {
      e.preventDefault();
      focusCell(CODE_LENGTH - 1);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text");
    if (!text) return;
    const chars = text
      .replace(/[^a-zA-Z0-9]/g, "")
      .toUpperCase()
      .slice(0, CODE_LENGTH)
      .split("");
    if (chars.length === 0) return;
    e.preventDefault();
    setCode((prev) => {
      const next = prev.slice();
      for (let k = 0; k < CODE_LENGTH; k++) next[k] = chars[k] ?? "";
      return next;
    });
    const target = Math.min(chars.length, CODE_LENGTH) - 1;
    if (target >= 0) focusCell(target);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!isComplete) {
      setError(t("errorsInvite.incomplete"));
      shakeOtp();
      const firstEmpty = code.findIndex((c) => !c);
      focusCell(firstEmpty === -1 ? 0 : firstEmpty);
      return;
    }
    setError(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      onSuccess();
    }, 500);
  };

  return (
    <form
      ref={containerRef}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <div className="vi-item flex items-start gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label={t("back")}
          className="pdp-focus flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)] active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <div className="relative inline-block">
            <h1
              data-shared="title"
              className="vi-title font-heading text-2xl text-white font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-[1.75rem]"
            >
              {t("inviteTitle")}
            </h1>
            <svg
              className="vi-underline absolute -bottom-1 left-0 h-2 w-full"
              viewBox="0 0 160 8"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 6 C 45 1, 110 1, 158 5"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="font-bold mt-1.5 text-sm text-white text-[var(--muted-foreground)]">
            {t("inviteSubtitle")}
          </p>
        </div>
      </div>

      <div className="vi-item">
        <div
          className="vi-otp flex items-center justify-between gap-2 sm:gap-3"
          role="group"
          aria-label={t("inviteGroupLabel")}
        >
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                inputsRef.current[i] = el;
              }}
              type="text"
              inputMode="text"
              autoCapitalize="characters"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              spellCheck={false}
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              onFocus={(e) => e.currentTarget.select()}
              aria-label={t("inviteCharLabel", {
                current: i + 1,
                total: CODE_LENGTH,
              })}
              aria-invalid={!!error}
              className={`vi-otp-cell pdp-focus h-12 w-full min-w-0 rounded-xl border bg-[var(--card)] text-center font-heading text-lg font-bold uppercase tracking-widest text-[var(--foreground)] outline-none transition-[border-color,box-shadow] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 ${error ? "border-red-500 focus:border-red-500" : "border-[var(--border)]"}`}
              style={{ maxWidth: 56 }}
            />
          ))}
        </div>
        {error && (
          <p
            className="mt-2 text-xs  text-[14px]   font-bold font-medium text-red-500"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        )}
      </div>

      <div
        className="vi-item flex gap-3 rounded-xl border border-[var(--border)] bg-[var(--muted)] p-3.5 text-xs text-[var(--muted-foreground)]"
        role="note"
      >
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
          aria-hidden="true"
        />
        <p>{t("inviteHint")}</p>
      </div>

      <div className="vi-item space-y-2.5 pt-1">
        <button
          ref={submitRef}
          type="submit"
          disabled={submitting}
          onPointerDown={(e) => spawnRipple(e.clientX, e.clientY)}
          className="pdp-focus group relative isolate flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--primary)] px-5 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] shadow-[0_10px_24px_-12px_rgba(0,181,51,0.7)] transition-colors hover:bg-[var(--primary-hover)] active:bg-[var(--primary-active)] disabled:cursor-not-allowed disabled:opacity-80"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(180px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.35), transparent 60%)",
            }}
          />
          <span
            ref={rippleLayerRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
          />
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{t("inviteLoading")}</span>
            </>
          ) : (
            <span>{t("inviteCta")}</span>
          )}
        </button>
        <button
          type="button"
          onClick={onBack}
          className="pdp-focus flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-transparent px-5 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)] active:scale-[0.99]"
        >
          <ArrowLeft className="h-4 w-4 text-white " aria-hidden="true" />
          <span className="text-white">{t("back")}</span>
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {submitting ? t("srInviteVerifying") : ""}
      </p>
    </form>
  );
}
