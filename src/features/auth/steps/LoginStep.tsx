import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import { Mail, Lock, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";

interface Props {
  onSuccess: () => void;
  onForgotPassword: () => void;
  onCreateAccount: () => void;
}

export function LoginStep({
  onSuccess,
  onForgotPassword,
  onCreateAccount,
}: Props) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLFormElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const rippleLayerRef = useRef<HTMLSpanElement>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [emailValue, setEmailValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".login-item", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: "power3.out",
          delay: 0.1,
        });

        const titleEl = root.querySelector<HTMLElement>(".login-title");
        if (titleEl) {
          const words = titleEl.textContent?.trim().split(/\s+/) ?? [];
          titleEl.innerHTML = words
            .map(
              (w) =>
                `<span class="login-word inline-block will-change-transform">${w}</span>`,
            )
            .join(" ");
          gsap.from(".login-word", {
            yPercent: 120,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "expo.out",
            delay: 0.15,
            onComplete: () => gsap.set(".login-word", { willChange: "auto" }),
          });
        }

        const underline = root.querySelector<SVGPathElement>(
          ".login-underline path",
        );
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

        gsap.to(".pdp-logo-mobile", {
          y: -4,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }, root);
      return () => ctx.revert();
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(".login-item, .login-word", { clearProps: "all" });
      const underline = root.querySelector<SVGPathElement>(
        ".login-underline path",
      );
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

  const shakeInvalid = useCallback(() => {
    const root = containerRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      ".login-field-error",
      { x: 0 },
      { x: -6, duration: 0.06, repeat: 3, yoyo: true, ease: "power1.inOut" },
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue.trim());
    const passOk = passwordValue.length >= 8;

    if (!emailOk) {
      setFormError(t("errors.emailInvalid"));
      emailRef.current?.focus();
      shakeInvalid();
      return;
    }
    if (!passOk) {
      setFormError(t("errors.passwordShort"));
      passwordRef.current?.focus();
      shakeInvalid();
      return;
    }

    setFormError(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      onSuccess();
    }, 450);
  };

  return (
    <form
      ref={containerRef}
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-md space-y-6"
    >
      <div className="login-item space-y-2">
        <div className="mb-2 flex items-center gap-3 lg:hidden">
          <div
            data-shared="logo"
            aria-label={t("logoAlt")}
            role="img"
            className="pdp-logo-mobile flex h-11 w-11 items-center justify-center rounded-[14px] bg-[var(--primary)] font-heading text-sm font-extrabold text-white shadow-[0_8px_24px_-8px_rgba(0,181,51,0.6)]"
          >
            PDP
          </div>
        </div>

        <div className="relative inline-block">
          <h1
            data-shared="title"
            className="text-white login-title font-heading text-2xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-[2rem]"
          >
            {t("loginTitle")}
          </h1>
          <svg
            className="login-underline absolute -bottom-1 left-0 h-2 w-full"
            viewBox="0 0 120 8"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M2 6 C 30 1, 60 1, 118 5"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="text-sm  text-white text-[var(--muted-foreground)]">
          {t("loginSubtitle")}
        </p>
      </div>

      <div className="login-item space-y-3.5">
        <div className="group relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
            <Mail className="h-4 w-4 text-[var(--muted-foreground)] transition-colors group-focus-within:text-[var(--primary)]" />
          </div>
          <input
            ref={emailRef}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            value={emailValue}
            onChange={(e) => setEmailValue(e.target.value)}
            aria-invalid={
              !!formError &&
              !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue.trim())
            }
            className="pdp-focus w-full rounded-xl border border-[var(--border)] bg-[var(--card)] py-3.5 pl-10 pr-4 text-sm text-[var(--foreground)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20"
          />
        </div>

        <div className="group relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
            <Lock className="h-4 w-4 text-[var(--muted-foreground)] transition-colors group-focus-within:text-[var(--primary)]" />
          </div>
          <input
            ref={passwordRef}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder={t("passwordPlaceholder")}
            value={passwordValue}
            onChange={(e) => setPasswordValue(e.target.value)}
            aria-invalid={!!formError && passwordValue.length < 8}
            className="pdp-focus w-full rounded-xl border border-[var(--border)] bg-[var(--card)] py-3.5 pl-10 pr-11 text-sm text-[var(--foreground)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-pressed={showPassword}
            aria-label={showPassword ? t("hidePassword") : t("showPassword")}
            className="pdp-focus absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>

        {formError && (
          <p
            className="login-field-error text-xs font-medium text-red-500"
            role="alert"
            aria-live="polite"
          >
            {formError}
          </p>
        )}
      </div>

      <div className="login-item flex justify-end">
        <button
          type="button"
          onClick={onForgotPassword}
          className="pdp-focus rounded text-[16px] text-white text-xs font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)] hover:underline"
        >
          {t("forgotPassword")}
        </button>
      </div>

      <div className="login-item">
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
              <span>{t("loginLoading")}</span>
            </>
          ) : (
            <>
              <span>{t("loginCta")}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </div>

      <p className="login-item text-white text-[16px] text-center text-sm text-[var(--muted-foreground)]">
        {t("noAccount")}{" "}
        <button
          type="button"
          onClick={onCreateAccount}
          className="pdp-focus rounded font-bold text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)] hover:underline"
        >
          {t("createAccount")}
        </button>
      </p>
    </form>
  );
}
