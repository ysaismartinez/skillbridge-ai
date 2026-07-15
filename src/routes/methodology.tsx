import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Methodology — SkillBridge AI" },
      {
        name: "description",
        content:
          "How the SkillBridge model was fine-tuned, what data it saw, and what it learned to do.",
      },
    ],
  }),
  component: Methodology,
});

const PIPELINE = [
  "Learner Assessment",
  "Lovable React Frontend",
  "FastAPI Model Service",
  "Fine-Tuned FLAN-T5-small",
  "Structured Recommendation",
];

const BEHAVIORS = [
  "Identify the priority knowledge gap",
  "Explain career relevance in one paragraph",
  "Diversify learning formats across recommendations",
  "Respect weekly time constraints",
  "Produce consistent structured output",
];

const EVAL = [
  { name: "Gap accuracy", body: "Does the predicted priority gap match the labeled expected gap?" },
  { name: "Format compliance", body: "Does the response follow the expected JSON schema and field types?" },
  { name: "Constraint compliance", body: "Does the total weekly time fit within the learner's stated hours?" },
  { name: "Recommendation diversity", body: "Does the plan use at least three distinct formats?" },
];

function Methodology() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Methodology"
        title="How SkillBridge works under the hood"
        description="A short, honest write-up of the model, data, training approach, and evaluation."
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-border/70">
          <CardContent className="p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Model</p>
            <p className="mt-1 text-lg font-semibold">google/flan-t5-small</p>
            <p className="mt-2 text-sm text-muted-foreground">
              A compact instruction-tuned seq2seq model, chosen for fast inference and ease of
              fine-tuning on a small labeled dataset.
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/70">
          <CardContent className="p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Training strategy
            </p>
            <p className="mt-1 text-lg font-semibold">Supervised fine-tuning</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Paired learner profiles with responsible learning plans as targets. The model learns
              to map assessments to structured JSON recommendations.
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/70 md:col-span-2">
          <CardContent className="p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Training data
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              A small synthetic dataset containing learner goals, skill confidence scores,
              preferred formats, weekly time budgets, and target recommendation responses. The
              targets were authored to explicitly demonstrate gap-first prioritization, diverse
              formats, and workload realism.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8 border-border/70">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold">Learned behavior</h2>
          <ul className="mt-3 grid gap-2 text-sm md:grid-cols-2">
            {BEHAVIORS.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2 rounded-lg border border-border bg-secondary/30 p-3"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="mt-8 border-border/70">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold">Evaluation</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Four behavioral metrics; see the Evaluation page for demonstration results.
          </p>
          <dl className="mt-4 grid gap-3 md:grid-cols-2">
            {EVAL.map((e) => (
              <div key={e.name} className="rounded-lg border border-border p-4">
                <dt className="text-sm font-medium">{e.name}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{e.body}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <Card className="mt-8 border-border/70">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold">Architecture</h2>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {PIPELINE.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm font-medium">
                  {step}
                </span>
                {i < PIPELINE.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="mt-8 border-border/70">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold">Environment & setup</h2>
          <div className="mt-3 space-y-3 text-sm text-muted-foreground">
            <p>
              Configure the FastAPI endpoint by setting{" "}
              <code className="rounded bg-secondary px-1.5 py-0.5">VITE_MODEL_API_URL</code> to the
              base URL of your model service (e.g. <code className="rounded bg-secondary px-1.5 py-0.5">http://localhost:8000</code>).
              The frontend POSTs assessments to <code className="rounded bg-secondary px-1.5 py-0.5">/recommend</code>.
            </p>
            <p>
              When the variable is unset, the app runs in <strong>Demo Mode</strong>, generating
              plans from a local mock so reviewers can explore the interface without a live model.
            </p>
            <p>
              Local setup: <code className="rounded bg-secondary px-1.5 py-0.5">bun install</code>{" "}
              then <code className="rounded bg-secondary px-1.5 py-0.5">bun run dev</code>. See{" "}
              <code className="rounded bg-secondary px-1.5 py-0.5">.env.example</code> for the
              environment variable template.
            </p>
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
