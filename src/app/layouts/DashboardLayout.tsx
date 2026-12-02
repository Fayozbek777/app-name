import { useEffect, useCallback, useRef, lazy, Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import { Sidebar } from "../../widgets/sidebar/Sidebar";
import { Header } from "../../widgets/header/Header";
import { useSidebarStore } from "../../store/sidebar/useSidebarStore";
import Lenis from "lenis";

const CustomCursor = lazy(() =>
  import("../../shared/ui/CostumCursor").then((m) => ({
    default: m.CustomCursor,
  })),
);

const isPointerDevice =
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function DashboardLayout() {
  const {
    mobileOpen,
    desktopCollapsed,
    setMobileOpen,
    toggleDesktopCollapsed,
  } = useSidebarStore();

  const innerContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapperEl = contentRef.current;
    const contentEl = innerContentRef.current;

    if (!wrapperEl || !contentEl) return;

    const lenis = new Lenis({
      wrapper: wrapperEl,
      content: contentEl,
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const contentRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const handleCloseMobile = useCallback(() => {
    setMobileOpen(false);
  }, [setMobileOpen]);

  const handleOpenMobile = useCallback(() => {
    setMobileOpen(true);
  }, [setMobileOpen]);

  // Блокировка скролла только когда открыт мобильный drawer
  useEffect(() => {
    if (!mobileOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [mobileOpen]);

  // Esc закрывает мобильный drawer
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    },
    [mobileOpen, setMobileOpen],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Скролл вверх при смене маршрута
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="pdp-app-bg relative h-dvh w-screen flex overflow-hidden text-[var(--foreground)]">
      {isPointerDevice && (
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>
      )}

      {/* Статичный фон */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 transform-gpu"
        style={{
          background:
            "radial-gradient(50% 50% at 25% 30%, color-mix(in srgb, var(--primary) 10%, transparent), transparent 70%), radial-gradient(45% 55% at 80% 70%, color-mix(in srgb, var(--primary) 8%, transparent), transparent 70%)",
        }}
      />

      {/* Мобильный overlay */}
      {mobileOpen && (
        <div
          onClick={handleCloseMobile}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden animate-[fadeIn_0.15s_ease-out]"
          aria-hidden="true"
        />
      )}

      <Sidebar
        isMobileOpen={mobileOpen}
        onCloseMobile={handleCloseMobile}
        isDesktopCollapsed={desktopCollapsed}
        onToggleDesktop={toggleDesktopCollapsed}
      />

      <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
        <Header onOpenMobileMenu={handleOpenMobile} isMobileOpen={mobileOpen} />

        <main
          ref={contentRef}
          className="flex-1 h-0 min-h-0 overflow-y-auto overflow-x-hidden
                     will-change-scroll transform-gpu
                     px-3 sm:px-5 lg:px-8 xl:px-10 2xl:px-12
                     py-4 sm:py-6 lg:py-8 xl:py-10
                     pdp-scroll-thin pdp-overscroll"
        >
          <div
            ref={innerContentRef}
            key={location.pathname}
            className="max-w-[1600px] w-full mx-auto pb-10 animate-[fadeIn_0.2s_ease-out]"
          >
            <Outlet />
          </div>
        </main>
      </div>

      <Toaster
        position="top-right"
        richColors
        closeButton
        toastOptions={{
          style: {
            borderRadius: "var(--radius)",
            border: "1px solid var(--border)",
            background: "var(--card)",
            color: "var(--card-foreground)",
            fontSize: "0.95rem",
          },
        }}
      />
    </div>
  );
}
