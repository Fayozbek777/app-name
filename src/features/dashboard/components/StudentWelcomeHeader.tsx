import { memo } from "react";
import { CheckCircle2 } from "lucide-react";
import { StudentProfile } from "../types/dashboard.types";

interface StudentWelcomeHeaderProps {
  student: StudentProfile;
}

export const StudentWelcomeHeader = memo(function StudentWelcomeHeader({
  student,
}: StudentWelcomeHeaderProps) {
  return (
    <section
      className="relative w-full rounded-2xl border border-[var(--border)]
                 bg-[var(--card)] px-4 py-4 sm:px-5 sm:py-5
                 overflow-hidden"
    >
      <div className="relative flex items-center gap-3 sm:gap-4">
        {/* Аватар: фикс размеров, нет shift */}
        <div className="relative shrink-0">
          <div
            className="relative rounded-full overflow-hidden border-2 border-[var(--card)] bg-[var(--muted)]"
            style={{ width: 64, height: 64 }}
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
          </div>
        </div>

        {/* Текст (LCP-элемент) */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <h2
              className="font-heading font-extrabold leading-tight
                         text-[20px] text-[var(--foreground)] truncate"
            >
              {student.name}
            </h2>
            <CheckCircle2
              className="size-4 shrink-0 text-[var(--primary)]"
              aria-label="Верифицирован"
              role="img"
            />
          </div>
          <p className="mt-0.5 text-[12px] text-[var(--muted-foreground)] truncate">
            {student.role}
          </p>
        </div>
      </div>
    </section>
  );
});
