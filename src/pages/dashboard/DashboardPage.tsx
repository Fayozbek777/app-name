import { lazy, Suspense, type ComponentType } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

// Критичные компоненты первого экрана (импортируем напрямую, без index.ts)
import { StudentWelcomeHeader } from "../../features/dashboard/components/StudentWelcomeHeader";
import { StatsAndRatingCard } from "../../features/dashboard/components/StatsAndRatingCard";
import { ActiveHomeworkCard } from "../../features/dashboard/components/ActiveHomeworkCard";
import { UpcomingLessonCard } from "../../features/dashboard/components/right-panel/UpcomingLessonCard";
import { GroupLeadersCard } from "../../features/dashboard/components/right-panel/GroupLeadersCard";
import { useDashboardData } from "../../features/dashboard/models/dashboard.queries";

/**
 * Ленивая загрузка модуля, который экспортирует либо `default`,
 * либо named-компонент с именем `named`.
 *
 * Возвращает `LazyExoticComponent<ComponentType<P>>` — TS сохраняет пропсы,
 * поэтому `<LibrarySection items={...} />` проходит проверку типов.
 */
function lazyWithFallback<P extends object>(
  factory: () => Promise<Record<string, unknown>>,
  named: string,
) {
  return lazy(async () => {
    const m = await factory();
    const comp =
      (m.default as ComponentType<P> | undefined) ??
      (m[named] as ComponentType<P> | undefined);

    if (!comp) {
      throw new Error(
        `[lazy] Module does not export "${named}" nor a default component`,
      );
    }
    return { default: comp };
  });
}

// Тяжелые компоненты ниже сгиба — грузим отдельными чанками.
// Пропсы явно указываем в generic, чтобы TS знал их на стороне JSX.
const LibrarySection = lazyWithFallback<{
  items: import("../../features/dashboard/types/dashboard.types").LibraryItem[];
}>(
  () => import("../../features/dashboard/components/LibrarySection"),
  "LibrarySection",
);

const ServicesCarousel = lazyWithFallback<{
  services: import("../../features/dashboard/types/dashboard.types").ServiceItem[];
}>(
  () => import("../../features/dashboard/components/ServicesCarousel"),
  "ServicesCarousel",
);

const WeeklyActivityChart = lazyWithFallback<{
  data: import("../../features/dashboard/types/dashboard.types").WeeklyActivity[];
}>(
  () => import("../../features/dashboard/components/WeeklyActivityChart"),
  "WeeklyActivityChart",
);

const MiniGamesList = lazyWithFallback<{
  games?: import("../../features/dashboard/types/dashboard.types").MiniGame[];
  maxHeight?: string;
}>(
  () => import("../../features/dashboard/components/right-panel/MiniGamesList"),
  "MiniGamesList",
);

function SkeletonBlock({ className }: { className: string }) {
  return (
    <div
      className={`rounded-3xl bg-[var(--muted)] animate-pulse ${className}`}
      aria-hidden="true"
    />
  );
}

function DashboardSkeleton() {
  return (
    <div className="w-full max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4 lg:gap-6 items-start">
        {/* Левая колонка */}
        <div className="flex flex-col gap-4 lg:gap-6 min-w-0">
          <SkeletonBlock className="h-[6.5rem]" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            <SkeletonBlock className="h-[11rem]" />
            <SkeletonBlock className="h-[11rem]" />
          </div>
          <SkeletonBlock className="h-[13rem]" />
          <SkeletonBlock className="h-[12rem]" />
          <SkeletonBlock className="h-[16rem]" />
        </div>

        {/* Правая колонка */}
        <div className="flex flex-col gap-4 lg:gap-6 min-w-0">
          <SkeletonBlock className="h-[10.5rem]" />
          <SkeletonBlock className="h-[16rem]" />
          <SkeletonBlock className="h-[9rem]" />
          <SkeletonBlock className="h-[14rem]" />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { data, isLoading, isError, refetch } = useDashboardData();

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (isError || !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-6">
        <div className="grid place-items-center size-16 rounded-full mb-4 bg-[var(--destructive)]/10 text-[var(--destructive)]">
          <AlertCircle className="size-8" />
        </div>
        <h2 className="font-heading font-extrabold text-[var(--foreground)] mb-2 text-[20px]">
          Ma'lumot yuklanmadi
        </h2>
        <button
          type="button"
          onClick={() => refetch?.()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold mt-4 cursor-pointer"
        >
          <RefreshCw className="size-4" /> Qayta urinish
        </button>
      </div>
    );
  }

  const {
    student,
    stats,
    homework,
    upcomingLesson,
    groupLeaders,
    miniGames,
    weeklyActivity,
    library,
    services,
  } = data;

  return (
    <div className="w-full max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4 lg:gap-6 items-start">
        {/* ================= ЛЕВАЯ КОЛОНКА ================= */}
        <div className="flex flex-col gap-4 lg:gap-6 min-w-0">
          {student && <StudentWelcomeHeader student={student} />}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {stats && <StatsAndRatingCard stats={stats} />}
            {homework && <ActiveHomeworkCard homework={homework} />}
          </div>

          {library && (
            <div>
              <Suspense fallback={<SkeletonBlock className="h-[13rem]" />}>
                <LibrarySection items={library} />
              </Suspense>
            </div>
          )}

          {services && (
            <div>
              <Suspense fallback={<SkeletonBlock className="h-[12rem]" />}>
                <ServicesCarousel services={services} />
              </Suspense>
            </div>
          )}

          {weeklyActivity && (
            <div>
              <Suspense fallback={<SkeletonBlock className="h-[16rem]" />}>
                <WeeklyActivityChart data={weeklyActivity} />
              </Suspense>
            </div>
          )}
        </div>

        {/* ================= ПРАВАЯ КОЛОНКА ================= */}
        <div className="flex flex-col gap-4 lg:gap-6 min-w-0 lg:sticky lg:top-0">
          {upcomingLesson && <UpcomingLessonCard lesson={upcomingLesson} />}
          <GroupLeadersCard leaders={groupLeaders} />
          <Suspense fallback={<SkeletonBlock className="h-[14rem]" />}>
            <MiniGamesList games={miniGames} maxHeight="none" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
