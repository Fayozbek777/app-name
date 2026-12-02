import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ActiveHomework } from "../types/dashboard.types";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ActiveHomeworkCard({ homework }: { homework: ActiveHomework }) {
  const reduce = useReducedMotion();
  const progress = Math.min(Math.max(homework.progress, 0), 100);
  const percentRef = useRef<HTMLSpanElement>(null);

  /* RAF-счётчик, без GSAP */
  useEffect(() => {
    if (!percentRef.current) return;
    if (reduce) {
      percentRef.current.textContent = `${progress}%`;
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (percentRef.current) {
        percentRef.current.textContent = `${Math.round(progress * eased)}%`;
      }
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, reduce]);

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="relative rounded-2xl overflow-hidden
                 p-4 flex flex-col justify-between
                 text-[var(--primary-foreground)]"
      style={{
        backgroundImage:
          "linear-gradient(135deg, color-mix(in srgb, var(--primary-active) 92%, black) 0%, var(--primary) 100%)",
      }}
    >
      <div className="relative z-10 min-w-0">
        <span
          className="inline-flex items-center gap-1.5
                         text-[10px] font-bold uppercase tracking-widest
                         bg-white/20 px-2 py-0.5 rounded-full"
        >
          <Sparkles className="size-3" aria-hidden="true" />
          UY VAZIFAM
        </span>
        <h3
          className="font-heading font-extrabold mt-2.5 leading-tight line-clamp-2
                       text-[20px]"
        >
          {homework.title}
        </h3>
      </div>

      <div className="relative z-10 mt-4 min-w-0">
        <div className="flex items-end justify-between gap-3 mb-2">
          <span
            ref={percentRef}
            className="tabular-nums font-extrabold leading-none text-[32px]"
          >
            0%
          </span>
          <span className="text-[11px] opacity-85 truncate text-right pb-1">
            {homework.deadlineText}
          </span>
        </div>

        <div
          className="relative w-full h-2 mb-3 rounded-full overflow-hidden bg-black/30"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label={`Bajarilish: ${progress}%`}
        >
          <motion.div
            className="h-full rounded-full bg-[var(--primary-foreground)]"
            style={{ transformOrigin: "left center" }}
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          />
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center
                     px-4 py-1.5 rounded-lg
                     bg-[var(--coin)] text-black font-bold
                     text-[13px]
                     transition-[filter] duration-150
                     hover:brightness-105 active:brightness-95
                     cursor-pointer"
        >
          Davom etish
        </button>
      </div>
    </motion.div>
  );
}
