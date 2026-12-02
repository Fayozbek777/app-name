import { motion, useReducedMotion } from "framer-motion";
import { safeArray } from "../../../utils/safe-array";
import { WeeklyActivity } from "../types/dashboard.types";

const EASE = [0.22, 1, 0.36, 1] as const;

function formatTotalHours(hours: number): string {
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h && m) return `${h} soat ${m} daqiqa`;
  if (h) return `${h} soat`;
  return `${m} daqiqa`;
}

export function WeeklyActivityChart({ data }: { data?: WeeklyActivity[] }) {
  const items = safeArray(data);
  const reduce = useReducedMotion();
  if (!items.length) return null;

  const maxHours = Math.max(...items.map((d) => d.hours), 1);
  const totalHours = items.reduce((sum, d) => sum + d.hours, 0);

  return (
    <div
      className="bg-[var(--card)] text-[var(--card-foreground)]
                    border border-[var(--border)] rounded-2xl p-4"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          <h3 className="font-heading font-extrabold text-[var(--foreground)] text-[16px]">
            Haftalik faollik
          </h3>
          <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5">
            Jami o&apos;qish vaqti
          </p>
        </div>
        <span
          className="shrink-0 rounded-full px-2.5 py-1
                         bg-[var(--primary-soft)] text-[var(--primary)]
                         text-[11px] font-bold tabular-nums"
        >
          {formatTotalHours(totalHours)}
        </span>
      </div>

      <div className="flex items-end justify-between gap-1.5 h-[120px]">
        {items.map((item, i) => {
          const heightPercent = Math.max((item.hours / maxHours) * 100, 4);
          return (
            <div
              key={item.day}
              className="flex flex-col items-center gap-1.5 flex-1 min-w-0 justify-end h-full"
            >
              <div className="w-full max-w-[28px] h-full flex items-end">
                <motion.div
                  className={
                    item.isToday
                      ? "w-full rounded-sm bg-[var(--primary)]"
                      : "w-full rounded-sm bg-[var(--primary-soft)]"
                  }
                  style={{
                    height: `${heightPercent}%`,
                    transformOrigin: "bottom",
                  }}
                  initial={reduce ? false : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.04 * i }}
                />
              </div>
              <span
                className={
                  item.isToday
                    ? "text-[10px] font-semibold text-[var(--primary)]"
                    : "text-[10px] text-[var(--muted-foreground)]"
                }
              >
                {item.day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
