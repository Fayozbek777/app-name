import { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarClock, CheckCircle2 } from "lucide-react";
import { UpcomingLesson } from "../../types/dashboard.types";

const EASE = [0.22, 1, 0.36, 1] as const;

export const UpcomingLessonCard = memo(function UpcomingLessonCard({
  lesson,
}: {
  lesson: UpcomingLesson;
}) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 26, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="relative overflow-hidden
                 bg-[var(--pdp-card-bg)] text-[var(--pdp-lib-fg)]
                 border border-[var(--pdp-card-border)] rounded-2xl p-4 sm:p-5
                 hover:border-[var(--pdp-card-hover-br)]
                 hover:shadow-[var(--pdp-card-hover-sh)]
                 transition-[border-color,box-shadow] duration-300"
    >
      {/* Фоновое пятно — тёмно-зелёное */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full blur-2xl bg-[var(--pdp-lib-accent)] opacity-60"
          animate={{ x: [0, -30, 0], y: [0, 28, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="relative z-10">
        {/* Бейдж «TASDIQLANDI» — тёмно-зелёный */}
        <span
          className="inline-flex items-center gap-1.5
                     text-[10px] font-bold uppercase tracking-widest
                     text-[var(--pdp-lib-accent-fg)]
                     bg-[var(--pdp-lib-accent-soft)]
                     px-2 py-1 rounded-full"
        >
          <span className="relative grid place-items-center">
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute size-3 rounded-full bg-[var(--pdp-lib-accent)]"
                animate={{ scale: [1, 2.2], opacity: [0.45, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            )}
            <CheckCircle2 className="relative size-3" aria-hidden="true" />
          </span>
          TASDIQLANDI
        </span>

        <h3
          className="font-heading font-extrabold text-[var(--pdp-lib-fg)]
                     mt-2.5 mb-3 sm:mb-4 leading-tight line-clamp-2
                     text-[16px] sm:text-[18px] lg:text-xl"
        >
          {lesson.title}
        </h3>

        <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4 min-w-0">
          {/* Аватар с вращающимся кольцом — тёмно-зелёное */}
          <div className="relative shrink-0 size-12 sm:size-14 grid place-items-center">
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full opacity-70"
                style={{
                  background:
                    "conic-gradient(from 0deg, var(--pdp-lib-accent-fg), transparent 55%, var(--pdp-lib-accent-fg))",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
            )}
            <div
              className="relative rounded-full overflow-hidden bg-[var(--pdp-bg-elevated)]
                         border-2 border-[var(--pdp-card-bg)] size-10 sm:size-12"
            >
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
                  lesson.teacherName,
                )}`}
                alt={`O'qituvchi: ${lesson.teacherName}`}
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="size-full object-cover"
              />
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-[13px] sm:text-sm font-semibold text-[var(--pdp-lib-fg)] leading-tight truncate">
              {lesson.teacherName}
            </p>
            <p className="flex items-center gap-1 text-[11px] sm:text-xs text-[var(--pdp-lib-fg-muted)] truncate mt-0.5">
              <CalendarClock className="size-3 shrink-0" aria-hidden="true" />
              {lesson.dateText}
            </p>
          </div>
        </div>

        {/* CTA — тёмно-зелёная */}
        <motion.button
          type="button"
          className="relative overflow-hidden group/btn w-full py-2 sm:py-2.5 rounded-lg
                     bg-[var(--pdp-lib-accent-soft)]
                     text-[var(--pdp-lib-accent-fg)]
                     hover:brightness-110
                     font-semibold text-[13px] sm:text-sm
                     transition-[filter] cursor-pointer
                     focus-visible:outline-2 focus-visible:outline-offset-2
                     focus-visible:outline-[var(--pdp-lib-accent-fg)]"
        >
          <span className="relative">Darsga yozilish</span>
        </motion.button>
      </div>
    </motion.div>
  );
});
