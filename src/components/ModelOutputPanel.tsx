import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  tone?: "base" | "fineTuned";
  children: ReactNode;
}

export function ModelOutputPanel({ title, subtitle, tone = "base", children }: Props) {
  return (
    <Card
      className={
        tone === "fineTuned"
          ? "border-primary/40 shadow-[var(--shadow-elevated)]"
          : "border-border/70"
      }
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base">{title}</CardTitle>
          <Badge variant={tone === "fineTuned" ? "default" : "outline"}>
            {tone === "fineTuned" ? "Fine-tuned" : "Base"}
          </Badge>
        </div>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </CardHeader>
      <CardContent className="text-sm">{children}</CardContent>
    </Card>
  );
}
