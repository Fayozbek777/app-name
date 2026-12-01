import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { useReducedMotion } from "../hooks/ui/useReducerMotion";

export type ToastKind = "success" | "info" | "error";

interface ToastItem {
  id: number;
  kind: ToastKind;
  title: string;
  description?: string;
  duration: number;
}

/* ── Мини-стор без зависимостей ── */
let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
const getSnapshot = () => items;

function push(
  kind: ToastKind,
  title: string,
  description?: string,
  duration = 4000,
) {
  const id = nextId++;
  items = [...items.slice(-3), { id, kind, title, description, duration }];
  emit();
  return id;
}

/** Вызывайте откуда угодно: toast.success("Готово"), toast.info(...), toast.error(...) */
export const toast = {
  success: (title: string, description?: string) =>
    push("success", title, description),
  info: (title: string, description?: string) =>
    push("info", title, description),
  error: (title: string, description?: string) =>
    push("error", title, description, 6000),
  dismiss(id: number) {
    items = items.filter((i) => i.id !== id);
    emit();
  },
};

const ICONS = {
  success: { Icon: CheckCircle2, color: "text-[var(--primary)]" },
  info: { Icon: Info, color: "text-sky-500" },
  error: { Icon: AlertTriangle, color: "text-red-500" },
} as const;

function ToastView({ item }: { item: ToastItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const timerRef = useRef<gsap.core.Tween | null>(null);
  const closingRef = useRef(false);
  const reduced = useReducedMotion();
  const { Icon, color } = ICONS[item.kind];

  const close = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    const el = ref.current;
    if (!el || reduced) {
      toast.dismiss(item.id);
      return;
    }
    gsap.to(el, {
      y: 12,
      opacity: 0,
      scale: 0.96,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => toast.dismiss(item.id),
    });
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!reduced) {
      gsap.fromTo(
        el,
        { y: 24, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)" },
      );
    }

    const bar = el.querySelector(".toast-bar");
    timerRef.current = bar
      ? gsap.fromTo(
          bar,
          { scaleX: 1 },
          {
            scaleX: 0,
            duration: item.duration / 1000,
            ease: "none",
            onComplete: close,
          },
        )
      : (gsap.delayedCall(
          item.duration / 1000,
          close,
        ) as unknown as gsap.core.Tween);

    return () => {
      timerRef.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={ref}
      role={item.kind === "error" ? "alert" : "status"}
      onPointerEnter={() => timerRef.current?.pause()}
      onPointerLeave={() => timerRef.current?.resume()}
      className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 pr-11 text-[var(--foreground)] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]"
    >
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${color}`} aria-hidden />
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-snug">{item.title}</p>
          {item.description && (
            <p className="mt-0.5 text-[13px] leading-snug text-[var(--muted-foreground)]">
              {item.description}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Закрыть уведомление"
        className="pdp-focus absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full text-[var(--muted-foreground)] transition-colors hover:bg-[var(--primary-soft)] hover:text-[var(--foreground)]"
      >
        <X className="h-4 w-4" />
      </button>

      <span
        aria-hidden
        className="toast-bar absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[var(--primary)]"
      />
    </div>
  );
}

/** Монтируйте один раз. Рендерится в document.body через портал. */
export function Toaster() {
  const list = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex flex-col items-center gap-2 p-4 sm:items-end sm:p-6"
      style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      {list.map((t) => (
        <ToastView key={t.id} item={t} />
      ))}
    </div>,
    document.body,
  );
}
