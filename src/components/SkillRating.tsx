import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: number;
  onChange: (v: number) => void;
  id: string;
}

export function SkillRating({ label, value, onChange, id }: Props) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">{label}</label>
        <span className="text-xs text-muted-foreground">Confidence: {value}/5</span>
      </div>
      <div id={id} role="radiogroup" aria-label={`${label} confidence`} className="mt-3 flex gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} out of 5`}
            onClick={() => onChange(n)}
            className={cn(
              "h-9 w-9 rounded-lg border text-sm font-medium transition-colors",
              value >= n
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:border-primary/40",
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
