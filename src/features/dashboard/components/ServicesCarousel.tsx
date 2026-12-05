import {
  ElementType,
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MemoExoticComponent,
  type ReactElement,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import { safeArray } from "../../../utils/safe-array";
import { ServiceItem } from "../types/dashboard.types";
import shopImage from "../../../assets/images/keyboard.png"; // yoki boshqa rasm nomi

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  ShoppingBag,
  FileText,
  Award,
  Users,
} from "lucide-react";

const iconMap: Record<string, ElementType> = {
  MessageSquare,
  ShoppingBag,
  FileText,
  Award,
  Users,
};

type ServiceWithImage = ServiceItem & { image?: string };

const EASE = [0.22, 1, 0.36, 1] as const;

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: EASE },
  },
};

/* ───────────────────────── Card ───────────────────────── */

function ServiceCard({
  service,
  index,
  reduce,
}: {
  service: ServiceWithImage;
  index: number;
  reduce: boolean;
}) {
  const Icon = iconMap[service.icon] ?? FileText;
  const hasImage = Boolean(service.image);

  return (
    <motion.div
      variants={cardVariants}
      tabIndex={0}
      className="snap-start shrink-0 relative flex flex-col justify-between overflow-hidden
                 w-[168px] h-[164px] sm:w-[210px] sm:h-[180px] lg:w-[250px] lg:h-[200px]
                 rounded-2xl p-3 sm:p-4 cursor-pointer group
                 bg-[var(--pdp-card-bg)] text-[var(--pdp-lib-fg)]
                 border border-[var(--pdp-card-border)]
                 hover:border-[var(--pdp-card-hover-br)]
                 hover:shadow-[var(--pdp-card-hover-sh)]
                 transition-[border-color,box-shadow] duration-300
                 focus-visible:outline-2 focus-visible:outline-offset-2
                 focus-visible:outline-[var(--pdp-lib-accent-fg)]"
    >
      {/* Живой фон: тёмно-зелёное пятно, без hover-зависимости */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -left-10 size-28 rounded-full blur-2xl
                     bg-[var(--pdp-lib-accent)] opacity-60"
          animate={{ x: [0, 40, 10, 0], y: [0, 20, 50, 0] }}
          transition={{
            duration: 9 + (index % 3) * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      <div className="relative z-10">
        {!hasImage && (
          <div className="relative mb-2 sm:mb-3 size-9 sm:size-10">
            {/* пульсирующее кольцо вокруг иконки — тёмно-зелёное */}
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-xl bg-[var(--pdp-lib-accent)]"
                animate={{ scale: [1, 1.55], opacity: [0.28, 0] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: index * 0.25,
                }}
              />
            )}
            <div
              className="relative grid place-items-center size-full rounded-xl
                         bg-[var(--pdp-lib-accent-soft)] text-[var(--pdp-lib-accent-fg)]
                         transition-transform duration-300 ease-out"
            >
              <Icon className="size-4 sm:size-[18px]" aria-hidden="true" />
            </div>
          </div>
        )}

        <h4 className="text-[13px] sm:text-sm lg:text-[15px] font-semibold text-[var(--pdp-lib-fg)] leading-tight line-clamp-2">
          {service.title}
        </h4>
        <p className="text-[11px] sm:text-xs text-[var(--pdp-lib-fg-muted)] mt-1 line-clamp-2 sm:line-clamp-3">
          {service.description}
        </p>
      </div>

      {hasImage ? (
        <motion.div
          aria-hidden="true"
          className="absolute bottom-0 right-0 pointer-events-none select-none"
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={{
            duration: 3.2 + (index % 3) * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img
            src={service.image}
            alt={service.title}
            width={128} // (o'zgartirildi: 64 dan 128 ga)
            height={128} // (o'zgartirildi: 64 dan 128 ga)
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-contain opacity-90
             transition-transform duration-500 ease-out
             group-hover:scale-110 group-hover:-rotate-3 group-hover:opacity-100"
          />
        </motion.div>
      ) : (
        <div
          className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 grid place-items-center
                     size-7 sm:size-8 rounded-full overflow-hidden
                     bg-[var(--pdp-lib-accent-soft)] text-[var(--pdp-lib-accent-fg)]
                     transition-colors duration-300"
          aria-hidden="true"
        >
          <ArrowUpRight className="size-4" />
        </div>
      )}
    </motion.div>
  );
}

/* ───────────────────────── Carousel ───────────────────────── */

export interface ServicesCarouselProps {
  services: ServiceItem[];
}

function ServicesCarouselBase({ services }: ServicesCarouselProps) {
  const items = safeArray<ServiceWithImage>(services as ServiceWithImage[]);
  const reduce = useReducedMotion() ?? false;

  const scrollerRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: scrollerRef });
  const progress = useSpring(scrollXProgress, { stiffness: 140, damping: 26 });

  const [edge, setEdge] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateEdges();
    const ro = new ResizeObserver(updateEdges);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateEdges, items.length]);

  const scrollByDir = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * el.clientWidth * 0.8,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  if (!items.length) return null;

  const mask = `linear-gradient(to right, ${
    edge.start ? "#000 0" : "transparent 0, #000 24px"
  }, ${edge.end ? "#000 100%" : "#000 calc(100% - 32px), transparent 100%"})`;

  return (
    <section className="min-w-0">
      <div className="flex items-center justify-between mb-3 gap-3">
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
          Xizmatlar
        </motion.h3>

        {/* Кнопки навигации */}
        <div className="hidden sm:flex items-center gap-2">
          {(
            [
              {
                dir: -1,
                Icon: ChevronLeft,
                disabled: edge.start,
                label: "Oldingi",
              },
              {
                dir: 1,
                Icon: ChevronRight,
                disabled: edge.end,
                label: "Keyingi",
              },
            ] as const
          ).map(({ dir, Icon, disabled, label }) => (
            <motion.button
              key={dir}
              type="button"
              aria-label={label}
              disabled={disabled}
              onClick={() => scrollByDir(dir)}
              className="grid place-items-center size-8 rounded-full
                         border border-[var(--pdp-card-border)]
                         bg-[var(--pdp-card-bg)] text-[var(--pdp-lib-fg)]
                         hover:text-[var(--pdp-lib-accent-fg)]
                         hover:border-[var(--pdp-card-hover-br)]
                         disabled:opacity-40 disabled:pointer-events-none
                         transition-colors
                         focus-visible:outline-2 focus-visible:outline-[var(--pdp-lib-accent-fg)]"
            >
              <Icon className="size-4" aria-hidden="true" />
            </motion.button>
          ))}
        </div>
      </div>

      <motion.div
        ref={scrollerRef}
        onScroll={updateEdges}
        variants={listVariants}
        initial={reduce ? false : "hidden"}
        animate="show"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
        className="flex gap-3 sm:gap-4 overflow-x-auto pt-2 pb-3 snap-x snap-mandatory no-scrollbar"
      >
        {items.map((service, i) => (
          <ServiceCard
            key={service.id}
            service={service}
            index={i}
            reduce={reduce}
          />
        ))}
      </motion.div>

      {/* Индикатор прокрутки — тёмно-зелёный */}
      <div
        className="mt-1 h-[3px] w-24 sm:w-32 rounded-full bg-[var(--pdp-card-border)] overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full origin-left rounded-full bg-[var(--pdp-lib-progress)]"
          style={{ scaleX: progress }}
        />
      </div>
    </section>
  );
}

export const ServicesCarousel: MemoExoticComponent<
  (props: ServicesCarouselProps) => ReactElement | null
> = memo(ServicesCarouselBase);
