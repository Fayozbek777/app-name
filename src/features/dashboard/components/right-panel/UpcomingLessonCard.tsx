import { memo, type PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { CalendarClock, CheckCircle2 } from "lucide-react";
import { UpcomingLesson } from "../../types/dashboard.types";

const EASE = [0.22, 1, 0.36, 1] as const;

export const UpcomingLessonCard = memo(function UpcomingLessonCard({
  lesson,
}: {
  lesson: UpcomingLesson;
}) {
  const reduce = useReducedMotion() ?? false;

  /* Spotlight + лёгкий наклон */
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
      initial={reduce ? false : { opacity: 0, y: 26, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      whileHover={reduce ? undefined : { y: -4 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="relative overflow-hidden group
                 bg-[var(--card)] text-[var(--card-foreground)]
                 border border-[var(--border)] rounded-2xl p-4 sm:p-5
                 hover:border-[var(--primary)]/50
                 hover:shadow-[0_14px_32px_-14px_color-mix(in_srgb,var(--primary)_40%,transparent)]
                 transition-[border-color,box-shadow] duration-300"
    >
      {/* Фоновое пятно */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full blur-2xl bg-[var(--primary)]/10"
          animate={{ x: [0, -30, 0], y: [0, 28, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Spotlight */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlight }}
      />

      {/* Блик */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12
                   bg-gradient-to-r from-transparent via-[var(--primary)]/10 to-transparent
                   -translate-x-full group-hover:translate-x-[320%]
                   transition-transform duration-[900ms] ease-out"
      />

      <div className="relative z-10">
        <span
          className="inline-flex items-center gap-1.5
                     text-[10px] font-bold uppercase tracking-widest
                     text-[var(--success)] bg-[var(--success)]/12
                     px-2 py-1 rounded-full"
        >
          <span className="relative grid place-items-center">
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute size-3 rounded-full bg-[var(--success)]"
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
          className="font-heading font-extrabold text-[var(--foreground)]
                     mt-2.5 mb-3 sm:mb-4 leading-tight line-clamp-2
                     text-[16px] sm:text-[18px] lg:text-xl"
        >
          {lesson.title}
        </h3>

        <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4 min-w-0">
          {/* Аватар с вращающимся кольцом */}
          <div className="relative shrink-0 size-12 sm:size-14 grid place-items-center">
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full opacity-70 group-hover:opacity-100 transition-opacity"
                style={{
                  background:
                    "conic-gradient(from 0deg, var(--primary), transparent 55%, var(--primary))",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
            )}
            <div
              className="relative rounded-full overflow-hidden bg-[var(--muted)]
                         border-2 border-[var(--card)] size-10 sm:size-12"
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
            <p className="text-[13px] sm:text-sm font-semibold text-[var(--foreground)] leading-tight truncate">
              {lesson.teacherName}
            </p>
            <p className="flex items-center gap-1 text-[11px] sm:text-xs text-[var(--muted-foreground)] truncate mt-0.5">
              <CalendarClock
                className="size-3 shrink-0 transition-transform duration-300 group-hover:rotate-12 group-hover:text-[var(--primary)]"
                aria-hidden="true"
              />
              {lesson.dateText}
            </p>
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={reduce ? undefined : { scale: 1.02 }}
          whileTap={reduce ? undefined : { scale: 0.97 }}
          className="relative overflow-hidden group/btn w-full py-2 sm:py-2.5 rounded-lg
                     bg-[var(--primary)] hover:bg-[var(--primary-hover)]
                     text-[var(--primary-foreground)]
                     font-semibold text-[13px] sm:text-sm
                     transition-colors cursor-pointer
                     focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12
                       bg-gradient-to-r from-transparent via-white/25 to-transparent
                       -translate-x-full group-hover/btn:translate-x-[320%]
                       transition-transform duration-700 ease-out"
          />
          <span className="relative">Darsga yozilish</span>
        </motion.button>
      </div>
    </motion.div>
  );
});
