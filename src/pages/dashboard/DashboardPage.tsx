import { lazy, Suspense } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

// Критичные компоненты первого экрана (импортируем напрямую, без index.ts)
import { StudentWelcomeHeader } from "../../features/dashboard/components/StudentWelcomeHeader";
import { StatsAndRatingCard } from "../../features/dashboard/components/StatsAndRatingCard";
import { ActiveHomeworkCard } from "../../features/dashboard/components/ActiveHomeworkCard";
import { UpcomingLessonCard } from "../../features/dashboard/components/right-panel/UpcomingLessonCard";
import { GroupLeadersCard } from "../../features/dashboard/components/right-panel/GroupLeadersCard";
import { CoinsProgressCard } from "../../features/dashboard/components/right-panel/CoinsProgressCard";
import { useDashboardData } from "../../features/dashboard/models/dashboard.queries";

// Тяжелые компоненты ниже сгиба — грузим отдельными чанками
const LibrarySection = lazy(() =>
  import("../../features/dashboard/components/LibrarySection").then((m) => ({
    default: m.LibrarySection,
  })),
);
const ServicesCarousel = lazy(() =>
  import("../../features/dashboard/components/ServicesCarousel").then((m) => ({
    default: m.ServicesCarousel,
  })),
);
const WeeklyActivityChart = lazy(() =>
  import("../../features/dashboard/components/WeeklyActivityChart").then(
    (m) => ({
      default: m.WeeklyActivityChart,
    }),
  ),
);
const MiniGamesList = lazy(() =>
  import("../../features/dashboard/components/right-panel/MiniGamesList").then(
    (m) => ({
      default: m.MiniGamesList,
    }),
  ),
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
    coinProgress,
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
        {/* ================= ПРАВАЯ КОЛОНКА ================= */}
        <div className="flex flex-col gap-4 lg:gap-6 min-w-0 lg:sticky lg:top-0">
          {upcomingLesson && <UpcomingLessonCard lesson={upcomingLesson} />}
          <GroupLeadersCard leaders={groupLeaders} />
          {coinProgress && <CoinsProgressCard coinData={coinProgress} />}
          <Suspense fallback={<SkeletonBlock className="h-[14rem]" />}>
            <MiniGamesList games={miniGames} maxHeight="none" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
