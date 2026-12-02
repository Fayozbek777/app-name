import { motion, useReducedMotion } from "framer-motion";
import { safeArray } from "../../../utils/safe-array";
import { LibraryItem } from "../types/dashboard.types";
import { Play, Headphones, BookOpen } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function LibrarySection({ items }: { items?: LibraryItem[] }) {
  const reduce = useReducedMotion();
  const list = safeArray(items);
  const [podcast, video, book] = list;
  if (!podcast) return null;

  return (
    <section className="min-w-0">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h3 className="font-heading font-extrabold text-[var(--foreground)] text-[18px]">
          Kutubxona
        </h3>
        <span className="text-[11px] text-[var(--muted-foreground)]">
          {list.length} ta material
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Podcast */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="relative overflow-hidden
                     bg-[var(--card)] text-[var(--card-foreground)]
                     border border-[var(--border)] rounded-2xl
                     p-4 flex flex-col justify-between
                     h-[180px] col-span-2 sm:col-span-1"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[var(--primary)] mb-1.5">
              <Headphones className="size-4" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-wide">
                Podcast
              </span>
            </div>
            <h4 className="font-bold text-[var(--foreground)] line-clamp-2 leading-snug text-[15px]">
              {podcast.title}
            </h4>
            <p className="text-[12px] text-[var(--muted-foreground)] mt-1 line-clamp-2">
              {podcast.meta}
            </p>
          </div>

          {/* Podcast картинка — фикс */}
          <div
            className="self-end w-16 shrink-0"
            style={{ aspectRatio: "1 / 1", height: 64 }}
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
              className="size-full object-contain opacity-90 select-none pointer-events-none"
            />
          </div>
        </motion.div>

        {/* Video + Book */}
        <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
          {video && (
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.05 }}
              className="relative overflow-hidden
                         bg-[var(--card)] text-[var(--card-foreground)]
                         border border-[var(--border)] rounded-2xl
                         p-3 flex items-center justify-between gap-3
                         h-[84px]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[var(--primary)] mb-1">
                  <Play className="size-3 fill-current" aria-hidden="true" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide">
                    Video
                  </span>
                </div>
                <h4 className="font-bold text-[var(--foreground)] line-clamp-1 text-[13px]">
                  {video.title}
                </h4>
                <p className="text-[11px] text-[var(--muted-foreground)] line-clamp-1 mt-0.5">
                  {video.meta}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Воспроизвести: ${video.title}`}
                className="grid place-items-center shrink-0
                           size-10 rounded-xl
                           bg-[var(--primary)] hover:bg-[var(--primary-hover)]
                           text-[var(--primary-foreground)]
                           transition-colors cursor-pointer"
              >
                <Play
                  className="size-4 fill-current ml-0.5"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          )}

          {book && (
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.1 }}
              className="relative overflow-hidden
                         bg-[var(--card)] text-[var(--card-foreground)]
                         border border-[var(--border)] rounded-2xl
                         p-3 flex items-center justify-between gap-3
                         h-[84px]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[var(--primary)] mb-1">
                  <BookOpen className="size-3" aria-hidden="true" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide">
                    Kitob
                  </span>
                </div>
                <h4 className="font-bold text-[var(--foreground)] line-clamp-1 text-[13px]">
                  {book.title}
                </h4>
                <p className="text-[11px] text-[var(--muted-foreground)] line-clamp-1 mt-0.5">
                  {book.meta}
                </p>
              </div>
              <div
                className="shrink-0 rounded-lg overflow-hidden bg-[var(--muted)]"
                style={{ width: 48, height: 48 }}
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
                  className="size-full object-cover opacity-90 select-none pointer-events-none"
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
