import { Navigate, Outlet } from "react-router-dom";

export function ProtectedRoute() {
  // トークン取得
  const token = localStorage.getItem("access_token");

  // トークンが無い場合、履歴を残さずに強制リダイレクト
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
