import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import { Clock3 } from "lucide-react";

import { CustomCursor } from "../../../shared/ui/CostumCursor";

const TAGS = [
  "Frontend",
  "Backend",
  "Mobile",
  "UI/UX",
  "Data & AI",
  "DevOps",
  "QA",
  "Product",
  "Design",
  "Cloud",
  "Security",
  "Testing",
  "Agile",
  "Vue",
];

export function AuthLeftBanner() {
  const { t, i18n } = useTranslation();

  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);
  const [time, setTime] = useState("");

  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const swapRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);

  // Рефы для 3D-сферы
  const sphereContainerRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animFrameRef = useRef<number>(0);
  const mousePos = useRef({ x: 0, y: 0 });
  const rotation = useRef({ x: 0, y: 0 });

  const SEGMENTS = useMemo(
    () => [
      {
        id: "academy",
        label: t("banner.segments.academy.label"),
        desc: t("banner.segments.academy.desc"),
        stats: [
          {
            to: 12,
            suffix: "k+",
            label: t("banner.segments.academy.stats.students"),
          },
          {
            to: 40,
            suffix: "+",
            label: t("banner.segments.academy.stats.courses"),
          },
          {
            to: 98,
            suffix: "%",
            label: t("banner.segments.academy.stats.satisfied"),
          },
        ],
      },
      {
        id: "university",
        label: t("banner.segments.university.label"),
        desc: t("banner.segments.university.desc"),
        stats: [
          {
            to: 5,
            suffix: "k+",
            label: t("banner.segments.university.stats.students"),
          },
          {
            to: 18,
            suffix: "+",
            label: t("banner.segments.university.stats.programs"),
          },
          {
            to: 96,
            suffix: "%",
            label: t("banner.segments.university.stats.satisfied"),
          },
        ],
      },
      {
        id: "school",
        label: t("banner.segments.school.label"),
        desc: t("banner.segments.school.desc"),
        stats: [
          {
            to: 4,
            suffix: "k+",
            label: t("banner.segments.school.stats.students"),
          },
          {
            to: 25,
            suffix: "+",
            label: t("banner.segments.school.stats.clubs"),
          },
          {
            to: 97,
            suffix: "%",
            label: t("banner.segments.school.stats.satisfied"),
          },
        ],
      },
    ],
    [t],
  );

  const seg = SEGMENTS[active];

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat(i18n.language, {
        timeZone: "Asia/Tashkent",
        hour: "2-digit",
        minute: "2-digit",
      }).format(now);
      setTime(timeStr);
    };
    update();
    const int = setInterval(update, 60000);
    return () => clearInterval(int);
  }, [i18n.language]);

  // 3D Сфера
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;

    const container = sphereContainerRef.current;
    if (!container) return;

    const items = TAGS.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / TAGS.length);
      const theta = Math.sqrt(TAGS.length * Math.PI) * phi;
      return { phi, theta };
    });

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mousePos.current.x =
        (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      mousePos.current.y =
        (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    };

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseleave", () => {
      mousePos.current = { x: 0, y: 0 };
    });

    let timeAcc = 0;
    const render = () => {
      timeAcc += 0.005;
      rotation.current.x +=
        (mousePos.current.y * 0.5 - rotation.current.x) * 0.05;
      rotation.current.y +=
        (mousePos.current.x * 0.5 - rotation.current.y) * 0.05;
      const radius = 110;

      items.forEach((item, i) => {
        const el = tagRefs.current[i];
        if (!el) return;
        const theta = item.theta + timeAcc + rotation.current.y;
        const phi = item.phi + rotation.current.x;
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.cos(phi);
        const z = radius * Math.sin(phi) * Math.sin(theta);

        const scale = 0.6 + ((z + radius) / (2 * radius)) * 0.6;
        const opacity = 0.2 + ((z + radius) / (2 * radius)) * 0.8;

        el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`;
        el.style.opacity = `${opacity}`;
        el.style.zIndex = `${Math.round(z + radius)}`;
      });

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      container.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".stagger-item", {
          y: 16,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          delay: 0.1,
        });
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setActive((p) => (p + 1) % SEGMENTS.length);
    if (e.key === "ArrowLeft")
      setActive((p) => (p - 1 + SEGMENTS.length) % SEGMENTS.length);
  };

  return (
    <div
      ref={rootRef}
      className="relative flex h-full min-h-[36rem] w-full flex-col justify-between overflow-hidden p-[clamp(1.5rem,3.2vw,3.5rem)] text-white"
    >
      <CustomCursor />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div data-depth="30" className="absolute -left-40 -top-40">
          <div className="orb-a h-[34rem] w-[34rem] rounded-full bg-[#00b533]/[0.10] blur-[140px]" />
        </div>
        <div data-depth="-34" className="absolute -bottom-48 -right-32">
          <div className="orb-b h-[32rem] w-[32rem] rounded-full bg-[#00b533]/[0.07] blur-[140px]" />
        </div>
        <div data-depth="18" className="absolute right-1/4 top-1/3">
          <div className="orb-c h-[20rem] w-[20rem] rounded-full bg-[#0ea5a4]/[0.06] blur-[120px]" />
        </div>
        <div className="pdp-grid-mask opacity-70">
          <div className="pdp-grid" />
        </div>
        <div
          ref={spotRef}
          className="absolute left-0 top-0 h-[34rem] w-[34rem] rounded-full opacity-0 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(0,181,51,0.10) 0%, transparent 62%)",
          }}
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#05070c]/95 via-[#05070c]/82 to-transparent"
      />

      <header className="stagger-item relative z-10 flex items-center justify-between gap-4">
        <div className="group flex cursor-default items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-[12px] border border-white/[0.08] bg-[var(--primary)] shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_10px_30px_-14px_rgba(0,0,0,0.6)] transition-colors duration-300 group-hover:bg-[var(--primary-hover)]">
            <img
              src="../../../../public/photo_2026-12-02_11-03-33.jpg"
              alt="PDP"
              className="h-full w-full object-cover"
            />
          </div>

          <span className="font-heading text-[15px] font-medium tracking-tight text-slate-200 transition-colors group-hover:text-white">
            Ecosystem
          </span>
        </div>
        <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-md">
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-[var(--primary)]/40" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
          </span>
        </span>
      </header>

      <main
        className="relative z-10 my-auto max-w-[27rem] py-8"
        onPointerEnter={() => {
          hoverRef.current = true;
        }}
        onPointerLeave={() => {
          hoverRef.current = false;
        }}
        onFocusCapture={() => {
          hoverRef.current = true;
        }}
        onBlurCapture={() => {
          hoverRef.current = false;
        }}
      >
        <div className="stagger-item">
          <div
            role="tablist"
            aria-label={t("banner.segmentAriaLabel")}
            onKeyDown={onTabKey}
            className="relative inline-flex items-end gap-1 border-b border-white/[0.08] pb-2"
          >
            {SEGMENTS.map((s, i) => {
              const isActive = active === i;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`seg-tab-${s.id}`}
                  aria-selected={isActive}
                  aria-controls="seg-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`pdp-focus relative px-1 pb-2 text-[16px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {s.label}
                  {isActive && (
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-[9px] h-px bg-[var(--primary)]"
                    />
                  )}
                </button>
              );
            })}
            <span ref={indicatorRef} aria-hidden className="sr-only" />
          </div>
        </div>

        <h2
          ref={titleRef}
          className="pdp-title mt-7 font-heading font-semibold leading-[1.04] tracking-[-0.02em] [transform-style:preserve-3d]"
        >
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="word inline-block will-change-transform text-white">
              Personal
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="word inline-block will-change-transform text-white">
              Development
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.12em]">
            <span className="word inline-block will-change-transform">
              <span className="text-[#00b533]">Process</span>
            </span>
          </span>
        </h2>
        <span
          aria-hidden
          className="line-grow mt-4 block h-px w-24 bg-gradient-to-r from-white/20 to-transparent"
        />

        <div
          ref={swapRef}
          id="seg-panel"
          role="tabpanel"
          aria-labelledby={`seg-tab-${seg.id}`}
          className="stagger-item"
        >
          <p className="seg-swap mt-5 min-h-[4.5rem] max-w-[26rem] text-[18px] leading-relaxed text-slate-400">
            {seg.desc}
          </p>
        </div>
      </main>

      {/* Премиальный Minimalist Leaderboard */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[clamp(1.5rem,3vw,3rem)] top-1/2 z-10 hidden w-56 -translate-y-1/2 flex-col gap-6 2xl:flex"
      ></div>

      <div className="relative z-10">
        {/* 3D Сфера */}
        <div
          ref={sphereContainerRef}
          className="stagger-item mb-6 h-[200px] relative flex items-center justify-center"
          style={{ perspective: "1200px" }}
        >
          {TAGS.map((tag, i) => (
            <div
              key={tag}
              ref={(el) => {
                tagRefs.current[i] = el;
              }}
              className="absolute rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium tracking-wide text-slate-300 backdrop-blur-md transition-colors hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/10 hover:text-white cursor-default shadow-lg whitespace-nowrap will-change-transform"
              style={{
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                transform: "translate3d(0,0,-9999px) scale(0)",
              }}
            >
              {tag}
            </div>
          ))}
        </div>

        <footer className="stagger-item flex items-center justify-between text-white gap-4 text-[11px] uppercase tracking-[0.12em] text-slate-500">
          <span className="transition-colors hover:text-slate-300">
            {t("banner.copyright", { year: new Date().getFullYear() })}
          </span>
          <span className="inline-flex cursor-default items-center gap-1.5 text-white tabular-nums transition-colors hover:text-slate-300">
            <Clock3 className="h-3 w-3" aria-hidden />
            {t("banner.tashkent")} · {time}
          </span>
        </footer>
      </div>
    </div>
  );
}
