import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { X } from "lucide-react";
import { useReducedMotion } from "../hooks/ui/useReducerMotion";

export type LegalTab = "terms" | "privacy";

interface Section {
  h: string;
  p: string;
}

const DOCS: Record<
  LegalTab,
  { label: string; title: string; sections: Section[] }
> = {
  terms: {
    label: "Условия",
    title: "Условия использования",
    sections: [
      {
        h: "Общие положения",
        p: "Платформа PDP Ecosystem предоставляет доступ к учебным материалам, расписанию, системе прогресса и командным проектам. Регистрируясь, вы подтверждаете, что ознакомились с настоящими условиями и принимаете их.",
      },
      {
        h: "Аккаунт",
        p: "Вы отвечаете за достоверность данных при регистрации и за сохранность доступа к своему аккаунту. Не передавайте пароль третьим лицам.",
      },
      {
        h: "Правила использования",
        p: "Запрещено нарушать работу платформы, обходить ограничения доступа, публиковать материалы, нарушающие права других лиц или законодательство.",
      },
      {
        h: "Учебные материалы",
        p: "Материалы курсов защищены авторским правом и предназначены для личного обучения. Копирование и распространение без согласия правообладателя не допускаются.",
      },
      {
        h: "Изменения условий",
        p: "Условия могут обновляться. О существенных изменениях мы сообщим в личном кабинете.",
      },
    ],
  },
  privacy: {
    label: "Конфиденциальность",
    title: "Политика конфиденциальности",
    sections: [
      {
        h: "Какие данные мы собираем",
        p: "Имя, контактные данные, сведения об учебном процессе (расписание, прогресс, баллы) и технические данные об использовании платформы.",
      },
      {
        h: "Зачем нам эти данные",
        p: "Чтобы предоставить доступ к платформе, персонализировать обучение, отправлять уведомления и улучшать сервис.",
      },
      {
        h: "Передача третьим лицам",
        p: "Мы не продаём персональные данные. Передача возможна только сервисным партнёрам, необходимым для работы платформы, и по требованию закона.",
      },
      {
        h: "Хранение и защита",
        p: "Данные хранятся в течение срока обучения и разумный период после него. Мы применяем организационные и технические меры защиты.",
      },
      {
        h: "Ваши права",
        p: "Вы можете запросить доступ к своим данным, их исправление или удаление через поддержку в личном кабинете.",
      },
    ],
  },
};

interface Props {
  open: boolean;
  tab: LegalTab;
  onTabChange: (tab: LegalTab) => void;
  onClose: () => void;
  onAccept: () => void;
}

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function LegalModal({
  open,
  tab,
  onTabChange,
  onClose,
  onAccept,
}: Props) {
  const [mounted, setMounted] = useState(open);
  const backRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  /* Вход / выход */
  useLayoutEffect(() => {
    if (!mounted) return;
    const back = backRef.current;
    const panel = panelRef.current;
    if (!back || !panel) return;

    if (open) {
      lastFocus.current = document.activeElement as HTMLElement | null;
      if (!reduced) {
        gsap.fromTo(
          back,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "power2.out" },
        );
        gsap.fromTo(
          panel,
          { y: 48, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.55, ease: "power4.out" },
        );
      }
      panel.focus({ preventScroll: true });
      return;
    }

    const finish = () => {
      setMounted(false);
      lastFocus.current?.focus?.();
    };
    if (reduced) {
      finish();
      return;
    }
    const tl = gsap.timeline({ onComplete: finish });
    tl.to(
      panel,
      { y: 24, scale: 0.98, opacity: 0, duration: 0.25, ease: "power2.in" },
      0,
    ).to(back, { opacity: 0, duration: 0.25 }, 0);
    return () => {
      tl.kill();
    };
  }, [open, mounted, reduced]);

  /* Блокировка прокрутки страницы */
  useEffect(() => {
    if (!mounted) return;
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
    };
  }, [mounted]);

  /* Esc + focus trap */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const nodes = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  /* Анимация контента при смене вкладки */
  useEffect(() => {
    const body = bodyRef.current;
    if (!open || reduced || !body) return;
    body.scrollTop = 0;
    const tween = gsap.fromTo(
      body.children,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
    );
    return () => {
      tween.kill();
    };
  }, [tab, open, reduced]);

  if (!mounted || typeof document === "undefined") return null;

  const doc = DOCS[tab];

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
      role="presentation"
    >
      <div
        ref={backRef}
        onClick={onClose}
        aria-hidden
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-title"
        tabIndex={-1}
        className="relative flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)] outline-none sm:max-w-xl sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-4 px-5 pb-3 pt-5 sm:px-7 sm:pt-7">
          <h2
            id="legal-title"
            className="font-heading text-xl font-bold tracking-tight sm:text-2xl"
          >
            {doc.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="pdp-focus flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)]/50 hover:text-[var(--foreground)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Документы"
          className="mx-5 mb-1 inline-flex w-fit rounded-full border border-[var(--border)] p-1 sm:mx-7"
        >
          {(Object.keys(DOCS) as LegalTab[]).map((key) => {
            const active = key === tab;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(key)}
                className={`pdp-focus rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {DOCS[key].label}
              </button>
            );
          })}
        </div>

        <div
          ref={bodyRef}
          className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7"
        >
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h3 className="text-sm font-semibold">{s.h}</h3>
              <p className="mt-1.5 max-w-prose text-[14px] leading-relaxed text-[var(--muted-foreground)]">
                {s.p}
              </p>
            </section>
          ))}
        </div>

        <div className="flex flex-col-reverse gap-2.5 border-t border-[var(--border)] px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="pdp-focus rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold transition-colors hover:bg-[var(--primary-soft)]"
          >
            Закрыть
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="pdp-focus rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(0,181,51,0.8)] transition-colors hover:bg-[var(--primary-hover)] active:bg-[var(--primary-active)]"
          >
            Принимаю условия
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
