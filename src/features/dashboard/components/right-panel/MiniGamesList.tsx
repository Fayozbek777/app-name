import {
  memo,
  type MemoExoticComponent,
  type PointerEvent,
  type ReactElement,
} from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import { safeArray } from "../../../../utils/safe-array";
import { MiniGame } from "../../types/dashboard.types";
import { ChevronRight, Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Каскад: строки выезжают по очереди */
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

/* ───────────────────────── Row ───────────────────────── */

function GameRow({
  game,
  index,
  reduce,
}: {
  game: MiniGame;
  index: number;
  reduce: boolean;
}) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(tiltY, { stiffness: 220, damping: 20 });

  const spotlight = useMotionTemplate`radial-gradient(180px circle at ${mx}px ${my}px, color-mix(in srgb, var(--primary) 16%, transparent), transparent 70%)`;

  const handleMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    tiltY.set((x / r.width - 0.5) * 4);
    tiltX.set(-(y / r.height - 0.5) * 4);
  };

  const handleLeave = () => {
    mx.set(-300);
    my.set(-300);
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <MotionLink
      to="/dnx"
      onClick={(e) => {
        e.preventDefault(); // Убери эту строку, если переход по ссылке всё же нужен
        alert(` asdnpm :((( `);
      }}
      variants={rowVariants}
      whileHover={reduce ? undefined : { y: -3 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="relative overflow-hidden group w-full flex items-center gap-3 sm:gap-4
                 rounded-2xl bg-[var(--card)] border border-[var(--border)]
                 p-3 sm:p-4 text-left cursor-pointer
                 hover:border-[var(--primary)]/50
                 hover:shadow-[0_14px_32px_-14px_color-mix(in_srgb,var(--primary)_40%,transparent)]
                 transition-[border-color,box-shadow] duration-300
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
    >
      {/* Spotlight за курсором */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlight }}
      />

      {/* Блик при наведении */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12
                   bg-gradient-to-r from-transparent via-[var(--primary)]/10 to-transparent
                   -translate-x-full group-hover:translate-x-[320%]
                   transition-transform duration-[900ms] ease-out"
      />

      {/* Иконка с пульсирующим кольцом */}
      <div className="relative z-10 shrink-0 size-12 sm:size-14">
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-xl bg-[var(--primary)]"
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
                     bg-[var(--primary-soft)] text-[var(--primary)]
                     transition-transform duration-300 ease-out
                     group-hover:scale-110 group-hover:-rotate-6"
        >
          <Gamepad2 className="size-6 sm:size-7" aria-hidden="true" />
        </div>
      </div>

      <span className="relative z-10 text-[13px] sm:text-sm lg:text-[15px] font-medium text-[var(--foreground)] flex-1 truncate">
        {game.title}
      </span>

      {/* Шеврон: в кружке, заливается primary при наведении */}
      <span
        aria-hidden="true"
        className="relative z-10 grid place-items-center shrink-0 size-7 sm:size-8 rounded-full
                   bg-[var(--primary-soft)] text-[var(--primary)]
                   transition-colors duration-300
                   group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground,#fff)]"
      >
        <ChevronRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </MotionLink>
  );
}

/* ───────────────────────── List ───────────────────────── */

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
