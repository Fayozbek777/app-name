import { Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "../../pages/auth/AuthPage";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route path="*" element={<Navigate to="/auth" replace />} />
    </Routes>
  );
}
