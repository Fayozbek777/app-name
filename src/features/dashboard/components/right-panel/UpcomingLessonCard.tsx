import { memo } from "react";
import { CalendarClock, CheckCircle2 } from "lucide-react";
import { UpcomingLesson } from "../../types/dashboard.types";

export const UpcomingLessonCard = memo(function UpcomingLessonCard({
  lesson,
}: {
  lesson: UpcomingLesson;
}) {
  return (
    <div
      className="relative bg-[var(--card)] text-[var(--card-foreground)]
                 border border-[var(--border)] rounded-2xl p-4"
    >
      <span
        className="inline-flex items-center gap-1.5
                   text-[10px] font-bold uppercase tracking-widest
                   text-[var(--success)] bg-[var(--success)]/12
                   px-2 py-1 rounded-full"
      >
        <CheckCircle2 className="size-3" aria-hidden="true" />
        TASDIQLANDI
      </span>

      <h3
        className="font-heading font-extrabold text-[var(--foreground)]
                   mt-2.5 mb-3 leading-tight line-clamp-2 text-[16px]"
      >
        {lesson.title}
      </h3>

      <div className="flex items-center gap-2.5 mb-3 min-w-0">
        <div
          className="rounded-full overflow-hidden shrink-0 bg-[var(--muted)]"
          style={{ width: 40, height: 40 }}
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
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[var(--foreground)] leading-tight truncate">
            {lesson.teacherName}
          </p>
          <p className="flex items-center gap-1 text-[11px] text-[var(--muted-foreground)] truncate mt-0.5">
            <CalendarClock className="size-3 shrink-0" aria-hidden="true" />
            {lesson.dateText}
          </p>
        </div>
      </div>

      <button
        type="button"
        className="w-full py-2 rounded-lg
                   bg-[var(--primary)] hover:bg-[var(--primary-hover)]
                   text-[var(--primary-foreground)]
                   font-semibold text-[13px]
                   transition-colors cursor-pointer"
      >
        Darsga yozilish
      </button>
    </div>
  );
});
