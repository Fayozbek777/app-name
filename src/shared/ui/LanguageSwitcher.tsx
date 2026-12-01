import { useTranslation } from "react-i18next";
import { useLayoutEffect, useRef } from "react";

const LANGS = [
  { code: "uz", label: "UZ" },
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
] as const;

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  const changeLang = (code: string) => {
    i18n.changeLanguage(code);
    localStorage.setItem("pdp_lang", code);
  };

  // Нормализуем код языка
  const current = i18n.language?.split("-")[0] ?? "en";
  const activeIndex = LANGS.findIndex((l) => l.code === current);

  // Плавно двигаем индикатор при смене языка
  useLayoutEffect(() => {
    if (!containerRef.current || !indicatorRef.current) return;

    const buttons =
      containerRef.current.querySelectorAll<HTMLButtonElement>("button");
    const activeBtn = buttons[activeIndex];

    if (activeBtn && indicatorRef.current) {
      const { offsetLeft, offsetWidth } = activeBtn;
      indicatorRef.current.style.width = `${offsetWidth}px`;
      indicatorRef.current.style.transform = `translateX(${offsetLeft}px)`;
    }
  }, [activeIndex]);

  return (
    <div
      ref={containerRef}
      className="relative inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--card)] p-1 shadow-sm backdrop-blur-md transition-colors"
      role="group"
      aria-label="Language"
    >
      {/* Плавающий индикатор (зелёная капсула) */}
      <span
        ref={indicatorRef}
        aria-hidden
        className="absolute left-1 top-1 bottom-1 rounded-lg bg-[var(--primary)] shadow-[0_4px_12px_-4px_rgba(0,181,51,0.5)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />

      {LANGS.map((lang) => {
        const isActive = current === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => changeLang(lang.code)}
            aria-pressed={isActive}
            className={`pdp-focus relative z-10 w-8 py-1.5 text-[11px] font-bold tracking-wide transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-white"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}
