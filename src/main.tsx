import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { useThemeStore } from "./store/theme/useThemeStore";
import "./shared/config/i18n/i18n";
import { BrowserRouter } from "react-router-dom";
import { QueryProvider } from "./app/providers/QueryProvider";

// SONNER O'RNIGA O'ZIMIZNING TOASTER
import { Toaster } from "./shared/ui/Toast";

useThemeStore.getState().initTheme();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryProvider>
      <BrowserRouter>
        <App />
        <Toaster position="top-right" richColors closeButton />{" "}
        {/* ЭТО ДОЛЖНО БЫТЬ ЗДЕСЬ */}
      </BrowserRouter>
    </QueryProvider>
  </React.StrictMode>,
);
