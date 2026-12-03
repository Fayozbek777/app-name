import { useEffect, useRef, type ReactNode, type PointerEvent } from "react";
import { cn } from "../../../utils/cn";
import { StatsData } from "../types/dashboard.types";
import { Coins, Star, TrendingUp, Trophy } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Каскад: сначала верхняя карточка, потом рейтинг */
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
    // Простой RAF-счётчик без GSAP — легче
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

/* ───────── Общая «живая» карточка: spotlight + наклон + блик ───────── */

function StatCard({
  children,
  className,
  reduce,
}: {
  children: ReactNode;
  className?: string;
  reduce: boolean;
}) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(tiltY, { stiffness: 220, damping: 20 });

  const spotlight = useMotionTemplate`radial-gradient(200px circle at ${mx}px ${my}px, color-mix(in srgb, var(--primary) 16%, transparent), transparent 70%)`;

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    tiltY.set((x / r.width - 0.5) * 5);
    tiltX.set(-(y / r.height - 0.5) * 5);
  };
  const handleLeave = () => {
    mx.set(-300);
    my.set(-300);
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={reduce ? undefined : { y: -4 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={cn(
        "relative overflow-hidden group",
        "bg-[var(--card)] text-[var(--card-foreground)]",
        "border border-[var(--border)] rounded-2xl",
        "hover:border-[var(--primary)]/50",
        "hover:shadow-[0_14px_32px_-14px_color-mix(in_srgb,var(--primary)_40%,transparent)]",
        "transition-[border-color,box-shadow] duration-300",
        className,
      )}
    >
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full blur-2xl bg-[var(--primary)]/10"
          animate={{ x: [0, -30, 0], y: [0, 28, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlight }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12
                   bg-gradient-to-r from-transparent via-[var(--primary)]/10 to-transparent
                   -translate-x-full group-hover:translate-x-[320%]
                   transition-transform duration-[900ms] ease-out"
      />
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
            {/* Монета: периодически переворачивается */}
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
              <Coins className="size-5 sm:size-6 text-[var(--coin)]" />
            </motion.span>
            <p
              ref={coinsRef}
              className="tabular-nums font-extrabold tracking-tight text-[var(--foreground)]
                         text-[22px] sm:text-[26px] lg:text-[28px] leading-none truncate max-w-full"
            >
              0
            </p>
            <p className="text-[11px] sm:text-xs text-[var(--muted-foreground)] truncate">
              Tangalar
            </p>
          </div>

          {/* Разделитель, «вырастает» при загрузке */}
          <motion.span
            aria-hidden="true"
            className="self-stretch w-px origin-center bg-[var(--border)]"
            initial={reduce ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          />

          <div className="flex flex-col items-center gap-1 sm:gap-1.5 flex-1 min-w-0 px-2">
            {/* Звезда: мерцает */}
            <motion.span
              aria-hidden="true"
              className="inline-grid"
              animate={
                reduce ? undefined : { scale: [1, 1.25, 1], rotate: [0, 18, 0] }
              }
              transition={{
                duration: 1.4,
                repeat: Infinity,
                repeatDelay: 2.6,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <Star className="size-5 sm:size-6 text-[var(--coin)]" />
            </motion.span>
            <p
              ref={pointsRef}
              className="tabular-nums font-extrabold tracking-tight text-[var(--foreground)]
                         text-[22px] sm:text-[26px] lg:text-[28px] leading-none truncate max-w-full"
            >
              0
            </p>
            <p className="text-[11px] sm:text-xs text-[var(--muted-foreground)] truncate">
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
          <p className="text-[11px] sm:text-xs text-[var(--muted-foreground)] mb-1 truncate">
            Filial reytingi
          </p>
          <p className="tabular-nums font-extrabold text-[var(--foreground)] truncate leading-none text-[22px] sm:text-[26px] lg:text-[28px]">
            #<span ref={ratingRef}>0</span>
          </p>
          <div className="flex items-center gap-1 text-[var(--success)] mt-1.5 text-[11px] sm:text-xs font-semibold">
            {/* Стрелка тренда подпрыгивает вверх */}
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

        {/* Трофей: пульсирующее кольцо + покачивание */}
        <div className="relative z-10 shrink-0 size-12 sm:size-14">
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-[var(--primary)]"
              animate={{ scale: [1, 1.5], opacity: [0.28, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <motion.div
            className="relative grid place-items-center size-full rounded-2xl
                       bg-[var(--primary-soft)] text-[var(--primary)]
                       transition-transform duration-300 ease-out
                       group-hover:scale-110"
            animate={reduce ? undefined : { rotate: [0, -8, 8, -4, 0] }}
            transition={{
              duration: 1.1,
              repeat: Infinity,
              repeatDelay: 3.2,
              ease: "easeInOut",
              delay: 1.5,
            }}
          >
            <Trophy className="size-6 sm:size-7" aria-hidden="true" />
          </motion.div>
        </div>
      </StatCard>
    </motion.div>
  );
}
