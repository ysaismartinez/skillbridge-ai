import { Loader2 } from "lucide-react";

export function LoadingRecommendation() {
  return (
    <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-[var(--shadow-card)]">
      <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
      <p className="mt-4 text-base font-medium">Generating a responsible learning plan…</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Prioritizing your knowledge gaps and shaping a diverse weekly plan.
      </p>
    </div>
  );
}
