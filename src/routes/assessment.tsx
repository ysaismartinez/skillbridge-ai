import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { PageShell, PageHeader } from "@/components/PageShell";
import { SkillRating } from "@/components/SkillRating";
import { AssessmentStepper } from "@/components/AssessmentStepper";
import { setAssessment } from "@/stores/assessmentStore";
import type {
  AssessmentPayload,
  CareerGoal,
  ExperienceLevel,
  LearningFormat,
  SkillScores,
} from "@/types/recommendation";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/assessment")({
  head: () => ({
    meta: [
      { title: "Assessment — SkillBridge AI" },
      {
        name: "description",
        content: "Tell SkillBridge about your goal, skill confidence, and study preferences.",
      },
    ],
  }),
  component: Assessment,
});

const CAREER_GOALS: CareerGoal[] = [
  "Data Science",
  "Artificial Intelligence",
  "Software Engineering",
  "Cybersecurity",
  "Business Analytics",
];
const FORMATS: LearningFormat[] = ["Video", "Reading", "Interactive Practice", "Project", "Course"];
const HOURS = [2, 4, 6, 8];
const LEVELS: ExperienceLevel[] = ["Beginner", "Intermediate", "Advanced"];
const STEPS = ["Career goal", "Skill confidence", "Preferences"];

const SKILL_FIELDS: Array<{ key: keyof SkillScores; label: string }> = [
  { key: "mathematics", label: "Mathematics" },
  { key: "statistics", label: "Statistics" },
  { key: "python", label: "Python" },
  { key: "machine_learning", label: "Machine Learning" },
  { key: "data_visualization", label: "Data Visualization" },
  { key: "sql", label: "SQL" },
];

function Assessment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [goal, setGoal] = useState<CareerGoal | "">("");
  const [scores, setScores] = useState<SkillScores>({
    mathematics: 3,
    statistics: 3,
    python: 3,
    machine_learning: 3,
    data_visualization: 3,
    sql: 3,
  });
  const [formats, setFormats] = useState<LearningFormat[]>(["Video", "Interactive Practice"]);
  const [hours, setHours] = useState(4);
  const [level, setLevel] = useState<ExperienceLevel>("Beginner");
  const [freeOnly, setFreeOnly] = useState(true);

  const next = () => {
    setError(null);
    if (step === 0 && !goal) return setError("Select a career goal to continue.");
    if (step === 2 && formats.length === 0)
      return setError("Pick at least one preferred learning format.");
    if (step < STEPS.length - 1) setStep(step + 1);
    else submit();
  };
  const back = () => setStep((s) => Math.max(0, s - 1));

  const toggleFormat = (f: LearningFormat) =>
    setFormats((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));

  const submit = () => {
    if (!goal) return;
    const payload: AssessmentPayload = {
      career_goal: goal,
      skill_scores: scores,
      preferred_formats: formats,
      weekly_hours: hours,
      experience_level: level,
      free_only: freeOnly,
    };
    setAssessment(payload);
    navigate({ to: "/recommendations" });
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow="Assessment"
        title="Tell us what you're working toward"
        description="Three quick steps. We'll use this to find the foundational skill most worth strengthening next."
      />

      <div className="mb-8">
        <AssessmentStepper steps={STEPS} current={step} />
      </div>

      <Card className="border-border/70 shadow-[var(--shadow-card)]">
        <CardContent className="p-6 md:p-8">
          {step === 0 && (
            <div>
              <h2 className="text-lg font-semibold">Which career goal fits you best?</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                We tailor recommendations to what this role actually needs.
              </p>
              <RadioGroup
                className="mt-5 grid gap-2 sm:grid-cols-2"
                value={goal}
                onValueChange={(v) => setGoal(v as CareerGoal)}
              >
                {CAREER_GOALS.map((g) => (
                  <Label
                    key={g}
                    htmlFor={`goal-${g}`}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-border p-4 hover:border-primary/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                  >
                    <RadioGroupItem id={`goal-${g}`} value={g} />
                    <span className="text-sm font-medium">{g}</span>
                  </Label>
                ))}
              </RadioGroup>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-lg font-semibold">Rate your confidence in each skill</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                1 = I've never used it, 5 = I could teach it. Be honest — the lowest score is what we focus on.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {SKILL_FIELDS.map((s) => (
                  <SkillRating
                    key={s.key}
                    id={`skill-${s.key}`}
                    label={s.label}
                    value={scores[s.key]}
                    onChange={(v) => setScores((prev) => ({ ...prev, [s.key]: v }))}
                  />
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold">Preferred learning formats</h2>
                <p className="mt-1 text-sm text-muted-foreground">Pick one or more.</p>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {FORMATS.map((f) => (
                    <Label
                      key={f}
                      htmlFor={`fmt-${f}`}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-border p-3 hover:border-primary/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                    >
                      <Checkbox
                        id={`fmt-${f}`}
                        checked={formats.includes(f)}
                        onCheckedChange={() => toggleFormat(f)}
                      />
                      <span className="text-sm font-medium">{f}</span>
                    </Label>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold">Available study time per week</h2>
                <RadioGroup
                  className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
                  value={String(hours)}
                  onValueChange={(v) => setHours(Number(v))}
                >
                  {HOURS.map((h) => (
                    <Label
                      key={h}
                      htmlFor={`hr-${h}`}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border p-3 hover:border-primary/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                    >
                      <RadioGroupItem id={`hr-${h}`} value={String(h)} />
                      <span className="text-sm font-medium">{h} hours</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              <div>
                <h2 className="text-lg font-semibold">Experience level</h2>
                <RadioGroup
                  className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3"
                  value={level}
                  onValueChange={(v) => setLevel(v as ExperienceLevel)}
                >
                  {LEVELS.map((l) => (
                    <Label
                      key={l}
                      htmlFor={`lvl-${l}`}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border p-3 hover:border-primary/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                    >
                      <RadioGroupItem id={`lvl-${l}`} value={l} />
                      <span className="text-sm font-medium">{l}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <div>
                  <p className="text-sm font-medium">Free resources only</p>
                  <p className="text-xs text-muted-foreground">
                    Only recommend materials that are freely available.
                  </p>
                </div>
                <Switch
                  checked={freeOnly}
                  onCheckedChange={setFreeOnly}
                  aria-label="Free resources only"
                />
              </div>
            </div>
          )}

          {error && (
            <p role="alert" className="mt-4 text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="mt-8 flex justify-between">
            <Button variant="outline" onClick={back} disabled={step === 0} className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <Button onClick={next} className="gap-2">
              {step === STEPS.length - 1 ? "Generate plan" : "Continue"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
