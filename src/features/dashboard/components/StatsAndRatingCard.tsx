import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../../../utils/cn";
import { StatsData } from "../types/dashboard.types";
import { TrendingUp } from "lucide-react";
import trophy from "../../../assets/images/kubok.png";
import stars from "../../../assets/images/stars.png";
import coins from "../../../assets/images/coins.png";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: EASE },
  },
};

function useCounter(
  ref: React.RefObject<HTMLElement | null>,
  value: number,
  reduce: boolean | null,
) {
  useEffect(() => {
    if (!ref.current) return;
    if (reduce) {
      ref.current.textContent = value.toLocaleString();
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (ref.current) {
        ref.current.textContent = Math.round(value * eased).toLocaleString();
      }
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reduce, ref]);
}

/* ───────── Карточка как у StudentWelcomeHeader: тот же bg/рамка/тень ───────── */

function StatCard({
  children,
  className,
  reduce,
}: {
  children: ReactNode;
  className?: string;
  reduce: boolean;
}) {
  return (
    <motion.div
      variants={cardVariants}
      className={cn(
        "relative overflow-hidden group rounded-2xl",
        // ровно те же токены, что у StudentWelcomeHeader
        "bg-[var(--pdp-card-bg)] text-[var(--pdp-stat-fg)]",
        "border border-[var(--pdp-card-border)]",
        "hover:border-[var(--pdp-card-hover-br)]",
        "hover:shadow-[var(--pdp-card-hover-sh)]",
        "transition-[border-color,box-shadow] duration-300",
        className,
      )}
    >
      {/* Мягкое «дыхание» — тёмно-зелёное, без hover-зависимости */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full blur-2xl bg-[var(--pdp-stat-accent)] opacity-70"
          animate={{ x: [0, -30, 0], y: [0, 28, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      {children}
    </motion.div>
  );
}

/* ───────────────────────── Main ───────────────────────── */

export function StatsAndRatingCard({ stats }: { stats: StatsData }) {
  const reduce = useReducedMotion() ?? false;

  const coinsRef = useRef<HTMLParagraphElement>(null);
  const pointsRef = useRef<HTMLParagraphElement>(null);
  const ratingRef = useRef<HTMLParagraphElement>(null);

  useCounter(coinsRef, stats.coins, reduce);
  useCounter(pointsRef, stats.points, reduce);
  useCounter(ratingRef, stats.ratingPlace, reduce);

  return (
    <motion.div
      variants={listVariants}
      initial={reduce ? false : "hidden"}
      animate="show"
      className="flex flex-col gap-3 sm:gap-4"
    >
      {/* Верх: Монеты + Баллы */}
      <StatCard
        reduce={reduce}
        className="flex flex-col justify-center px-4 py-4 sm:px-5 sm:py-5"
      >
        <div className="relative z-10 flex items-center w-full">
          <div className="flex flex-col items-center gap-1 sm:gap-1.5 flex-1 min-w-0 px-2">
            <motion.span
              aria-hidden="true"
              className="inline-grid"
              style={{ transformPerspective: 400 }}
              animate={reduce ? undefined : { rotateY: [0, 360] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                repeatDelay: 3.8,
                ease: "easeInOut",
              }}
            >
              <img
                src={coins}
                alt="Tangalar"
                /* O'LCHAMNI O'ZGARTIRISH: size-5 sm:size-6 */
                className="size-10 sm:size-12 object-contain select-none pointer-events-none"
                loading="lazy"
                decoding="async"
              />
            </motion.span>
            <p
              ref={coinsRef}
              className="tabular-nums font-extrabold tracking-tight text-[var(--pdp-stat-fg)]
               text-[22px] sm:text-[26px] lg:text-[28px] leading-none truncate max-w-full"
            >
              0
            </p>
            <p className="text-[11px] sm:text-xs text-[var(--pdp-stat-fg-muted)] truncate">
              Tangalar
            </p>
          </div>

          <motion.span
            aria-hidden="true"
            className="self-stretch w-px origin-center bg-[var(--pdp-stat-divider)]"
            initial={reduce ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          />
          <div className="flex flex-col items-center gap-1 sm:gap-1.5 flex-1 min-w-0 px-2">
            <motion.span
              aria-hidden="true"
              className="inline-grid"
              animate={
                reduce ? undefined : { scale: [1, 1.15, 1], rotate: [0, 10, 0] }
              }
              transition={{
                duration: 1.4,
                repeat: Infinity,
                repeatDelay: 2.6,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <img
                src={stars}
                alt="Ballar"
                className="size-10 sm:size-12 object-contain select-none pointer-events-none"
                loading="lazy"
                decoding="async"
              />
            </motion.span>
            <p
              ref={pointsRef}
              className="tabular-nums font-extrabold tracking-tight text-[var(--pdp-stat-fg)]
               text-[22px] sm:text-[26px] lg:text-[28px] leading-none truncate max-w-full"
            >
              0
            </p>
            <p className="text-[11px] sm:text-xs text-[var(--pdp-stat-fg-muted)] truncate">
              Ballar
            </p>
          </div>
        </div>
      </StatCard>

      {/* Низ: Рейтинг */}
      <StatCard
        reduce={reduce}
        className="px-4 py-4 sm:px-5 sm:py-5 flex items-center justify-between gap-3"
      >
        <div className="relative z-10 min-w-0">
          <p className="text-[11px] sm:text-xs text-[var(--pdp-stat-fg-muted)] mb-1 truncate">
            Filial reytingi
          </p>
          <p className="tabular-nums font-extrabold text-[var(--pdp-stat-fg)] truncate leading-none text-[22px] sm:text-[26px] lg:text-[28px]">
            #<span ref={ratingRef}>0</span>
          </p>
          <div className="flex items-center gap-1 text-[var(--pdp-stat-success)] mt-1.5 text-[11px] sm:text-xs font-semibold">
            <motion.span
              aria-hidden="true"
              className="inline-grid shrink-0"
              animate={reduce ? undefined : { y: [0, -3, 0], x: [0, 2, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                repeatDelay: 1.6,
                ease: "easeInOut",
              }}
            >
              <TrendingUp className="size-3.5 sm:size-4" />
            </motion.span>
            <span className="truncate">+{stats.ratingDelta} pog&apos;ona</span>
          </div>
        </div>
        <div className="relative z-10 shrink-0 size-20 sm:size-24">
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-[var(--pdp-stat-accent)]"
              animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <motion.div
            className="relative grid place-items-center w-full h-full rounded-2xl"
            animate={reduce ? undefined : { rotate: [0, -8, 8, -4, 0] }}
            transition={{
              duration: 1.1,
              repeat: Infinity,
              repeatDelay: 3.2,
              ease: "easeInOut",
              delay: 1.5,
            }}
          >
            {/* Rasm o'lchami konteynerga moslandi */}
            <img
              src={trophy}
              alt=""
              className="size-16 sm:size-20 object-contain select-none pointer-events-none drop-shadow-md"
              loading="lazy"
              decoding="async"
            />
          </motion.div>
        </div>
      </StatCard>
    </motion.div>
  );
}
