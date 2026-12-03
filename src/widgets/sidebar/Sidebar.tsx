import { memo, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import {
  MessageSquareMore,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion, type Variants } from "framer-motion";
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

const EASE = [0.22, 1, 0.36, 1] as const;

/* ============================================================
   Анимированный логотип: пульсирующее кольцо + вращающийся ореол
   + мягкое «дыхание» картинки + hover/tap-эффекты.
   ============================================================ */
function AnimatedLogo({
  src = "../../../public/logos/logo.jpg",
  alt = "",
  size = 32,
  reduce,
}: {
  src?: string;
  alt?: string;
  size?: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      whileHover={reduce ? undefined : { scale: 1.1, rotate: -6 }}
      whileTap={reduce ? undefined : { scale: 0.94 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="relative grid place-items-center shrink-0 rounded-full
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
      style={{ width: size, height: size }}
      aria-hidden={alt === "" ? true : undefined}
    >
      {/* Пульсирующее кольцо позади */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-[var(--primary)]/40"
          animate={{ scale: [1, 1.35], opacity: [0.35, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
        />
      )}

      {/* Медленно вращающийся тонкий ореол */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-15%] rounded-full
                     bg-[conic-gradient(from_0deg,transparent_0deg,transparent_300deg,color-mix(in_srgb,var(--primary)_60%,transparent)_360deg)]
                     opacity-60"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* «Дыхание» самой картинки */}
      <motion.div
        className="relative z-10 grid place-items-center w-full h-full"
        animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src={src}
          alt={alt}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="rounded-full object-cover select-none w-full h-full
                     transition-transform duration-300 ease-out
                     group-hover:scale-110 group-hover:-rotate-6"
        />
      </motion.div>

      {/* Мягкое свечение под логотипом */}
      {!reduce && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-full
                     blur-md bg-[color-mix(in_srgb,var(--primary)_18%,transparent)]"
        />
      )}
    </motion.div>
  );
}

/* ============================================================
   Анимированный пункт навигации — «живой» hover с бликом,
   пульсирующей иконкой и подсветкой активного состояния.
   ============================================================ */
function NavItem({
  to,
  label,
  Icon,
  collapsed,
  onClick,
}: {
  to: string;
  label: string;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  collapsed: boolean;
  onClick: () => void;
}) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLAnchorElement>(null);

  return (
    <NavLink
      ref={ref}
      to={to}
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center overflow-hidden rounded-xl px-[11px] py-2.5 text-sm font-medium",
          "transition-colors duration-200",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]",
          isActive
            ? "bg-[var(--primary-soft)] text-[var(--primary)]"
            : "text-[var(--sidebar-foreground)] hover:bg-white/5 hover:text-white",
        )
      }
    >
      {({ isActive }) => (
        <>
          {/* Блик при hover */}
          {!reduce && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12
                         bg-gradient-to-r from-transparent via-[var(--primary)]/10 to-transparent
                         -translate-x-full group-hover:translate-x-[320%]
                         transition-transform duration-[900ms]"
            />
          )}

          {/* Иконка с пульсирующим кольцом в активном состоянии */}
          <span className="relative grid place-items-center shrink-0">
            {isActive && !reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-md border border-[var(--primary)]/40"
                animate={{ scale: [1, 1.55], opacity: [0.35, 0] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            )}
            <Icon
              className={cn(
                "h-4 w-4 shrink-0 relative transition-transform duration-300 ease-out",
                "group-hover:scale-110 group-hover:-rotate-6",
              )}
              aria-hidden={true}
            />
          </span>

          {/* Текст — плавно сворачивается на десктопе */}
          <span
            className={cn(
              "whitespace-nowrap overflow-hidden",
              SMOOTH_TRANSITION,
              collapsed
                ? "lg:ml-0 lg:max-w-0 lg:opacity-0"
                : "ml-3 lg:max-w-[180px] lg:opacity-100",
            )}
          >
            {label}
          </span>

          {/* Маленькая стрелка-бейдж на hover (только развернуто) */}
          {!collapsed && !reduce && (
            <span
              aria-hidden="true"
              className="ml-auto hidden lg:grid place-items-center h-4 w-4 rounded-full
                         bg-white/0 text-[var(--muted-foreground)] opacity-0
                         transition-all duration-300
                         group-hover:opacity-100 group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground)]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-2.5 w-2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              >
                <path
                  d="M9 6l6 6-6 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}

export const Sidebar = memo(function Sidebar({
  isMobileOpen,
  onCloseMobile,
  isDesktopCollapsed,
  onToggleDesktop,
}: SidebarProps) {
  const { t } = useTranslation();
  const reduce = useReducedMotion() ?? false;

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

  // Варианты для каскадного появления пунктов навигации
  const listVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -18 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
  };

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
            {/* Логотип + подпись */}
            <div className="flex items-center gap-2.5 min-w-0">
              <AnimatedLogo reduce={reduce} size={32} />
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
            <motion.button
              type="button"
              onClick={onCloseMobile}
              whileHover={reduce ? undefined : { scale: 1.1, rotate: 90 }}
              whileTap={reduce ? undefined : { scale: 0.9 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="lg:hidden p-1.5 text-[var(--muted-foreground)] hover:text-white rounded-lg focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
              aria-label={t("common.closeMenu", "Закрыть меню")}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </motion.button>

            {/* Десктоп: кнопка сворачивания/разворачивания */}
            <motion.button
              type="button"
              onClick={onToggleDesktop}
              whileHover={reduce ? undefined : { scale: 1.08 }}
              whileTap={reduce ? undefined : { scale: 0.92 }}
              transition={{ duration: 0.25, ease: EASE }}
              className={cn(
                "hidden lg:inline-flex items-center justify-center p-1.5 rounded-lg shrink-0",
                "text-[var(--muted-foreground)] hover:text-white hover:bg-white/5",
                "focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] cursor-pointer",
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
                <PanelLeftOpen className="h-5 w-5" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="h-5 w-5" aria-hidden="true" />
              )}
            </motion.button>
          </div>

          {/* Навигация с каскадным появлением */}
          <motion.nav
            className="space-y-1"
            variants={listVariants}
            initial={reduce ? false : "hidden"}
            animate="show"
          >
            {SIDEBAR_NAV_ITEMS.map(({ labelKey, path, icon: Icon }, i) => (
              <motion.div key={path} variants={itemVariants}>
                <NavItem
                  to={path}
                  label={t(labelKey)}
                  Icon={Icon}
                  collapsed={isDesktopCollapsed}
                  onClick={onCloseMobile}
                  {...{ "data-index": i }}
                />
              </motion.div>
            ))}
          </motion.nav>
        </div>

        {/* Низ — кнопка поддержки с пульсирующим кольцом */}
        <div className="mt-4">
          <motion.button
            type="button"
            whileHover={reduce ? undefined : { scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.25, ease: EASE }}
            title={
              isDesktopCollapsed
                ? t("sidebar.support", "Yordam kerakmi?")
                : undefined
            }
            className={cn(
              "group relative flex w-full items-center overflow-hidden rounded-xl px-[11px] py-2.5 text-sm",
              "text-[var(--sidebar-foreground)] hover:bg-white/5 hover:text-white",
              "transition-colors duration-200 cursor-pointer",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]",
            )}
          >
            {/* Блик */}
            {!reduce && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12
                           bg-gradient-to-r from-transparent via-[var(--primary)]/10 to-transparent
                           -translate-x-full group-hover:translate-x-[320%]
                           transition-transform duration-[900ms]"
              />
            )}

            <span className="relative grid place-items-center shrink-0">
              {/* Пульсирующее кольцо */}
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-md border border-[var(--primary)]/40"
                  animate={{ scale: [1, 1.55], opacity: [0.3, 0] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: 0.5,
                  }}
                />
              )}
              <MessageSquareMore
                className="h-4 w-4 shrink-0 relative transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6"
                aria-hidden="true"
              />
            </span>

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
          </motion.button>
        </div>
      </aside>
    </>
  );
});
