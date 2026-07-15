import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import type { Recommendation } from "@/types/recommendation";

export function RecommendationCard({ rec }: { rec: Recommendation }) {
  return (
    <Card className="border-border/70 shadow-[var(--shadow-card)]">
      <CardContent className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="text-base font-semibold">{rec.title}</h3>
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="secondary">{rec.format}</Badge>
            <Badge variant="outline">{rec.difficulty}</Badge>
            <Badge variant="outline" className="gap-1">
              <Clock className="h-3 w-3" /> {rec.estimated_hours}h
            </Badge>
          </div>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{rec.description}</p>
        <p className="mt-3 rounded-md bg-secondary/60 px-3 py-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Why this: </span>
          {rec.reason}
        </p>
      </CardContent>
    </Card>
  );
}
