import { memo, type MemoExoticComponent, type ReactElement } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { safeArray } from "../../../../utils/safe-array";
import { MiniGame } from "../../types/dashboard.types";
import { ChevronRight, Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";

const EASE = [0.22, 1, 0.36, 1] as const;

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -22, scale: 0.97 },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.55, ease: EASE },
  },
};

const MotionLink = motion.create(Link);

function GameRow({
  game,
  index,
  reduce,
}: {
  game: MiniGame;
  index: number;
  reduce: boolean;
}) {
  return (
    <MotionLink
      to="/dnx"
      onClick={(e) => {
        e.preventDefault();
        alert(` asdnpm :((( `);
      }}
      variants={rowVariants}
      className="relative overflow-hidden group w-full flex items-center gap-3 sm:gap-4
                 rounded-2xl bg-[var(--pdp-card-bg)] border border-[var(--pdp-card-border)]
                 p-3 sm:p-4 text-left cursor-pointer
                 hover:border-[var(--pdp-card-hover-br)]
                 hover:shadow-[var(--pdp-card-hover-sh)]
                 transition-[border-color,box-shadow] duration-300
                 focus-visible:outline-2 focus-visible:outline-offset-2
                 focus-visible:outline-[var(--pdp-lib-accent-fg)]"
    >
      {/* Иконка с пульсирующим кольцом (тёмно-зелёное) */}
      <div className="relative z-10 shrink-0 size-12 sm:size-14">
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-xl bg-[var(--pdp-lib-accent)]"
            animate={{ scale: [1, 1.5], opacity: [0.28, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "easeOut",
              delay: index * 0.3,
            }}
          />
        )}
        <div
          className="relative grid place-items-center size-full rounded-xl
                     bg-[var(--pdp-lib-accent-soft)] text-[var(--pdp-lib-accent-fg)]"
        >
          <Gamepad2 className="size-6 sm:size-7" aria-hidden="true" />
        </div>
      </div>

      <span className="relative z-10 text-[13px] sm:text-sm lg:text-[15px] font-medium text-[var(--pdp-lib-fg)] flex-1 truncate">
        {game.title}
      </span>

      {/* Шеврон — тёмно-зелёный */}
      <span
        aria-hidden="true"
        className="relative z-10 grid place-items-center shrink-0 size-7 sm:size-8 rounded-full
                   bg-[var(--pdp-lib-accent-soft)] text-[var(--pdp-lib-accent-fg)]"
      >
        <ChevronRight className="size-4" />
      </span>
    </MotionLink>
  );
}

export interface MiniGamesListProps {
  games?: MiniGame[];
  maxHeight?: string;
}

function MiniGamesListBase({
  games,
  maxHeight: _maxHeight,
}: MiniGamesListProps) {
  const items = safeArray(games);
  const reduce = useReducedMotion() ?? false;
  if (!items.length) return null;

  return (
    <motion.div
      variants={listVariants}
      initial={reduce ? false : "hidden"}
      animate="show"
      className="flex flex-col gap-2.5 sm:gap-3 min-w-0"
    >
      {items.map((game, i) => (
        <GameRow key={game.id} game={game} index={i} reduce={reduce} />
      ))}
    </motion.div>
  );
}

export const MiniGamesList: MemoExoticComponent<
  (props: MiniGamesListProps) => ReactElement | null
> = memo(MiniGamesListBase);
