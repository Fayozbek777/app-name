import { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { StudentProfile } from "../types/dashboard.types";

const EASE = [0.22, 1, 0.36, 1] as const;

interface StudentWelcomeHeaderProps {
  student: StudentProfile;
}

export const StudentWelcomeHeader = memo(function StudentWelcomeHeader({
  student,
}: StudentWelcomeHeaderProps) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.section
      initial={reduce ? false : { y: 16, scale: 0.98 }}
      animate={{ y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="relative group w-full rounded-2xl border border-[var(--border)]
                 bg-[var(--card)] px-4 py-4 sm:px-5 sm:py-5 lg:px-6 lg:py-6
                 overflow-hidden
                 hover:border-[var(--primary)]/50
                 hover:shadow-[0_14px_32px_-14px_color-mix(in_srgb,var(--primary)_40%,transparent)]
                 transition-[border-color,box-shadow] duration-300"
    >
      {/* Живой фон: два мягких пятна цвета primary */}
      {!reduce && (
        <>
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-10 size-44 rounded-full blur-3xl bg-[var(--primary)]/10"
            animate={{ x: [0, -40, 0], y: [0, 26, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-1/3 size-40 rounded-full blur-3xl bg-[var(--primary)]/8"
            animate={{ x: [0, 50, 0], y: [0, -18, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      {/* Блик при наведении */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12
                   bg-gradient-to-r from-transparent via-[var(--primary)]/10 to-transparent
                   -translate-x-full group-hover:translate-x-[320%]
                   transition-transform duration-[900ms] ease-out"
      />

      <div className="relative flex items-center gap-3 sm:gap-4">
        {/* Аватар: фикс размеров (нет layout shift) + вращающееся кольцо */}
        <div className="relative shrink-0 size-[72px] sm:size-[80px] grid place-items-center">
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full opacity-80 group-hover:opacity-100 transition-opacity"
              style={{
                background:
                  "conic-gradient(from 0deg, var(--primary), transparent 55%, var(--primary))",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            />
          )}
          {reduce && (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-[var(--primary)]/40"
            />
          )}
          <motion.div
            className="relative rounded-full overflow-hidden border-[3px] border-[var(--card)] bg-[var(--muted)]
                       size-16 sm:size-[72px]"
            whileHover={reduce ? undefined : { scale: 1.06 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(student.name)}`}
              alt={`Аватар ${student.name}`}
              width={64}
              height={64}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="size-full object-cover"
            />
          </motion.div>
        </div>

        {/* Текст (LCP-элемент): без opacity:0 на старте, только лёгкий сдвиг */}
        <motion.div
          className="min-w-0 flex-1"
          initial={reduce ? false : { x: -12 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <h2
              className="font-heading font-extrabold leading-tight
                         text-[20px] sm:text-[22px] lg:text-2xl text-[var(--foreground)] truncate"
            >
              {student.name}
            </h2>
            <motion.span
              className="inline-grid shrink-0"
              initial={reduce ? false : { scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 14,
                delay: 0.5,
              }}
            >
              <motion.span
                className="inline-grid"
                animate={
                  reduce
                    ? undefined
                    : { rotate: [0, 14, -10, 0], scale: [1, 1.15, 1] }
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  repeatDelay: 3.5,
                  ease: "easeInOut",
                }}
              >
                <CheckCircle2
                  className="size-4 sm:size-5 text-[var(--primary)]"
                  aria-label="Верифицирован"
                  role="img"
                />
              </motion.span>
            </motion.span>
          </div>
          <p className="mt-0.5 text-[12px] sm:text-[13px] text-[var(--muted-foreground)] truncate">
            {student.role}
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
});
