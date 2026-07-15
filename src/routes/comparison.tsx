import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ModelOutputPanel } from "@/components/ModelOutputPanel";
import { ComparisonChart } from "@/components/ComparisonChart";
import { RecommendationCard } from "@/components/RecommendationCard";
import { WeeklyPlan } from "@/components/WeeklyPlan";
import {
  baseModelOutput,
  comparisonMetrics,
  exampleProfile,
  fineTunedOutput,
} from "@/data/comparisonExamples";

export const Route = createFileRoute("/comparison")({
  head: () => ({
    meta: [
      { title: "Model Comparison — SkillBridge AI" },
      {
        name: "description",
        content:
          "Compare base FLAN-T5-small outputs with the fine-tuned SkillBridge model on the same learner profile.",
      },
    ],
  }),
  component: Comparison,
});

function Comparison() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Model Comparison"
        title="What Did Fine-Tuning Teach the Model?"
        description="The same learner profile, fed to two models. Compare structure, prioritization, and workload realism."
      />

      <Card className="mb-8 border-border/70">
        <CardContent className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Example learner profile
          </p>
          <div className="mt-2 grid gap-2 text-sm md:grid-cols-3">
            <div>
              <span className="text-muted-foreground">Career goal: </span>
              <span className="font-medium">{exampleProfile.career_goal}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Weekly hours: </span>
              <span className="font-medium">{exampleProfile.weekly_hours}h</span>
            </div>
            <div>
              <span className="text-muted-foreground">Level: </span>
              <span className="font-medium">{exampleProfile.experience_level}</span>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {Object.entries(exampleProfile.skill_scores).map(([k, v]) => (
              <Badge key={k} variant="outline">
                {k}: {v}/5
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <ModelOutputPanel
          title="Base FLAN-T5-small"
          tone="base"
          subtitle="Demonstration output — stored example, not a live call."
        >
          <pre className="whitespace-pre-wrap rounded-md bg-secondary/60 p-3 text-xs leading-relaxed">
            {baseModelOutput}
          </pre>
          <ul className="mt-4 space-y-1 text-xs text-muted-foreground">
            <li>• Generic recommendations, no gap prioritization</li>
            <li>• Inconsistent structure</li>
            <li>• Ignores the 4h/week constraint</li>
          </ul>
        </ModelOutputPanel>

        <ModelOutputPanel
          title="Fine-Tuned SkillBridge Model"
          tone="fineTuned"
          subtitle="Demonstration output — stored example, not a live call."
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Priority gap
          </p>
          <p className="text-lg font-semibold">{fineTunedOutput.priority_gap}</p>
          <p className="mt-1 text-xs text-muted-foreground">{fineTunedOutput.why_it_matters}</p>
          <div className="mt-4 grid gap-3">
            {fineTunedOutput.recommendations.slice(0, 2).map((r, i) => (
              <RecommendationCard key={i} rec={r} />
            ))}
          </div>
          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              Weekly plan
            </p>
            <WeeklyPlan items={fineTunedOutput.weekly_plan} />
          </div>
        </ModelOutputPanel>
      </div>

      <Card className="mt-10 border-border/70">
        <CardContent className="p-6">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold">Behavioral metrics (demonstration)</h2>
            <Badge variant="outline">Placeholder values</Badge>
          </div>
          <ComparisonChart data={comparisonMetrics} />
          <p className="mt-4 text-xs text-muted-foreground">
            Replace demonstration values with measured test-set results before final submission.
          </p>
        </CardContent>
      </Card>
    </PageShell>
  );
}
