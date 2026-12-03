import {
  ElementType,
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MemoExoticComponent,
  type PointerEvent,
  type ReactElement,
} from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";
import { safeArray } from "../../../utils/safe-array";
import { ServiceItem } from "../types/dashboard.types";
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

/* Контейнер запускает каскад: карточки появляются одна за другой */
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

  // Позиция курсора -> подсветка (spotlight) + лёгкий 3D-наклон
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(tiltY, { stiffness: 220, damping: 20 });

  const spotlight = useMotionTemplate`radial-gradient(180px circle at ${mx}px ${my}px, color-mix(in srgb, var(--primary) 18%, transparent), transparent 70%)`;

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    tiltY.set((x / r.width - 0.5) * 8);
    tiltX.set(-(y / r.height - 0.5) * 8);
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
      whileHover={reduce ? undefined : { y: -6 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      tabIndex={0}
      className="snap-start shrink-0 relative flex flex-col justify-between overflow-hidden
                 w-[168px] h-[164px] sm:w-[210px] sm:h-[180px] lg:w-[250px] lg:h-[200px]
                 rounded-2xl p-3 sm:p-4 cursor-pointer group
                 bg-[var(--card)] border border-[var(--border)]
                 hover:border-[var(--primary)]/50
                 hover:shadow-[0_14px_32px_-14px_color-mix(in_srgb,var(--primary)_40%,transparent)]
                 transition-[border-color,box-shadow] duration-300
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
    >
      {/* Живой фон: медленно плывущее пятно цвета primary */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -left-10 size-28 rounded-full blur-2xl
                     bg-[var(--primary)]/10"
          animate={{ x: [0, 40, 10, 0], y: [0, 20, 50, 0] }}
          transition={{
            duration: 9 + (index % 3) * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      {/* Spotlight за курсором */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlight }}
      />

      {/* Блик, пробегающий по карточке при наведении */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12
                   bg-gradient-to-r from-transparent via-[var(--primary)]/10 to-transparent
                   -translate-x-full group-hover:translate-x-[320%]
                   transition-transform duration-[900ms] ease-out"
      />

      <div className="relative z-10">
        {!hasImage && (
          <div className="relative mb-2 sm:mb-3 size-9 sm:size-10">
            {/* пульсирующее кольцо вокруг иконки */}
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-xl bg-[var(--primary)]"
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
                         bg-[var(--primary-soft)] text-[var(--primary)]
                         transition-transform duration-300 ease-out
                         group-hover:scale-110 group-hover:-rotate-6"
            >
              <Icon className="size-4 sm:size-[18px]" aria-hidden="true" />
            </div>
          </div>
        )}

        <h4 className="text-[13px] sm:text-sm lg:text-[15px] font-semibold text-[var(--foreground)] leading-tight line-clamp-2">
          {service.title}
        </h4>
        <p className="text-[11px] sm:text-xs text-[var(--muted-foreground)] mt-1 line-clamp-2 sm:line-clamp-3">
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
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 object-contain opacity-80
                       transition-transform duration-500 ease-out
                       group-hover:scale-110 group-hover:-rotate-6 group-hover:opacity-100"
          />
        </motion.div>
      ) : (
        <div
          className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 grid place-items-center
                     size-7 sm:size-8 rounded-full overflow-hidden
                     bg-[var(--primary-soft)] text-[var(--primary)]
                     transition-colors duration-300
                     group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground,#fff)]"
          aria-hidden="true"
        >
          <ArrowUpRight
            className="size-4 transition-transform duration-300
                       group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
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

  // Края плавно затухают, только если там есть ещё контент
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
          Xizmatlar
        </motion.h3>

        {/* Кнопки — на десктопе; на телефоне работает свайп */}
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
              whileHover={disabled || reduce ? undefined : { scale: 1.1 }}
              whileTap={disabled || reduce ? undefined : { scale: 0.9 }}
              className="grid place-items-center size-8 rounded-full border border-[var(--border)]
                         bg-[var(--card)] text-[var(--foreground)]
                         hover:border-[var(--primary)]/50 hover:text-[var(--primary)]
                         disabled:opacity-40 disabled:pointer-events-none
                         transition-colors focus-visible:outline-2 focus-visible:outline-[var(--primary)]"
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

      {/* Индикатор прокрутки */}
      <div
        className="mt-1 h-[3px] w-24 sm:w-32 rounded-full bg-[var(--border)] overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full origin-left rounded-full bg-[var(--primary)]"
          style={{ scaleX: progress }}
        />
      </div>
    </section>
  );
}

export const ServicesCarousel: MemoExoticComponent<
  (props: ServicesCarouselProps) => ReactElement | null
> = memo(ServicesCarouselBase);
