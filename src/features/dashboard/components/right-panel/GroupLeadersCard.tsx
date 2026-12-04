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
      aria-label={`${index + 1}-o'rin: ${leader.name} — ${leader.points} ball`}
      className="group/row relative isolate overflow-hidden
                 flex items-center gap-2.5
                 rounded-xl
                 px-[clamp(0.4rem,0.3vw+0.3rem,0.6rem)]
                 py-[clamp(0.3rem,0.2vw+0.25rem,0.45rem)]
                 transition-colors duration-300"
    >
      {/* Медальон */}
      <span
        aria-hidden
        className={[
          "relative shrink-0 inline-grid place-items-center",
          "size-[clamp(1.5rem,0.9vw+1rem,1.85rem)]",
          "rounded-full",
          "text-[0.65rem] font-bold tabular-nums",
          index === 0
            ? "bg-[var(--pdp-medal-1-bg)] text-[var(--pdp-medal-1-fg)]"
            : index === 1
              ? "bg-[var(--pdp-medal-2-bg)] text-[var(--pdp-medal-2-fg)]"
              : index === 2
                ? "bg-[var(--pdp-medal-3-bg)] text-[var(--pdp-medal-3-fg)]"
                : "bg-[var(--pdp-medal-rest-bg)] text-[var(--pdp-medal-rest-fg)]",
        ].join(" ")}
      >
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

        {/* Пульс-ring только для 1-го места — тёмное золото */}
        {index === 0 && !reduce && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full
                       ring-2 ring-[var(--pdp-medal-1-bg)] opacity-40
                       animate-[pdp-leader-ring_3s_ease-out_infinite]"
          />
        )}
      </span>

      {/* Имя */}
      <span className="min-w-0 flex-1 text-[clamp(0.72rem,0.4vw+0.6rem,0.85rem)] font-semibold text-[var(--pdp-lib-fg)] truncate">
        {leader.name}
      </span>

      {/* Очки */}
      <span
        className={[
          "shrink-0 tabular-nums text-right",
          "text-[clamp(0.68rem,0.4vw+0.55rem,0.8rem)]",
          "min-w-[3ch]",
          isTop3
            ? "font-bold text-[var(--pdp-lib-fg)]"
            : "font-semibold text-[var(--pdp-lib-fg-muted)]",
        ].join(" ")}
      >
        <span ref={pointsRef}>0</span>
        {isTop3 && (
          <Trophy
            className="inline-block ml-1 size-3 text-[var(--pdp-stat-coin)] align-[-1px]"
            aria-hidden
          />
        )}
      </span>
    </motion.li>
  );
}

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
      className="relative isolate overflow-hidden
                 bg-[var(--pdp-card-bg)] text-[var(--pdp-lib-fg)]
                 border border-[var(--pdp-card-border)] rounded-2xl
                 p-[clamp(0.8rem,0.6vw+0.5rem,1.05rem)]
                 transition-[border-color,box-shadow] duration-300
                 hover:border-[var(--pdp-card-hover-br)]
                 hover:shadow-[var(--pdp-card-hover-sh)]"
    >
      {/* Заголовок + счётчик */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3
          id="group-leaders-heading"
          className="font-heading font-extrabold text-[var(--pdp-lib-fg)]
                     text-[clamp(0.88rem,0.5vw+0.72rem,1.02rem)] tracking-tight"
        >
          Guruh yetakchilari
        </h3>
        <span
          className="text-[0.66rem] tabular-nums
                     text-[var(--pdp-lib-accent-fg)]
                     bg-[var(--pdp-lib-accent-soft)]
                     ring-1 ring-inset ring-[var(--pdp-card-border)]
                     px-2 py-[0.15rem] rounded-full
                     font-semibold whitespace-nowrap"
        >
          {items.length} ta
        </span>
      </div>

    <ol className="space-y-[clamp(6px,0.5vw,10px)] text-black  ">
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

export default GroupLeadersCard;
