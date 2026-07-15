import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

interface Props {
  title: string;
  risk: string;
  why: string;
  mitigation: string;
}

export function RiskCard({ title, risk, why, mitigation }: Props) {
  return (
    <Card className="border-border/70 shadow-[var(--shadow-card)]">
      <CardContent className="p-5">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <h3 className="text-base font-semibold">{title}</h3>
        </div>
        <dl className="mt-3 space-y-2 text-sm">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Risk</dt>
            <dd>{risk}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Why it matters</dt>
            <dd>{why}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Mitigation</dt>
            <dd>{mitigation}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
