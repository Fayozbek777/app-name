import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";

/**
 * Магнитный эффект: элемент слегка тянется за курсором и пружинит обратно.
 * Работает только при fine-pointer и без prefers-reduced-motion.
 */
export function useMagnetic<T extends HTMLElement>(
  ref: RefObject<T | null>,
  strength = 0.25,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - r.left - r.width / 2) * strength,
            y: (e.clientY - r.top - r.height / 2) * strength,
            duration: 0.4,
            ease: "power2.out",
            overwrite: "auto",
          });
        };
        const onLeave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.35)",
            overwrite: "auto",
          });
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      },
    );

    return () => mm.revert();
  }, [ref, strength]);
}
