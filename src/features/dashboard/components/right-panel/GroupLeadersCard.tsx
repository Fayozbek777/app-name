import { memo } from "react";
import { Crown, Medal } from "lucide-react";
import { safeArray } from "../../../../utils/safe-array";
import { GroupLeader } from "../../types/dashboard.types";

const MEDAL_BADGES = [
  "bg-[var(--coin)] text-black",
  "bg-[var(--muted-foreground)] text-[var(--card)]",
  "bg-[var(--warning)] text-black",
] as const;

interface GroupLeadersCardProps {
  leaders?: GroupLeader[];
  maxHeight?: string;
}

export const GroupLeadersCard = memo(function GroupLeadersCard({
  leaders,
}: GroupLeadersCardProps) {
  const items = safeArray(leaders);
  if (!items.length) return null;

  return (
    <section className="bg-[var(--card)] text-[var(--card-foreground)] border border-[var(--border)] rounded-2xl p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="font-heading font-extrabold text-[var(--foreground)] text-[16px]">
          Guruh yetakchilari
        </h3>
        <span className="text-[11px] text-[var(--muted-foreground)]">
          {items.length} ta
        </span>
      </div>

      <ul className="space-y-2">
        {items.map((leader, i) => {
          const isTop3 = i < 3;
          const badgeClass = isTop3
            ? MEDAL_BADGES[i]
            : "bg-[var(--muted)] text-[var(--muted-foreground)]";

          return (
            <li
              key={leader.id}
              className="flex items-center gap-2.5 rounded-xl px-2 py-1.5"
            >
              <span
                className={`flex items-center justify-center shrink-0 size-7 rounded-full text-[11px] font-bold ${badgeClass}`}
              >
                {i === 0 ? (
                  <Crown className="size-3.5" aria-hidden="true" />
                ) : isTop3 ? (
                  <Medal className="size-3.5" aria-hidden="true" />
                ) : (
                  i + 1
                )}
              </span>

              <span className="min-w-0 flex-1 text-[13px] font-semibold text-[var(--foreground)] truncate">
                {leader.name}
              </span>

              <span
                className={`shrink-0 font-bold text-[12px] ${
                  isTop3
                    ? "text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)]"
                }`}
              >
                {leader.points}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
});
