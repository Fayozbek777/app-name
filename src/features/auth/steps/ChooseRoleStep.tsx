import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import {
  GraduationCap,
  Presentation,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

interface Props {
  onSelectStudent: () => void;
  onSelectTeacher: () => void;
  onSelectAdmin: () => void;
  onLogin: () => void;
}

type Role = {
  key: "student" | "teacher" | "admin";
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  onClick: () => void;
};

export function ChooseRoleStep({
  onSelectStudent,
  onSelectTeacher,
  onSelectAdmin,
  onLogin,
}: Props) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const roles: Role[] = [
    {
      key: "student",
      title: t("roles.student.title"),
      desc: t("roles.student.desc"),
      icon: GraduationCap,
      onClick: onSelectStudent,
    },
    {
      key: "teacher",
      title: t("roles.teacher.title"),
      desc: t("roles.teacher.desc"),
      icon: Presentation,
      onClick: onSelectTeacher,
    },
    {
      key: "admin",
      title: t("roles.admin.title"),
      desc: t("roles.admin.desc"),
      icon: ShieldCheck,
      onClick: onSelectAdmin,
    },
  ];

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".role-card", {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.1,
          onComplete: () => gsap.set(".role-card", { willChange: "auto" }),
        });
        const titleEl = root.querySelector<HTMLElement>(".role-title");
        if (titleEl) {
          const words = titleEl.textContent?.trim().split(/\s+/) ?? [];
          titleEl.innerHTML = words
            .map(
              (w) =>
                `<span class="role-word inline-block will-change-transform">${w}</span>`,
            )
            .join(" ");
          gsap.from(".role-word", {
            yPercent: 120,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "expo.out",
            delay: 0.12,
            onComplete: () => gsap.set(".role-word", { willChange: "auto" }),
          });
        }
        const underline = root.querySelector<SVGPathElement>(
          ".role-underline path",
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
      gsap.set(".role-card, .role-word", { clearProps: "all" });
      const underline = root.querySelector<SVGPathElement>(
        ".role-underline path",
      );
      if (underline) underline.style.strokeDashoffset = "0";
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!mq.matches) return;
    const cleanups: Array<() => void> = [];
    cardsRef.current.forEach((card) => {
      if (!card) return;
      const xTo = gsap.quickTo(card, "rotationY", {
        duration: 0.35,
        ease: "power2.out",
      });
      const yTo = gsap.quickTo(card, "rotationX", {
        duration: 0.35,
        ease: "power2.out",
      });
      gsap.set(card, {
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      });
      const onMove = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        xTo((px - 0.5) * 12);
        yTo((py - 0.5) * -12);
        card.style.setProperty("--mx", `${px * 100}%`);
        card.style.setProperty("--my", `${py * 100}%`);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
        gsap.killTweensOf(card);
        gsap.set(card, {
          rotationX: 0,
          rotationY: 0,
          clearProps: "transformPerspective,transformStyle",
        });
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const spawnRipple = useCallback(
    (card: HTMLButtonElement, clientX: number, clientY: number) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const layer = card.querySelector<HTMLElement>(".role-ripple-layer");
      if (!layer) return;
      const r = card.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 1.4;
      const dot = document.createElement("span");
      dot.className =
        "pointer-events-none absolute rounded-full will-change-transform";
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${clientX - r.left - size / 2}px`;
      dot.style.top = `${clientY - r.top - size / 2}px`;
      dot.style.background = "var(--primary)";
      dot.style.opacity = "0.18";
      layer.appendChild(dot);
      gsap.fromTo(
        dot,
        { scale: 0, opacity: 0.25 },
        {
          scale: 1,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          onComplete: () => dot.remove(),
        },
      );
    },
    [],
  );

  return (
    <div ref={containerRef} className="space-y-8">
      <div className="space-y-2">
        <div className="relative inline-block">
          <h1
            data-shared="title"
            className="role-title font-heading text-2xl text-white font-bold tracking-tight text-[var(--foreground)] sm:text-3xl"
          >
            {t("roleTitle")}
          </h1>
          <svg
            className="role-underline absolute -bottom-1 left-0 h-2 w-full"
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
        <p className="text-sm  text-white text-[var(--muted-foreground)]">
          {t("roleSubtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3" style={{ perspective: "1000px" }}>
        {roles.map((r, i) => {
          const Icon = r.icon;
          return (
            <button
              key={r.key}
              type="button"
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              onClick={r.onClick}
              onPointerDown={(e) =>
                spawnRipple(e.currentTarget, e.clientX, e.clientY)
              }
              aria-label={t("roleAriaTemplate", {
                title: r.title,
                desc: r.desc,
              })}
              className="role-card pdp-focus group relative w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 text-left transition-[border-color,background-color] duration-300 hover:border-[var(--primary)]/40 hover:bg-[var(--primary-soft)]/10"
              style={{ transformStyle: "preserve-3d" }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(0,181,51,0.16), transparent 65%)",
                }}
              />
              <span
                aria-hidden="true"
                className="role-ripple-layer pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
              />
              <div className="relative flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--muted)] shadow-sm transition-[background-color,transform] duration-300 group-hover:scale-105 group-hover:bg-[var(--primary)]">
                  <Icon
                    className="h-5 w-5 text-[var(--muted-foreground)] transition-colors duration-300 group-hover:text-white"
                    aria-hidden
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-heading font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[#f4f6f8]">
                    {r.title}
                  </div>
                  <div className="mt-0.5 text-[14px] text-[var(--muted-foreground)] transition-colors duration-300 group-hover:text-[#f4f6f8]">
                    {r.desc}
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 -translate-x-2 text-[var(--muted-foreground)] opacity-0 transition-[transform,opacity,color] duration-300 group-hover:translate-x-0 group-hover:text-[var(--primary)] group-hover:opacity-100"
                  aria-hidden
                />
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-center text-[15px] text-white leading-relaxed text-[var(--muted-foreground)] dark:text-[#f4f6f8]">
        {t("haveAccount")}{" "}
        <button
          type="button"
          onClick={onLogin}
          className="pdp-focus ml-1 rounded font-semibold text-[18px] text-[var(--primary)] underline-offset-4 transition-colors duration-200 hover:text-[var(--primary-hover)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40"
        >
          {t("login")}
        </button>
      </p>
    </div>
  );
}
