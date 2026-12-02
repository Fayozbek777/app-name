import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  LogIn,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Counter } from "../../../shared/ui/Counter";
import { LegalModal, type LegalTab } from "../../../shared/ui/LegalModal";
import { Toaster, toast } from "../../../shared/ui/Toast";
import { useMagnetic } from "../../../shared/hooks/ui/useMagnetic";
import { useReducedMotion } from "../../../shared/hooks/ui/useReducerMotion";

interface Props {
  onGetStarted: () => void;
  onLogin: () => void;
}

interface Feature {
  icon: LucideIcon;
  title: string;
  detail: string;
}

const PROOF = [
  { to: 12, suffix: "k+", key: "students" as const },
  { to: 40, suffix: "+", key: "courses" as const },
  { to: 98, suffix: "%", key: "satisfied" as const },
];

function FeatureCard({
  feature,
  index,
  open,
  onToggle,
}: {
  feature: Feature;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);
  const reduced = useReducedMotion();
  const Icon = feature.icon;

  useLayoutEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const to = { height: open ? "auto" : 0, opacity: open ? 1 : 0 };
    if (firstRun.current || reduced) {
      firstRun.current = false;
      gsap.set(el, to);
      return;
    }
    const tween = gsap.to(el, { ...to, duration: 0.42, ease: "power3.inOut" });
    return () => {
      tween.kill();
    };
  }, [open, reduced]);

  return (
    <div
      className={`feature-card w-item pdp-spotlight relative overflow-hidden rounded-xl border bg-[var(--card)] transition-[border-color,box-shadow,background-color] duration-300 ${
        open
          ? "border-[var(--primary)]/35 shadow-[0_10px_28px_-18px_rgba(0,0,0,0.7)]"
          : "border-[var(--border)] hover:border-[var(--border)] hover:shadow-[0_6px_20px_-16px_rgba(0,0,0,0.55)]"
      }`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Тонкий вертикальный акцент при раскрытии — сдержанный премиальный маркер */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-y-2 left-0 w-[2px] rounded-full bg-[var(--primary)] transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`feature-panel-${index}`}
        className="pdp-focus group flex w-full items-center gap-3.5 rounded-xl px-4 py-3.5 text-left"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--card)] transition-colors duration-300 group-hover:border-[var(--primary)]/30">
          <Icon className="h-4 w-4 text-[var(--primary)]" aria-hidden />
        </span>
        <span className="flex-1 text-[14px] font-medium tracking-tight text-[var(--foreground)]">
          {feature.title}
        </span>
        <ChevronDown
          aria-hidden
          className={`h-4 w-4 shrink-0 text-[var(--muted-foreground)] transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        ref={panelRef}
        id={`feature-panel-${index}`}
        role="region"
        aria-hidden={!open}
        style={{ height: 0, opacity: 0, overflow: "hidden" }}
      >
        <p className="px-4 pb-4 pl-[3.9rem] text-[13px] leading-relaxed text-[var(--muted-foreground)]">
          {feature.detail}
        </p>
      </div>
    </div>
  );
}

export function WelcomeStep({ onGetStarted, onLogin }: Props) {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [legal, setLegal] = useState<{ open: boolean; tab: LegalTab }>({
    open: false,
    tab: "terms",
  });

  useMagnetic(primaryRef, 0.16);

  const FEATURES: Feature[] = [
    {
      icon: CalendarDays,
      title: t("welcome.features.schedule.title"),
      detail: t("welcome.features.schedule.detail"),
    },
    {
      icon: Trophy,
      title: t("welcome.features.progress.title"),
      detail: t("welcome.features.progress.detail"),
    },
    {
      icon: Users,
      title: t("welcome.features.projects.title"),
      detail: t("welcome.features.projects.detail"),
    },
  ];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(
        q(".w-word"),
        { yPercent: 115, duration: 0.9, stagger: 0.08, ease: "power4.out" },
        0.05,
      )
        .from(
          q(".w-draw"),
          { strokeDashoffset: 1, duration: 1, ease: "power2.inOut" },
          0.7,
        )
        .from(
          q(".w-item"),
          {
            y: 18,
            opacity: 0,
            duration: 0.75,
            stagger: 0.07,
            clearProps: "transform,opacity",
          },
          0.25,
        );
      gsap.to(q(".pdp-logo-mobile"), {
        y: -3,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    mm.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        const cleanups: Array<() => void> = [];
        (q(".feature-card") as HTMLElement[]).forEach((card) => {
          const onMove = (e: PointerEvent) => {
            const r = card.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = e.clientY - r.top;
            card.style.setProperty("--mx", `${x}px`);
            card.style.setProperty("--my", `${y}px`);
            gsap.to(card, {
              rotationY: (x / r.width - 0.5) * 6,
              rotationX: (y / r.height - 0.5) * -6,
              transformPerspective: 1000,
              duration: 0.45,
              ease: "power2.out",
              overwrite: "auto",
            });
          };
          const onLeave = () =>
            gsap.to(card, {
              rotationX: 0,
              rotationY: 0,
              duration: 0.7,
              ease: "power3.out",
              overwrite: "auto",
            });
          card.addEventListener("pointermove", onMove);
          card.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            card.removeEventListener("pointermove", onMove);
            card.removeEventListener("pointerleave", onLeave);
          });
        });
        return () => cleanups.forEach((fn) => fn());
      },
    );

    return () => mm.revert();
  }, []);

  const ripple = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (reduced) return;
    const btn = e.currentTarget;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const dot = document.createElement("span");
    dot.className = "pointer-events-none absolute rounded-full bg-white/20";
    Object.assign(dot.style, {
      width: `${size}px`,
      height: `${size}px`,
      left: `${e.clientX - r.left - size / 2}px`,
      top: `${e.clientY - r.top - size / 2}px`,
    });
    btn.appendChild(dot);
    gsap.fromTo(
      dot,
      { scale: 0, opacity: 1 },
      {
        scale: 1,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        onComplete: () => dot.remove(),
      },
    );
  };

  const closeLegal = () => setLegal((s) => ({ ...s, open: false }));
  const acceptLegal = () => {
    closeLegal();
    toast.success(t("welcome.termsAccepted"), t("welcome.termsAcceptedDesc"));
  };

  return (
    <div
      ref={rootRef}
      className="pdp-welcome w-full max-w-[30rem] space-y-[clamp(0.9rem,1.8vh,1.4rem)]"
    >
      <div className="w-item flex items-center justify-between gap-3">
        <div className="pdp-logo-mobile flex items-center gap-2.5">
          <div
            aria-label={t("logoAlt")}
            role="img"
            className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[var(--primary)] text-[12px] font-semibold tracking-[0.08em] text-white shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_8px_22px_-14px_rgba(0,0,0,0.6)]"
          >
            <div className="relative">
              {/* свечение под логотипом (только на ховере) */}
              <div
                aria-hidden
                className="absolute inset-0 rounded-[12px] bg-[var(--primary)] opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-35"
              />

              <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-[12px] border border-white/[0.12] bg-[var(--primary)] shadow-[0_1px_0_rgba(255,255,255,0.18)_inset,0_12px_30px_-14px_rgba(0,0,0,0.75)] transition-all duration-300 group-hover:scale-[1.03] group-hover:border-white/[0.20] group-hover:bg-[var(--primary-hover)]">
                <img
                  src="../../../../public/logos/logo.jpg"
                  alt="PDP"
                  className="h-full w-full object-cover"
                />

                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
                />
              </div>
            </div>
          </div>
          <span className="font-heading text-white text-[15px] font-medium tracking-tight">
            {t("welcome.title2")}
          </span>
        </div>
      </div>

      <div className="w-item space-y-3 sm:space-y-4">
        <h1 className="font-heading text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--foreground)] sm:text-[34px] lg:text-[40px] xl:text-[44px]">
          <span className="inline-block overflow-hidden pb-[0.1em]">
            <span className="w-word inline-block text-white ">
              {t("welcome.title1")}
            </span>
          </span>
        </h1>
        <p className="max-w-[28rem] text-white text-[14px] font-medium leading-relaxed tracking-[0.01em] text-[#111827] dark:text-[#f4f6f8] sm:max-w-[30rem] sm:text-[15px] lg:max-w-[34rem] lg:text-[17px] lg:leading-[1.7] xl:text-[18px]">
          {t("welcome.subtitle")}
        </p>
      </div>

      <div className="w-item space-y-2.5">
        {FEATURES.map((f, i) => (
          <FeatureCard
            key={i}
            feature={f}
            index={i}
            open={openIndex === i}
            onToggle={() => setOpenIndex((prev) => (prev === i ? null : i))}
          />
        ))}
      </div>

      <div className="w-item grid grid-cols-3 gap-2.5 border-t border-[var(--border)] pt-4">
        {PROOF.map((p) => (
          <div
            key={p.key}
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2.5 text-center"
          >
            <div className="font-heading text-[18px] font-semibold tabular-nums tracking-tight text-[var(--foreground)]">
              <Counter to={p.to} suffix={p.suffix} />
            </div>
            <div className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
              {t(`welcome.proof.${p.key}`)}
            </div>
          </div>
        ))}
      </div>

      <div ref={primaryRef} className="w-item space-y-3 pt-2">
        <button
          type="button"
          onClick={onGetStarted}
          onPointerDown={ripple}
          className="pdp-focus group relative isolate flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--primary)] px-5 py-3.5 text-[14px] font-semibold tracking-tight text-[var(--primary-foreground)] shadow-[0_10px_24px_-16px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/[0.06] transition-colors hover:bg-[var(--primary-hover)] active:bg-[var(--primary-active)]"
        >
          <span>{t("welcome.getStarted")}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>

        <p className="text-center  text-white text-[16px] text-[var(--muted-foreground)]">
          {t("welcome.haveAccount")}{" "}
          <button
            type="button"
            onClick={onLogin}
            className="pdp-focus inline-flex items-center gap-1.5 rounded font-medium text-[#00b533] underline-offset-4 transition-colors hover:text-[var(--primary-hover)] hover:underline focus-visible:underline"
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            {t("welcome.login")}
          </button>
        </p>
      </div>

      <LegalModal
        open={legal.open}
        tab={legal.tab}
        onClose={() => setLegal((s) => ({ ...s, open: false }))}
        onTabChange={(tab) => setLegal((s) => ({ ...s, tab }))}
        onAccept={() => setLegal((s) => ({ ...s, open: false }))}
      />
      <Toaster />
    </div>
  );
}
