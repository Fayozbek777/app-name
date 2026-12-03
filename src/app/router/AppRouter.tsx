import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "../../pages/auth/AuthPage";
import { DashboardLayout } from "../layouts/DashboardLayout";
import NotFound from "../../features/dashboard/NotFound";
import NotASd from "../../features/dashboard/NotASd";

// Хелпер: берёт default, если он есть, иначе — named export по имени.
// Если модуль не отдал ни то, ни другое — падает осмысленной ошибкой
// вместо загадочного "Lazy element type must resolve to a class or function".
function lazyPage(factory: () => Promise<Record<string, any>>, named: string) {
  return lazy(() =>
    factory().then((m) => {
      const comp = (m as any).default ?? (m as any)[named];
      if (!comp) {
        throw new Error(
          `[lazy] Module does not export "${named}" nor a default component. ` +
            `Check the path and the export in the source file.`,
        );
      }
      return { default: comp };
    }),
  );
}

const DashboardPage = lazyPage(
  () => import("../../pages/dashboard/DashboardPage"),
  "DashboardPage",
);

export function AppRouter() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center bg-[var(--background)]">
          <div className="h-8 w-8 rounded-full border-2 border-[#00B533] border-t-transparent animate-spin" />
        </div>
      }
    >
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/lessons" element={<NotFound />} />
          <Route path="/practice" element={<NotFound />} />
          <Route path="/grades" element={<NotFound />} />
          <Route path="/extra-lessons" element={<NotFound />} />
          <Route path="/coins" element={<NotFound />} />
          <Route path="/rating" element={<NotFound />} />
          <Route path="/library" element={<NotFound />} />
          <Route path="/events" element={<NotFound />} />
          <Route path="/settings" element={<NotFound />} />
          <Route path="/dnx" element={<NotASd />} />
        </Route>
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </Suspense>
  );
}
