import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageShell } from "@/components/PageShell";
import { ArrowRight, BarChart3, Compass, Layers, Target } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SkillBridge AI — Learn What Matters Next" },
      {
        name: "description",
        content:
          "SkillBridge AI identifies your most important knowledge gaps and generates a realistic, diverse learning plan using a fine-tuned language model.",
      },
      { property: "og:title", content: "SkillBridge AI — Learn What Matters Next" },
      {
        property: "og:description",
        content:
          "Knowledge-gap-focused learning recommendations from a fine-tuned FLAN-T5-small model.",
      },
    ],
  }),
  component: Home,
});

const FEATURES = [
  {
    icon: Target,
    title: "Knowledge-Gap Focused",
    body: "Identifies the foundational skill holding your progress back — not just more of what you already know.",
  },
  {
    icon: Layers,
    title: "Diverse Recommendations",
    body: "Mixes videos, reading, interactive practice, and projects so learning sticks in more than one way.",
  },
  {
    icon: Compass,
    title: "Realistic Weekly Plans",
    body: "Fits your available time. No 40-hour crash courses disguised as “quick wins.”",
  },
];

function Home() {
  return (
    <PageShell>
      <section className="rounded-3xl bg-[image:var(--gradient-soft)] p-8 md:p-14">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/60 px-3 py-1 text-xs font-medium text-primary">
            <BarChart3 className="h-3.5 w-3.5" /> Fine-tuned FLAN-T5-small
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
            Learn What <span className="text-primary">Matters Next</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground md:text-xl">
            SkillBridge AI identifies your most important knowledge gaps and creates a
            realistic, diverse learning plan using a fine-tuned language model.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="gap-2">
              <Link to="/assessment">
                Start Assessment <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/comparison">View Model Comparison</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="grid gap-4 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <Card key={title} className="border-border/70 shadow-[var(--shadow-card)]">
              <CardContent className="p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-8 rounded-2xl border border-border bg-card p-8 md:grid-cols-2 md:p-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Why this exists
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
            Most recommenders reinforce what you already consume.
          </h2>
        </div>
        <div className="space-y-4 text-muted-foreground">
          <p>
            Conventional learning platforms optimize engagement — they nudge you toward
            content similar to what you've already watched. That's great for retention
            metrics and terrible for closing real gaps.
          </p>
          <p>
            SkillBridge inverts that. It looks for the foundational skill you're least
            confident in for your career goal and prioritizes filling that gap first, with
            a plan that respects your weekly time budget and mixes formats.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
