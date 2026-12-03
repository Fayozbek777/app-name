import { type ReactNode, memo } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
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

/* ───────── Карточка как у StudentWelcomeHeader: тот же bg/рамка/hover ───────── */

function LibraryCard({
  children,
  className = "",
  reduce,
}: {
  children: ReactNode;
  className?: string;
  reduce: boolean;
}) {
  return (
    <motion.div
      variants={cardVariants}
      className={`relative overflow-hidden group rounded-2xl
                  bg-[var(--pdp-card-bg)] text-[var(--pdp-lib-fg)]
                  border border-[var(--pdp-card-border)]
                  hover:border-[var(--pdp-card-hover-br)]
                  hover:shadow-[var(--pdp-card-hover-sh)]
                  transition-[border-color,box-shadow] duration-300
                  ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* Эквалайзер — «подкаст играет», тёмно-зелёный */
function Equalizer({ reduce }: { reduce: boolean }) {
  const bars = [0.55, 1, 0.7, 0.9, 0.45];
  return (
    <div className="flex items-end gap-[3px] h-5" aria-hidden="true">
      {bars.map((base, i) => (
        <motion.span
          key={i}
          className="w-[3px] h-full origin-bottom rounded-full bg-[var(--pdp-lib-accent-fg)]"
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
          className="flex items-center gap-2 font-heading font-extrabold text-[var(--pdp-lib-fg)] text-[18px] sm:text-xl"
        >
          <span
            className="relative grid place-items-center size-2.5"
            aria-hidden="true"
          >
            {!reduce && (
              <motion.span
                className="absolute inset-0 rounded-full bg-[var(--pdp-lib-accent)]"
                animate={{ scale: [1, 2.4], opacity: [0.5, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            )}
            <span className="relative size-2 rounded-full bg-[var(--pdp-lib-accent-fg)]" />
          </span>
          Kutubxona
        </motion.h3>

        <motion.span
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: EASE, delay: 0.15 }}
          className="text-[11px] sm:text-xs text-[var(--pdp-lib-fg-muted)]
                     px-2.5 py-1 rounded-full border border-[var(--pdp-card-border)]
                     bg-[var(--pdp-card-bg)]"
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
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full blur-2xl bg-[var(--pdp-lib-accent)] opacity-70"
              animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          <div className="relative z-10 min-w-0">
            <div className="flex items-center gap-2 text-[var(--pdp-lib-accent-fg)] mb-1.5">
              <Headphones className="size-4" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-wide">
                Podcast
              </span>
            </div>
            <h4 className="font-bold text-[var(--pdp-lib-fg)] line-clamp-2 leading-snug text-[15px] sm:text-base">
              {podcast.title}
            </h4>
            <p className="text-[12px] sm:text-[13px] text-[var(--pdp-lib-fg-muted)] mt-1 line-clamp-2">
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
                           group-hover:scale-105 group-hover:-rotate-3 group-hover:opacity-100"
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
                <div className="flex items-center gap-1.5 text-[var(--pdp-lib-accent-fg)] mb-1">
                  <Play className="size-3 fill-current" aria-hidden="true" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide">
                    Video
                  </span>
                </div>
                <h4 className="font-bold text-[var(--pdp-lib-fg)] line-clamp-1 text-[13px] sm:text-sm">
                  {video.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-[var(--pdp-lib-fg-muted)] line-clamp-1 mt-0.5">
                  {video.meta}
                </p>
              </div>

              <div className="relative z-10 shrink-0 size-10 sm:size-11">
                {!reduce && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl bg-[var(--pdp-lib-accent)]"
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
                  whileHover={reduce ? undefined : { scale: 1.05 }}
                  whileTap={reduce ? undefined : { scale: 0.95 }}
                  className="relative grid place-items-center size-full rounded-xl
                             bg-[var(--pdp-lib-play-bg)] text-[var(--pdp-lib-play-fg)]
                             transition-colors cursor-pointer
                             hover:brightness-110
                             focus-visible:outline-2 focus-visible:outline-offset-2
                             focus-visible:outline-[var(--pdp-lib-accent-fg)]"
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
                <div className="flex items-center gap-1.5 text-[var(--pdp-lib-accent-fg)] mb-1">
                  <BookOpen className="size-3" aria-hidden="true" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide">
                    Kitob
                  </span>
                </div>
                <h4 className="font-bold text-[var(--pdp-lib-fg)] line-clamp-1 text-[13px] sm:text-sm">
                  {book.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-[var(--pdp-lib-fg-muted)] line-clamp-1 mt-0.5">
                  {book.meta}
                </p>
              </div>

              <motion.div
                className="relative z-10 shrink-0 rounded-lg overflow-hidden bg-[var(--pdp-lib-accent-soft)]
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
                             group-hover:scale-105 group-hover:rotate-3 group-hover:opacity-100"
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
