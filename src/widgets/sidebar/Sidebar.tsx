import { memo, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  MessageSquareMore,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { SIDEBAR_NAV_ITEMS } from "./sidebar.config";
import { cn } from "../../utils/cn";

interface SidebarProps {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  isDesktopCollapsed: boolean;
  onToggleDesktop: () => void;
}

// Единая кривая для синхронной анимации ширины, текста и мобильного выезда
const SMOOTH_TRANSITION =
  "transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

export const Sidebar = memo(function Sidebar({
  isMobileOpen,
  onCloseMobile,
  isDesktopCollapsed,
  onToggleDesktop,
}: SidebarProps) {
  const { t } = useTranslation();

  useEffect(() => {
    if (!isMobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseMobile();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMobileOpen, onCloseMobile]);

  return (
    <>
      {/* Overlay — плавное затухание фона на мобилке */}
      <div
        onClick={onCloseMobile}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] lg:hidden",
          "transition-opacity duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          isMobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
      />

      <aside
        id="app-sidebar"
        aria-label="Main navigation"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col justify-between overflow-x-hidden",
          "bg-[var(--sidebar-bg)] border-r border-[var(--border)] p-3",
          "will-change-[transform,width]",
          SMOOTH_TRANSITION,
          // Мобилка: выезд сбоку
          "w-64",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
          // Десктоп: плавное изменение ширины (256px <-> 64px)
          "lg:static lg:translate-x-0",
          isDesktopCollapsed ? "lg:w-16" : "lg:w-64",
        )}
      >
        <div className="space-y-6">
          {/* ШАПКА: логотип + кнопка-тоггл */}
          <div className="relative flex items-center justify-between px-0.5 pt-1 min-h-[36px]">
            {/* Логотип */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#00B533] text-white font-bold text-sm">
                P
              </div>
              <div
                className={cn(
                  "min-w-0 overflow-hidden whitespace-nowrap",
                  SMOOTH_TRANSITION,
                  isDesktopCollapsed
                    ? "lg:w-0 lg:opacity-0 lg:pointer-events-none"
                    : "lg:w-36 lg:opacity-100",
                )}
              >
                <div className="font-heading text-lg font-extrabold leading-none text-white">
                  PDP
                </div>
                <div className="text-[10px] tracking-widest uppercase text-[var(--muted-foreground)] mt-1 truncate">
                  {t("sidebar.portalName", "Talaba portali")}
                </div>
              </div>
            </div>

            {/* Мобилка: крестик */}
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 text-[var(--muted-foreground)] hover:text-white rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              aria-label={t("common.closeMenu", "Закрыть меню")}
            >
              <X className="h-5 w-5" />
            </button>

            {/* Десктоп: кнопка сворачивания/разворачивания */}
            <button
              type="button"
              onClick={onToggleDesktop}
              className={cn(
                "hidden lg:inline-flex items-center justify-center p-1.5 rounded-lg shrink-0",
                "text-[var(--muted-foreground)] hover:text-white hover:bg-white/5",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] cursor-pointer",
                SMOOTH_TRANSITION,
                // Когда свернуто — мягко накладывается поверх логотипа при наведении или остаётся доступной
                isDesktopCollapsed &&
                  "lg:absolute lg:inset-0 lg:w-full lg:h-full lg:opacity-0 lg:hover:opacity-100 lg:bg-[var(--sidebar-bg)]/90",
              )}
              aria-label={
                isDesktopCollapsed
                  ? t("sidebar.expand", "Развернуть меню")
                  : t("sidebar.collapse", "Свернуть меню")
              }
              aria-expanded={!isDesktopCollapsed}
              aria-controls="app-sidebar"
              title={
                isDesktopCollapsed
                  ? t("sidebar.expand", "Развернуть")
                  : t("sidebar.collapse", "Свернуть")
              }
            >
              {isDesktopCollapsed ? (
                <PanelLeftOpen className="h-5 w-5" />
              ) : (
                <PanelLeftClose className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Навигация */}
          <nav className="space-y-1">
            {SIDEBAR_NAV_ITEMS.map(({ labelKey, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                onClick={onCloseMobile}
                title={isDesktopCollapsed ? t(labelKey) : undefined}
                className={({ isActive }) =>
                  cn(
                    // px-[11px] идеально центрирует 16px иконку внутри 40px внутренней ширины (64px - 24px padding)
                    "flex items-center rounded-xl px-[11px] py-2.5 text-sm font-medium",
                    "transition-colors duration-200",
                    isActive
                      ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                      : "text-[var(--sidebar-foreground)] hover:bg-white/5 hover:text-white",
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span
                  className={cn(
                    "whitespace-nowrap overflow-hidden",
                    SMOOTH_TRANSITION,
                    isDesktopCollapsed
                      ? "lg:ml-0 lg:max-w-0 lg:opacity-0"
                      : "ml-3 lg:max-w-[180px] lg:opacity-100",
                  )}
                >
                  {t(labelKey)}
                </span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Низ */}
        <div className="mt-4">
          <button
            type="button"
            title={
              isDesktopCollapsed
                ? t("sidebar.support", "Yordam kerakmi?")
                : undefined
            }
            className={cn(
              "flex w-full items-center rounded-xl px-[11px] py-2.5 text-sm",
              "text-[var(--sidebar-foreground)] hover:bg-white/5 hover:text-white",
              "transition-colors duration-200 cursor-pointer",
            )}
          >
            <MessageSquareMore className="h-4 w-4 shrink-0" />
            <span
              className={cn(
                "whitespace-nowrap overflow-hidden",
                SMOOTH_TRANSITION,
                isDesktopCollapsed
                  ? "lg:ml-0 lg:max-w-0 lg:opacity-0"
                  : "ml-3 lg:max-w-[180px] lg:opacity-100",
              )}
            >
              {t("sidebar.support", "Yordam kerakmi?")}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
});
