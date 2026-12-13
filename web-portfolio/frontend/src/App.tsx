import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { ProtectedRoute } from "./components/ProtectedRoute";
/*import { useEffect } from "react";*/

import "./app.css";

function App() {
  /*useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Googleアプリなどのページ読み込み直後に検索バーが引っ込むアニメーションの対策のため、二段階でスクロール設定を実行
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 300);

    return () => clearTimeout(timer);
  }, []);*/

  return (
    <BrowserRouter>
      <main className="main-setting">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/notfound" element={<NotFound />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
