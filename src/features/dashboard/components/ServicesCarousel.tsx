import { ElementType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { safeArray } from "../../../utils/safe-array";
import { ServiceItem } from "../types/dashboard.types";
import {
  ArrowUpRight,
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

export function ServicesCarousel({ services }: { services?: ServiceItem[] }) {
  const items = safeArray<ServiceWithImage>(services as ServiceWithImage[]);
  const reduce = useReducedMotion();
  if (!items.length) return null;

  return (
    <section className="min-w-0">
      <h3 className="font-heading font-extrabold text-[var(--foreground)] text-[18px] mb-3">
        Xizmatlar
      </h3>

      <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar">
        {items.map((service, i) => {
          const Icon = iconMap[service.icon] ?? FileText;
          const hasImage = Boolean(service.image);
          return (
            <motion.div
              key={service.id}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, ease: EASE, delay: 0.03 * i }}
              className="snap-start shrink-0 w-[160px] h-[150px]
                         rounded-2xl p-3 relative flex flex-col justify-between overflow-hidden
                         cursor-pointer group
                         bg-[var(--card)] border border-[var(--border)]
                         hover:border-[var(--primary)]/50 transition-colors"
            >
              <div className="relative z-10">
                {!hasImage && (
                  <div className="grid place-items-center size-9 rounded-xl bg-[var(--primary-soft)] text-[var(--primary)] mb-2">
                    <Icon className="size-4" aria-hidden="true" />
                  </div>
                )}
                <h4 className="text-[13px] font-semibold text-[var(--foreground)] leading-tight line-clamp-2">
                  {service.title}
                </h4>
                <p className="text-[11px] text-[var(--muted-foreground)] mt-1 line-clamp-2">
                  {service.description}
                </p>
              </div>

              {hasImage ? (
                <img
                  src={service.image}
                  alt={service.title}
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="absolute bottom-0 right-0 w-16 h-16 object-contain opacity-80 pointer-events-none select-none"
                />
              ) : (
                <div
                  className="absolute bottom-2 right-2 grid place-items-center size-7 rounded-full bg-[var(--primary-soft)] text-[var(--primary)]"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="size-4" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
