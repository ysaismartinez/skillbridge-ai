import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageShell, PageHeader } from "@/components/PageShell";
import { MetricCard } from "@/components/MetricCard";
import { ComparisonChart } from "@/components/ComparisonChart";
import evaluation from "@/data/evaluation-results.json";

export const Route = createFileRoute("/evaluation")({
  head: () => ({
    meta: [
      { title: "Evaluation — SkillBridge AI" },
      {
        name: "description",
        content:
          "Demonstration evaluation dashboard: gap accuracy, format compliance, constraint compliance, and diversity.",
      },
    ],
  }),
  component: Evaluation,
});

const METRIC_DESCRIPTIONS: Record<string, string> = {
  "Gap Accuracy": "Percentage of test profiles where the predicted priority gap matches the labeled expected gap.",
  "Format Compliance": "Percentage of responses that match the expected JSON structure and field types.",
  "Constraint Compliance": "Percentage of plans whose total weekly time stays within the learner's stated budget.",
  "Recommendation Diversity": "Percentage of plans that use at least three distinct learning formats.",
};

function Evaluation() {
  const chartData = evaluation.metrics.map((m) => ({
    metric: m.name,
    base: m.base,
    fineTuned: m.fineTuned,
  }));

  return (
    <PageShell>
      <PageHeader
        eyebrow="Evaluation"
        title="How the model performs on the test set"
        description={evaluation.status === "measured" ? `Measured on ${evaluation.sampleSize} held-out profiles.` : "Demonstration metrics only. Train and evaluate the model before final submission."}
      />

      <div className="mb-6 rounded-lg border border-border bg-card px-4 py-3 text-sm">
        <span className="font-medium">Result status: </span>
        <Badge variant={evaluation.status === "measured" ? "default" : "outline"}>
          {evaluation.status === "measured" ? "Measured" : "Demonstration only"}
        </Badge>
        <span className="ml-2 text-muted-foreground">{evaluation.note}</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {evaluation.metrics.map((m) => (
          <MetricCard
            key={m.name}
            name={m.name}
            value={m.fineTuned}
            base={m.base}
            passing={m.passing}
            unit={m.unit}
          />
        ))}
      </div>

      <Card className="mt-8 border-border/70">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold">Base vs. fine-tuned</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Bar comparison across the four behavioral metrics.
          </p>
          <div className="mt-4">
            <ComparisonChart data={chartData} />
          </div>
        </CardContent>
      </Card>

      <Card className="mt-8 border-border/70">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold">How each metric is calculated</h2>
          <dl className="mt-4 grid gap-4 md:grid-cols-2">
            {evaluation.metrics.map((m) => (
              <div key={m.name} className="rounded-lg border border-border p-4">
                <dt className="text-sm font-medium">{m.name}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">
                  {METRIC_DESCRIPTIONS[m.name]}
                </dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <Card className="mt-8 border-border/70">
        <CardContent className="p-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold">Evaluation examples</h2>
            <Badge variant="outline">{evaluation.examples.length} samples</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="pb-2 pr-4 font-medium">Profile</th>
                  <th className="pb-2 pr-4 font-medium">Expected gap</th>
                  <th className="pb-2 pr-4 font-medium">Predicted</th>
                  <th className="pb-2 pr-4 font-medium">Format</th>
                  <th className="pb-2 font-medium">Constraint</th>
                </tr>
              </thead>
              <tbody>
                {evaluation.examples.map((ex) => {
                  const gapOk = ex.expectedGap === ex.predictedGap;
                  return (
                    <tr key={ex.id} className="border-t border-border">
                      <td className="py-3 pr-4">{ex.profile}</td>
                      <td className="py-3 pr-4">{ex.expectedGap}</td>
                      <td className="py-3 pr-4">
                        <span className="flex items-center gap-2">
                          {ex.predictedGap}
                          <Badge variant={gapOk ? "default" : "destructive"}>
                            {gapOk ? "Pass" : "Fail"}
                          </Badge>
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <Badge variant={ex.formatOk ? "default" : "destructive"}>
                          {ex.formatOk ? "Pass" : "Fail"}
                        </Badge>
                      </td>
                      <td className="py-3">
                        <Badge variant={ex.constraintOk ? "default" : "destructive"}>
                          {ex.constraintOk ? "Pass" : "Fail"}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-8 border-warning/40 bg-warning/5">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold">What these metrics do not measure</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            These are structural and behavioral metrics on a small demonstration test set. This
            prototype does not measure long-term educational outcomes — whether learners actually
            close their knowledge gaps, retain material, or advance in their careers.
            Those would require longitudinal user studies well beyond the scope of this project.
          </p>
        </CardContent>
      </Card>
    </PageShell>
  );
}
