import {
  memo,
  useMemo,
  type MemoExoticComponent,
  type ReactElement,
} from "react";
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

function shortDay(label: string): string {
  const lower = label.toLowerCase();
  const map: Record<string, string> = {
    dushanba: "Du",
    seshanba: "Se",
    chorshanba: "Cho",
    payshanba: "Pay",
    juma: "Ju",
    shanba: "Sha",
    yakshanba: "Yak",
    monday: "Mo",
    tuesday: "Tu",
    wednesday: "We",
    thursday: "Th",
    friday: "Fr",
    saturday: "Sa",
    sunday: "Su",
    пн: "Пн",
    вт: "Вт",
    ср: "Ср",
    чт: "Чт",
    пт: "Пт",
    сб: "Сб",
    вс: "Вс",
  };
  return map[lower] ?? label.slice(0, 3);
}

export interface WeeklyActivityChartProps {
  data?: WeeklyActivity[];
}

function WeeklyActivityChartBase({ data }: WeeklyActivityChartProps) {
  const items = safeArray(data);
  const reduce = useReducedMotion() ?? false;

  const { maxHours, totalHours, bestIndex } = useMemo(() => {
    if (!items.length) return { maxHours: 1, totalHours: 0, bestIndex: -1 };
    let maxH = 1,
      sum = 0,
      best = -1,
      bestH = -1;
    for (let i = 0; i < items.length; i++) {
      const h = items[i].hours;
      sum += h;
      if (h > maxH) maxH = h;
      if (h > bestH) {
        bestH = h;
        best = i;
      }
    }
    return { maxHours: maxH, totalHours: sum, bestIndex: best };
  }, [items]);

  if (!items.length) return null;

  const ariaLabel =
    `Haftalik faollik: jami ${formatTotalHours(totalHours)}. ` +
    (bestIndex >= 0
      ? `Eng faol kun — ${items[bestIndex].day} (${formatTotalHours(items[bestIndex].hours)}).`
      : "");

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      role="img"
      aria-label={ariaLabel}
      className="group/surface relative isolate overflow-hidden
                 bg-[var(--pdp-card-bg)]
                 text-[var(--pdp-lib-fg)]
                 border border-[var(--pdp-card-border)] rounded-2xl
                 p-[clamp(0.75rem,0.6vw+0.5rem,1.1rem)]
                 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]
                 transition-[border-color,box-shadow] duration-300
                 hover:border-[var(--pdp-card-hover-br)]
                 hover:shadow-[var(--pdp-card-hover-sh)]"
    >
      <span
        aria-hidden
        className="pdp-live-glow absolute inset-0 -z-10 opacity-40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px
                   bg-[linear-gradient(90deg,transparent,var(--pdp-lib-accent-fg),transparent)]
                   opacity-40"
      />
      <span aria-hidden className="pdp-spark" />

      {/* Заголовок + бейдж */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <h3
            className="font-heading font-extrabold text-[var(--pdp-lib-fg)]
                         text-[clamp(0.9rem,0.5vw+0.75rem,1.05rem)] tracking-tight"
          >
            Haftalik faollik
          </h3>
          <p className="text-[0.68rem] uppercase tracking-[0.06em] text-[var(--pdp-lib-fg-muted)] mt-0.5">
            Jami o&apos;qish vaqti
          </p>
        </div>
        <motion.span
          key={totalHours}
          initial={reduce ? false : { opacity: 0, scale: 0.9, y: -2 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="shrink-0 rounded-full px-[clamp(0.5rem,0.3vw+0.4rem,0.7rem)] py-[0.2rem]
                     bg-[var(--pdp-lib-accent-soft)]
                     ring-1 ring-inset ring-[var(--pdp-card-border)]
                     text-[var(--pdp-lib-accent-fg)]
                     text-[0.66rem] font-bold tabular-nums whitespace-nowrap"
        >
          {formatTotalHours(totalHours)}
        </motion.span>
      </div>

      {/* График */}
      <div
        className="relative flex items-end justify-between h-[clamp(100px,18vh,150px)]"
        style={{ gap: "clamp(3px, 0.4vw, 6px)" }}
      >
        {/* Фон-грид */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex flex-col justify-between"
        >
          {[0, 1, 2, 3].map((k) => (
            <span
              key={k}
              className="h-px w-full bg-[var(--pdp-card-border)] opacity-40"
            />
          ))}
        </div>

        {items.map((item, i) => {
          const heightPercent = Math.max((item.hours / maxHours) * 100, 4);
          const isToday = !!item.isToday;
          const isBest = i === bestIndex;

          return (
            <div
              key={item.day}
              className="relative flex flex-col items-center gap-1.5 flex-1 min-w-0 justify-end h-full group/bar"
            >
              {/* Тултип (по hover — информирующий, без «прыжка») */}
              <span
                role="tooltip"
                className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2
                           translate-y-1 opacity-0
                           group-hover/bar:opacity-100 group-hover/bar:translate-y-0
                           group-focus-within/bar:opacity-100 group-focus-within/bar:translate-y-0
                           transition-[opacity,transform] duration-200
                           hidden [@media(hover:hover)]:inline-flex
                           rounded-md px-1.5 py-0.5 text-[0.6rem] font-semibold
                           bg-[var(--pdp-lib-fg)] text-[var(--pdp-card-bg)]
                           whitespace-nowrap tabular-nums
                           shadow-[0_6px_14px_-8px_rgba(0,0,0,0.5)] z-10"
              >
                {formatTotalHours(item.hours)}
              </span>

              {/* Бар */}
              <div className="relative w-full h-full flex items-end">
                {/* Ореол «сегодня» — тёмно-зелёный */}
                {isToday && !reduce && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0
                               h-full rounded-t-[6px]
                               bg-[var(--pdp-lib-accent)] opacity-[0.35] blur-md
                               animate-[pdp-bar-breathe_3.2s_ease-in-out_infinite]"
                  />
                )}

                <motion.div
                  tabIndex={0}
                  aria-label={`${item.day}: ${formatTotalHours(item.hours)}`}
                  className={[
                    "relative w-full rounded-t-[6px] origin-bottom",
                    "transition-[box-shadow] duration-300",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pdp-lib-accent-fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pdp-card-bg)]",
                    // 🎨 Тёмно-зелёные градиенты (light/dark)
                    isToday
                      ? // «Сегодня» — чуть ярче, но всё в тёмно-зелёной гамме
                        "bg-[linear-gradient(180deg,var(--pdp-bar-today-from)_0%,var(--pdp-bar-today-to)_100%)] shadow-[0_8px_18px_-10px_rgba(0,60,30,0.45)]"
                      : // Остальные — приглушённый тёмно-зелёный
                        "bg-[linear-gradient(180deg,var(--pdp-bar-from)_0%,var(--pdp-bar-to)_100%)]",
                  ].join(" ")}
                  style={{ height: `${heightPercent}%` }}
                  initial={reduce ? false : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    scaleY: { duration: 0.55, ease: EASE, delay: 0.055 * i },
                  }}
                >
                  {isToday && !reduce && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-1 top-0 h-1 rounded-t-[6px]
                                 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)]
                                 opacity-50"
                    />
                  )}
                  {isBest && !isToday && (
                    <span
                      aria-hidden
                      className="absolute -top-1.5 left-1/2 -translate-x-1/2
                                 size-1.5 rounded-full bg-[var(--pdp-lib-accent-fg)]
                                 shadow-[0_0_0_2px_var(--pdp-card-bg),0_0_8px_var(--pdp-lib-accent-fg)]"
                    />
                  )}
                </motion.div>
              </div>

              {/* Подпись дня */}
              <span
                className={[
                  "tabular-nums transition-colors duration-200",
                  isToday
                    ? "text-[0.66rem] font-semibold text-[var(--pdp-lib-accent-fg)]"
                    : "text-[0.62rem] text-[var(--pdp-lib-fg-muted)]",
                ].join(" ")}
                aria-hidden
              >
                {shortDay(item.day)}
              </span>
              <span className="sr-only">{item.day}</span>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}

export const WeeklyActivityChart: MemoExoticComponent<
  (props: WeeklyActivityChartProps) => ReactElement | null
> = memo(WeeklyActivityChartBase);

export default WeeklyActivityChart;
