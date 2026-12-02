import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import {
  User,
  Mail,
  Lock,
  BookOpen,
  Compass,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";

interface Props {
  onSuccess: () => void;
  onLogin: () => void;
  onBack?: () => void;
  onOpenLegal?: (tab: "terms" | "privacy") => void;
}

type LegalType = "terms" | "privacy";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type FieldKey = "name" | "email" | "password" | "group" | "direction" | "agree";

export function StudentRegisterStep({
  onSuccess,
  onLogin,
  onBack,
  onOpenLegal,
}: Props) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLFormElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const rippleLayerRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const groupRef = useRef<HTMLInputElement>(null);
  const directionRef = useRef<HTMLInputElement>(null);
  const agreeRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [group, setGroup] = useState("");
  const [direction, setDirection] = useState("");
  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".form-item", {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.1,
        });
        const titleEl = root.querySelector<HTMLElement>(".reg-title");
        if (titleEl) {
          const words = titleEl.textContent?.trim().split(/\s+/) ?? [];
          titleEl.innerHTML = words
            .map(
              (w) =>
                `<span class="reg-word inline-block will-change-transform">${w}</span>`,
            )
            .join(" ");
          gsap.from(".reg-word", {
            yPercent: 120,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "expo.out",
            delay: 0.12,
            onComplete: () => gsap.set(".reg-word", { willChange: "auto" }),
          });
        }
        const underline = root.querySelector<SVGPathElement>(
          ".reg-underline path",
        );
        if (underline) {
          const len = underline.getTotalLength();
          gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(underline, {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: "power2.inOut",
            delay: 0.5,
          });
        }
      }, root);
      return () => ctx.revert();
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(".form-item, .reg-word", { clearProps: "all" });
      const underline = root.querySelector<SVGPathElement>(
        ".reg-underline path",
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

  const shakeField = useCallback((key: FieldKey) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const map: Record<FieldKey, HTMLElement | null> = {
      name: nameRef.current,
      email: emailRef.current,
      password: passwordRef.current,
      group: groupRef.current,
      direction: directionRef.current,
      agree: agreeRef.current,
    };
    const el = map[key];
    if (!el) return;
    gsap.fromTo(
      el,
      { x: 0 },
      { x: -6, duration: 0.06, repeat: 3, yoyo: true, ease: "power1.inOut" },
    );
  }, []);

  const strength = useMemo(() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-ZА-Я]/.test(password) && /[a-zа-я]/.test(password)) s++;
    if (/\d/.test(password) && /[^\w\s]/.test(password)) s++;
    return s;
  }, [password]);

  const strengthLabel = [
    "",
    t("passwordStrength.weak"),
    t("passwordStrength.medium"),
    t("passwordStrength.strong"),
  ][strength];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const next: Partial<Record<FieldKey, string>> = {};
    if (name.trim().length < 2) next.name = t("errorsReg.nameShort");
    if (!EMAIL_RE.test(email.trim())) next.email = t("errors.emailInvalid");
    if (password.length < 8) next.password = t("errors.passwordShort");
    if (!group.trim()) next.group = t("errorsReg.groupRequired");
    if (!direction.trim()) next.direction = t("errorsReg.directionRequired");
    if (!agree) next.agree = t("errorsReg.agreeRequired");
    setErrors(next);
    const firstInvalid = (
      ["name", "email", "password", "group", "direction", "agree"] as FieldKey[]
    ).find((k) => next[k]);
    if (firstInvalid) {
      shakeField(firstInvalid);
      const focusMap: Record<FieldKey, HTMLElement | null> = {
        name: nameRef.current,
        email: emailRef.current,
        password: passwordRef.current,
        group: groupRef.current,
        direction: directionRef.current,
        agree: agreeRef.current,
      };
      focusMap[firstInvalid]?.focus();
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      onSuccess();
    }, 450);
  };

  const err = (k: FieldKey) =>
    errors[k] ? (
      <p
        className="reg-field-error mt-1 text-[15px] font-medium text-red-500"
        role="alert"
        aria-live="polite"
      >
        {errors[k]}
      </p>
    ) : null;

  const inputBase =
    "pdp-focus w-full rounded-xl border bg-[var(--card)] py-3.5 pl-10 pr-4 text-sm text-[var(--foreground)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--muted-foreground)] focus:ring-2 focus:ring-[var(--primary)]/20";
  const borderCls = (k: FieldKey) =>
    errors[k]
      ? "border-red-500 focus:border-red-500"
      : "border-[var(--border)] focus:border-[var(--primary)]";

  return (
    <form
      ref={containerRef}
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-md space-y-5"
    >
      <div className="form-item flex items-center gap-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label={t("back")}
            className="pdp-focus flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)] active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <div>
          <div className="mb-2 flex items-center gap-3 lg:hidden">
            <div
              data-shared="logo"
              aria-label={t("logoAlt")}
              role="img"
              className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[var(--primary)] font-heading text-[11px] font-extrabold text-white shadow-[0_8px_24px_-8px_rgba(0,181,51,0.6)]"
            >
              PDP
            </div>
          </div>
          <div className="relative inline-block">
            <h1
              data-shared="title"
              className="reg-title font-heading text-2xl text-white font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-[1.75rem]"
            >
              {t("registerTitle")}
            </h1>
            <svg
              className="reg-underline absolute -bottom-1 left-0 h-2 w-full"
              viewBox="0 0 140 8"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 6 C 40 1, 90 1, 138 5"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="mt-1 text-xs text-[var(--muted-foreground)] text-white sm:text-sm">
            {t("registerSubtitle")}
          </p>
        </div>
      </div>

      <div className="form-item space-y-3.5">
        <div>
          <div className="group relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <User className="h-4 w-4 text-[var(--muted-foreground)] transition-colors group-focus-within:text-[var(--primary)]" />
            </div>
            <input
              ref={nameRef}
              type="text"
              autoComplete="name"
              placeholder={t("fullNamePlaceholder")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
              className={`${inputBase} ${borderCls("name")}`}
            />
          </div>
          {err("name")}
        </div>

        <div>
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email}
              className={`${inputBase} ${borderCls("email")}`}
            />
          </div>
          {err("email")}
        </div>

        <div>
          <div className="group relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <Lock className="h-4 w-4 text-[var(--muted-foreground)] transition-colors group-focus-within:text-[var(--primary)]" />
            </div>
            <input
              ref={passwordRef}
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder={t("passwordPlaceholder")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!errors.password}
              aria-describedby="reg-password-strength"
              className={`${inputBase} ${borderCls("password")} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-pressed={showPassword}
              aria-label={showPassword ? t("hidePassword") : t("showPassword")}
              className="pdp-focus absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          <div
            id="reg-password-strength"
            className="mt-1.5 flex items-center gap-1.5"
            aria-live="polite"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-1 flex-1 rounded-full transition-colors"
                style={{
                  backgroundColor:
                    password.length === 0
                      ? "var(--border)"
                      : i < strength
                        ? strength === 1
                          ? "#ef4444"
                          : strength === 2
                            ? "#f59e0b"
                            : "var(--primary)"
                        : "var(--border)",
                }}
              />
            ))}
            {password.length > 0 && (
              <span className="ml-2 text-[11px] text-[var(--muted-foreground)]">
                {strengthLabel}
              </span>
            )}
          </div>
          {err("password")}
        </div>

        <div>
          <div className="group relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <BookOpen className="h-4 w-4 text-[var(--muted-foreground)] transition-colors group-focus-within:text-[var(--primary)]" />
            </div>
            <input
              ref={groupRef}
              type="text"
              list="pdp-groups"
              placeholder={t("groupPlaceholder")}
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              aria-invalid={!!errors.group}
              className={`${inputBase} ${borderCls("group")}`}
            />
            <datalist id="pdp-groups">
              <option value="Frontend N12" />
              <option value="Frontend N13" />
              <option value="Backend N07" />
              <option value="UI/UX N04" />
              <option value="Data Science N02" />
            </datalist>
          </div>
          {err("group")}
        </div>

        <div>
          <div className="group relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <Compass className="h-4 w-4 text-[var(--muted-foreground)] transition-colors group-focus-within:text-[var(--primary)]" />
            </div>
            <input
              ref={directionRef}
              type="text"
              list="pdp-directions"
              placeholder={t("directionPlaceholder")}
              value={direction}
              onChange={(e) => setDirection(e.target.value)}
              aria-invalid={!!errors.direction}
              className={`${inputBase} ${borderCls("direction")}`}
            />
            <datalist id="pdp-directions">
              <option value="Frontend" />
              <option value="Backend" />
              <option value="UI/UX" />
              <option value="Mobile" />
              <option value="Data Science" />
              <option value="QA" />
            </datalist>
          </div>
          {err("direction")}
        </div>
      </div>

      <div className="form-item">
        <label className="group flex cursor-pointer items-start gap-2.5 text-xs text-[var(--muted-foreground)]">
          <input
            ref={agreeRef}
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            aria-invalid={!!errors.agree}
            className="pdp-focus mt-0.5 h-4 w-4 rounded border-[var(--input)] bg-[var(--card)] accent-[var(--primary)]"
          />
          <span className="leading-relaxed  text-white text-[16px] transition-colors  ">
            {t("agreePrefix")}{" "}
            <button
              type="button"
              onClick={() => onOpenLegal?.("terms")}
              className="rounded font-medium text-[var(--primary)] hover:underline"
            >
              {t("agreeTerms")}
            </button>{" "}
            {t("agreeAnd")}{" "}
            <button
              type="button"
              onClick={() => onOpenLegal?.("privacy")}
              className="rounded font-medium text-[var(--primary)] hover:underline"
            >
              {t("agreePrivacy")}
            </button>
          </span>
        </label>
        {err("agree")}
      </div>

      <div className="form-item pt-2">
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
              <span>{t("registerLoading")}</span>
            </>
          ) : (
            <span>{t("registerCta")}</span>
          )}
        </button>
      </div>

      <p className="form-item text-center text-[15px] text-white text-sm text-[var(--muted-foreground)]">
        {t("alreadyHaveAccount")}{" "}
        <button
          type="button"
          onClick={onLogin}
          className="pdp-focus rounded font-semibold text-[var(--primary)] hover:underline"
        >
          {t("login")}
        </button>
      </p>
    </form>
  );
}
