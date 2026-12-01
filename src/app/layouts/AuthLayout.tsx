import { useEffect, useRef, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import { AuthLeftBanner } from "../../features/auth/component/AuthLeftBanner";
import { LanguageSwitcher } from "../../shared/ui/LanguageSwitcher";
import { ThemeToggle } from "../../shared/ui/Theme/ThemeToggle";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation();
  const mainWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = mainWrapRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          root,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
            onComplete: () => {
              root.style.willChange = "auto";
            },
          },
        );
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Autoplay/reduce-motion для основного видео
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (reduce.matches) v.pause();
      else v.play().catch(() => {});
    };
    apply();
    reduce.addEventListener("change", apply);
    return () => reduce.removeEventListener("change", apply);
  }, []);

  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-hidden bg-[var(--background)] lg:flex-row">
      {/* 1. Фоновое видео — видимое (z-0) */}
      <div data-pdp-video aria-hidden className="pdp-video-bg">
        {/* Основное видео */}
        <video
          ref={videoRef}
          className="pdp-video-main"
          src="/pdp-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />

        {/* Второй слой для blur-эффекта (если он реально нужен) */}
        <video
          className="pdp-video-blur"
          src="/pdp-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />

        {/* Затемнение */}
        <div className="pdp-video-scrim" />
      </div>

      {/* 2. Левая панель с баннером + мягкая растушёвка (без линии) */}
      <aside className="pdp-aside sticky top-0 z-10 hidden h-dvh w-full flex-col lg:flex lg:w-[46%] xl:w-[48%]">
        <AuthLeftBanner />

        {/* Премиальная растушёвка стыка вместо «линии» */}
        <div className="pdp-seam" aria-hidden />
      </aside>

      {/* 3. Правая панель — «стекло» + деликатный glow под формой */}
      <div className="pdp-panel relative z-10 flex flex-1 flex-col justify-between overflow-y-auto overflow-x-hidden p-4 pb-safe sm:p-8 lg:h-dvh lg:p-12">
        {/* Тонкий «свет» за формой (не неон, а атмосфера) */}
        <div className="pdp-form-glow" aria-hidden />

        <header className="relative flex w-full items-center justify-between lg:justify-end">
          <div className="flex items-center gap-2.5 lg:hidden">
            <div
              role="img"
              aria-label={t("logoAlt")}
              className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[var(--primary)] text-[12px] font-semibold tracking-[0.08em] text-white shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_8px_22px_-14px_rgba(0,0,0,0.6)]"
            >
              PDP
            </div>
            <span className="font-heading text-[15px] font-medium tracking-tight">
              {t("portal")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
        </header>

        <main className="relative mx-auto my-auto w-full max-w-md py-6 sm:py-10">
          <div ref={mainWrapRef}>{children}</div>
        </main>

        <footer className="relative hidden items-center justify-center text-[10.5px] uppercase tracking-[0.14em] text-[var(--muted-foreground)] lg:flex">
          {t("footerCopyright", { year: new Date().getFullYear() })}
        </footer>
      </div>
    </div>
  );
}
