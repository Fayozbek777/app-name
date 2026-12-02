import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

        const ringX = gsap.quickTo(ring, "x", {
          duration: 0.35,
          ease: "power3",
        });
        const ringY = gsap.quickTo(ring, "y", {
          duration: 0.35,
          ease: "power3",
        });
        const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3" });
        const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3" });

        let visible = false;
        let hovering = false;
        let rafPending = false;

        const show = () => {
          if (visible) return;
          visible = true;
          gsap.to([ring, dot], {
            opacity: 1,
            duration: 0.2,
            overwrite: "auto",
          });
        };

        const hide = () => {
          visible = false;
          gsap.to([ring, dot], {
            opacity: 0,
            duration: 0.2,
            overwrite: "auto",
          });
        };

        const checkHover = (target: EventTarget | null) => {
          const el = target as HTMLElement | null;
          const next = Boolean(
            el?.closest(
              "a, button, [role='tab'], [role='switch'], [data-cursor]",
            ),
          );
          if (next === hovering) return;
          hovering = next;
          gsap.to(ring, {
            scale: next ? 1.8 : 1,
            backgroundColor: next ? "rgba(0,181,51,0.14)" : "rgba(0,181,51,0)",
            duration: 0.25,
            ease: "power3.out",
          });
          gsap.to(dot, { scale: next ? 0 : 1, duration: 0.2 });
        };

        const onMove = (e: PointerEvent) => {
          show();
          ringX(e.clientX);
          ringY(e.clientY);
          dotX(e.clientX);
          dotY(e.clientY);

          // Проверяем hover только при движении мыши (не чаще 1 раза за кадр), а не при скролле
          if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(() => {
              checkHover(e.target);
              rafPending = false;
            });
          }
        };

        const onDown = () =>
          gsap.to(ring, { scale: hovering ? 1.4 : 0.8, duration: 0.15 });
        const onUp = () =>
          gsap.to(ring, { scale: hovering ? 1.8 : 1, duration: 0.25 });

        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerdown", onDown, { passive: true });
        window.addEventListener("pointerup", onUp, { passive: true });
        document.documentElement.addEventListener("mouseleave", hide, {
          passive: true,
        });

        return () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointerup", onUp);
          document.documentElement.removeEventListener("mouseleave", hide);
          gsap.set([ring, dot], { opacity: 0 });
        };
      },
    );

    return () => mm.revert();
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
    >
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border border-[var(--primary,#00b533)] opacity-0 will-change-transform"
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-[var(--primary,#00b533)] opacity-0 will-change-transform"
      />
    </div>,
    document.body,
  );
}
