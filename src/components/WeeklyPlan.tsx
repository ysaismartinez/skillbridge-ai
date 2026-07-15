import type { WeeklyPlanItem } from "@/types/recommendation";
import { minutesToLabel } from "@/utils/format";

export function WeeklyPlan({ items }: { items: WeeklyPlanItem[] }) {
  return (
    <ol className="relative space-y-3 border-l border-border pl-5">
      {items.map((it, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[27px] top-1.5 grid h-4 w-4 place-items-center rounded-full bg-primary" />
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-medium">{it.day}</p>
              <span className="text-xs text-muted-foreground">
                {minutesToLabel(it.duration_minutes)}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">{it.activity}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
