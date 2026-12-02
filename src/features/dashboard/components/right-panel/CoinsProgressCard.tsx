import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Coins, TrendingUp } from "lucide-react";
import { CoinProgress } from "../../types/dashboard.types";

const EASE = [0.22, 1, 0.36, 1] as const;

type CoinProgressX = CoinProgress & { current?: number; next?: number };

export function CoinsProgressCard({ coinData }: { coinData: CoinProgress }) {
  const reduce = useReducedMotion();
  const sumRef = useRef<HTMLSpanElement>(null);

  const data = coinData as CoinProgressX;
  const current = data.current ?? coinData.weeklyEarned;
  const next = data.next ?? Math.max(current * 2, 1);
  const percent = Math.min(Math.max((current / next) * 100, 0), 100);

  useEffect(() => {
    if (!sumRef.current) return;
    if (reduce) {
      sumRef.current.textContent = coinData.weeklyEarned.toLocaleString();
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (sumRef.current) {
        sumRef.current.textContent = Math.round(
          coinData.weeklyEarned * eased,
        ).toLocaleString();
      }
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [coinData.weeklyEarned, reduce]);

  const size = 100;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="relative bg-[var(--card)] text-[var(--card-foreground)]
                 border border-[var(--border)] rounded-2xl p-4"
    >
      <h3 className="font-heading font-extrabold text-[var(--foreground)] mb-2 text-[15px]">
        Tangalar va rivojlanish
      </h3>

      <div className="relative flex justify-center mb-3">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="size-[100px] -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--muted)"
            strokeWidth={stroke}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            initial={reduce ? false : { strokeDashoffset: c }}
            animate={{ strokeDashoffset: c - (percent / 100) * c }}
            transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div className="grid place-items-center size-12 rounded-full bg-[var(--primary-soft)] text-[var(--coin)]">
            <Coins className="size-6" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 mb-2">
        <TrendingUp
          className="size-3.5 text-[var(--success)]"
          aria-hidden="true"
        />
        <span className="font-extrabold tabular-nums text-[var(--foreground)] text-[16px]">
          +<span ref={sumRef}>0</span>
        </span>
        <span className="text-[var(--muted-foreground)] font-medium text-[11px]">
          bu hafta
        </span>
      </div>

      <p className="text-center text-[var(--muted-foreground)] truncate mb-1 text-[12px]">
        {coinData.level}
      </p>
      <p className="text-center text-[var(--muted-foreground)]/85 leading-relaxed text-[11px]">
        {coinData.description}
      </p>
    </motion.div>
  );
}
