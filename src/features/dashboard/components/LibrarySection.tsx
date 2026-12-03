import { type ReactNode, type PointerEvent, memo } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import { safeArray } from "../../../utils/safe-array";
import { LibraryItem } from "../types/dashboard.types";
import { Play, Headphones, BookOpen } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Каскадное появление карточек */
const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: EASE },
  },
};

/* ───────── Общая «живая» карточка: spotlight + 3D-наклон + блик ───────── */

function LibraryCard({
  children,
  className = "",
  reduce,
}: {
  children: ReactNode;
  className?: string;
  reduce: boolean;
}) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(tiltY, { stiffness: 220, damping: 20 });

  const spotlight = useMotionTemplate`radial-gradient(200px circle at ${mx}px ${my}px, color-mix(in srgb, var(--primary) 16%, transparent), transparent 70%)`;

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    tiltY.set((x / r.width - 0.5) * 6);
    tiltX.set(-(y / r.height - 0.5) * 6);
  };

  const handleLeave = () => {
    mx.set(-300);
    my.set(-300);
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={reduce ? undefined : { y: -4 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`relative overflow-hidden group
                  bg-[var(--card)] text-[var(--card-foreground)]
                  border border-[var(--border)] rounded-2xl
                  hover:border-[var(--primary)]/50
                  hover:shadow-[0_14px_32px_-14px_color-mix(in_srgb,var(--primary)_40%,transparent)]
                  transition-[border-color,box-shadow] duration-300
                  ${className}`}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlight }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12
                   bg-gradient-to-r from-transparent via-[var(--primary)]/10 to-transparent
                   -translate-x-full group-hover:translate-x-[320%]
                   transition-transform duration-[900ms] ease-out"
      />
      {children}
    </motion.div>
  );
}

/* Эквалайзер — «подкаст играет» */
function Equalizer({ reduce }: { reduce: boolean }) {
  const bars = [0.55, 1, 0.7, 0.9, 0.45];
  return (
    <div className="flex items-end gap-[3px] h-5" aria-hidden="true">
      {bars.map((base, i) => (
        <motion.span
          key={i}
          className="w-[3px] h-full origin-bottom rounded-full bg-[var(--primary)]"
          style={{ scaleY: reduce ? base : undefined }}
          animate={reduce ? undefined : { scaleY: [base, 0.25, 1, 0.4, base] }}
          transition={{
            duration: 1.2 + i * 0.15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
}

/* ───────────────────────── Section ───────────────────────── */

export interface LibrarySectionProps {
  items: LibraryItem[];
}

function LibrarySectionBase({ items }: LibrarySectionProps) {
  const reduce = useReducedMotion() ?? false;
  const list = safeArray(items);
  const [podcast, video, book] = list;
  if (!podcast) return null;

  return (
    <section className="min-w-0">
      <div className="flex items-center justify-between gap-3 mb-3">
        <motion.h3
          initial={reduce ? false : { opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex items-center gap-2 font-heading font-extrabold text-[var(--foreground)] text-[18px] sm:text-xl"
        >
          <span
            className="relative grid place-items-center size-2.5"
            aria-hidden="true"
          >
            {!reduce && (
              <motion.span
                className="absolute inset-0 rounded-full bg-[var(--primary)]"
                animate={{ scale: [1, 2.4], opacity: [0.5, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            )}
            <span className="relative size-2 rounded-full bg-[var(--primary)]" />
          </span>
          Kutubxona
        </motion.h3>

        <motion.span
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: EASE, delay: 0.15 }}
          className="text-[11px] sm:text-xs text-[var(--muted-foreground)]
                     px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--card)]"
        >
          {list.length} ta material
        </motion.span>
      </div>

      <motion.div
        variants={listVariants}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="grid grid-cols-2 gap-3 sm:gap-4"
      >
        {/* Podcast */}
        <LibraryCard
          reduce={reduce}
          className="p-4 sm:p-5 flex flex-col justify-between
                     h-[180px] lg:h-[204px] col-span-2 sm:col-span-1"
        >
          {/* фоновое пятно */}
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full blur-2xl bg-[var(--primary)]/10"
              animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          <div className="relative z-10 min-w-0">
            <div className="flex items-center gap-2 text-[var(--primary)] mb-1.5">
              <Headphones className="size-4" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-wide">
                Podcast
              </span>
            </div>
            <h4 className="font-bold text-[var(--foreground)] line-clamp-2 leading-snug text-[15px] sm:text-base">
              {podcast.title}
            </h4>
            <p className="text-[12px] sm:text-[13px] text-[var(--muted-foreground)] mt-1 line-clamp-2">
              {podcast.meta}
            </p>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-3">
            <Equalizer reduce={reduce} />

            <motion.div
              className="w-16 lg:w-20 shrink-0"
              style={{ aspectRatio: "1 / 1" }}
              animate={reduce ? undefined : { y: [0, -5, 0] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/3022/3022101.png"
                alt=""
                aria-hidden="true"
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                referrerPolicy="no-referrer"
                className="size-full object-contain opacity-90 select-none pointer-events-none
                           transition-transform duration-500 ease-out
                           group-hover:scale-110 group-hover:-rotate-6 group-hover:opacity-100"
              />
            </motion.div>
          </div>
        </LibraryCard>

        {/* Video + Book */}
        <div className="flex flex-col gap-3 sm:gap-4 col-span-2 sm:col-span-1">
          {video && (
            <LibraryCard
              reduce={reduce}
              className="p-3 sm:p-4 flex items-center justify-between gap-3
                         h-[84px] lg:h-[94px]"
            >
              <div className="relative z-10 min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[var(--primary)] mb-1">
                  <Play className="size-3 fill-current" aria-hidden="true" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide">
                    Video
                  </span>
                </div>
                <h4 className="font-bold text-[var(--foreground)] line-clamp-1 text-[13px] sm:text-sm">
                  {video.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-[var(--muted-foreground)] line-clamp-1 mt-0.5">
                  {video.meta}
                </p>
              </div>

              <div className="relative z-10 shrink-0 size-10 sm:size-11">
                {!reduce && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl bg-[var(--primary)]"
                    animate={{ scale: [1, 1.6], opacity: [0.35, 0] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                )}
                <motion.button
                  type="button"
                  aria-label={`Воспроизвести: ${video.title}`}
                  whileHover={reduce ? undefined : { scale: 1.1 }}
                  whileTap={reduce ? undefined : { scale: 0.9 }}
                  className="relative grid place-items-center size-full rounded-xl
                             bg-[var(--primary)] hover:bg-[var(--primary-hover)]
                             text-[var(--primary-foreground)]
                             transition-colors cursor-pointer
                             focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                >
                  <Play
                    className="size-4 fill-current ml-0.5"
                    aria-hidden="true"
                  />
                </motion.button>
              </div>
            </LibraryCard>
          )}

          {book && (
            <LibraryCard
              reduce={reduce}
              className="p-3 sm:p-4 flex items-center justify-between gap-3
                         h-[84px] lg:h-[94px]"
            >
              <div className="relative z-10 min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[var(--primary)] mb-1">
                  <BookOpen className="size-3" aria-hidden="true" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide">
                    Kitob
                  </span>
                </div>
                <h4 className="font-bold text-[var(--foreground)] line-clamp-1 text-[13px] sm:text-sm">
                  {book.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-[var(--muted-foreground)] line-clamp-1 mt-0.5">
                  {book.meta}
                </p>
              </div>

              <motion.div
                className="relative z-10 shrink-0 rounded-lg overflow-hidden bg-[var(--muted)]
                           size-12 sm:size-14"
                animate={reduce ? undefined : { y: [0, -3, 0] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png"
                  alt=""
                  aria-hidden="true"
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  referrerPolicy="no-referrer"
                  className="size-full object-cover opacity-90 select-none pointer-events-none
                             transition-transform duration-500 ease-out
                             group-hover:scale-110 group-hover:rotate-6 group-hover:opacity-100"
                />
              </motion.div>
            </LibraryCard>
          )}
        </div>
      </motion.div>
    </section>
  );
}

export const LibrarySection = memo(
  LibrarySectionBase,
) as React.MemoExoticComponent<
  (props: LibrarySectionProps) => React.ReactElement | null
>;
