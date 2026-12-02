import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "../../pages/auth/AuthPage";
import { DashboardLayout } from "../layouts/DashboardLayout";
import NotFound from "../../features/dashboard/NotFound";
import NotASd from "../../features/dashboard/NotASd";

const DashboardPage = lazy(() => import("../../pages/dashboard/DashboardPage"));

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
