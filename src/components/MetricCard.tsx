import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Props {
  name: string;
  value: number;
  unit?: string;
  passing: number;
  base?: number;
}

export function MetricCard({ name, value, unit = "%", passing, base }: Props) {
  const pass = value >= passing;
  return (
    <Card className="border-border/70 shadow-[var(--shadow-card)]">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{name}</p>
          <Badge variant={pass ? "default" : "destructive"}>
            {pass ? "Pass" : "Below target"}
          </Badge>
        </div>
        <p className="mt-2 text-3xl font-semibold tracking-tight">
          {value}
          <span className="text-lg text-muted-foreground">{unit}</span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Target ≥ {passing}
          {unit}
          {typeof base === "number" ? ` · Base ${base}${unit}` : null}
        </p>
      </CardContent>
    </Card>
  );
}
