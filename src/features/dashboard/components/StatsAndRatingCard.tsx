import { useEffect, useRef } from "react";
import { cn } from "../../../utils/cn";
import { StatsData } from "../types/dashboard.types";
import { Coins, Star, TrendingUp, Trophy } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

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

export function StatsAndRatingCard({ stats }: { stats: StatsData }) {
  const reduce = useReducedMotion();

  const coinsRef = useRef<HTMLParagraphElement>(null);
  const pointsRef = useRef<HTMLParagraphElement>(null);
  const ratingRef = useRef<HTMLParagraphElement>(null);

  useCounter(coinsRef, stats.coins, reduce);
  useCounter(pointsRef, stats.points, reduce);
  useCounter(ratingRef, stats.ratingPlace, reduce);

  return (
    <div className="flex flex-col gap-3">
      {/* Верх: Монеты + Баллы */}
      <div
        className={cn(
          "bg-[var(--card)] text-[var(--card-foreground)]",
          "border border-[var(--border)] rounded-2xl",
          "flex flex-col justify-center px-4 py-4",
        )}
      >
        <div className="flex items-center w-full">
          <div className="flex flex-col items-center gap-1 flex-1 min-w-0 border-r border-[var(--border)] px-2">
            <Coins className="size-5 text-[var(--coin)]" aria-hidden="true" />
            <p
              ref={coinsRef}
              className="tabular-nums font-extrabold tracking-tight text-[var(--foreground)]
                         text-[22px] leading-none truncate max-w-full"
            >
              0
            </p>
            <p className="text-[11px] text-[var(--muted-foreground)] truncate">
              Tangalar
            </p>
          </div>

          <div className="flex flex-col items-center gap-1 flex-1 min-w-0 px-2">
            <Star className="size-5 text-[var(--coin)]" aria-hidden="true" />
            <p
              ref={pointsRef}
              className="tabular-nums font-extrabold tracking-tight text-[var(--foreground)]
                         text-[22px] leading-none truncate max-w-full"
            >
              0
            </p>
            <p className="text-[11px] text-[var(--muted-foreground)] truncate">
              Ballar
            </p>
          </div>
        </div>
      </div>

      {/* Низ: Рейтинг */}
      <div
        className={cn(
          "bg-[var(--card)] text-[var(--card-foreground)]",
          "border border-[var(--border)] rounded-2xl",
          "px-4 py-4 flex items-center justify-between gap-3",
        )}
      >
        <div className="min-w-0">
          <p className="text-[11px] text-[var(--muted-foreground)] mb-1 truncate">
            Filial reytingi
          </p>
          <p className="tabular-nums font-extrabold text-[var(--foreground)] truncate leading-none text-[22px]">
            #<span ref={ratingRef}>0</span>
          </p>
          <div className="flex items-center gap-1 text-[var(--success)] mt-1.5 text-[11px] font-semibold">
            <TrendingUp className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">+{stats.ratingDelta} pog&apos;ona</span>
          </div>
        </div>
        <div className="shrink-0 grid place-items-center size-12 rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
          <Trophy className="size-6" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
