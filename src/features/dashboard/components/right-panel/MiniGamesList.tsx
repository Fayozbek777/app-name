import { motion, useReducedMotion } from "framer-motion";
import { safeArray } from "../../../../utils/safe-array";
import { MiniGame } from "../../types/dashboard.types";
import { ChevronRight, Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";

const EASE = [0.22, 1, 0.36, 1] as const;

export function MiniGamesList({
  games,
  maxHeight: _maxHeight,
}: {
  games?: MiniGame[];
  maxHeight?: string;
}) {
  const items = safeArray(games);
  const reduce = useReducedMotion();
  if (!items.length) return null;

  return (
    <div className="flex flex-col gap-2.5 min-w-0">
      {items.map((game, i) => (
        <Link
          key={game.id}
          to="/dnx"
          onClick={(e) => {
            e.preventDefault(); // Убери эту строку, если переход по ссылке всё же нужен
            alert(
              `Pashol Ketishim kk bugun OPammi oldiga TG olishim kk ulgirmadim krch dnx :((( `,
            );
          }}
        >
          <motion.button
            type="button"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: EASE, delay: 0.03 * i }}
            className="w-full flex items-center gap-3 rounded-2xl
                     bg-[var(--card)] border border-[var(--border)]
                     p-3 text-left cursor-pointer
                     hover:border-[var(--primary)]/50 transition-colors"
          >
            <div className="shrink-0 grid place-items-center size-12 rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <Gamepad2 className="size-6" aria-hidden="true" />
            </div>
            <span className="text-[13px] font-medium text-[var(--foreground)] flex-1 truncate">
              {game.title}
            </span>
            <ChevronRight
              className="size-4 text-[var(--muted-foreground)] shrink-0"
              aria-hidden="true"
            />
          </motion.button>
        </Link>
      ))}
    </div>
  );
}
