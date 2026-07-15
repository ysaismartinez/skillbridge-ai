import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageShell, PageHeader } from "@/components/PageShell";
import { RecommendationCard } from "@/components/RecommendationCard";
import { WeeklyPlan } from "@/components/WeeklyPlan";
import { ResponsibilityNotice } from "@/components/ResponsibilityNotice";
import { LoadingRecommendation } from "@/components/LoadingRecommendation";
import { ApiErrorState } from "@/components/ApiErrorState";
import { fetchRecommendation, hasConfiguredApi } from "@/services/modelApi";
import { getAssessment } from "@/stores/assessmentStore";
import type { RecommendationResponse } from "@/types/recommendation";
import { Sparkles, Target } from "lucide-react";

export const Route = createFileRoute("/recommendations")({
  head: () => ({
    meta: [
      { title: "Your Learning Plan — SkillBridge AI" },
      { name: "description", content: "A responsible, gap-focused weekly learning plan." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Recommendations,
});

function Recommendations() {
  const [state, setState] = useState<
    | { status: "idle" }
    | { status: "loading" }
    | { status: "error"; message: string }
    | { status: "success"; data: RecommendationResponse; demo: boolean }
  >({ status: "idle" });
  const [demoMode, setDemoMode] = useState(!hasConfiguredApi());
  const assessment = getAssessment();

  const run = useCallback(
    async (forceDemo?: boolean) => {
      if (!assessment) return;
      setState({ status: "loading" });
      try {
        const data = await fetchRecommendation(assessment, {
          demo: forceDemo ?? demoMode,
        });
        setState({ status: "success", data, demo: !!(forceDemo ?? demoMode) || !hasConfiguredApi() });
      } catch (err) {
        setState({
          status: "error",
          message: err instanceof Error ? err.message : "Unknown error",
        });
      }
    },
    [assessment, demoMode],
  );

  useEffect(() => {
    if (assessment && state.status === "idle") run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assessment]);

  if (!assessment) {
    return (
      <PageShell>
        <PageHeader
          eyebrow="No assessment"
          title="Start with a quick assessment"
          description="We need your career goal and skill confidence before we can build a plan."
        />
        <Button asChild>
          <Link to="/assessment">Take the assessment</Link>
        </Button>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Your plan"
        title="A responsible, gap-focused learning plan"
        description={`Tailored to ${assessment.career_goal} · ${assessment.weekly_hours}h/week · ${assessment.experience_level}`}
      />

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <label className="flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm">
          <input
            type="checkbox"
            checked={demoMode}
            onChange={(e) => {
              const next = e.target.checked;
              setDemoMode(next);
              run(next);
            }}
            className="h-4 w-4 accent-primary"
            aria-label="Demo mode"
          />
          <span>Demo Mode</span>
          {!hasConfiguredApi() && (
            <span className="text-xs text-muted-foreground">(no API configured)</span>
          )}
        </label>
        <Button variant="outline" size="sm" onClick={() => run()}>
          Regenerate
        </Button>
      </div>

      {state.status === "loading" && <LoadingRecommendation />}

      {state.status === "error" && (
        <ApiErrorState
          message={state.message}
          onRetry={() => run(false)}
          onDemo={() => {
            setDemoMode(true);
            run(true);
          }}
        />
      )}

      {state.status === "success" && (
        <div className="space-y-8">
          {state.demo && (
            <div className="rounded-lg border border-warning/40 bg-warning/10 px-4 py-2 text-sm">
              <span className="font-medium">Demo Mode:</span> showing generated example
              data. Set <code className="rounded bg-background/60 px-1">VITE_MODEL_API_URL</code>{" "}
              to connect the FastAPI model service.
            </div>
          )}

          <Card className="border-primary/40 bg-[image:var(--gradient-soft)] shadow-[var(--shadow-elevated)]">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-2 text-primary">
                <Target className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Priority knowledge gap
                </span>
              </div>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                {state.data.priority_gap}
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">{state.data.why_it_matters}</p>
            </CardContent>
          </Card>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Recommendations</h2>
              <Badge variant="outline">{state.data.recommendations.length} items</Badge>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {state.data.recommendations.map((r, i) => (
                <RecommendationCard key={i} rec={r} />
              ))}
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-[2fr_1fr]">
            <div>
              <h2 className="mb-3 text-xl font-semibold">Weekly plan</h2>
              <WeeklyPlan items={state.data.weekly_plan} />
            </div>
            <div className="space-y-4">
              <ResponsibilityNotice note={state.data.responsibility_note} />
              <Card className="border-border/70">
                <CardContent className="p-5">
                  <Accordion type="single" collapsible>
                    <AccordionItem value="how" className="border-none">
                      <AccordionTrigger className="py-0">
                        <span className="flex items-center gap-2 text-sm font-medium">
                          <Sparkles className="h-4 w-4 text-primary" />
                          How was this generated?
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="pt-3 text-sm text-muted-foreground">
                        Your assessment is sent as JSON to a FastAPI service running a
                        fine-tuned FLAN-T5-small model. The model identifies your
                        lowest-confidence foundational skill, explains why it matters
                        for {assessment.career_goal}, and generates a diverse set of
                        recommendations that fit your weekly hours.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      )}
    </PageShell>
  );
}
