import { ShieldCheck } from "lucide-react";

export function ResponsibilityNotice({ note }: { note: string }) {
  return (
    <div className="flex gap-3 rounded-xl border border-border bg-[image:var(--gradient-soft)] p-4">
      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
      <div>
        <p className="text-sm font-medium">Responsibility note</p>
        <p className="text-sm text-muted-foreground">{note}</p>
      </div>
    </div>
  );
}
