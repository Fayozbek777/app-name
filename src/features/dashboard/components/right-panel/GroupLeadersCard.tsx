import { memo, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Crown, Medal, Trophy } from "lucide-react";
import { safeArray } from "../../../../utils/safe-array";
import { GroupLeader } from "../../types/dashboard.types";

const EASE = [0.22, 1, 0.36, 1] as const;

interface GroupLeadersCardProps {
  leaders?: GroupLeader[];
  maxHeight?: string;
}

/* ────────────────────────────────────────────────────────────
   RAF-апкаунт для очков (не дёргает layout: tabular-nums + min-w)
   ──────────────────────────────────────────────────────────── */
function useCountUp(
  ref: React.RefObject<HTMLSpanElement | null>,
  value: number,
  reduce: boolean | null,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = value.toLocaleString();
      return;
    }
    const duration = 900;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(value * eased).toLocaleString();
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reduce, ref]);
}

/* Цвета медалей (для градиента фона) */
const MEDAL_BG: Record<number, string> = {
  0: "linear-gradient(155deg,color-mix(in_oklab,var(--coin)_14%,var(--card))_0%,var(--card)_60%,color-mix(in_oklab,var(--coin)_6%,var(--card))_100%)",
  1: "linear-gradient(155deg,color-mix(in_oklab,var(--muted-foreground)_12%,var(--card))_0%,var(--card)_60%,color-mix(in_oklab,var(--muted-foreground)_4%,var(--card))_100%)",
  2: "linear-gradient(155deg,color-mix(in_oklab,var(--warning)_12%,var(--card))_0%,var(--card)_60%,color-mix(in_oklab,var(--warning)_4%,var(--card))_100%)",
};

/* ────────────────────────────────────────────────────────────
   Строка лидера
   ──────────────────────────────────────────────────────────── */
function LeaderRow({
  leader,
  index,
  reduce,
}: {
  leader: GroupLeader;
  index: number;
  reduce: boolean | null;
}) {
  const isTop3 = index < 3;
  const pointsRef = useRef<HTMLSpanElement>(null);
  useCountUp(pointsRef, leader.points, reduce);

  const medalBg = isTop3 ? MEDAL_BG[index] : undefined;

  return (
    <motion.li
      layout="position"
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        ease: EASE,
        delay: 0.05 * Math.min(index, 6),
        layout: { duration: 0.35, ease: EASE },
      }}
      whileHover={reduce ? undefined : { y: -1 }}
      aria-label={`${index + 1}-o'rin: ${leader.name} — ${leader.points} ball`}
      className="group/row relative isolate overflow-hidden
                 flex items-center gap-2.5
                 rounded-xl
                 px-[clamp(0.4rem,0.3vw+0.3rem,0.6rem)]
                 py-[clamp(0.3rem,0.2vw+0.25rem,0.45rem)]
                 transition-[box-shadow,border-color] duration-300
                 hover:shadow-[0_8px_18px_-14px_rgba(0,0,0,0.3)]"
      style={{ background: medalBg }}
    >
      {/* Верхний hairline для топ-3 */}
      {isTop3 && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-3 top-0 h-px
                     bg-[linear-gradient(90deg,transparent,var(--live-hairline,color-mix(in_oklab,var(--primary)_45%,transparent)),transparent)]
                     opacity-60"
        />
      )}

      {/* Медальон */}
      <span
        aria-hidden
        className={[
          "relative shrink-0 inline-grid place-items-center",
          "size-[clamp(1.5rem,0.9vw+1rem,1.85rem)]",
          "rounded-full",
          "text-[0.65rem] font-bold tabular-nums",
          // цвет
          index === 0
            ? "bg-[var(--coin)] text-black shadow-[0_4px_10px_-6px_rgba(250,204,21,0.7)]"
            : index === 1
              ? "bg-[var(--muted-foreground)] text-[var(--card)]"
              : index === 2
                ? "bg-[var(--warning)] text-black shadow-[0_4px_10px_-6px_rgba(245,158,11,0.6)]"
                : "bg-[var(--muted)] text-[var(--muted-foreground)]",
          "transition-transform duration-300",
          "group-hover/row:scale-105",
        ].join(" ")}
      >
        {/* Корона/медаль/цифра */}
        {index === 0 ? (
          <motion.span
            animate={
              reduce ? undefined : { scale: [1, 1.08, 1], rotate: [0, -3, 0] }
            }
            transition={
              reduce
                ? undefined
                : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            }
            className="inline-flex"
          >
            <Crown className="size-[0.9rem]" />
          </motion.span>
        ) : isTop3 ? (
          <Medal className="size-[0.9rem]" />
        ) : (
          <span>{index + 1}</span>
        )}

        {/* Пульс-ring для первого места */}
        {index === 0 && !reduce && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full
                       ring-2 ring-[var(--coin)] opacity-40
                       animate-[pdp-leader-ring_3s_ease-out_infinite]"
          />
        )}
      </span>

      {/* Имя */}
      <span
        className="min-w-0 flex-1
                   text-[clamp(0.72rem,0.4vw+0.6rem,0.85rem)]
                   font-semibold text-[var(--foreground)] truncate
                   transition-colors duration-200
                   group-hover/row:text-[var(--primary)]"
      >
        {leader.name}
      </span>

      {/* Очки */}
      <span
        className={[
          "shrink-0 tabular-nums text-right",
          "text-[clamp(0.68rem,0.4vw+0.55rem,0.8rem)]",
          "min-w-[3ch]",
          isTop3
            ? "font-bold text-[var(--foreground)]"
            : "font-semibold text-[var(--muted-foreground)]",
        ].join(" ")}
      >
        <span ref={pointsRef}>0</span>
        {isTop3 && (
          <Trophy
            className="inline-block ml-1 size-3 text-[var(--coin)] align-[-1px]"
            aria-hidden
          />
        )}
      </span>
    </motion.li>
  );
}

/* ────────────────────────────────────────────────────────────
   Компонент
   ──────────────────────────────────────────────────────────── */
export const GroupLeadersCard = memo(function GroupLeadersCard({
  leaders,
}: GroupLeadersCardProps) {
  const items = safeArray(leaders);
  const reduce = useReducedMotion();
  if (!items.length) return null;

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      aria-labelledby="group-leaders-heading"
      className="group/surface relative isolate overflow-hidden
                 bg-[linear-gradient(155deg,var(--card)_0%,var(--card)_60%,color-mix(in_oklab,var(--primary)_4%,var(--card))_100%)]
                 text-[var(--card-foreground)]
                 border border-[var(--border)] rounded-2xl
                 p-[clamp(0.8rem,0.6vw+0.5rem,1.05rem)]
                 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]
                 transition-[border-color,box-shadow] duration-300
                 hover:border-[color-mix(in_oklab,var(--primary)_25%,var(--border))]
                 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_30px_-22px_rgba(0,0,0,0.3)]"
    >
      {/* Живые слои */}
      <span
        aria-hidden
        className="pdp-live-glow absolute inset-0 -z-10 opacity-50"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px
                   bg-[linear-gradient(90deg,transparent,var(--live-hairline,color-mix(in_oklab,var(--primary)_55%,transparent)),transparent)]
                   opacity-70"
      />
      <span aria-hidden className="pdp-spark" />

      {/* Заголовок + счётчик */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3
          id="group-leaders-heading"
          className="font-heading font-extrabold text-[var(--foreground)]
                     text-[clamp(0.88rem,0.5vw+0.72rem,1.02rem)] tracking-tight"
        >
          Guruh yetakchilari
        </h3>
        <span
          className="text-[0.66rem] tabular-nums
                     text-[var(--primary)]
                     bg-[color-mix(in_oklab,var(--primary)_10%,transparent)]
                     ring-1 ring-inset ring-[color-mix(in_oklab,var(--primary)_28%,transparent)]
                     px-2 py-[0.15rem] rounded-full
                     font-semibold whitespace-nowrap"
        >
          {items.length} ta
        </span>
      </div>

      {/* Список (упорядоченный!) */}
      <ol className="space-y-[clamp(6px,0.5vw,10px)]">
        {items.map((leader, i) => (
          <LeaderRow
            key={leader.id}
            leader={leader}
            index={i}
            reduce={reduce}
          />
        ))}
      </ol>
    </motion.section>
  );
});

/* 👇 default-экспорт для случаев React.lazy */
export default GroupLeadersCard;
