import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "../../../store/theme/useThemeStore";
import type { MouseEvent } from "react";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const dark = theme === "dark";

  const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    toggleTheme(origin);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? "Включить светлую тему" : "Включить тёмную тему"}
      onClick={handleToggle}
      className={`
        pdp-focus group relative flex h-10 w-10 shrink-0 items-center justify-center 
        rounded-full border border-[var(--border)] bg-[var(--card)] 
        shadow-sm transition-all duration-300 
        hover:scale-105 hover:border-[var(--primary)]/40 hover:shadow-md
        active:scale-95
        ${dark ? "shadow-[0_0_15px_-3px_rgba(0,181,51,0.3)] border-[var(--primary)]/30" : ""}
      `}
    >
      {/* Контейнер для иконок с эффектом переворота */}
      <div
        className="relative flex h-5 w-5 items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
        style={{ transform: dark ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* Солнце (видно в светлой теме) */}
        <Sun
          aria-hidden
          className={`
            absolute h-5 w-5 text-[var(--foreground)] transition-opacity duration-300 [backface-visibility:hidden]
            ${dark ? "opacity-0" : "opacity-100"}
          `}
          style={{ transform: "rotateY(0deg)" }}
        />

        {/* Луна (видно в темной теме, повернута на 180) */}
        <Moon
          aria-hidden
          className={`
            absolute h-5 w-5 text-[var(--primary)] transition-opacity duration-300 [backface-visibility:hidden]
            ${dark ? "opacity-100" : "opacity-0"}
          `}
          style={{ transform: "rotateY(180deg)" }}
        />
      </div>

      {/* Декоративное кольцо при наведении (появляется плавно) */}
      <span className="absolute inset-0 rounded-full border border-[var(--primary)] opacity-0 transition-opacity duration-300 group-hover:opacity-20" />
    </button>
  );
}
