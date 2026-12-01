import { create } from "zustand";

type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  setTheme: (theme: Theme) => void;
  initTheme: () => void;
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

const getInitialTheme = (): Theme => {
  if (typeof window === "undefined") return "light";
  try {
    const stored = localStorage.getItem("pdp-theme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: "light",

  setTheme: (theme) => {
    set({ theme });
    if (typeof window !== "undefined") {
      document.documentElement.classList.toggle("dark", theme === "dark");
      try {
        localStorage.setItem("pdp-theme", theme);
      } catch {}
    }
  },

  toggleTheme: (origin) => {
    const current = get().theme;
    const next = current === "dark" ? "light" : "dark";

    const apply = () => get().setTheme(next);
    const doc = document as ViewTransitionDoc;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!doc.startViewTransition || prefersReducedMotion || !origin) {
      apply();
      return;
    }

    // Радиус должен покрыть весь экран
    const endRadius = Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y),
    );

    // Запускаем переход
    const transition = doc.startViewTransition(apply);

    transition.ready.then(() => {
      // 1. Анимируем новый слой (Темная тема накрывает Светлую)
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${origin.x}px ${origin.y}px)`,
            `circle(${endRadius}px at ${origin.x}px ${origin.y}px)`,
          ],
        },
        {
          duration: 850, // Увеличили для плавности
          easing: "cubic-bezier(0.83, 0, 0.17, 1)", // easeInOutQuint - очень плавная
          pseudoElement: "::view-transition-new(root)",
        },
      );

      // 2. Анимируем старый слой (эффект глубины, будто новая тема его выталкивает)
      document.documentElement.animate(
        {
          transform: ["scale(1)", "scale(0.95)"],
          opacity: [1, 0.5],
        },
        {
          duration: 850,
          easing: "cubic-bezier(0.83, 0, 0.17, 1)",
          pseudoElement: "::view-transition-old(root)",
        },
      );
    });
  },

  initTheme: () => {
    if (typeof window === "undefined") return;
    get().setTheme(getInitialTheme());
  },
}));
