import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { RiskCard } from "@/components/RiskCard";
import { ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/responsible-ai")({
  head: () => ({
    meta: [
      { title: "Responsible AI — SkillBridge AI" },
      {
        name: "description",
        content:
          "Risks, mitigations, and honest limitations of the SkillBridge learning recommender.",
      },
    ],
  }),
  component: ResponsibleAI,
});

const RISKS = [
  {
    title: "Recommendation Diversity",
    risk: "The model could collapse toward one dominant format (e.g. only videos).",
    why: "Format monoculture reduces retention and disadvantages learners who need practice or reading to consolidate ideas.",
    mitigation:
      "Fine-tuning targets included diverse formats in every response, and diversity is one of the evaluated behavioral metrics.",
  },
  {
    title: "Realistic Workload Constraints",
    risk: "The model could generate plans that exceed the learner's available weekly hours.",
    why: "Unrealistic plans cause burnout and abandonment — the opposite of the product goal.",
    mitigation:
      "Fine-tuning enforces plans that sum below the learner's stated weekly hours; constraint compliance is measured.",
  },
  {
    title: "Hallucinated Resources",
    risk: "The model may invent course titles, authors, or URLs that don't exist.",
    why: "Fake resources waste learners' time and erode trust in the product.",
    mitigation:
      "The prototype recommends generic resource types (\"an introductory probability video\") instead of specific titles or links. A production version would resolve concrete resources through a curated catalog.",
  },
  {
    title: "Unequal Access Assumptions",
    risk: "Recommendations may assume paid content or stable high-bandwidth internet.",
    why: "Not all learners can afford paid courses or stream long videos reliably.",
    mitigation:
      "The assessment offers a \"free resources only\" toggle. Recommendations aim to be format-mixed so at least some options work in low-bandwidth environments.",
  },
  {
    title: "User Overreliance",
    risk: "Learners may treat the plan as personalized expert advice rather than a starting point.",
    why: "The model has no visibility into the learner's context, prior knowledge, or career market.",
    mitigation:
      "Every plan is labeled as guidance, not guaranteed outcome, and the UI surfaces a responsibility note on every response.",
  },
  {
    title: "Evaluation Limitations",
    risk: "Behavioral metrics do not capture whether learners actually improve.",
    why: "Structural correctness is easy to measure; educational effectiveness is not.",
    mitigation:
      "The Evaluation page explicitly documents what the metrics don't measure and flags results as demonstration rather than validated performance.",
  },
];

function ResponsibleAI() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Responsible AI"
        title="What we're careful about"
        description="Every recommender makes trade-offs. Here are the ones SkillBridge chose and how we try to mitigate them."
      />

      <div className="mb-8 flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-5">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <div>
          <p className="font-semibold">
            SkillBridge provides educational guidance, not guaranteed career or academic outcomes.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Use the plans as a starting point. Combine them with mentorship, community, and your
            own judgment about what your career actually rewards.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {RISKS.map((r) => (
          <RiskCard key={r.title} {...r} />
        ))}
      </div>
    </PageShell>
  );
}
