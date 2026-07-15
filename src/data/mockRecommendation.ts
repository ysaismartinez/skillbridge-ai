import type { AssessmentPayload, RecommendationResponse } from "@/types/recommendation";

const SKILL_LABELS: Record<keyof AssessmentPayload["skill_scores"], string> = {
  mathematics: "Mathematics",
  statistics: "Statistics",
  python: "Python",
  machine_learning: "Machine Learning",
  data_visualization: "Data Visualization",
  sql: "SQL",
};

export function mockRecommendation(payload: AssessmentPayload): RecommendationResponse {
  const entries = Object.entries(payload.skill_scores) as Array<
    [keyof AssessmentPayload["skill_scores"], number]
  >;
  const lowest = entries.reduce((a, b) => (b[1] < a[1] ? b : a));
  const gapLabel = SKILL_LABELS[lowest[0]];
  const formats = payload.preferred_formats.length
    ? payload.preferred_formats
    : ["Video", "Reading", "Interactive Practice"];

  const recs = [
    {
      title: `Foundations of ${gapLabel}`,
      format: formats[0] ?? "Video",
      difficulty: "Beginner",
      estimated_hours: 1,
      description: `A concise introduction to the core ideas in ${gapLabel} you will build on later.`,
      reason: `${gapLabel} is your lowest-confidence foundational skill for ${payload.career_goal}.`,
    },
    {
      title: `Applied ${gapLabel} Practice`,
      format: formats[1] ?? "Interactive Practice",
      difficulty: payload.experience_level,
      estimated_hours: 1.5,
      description: `Hands-on practice reinforcing ${gapLabel} concepts through short exercises.`,
      reason: "Interactive practice strengthens recall and reduces the theory-only trap.",
    },
    {
      title: `Mini Project: ${payload.career_goal} + ${gapLabel}`,
      format: formats[2] ?? "Project",
      difficulty: payload.experience_level,
      estimated_hours: Math.max(1, payload.weekly_hours - 2.5),
      description: `Ship a small artifact that applies ${gapLabel} in a ${payload.career_goal} context.`,
      reason: "Projects diversify formats and consolidate learning.",
    },
  ];

  const weekly_plan = [
    { day: "Monday", activity: `Read a short primer on ${gapLabel}`, duration_minutes: 30 },
    { day: "Wednesday", activity: `Watch a lesson on ${gapLabel}`, duration_minutes: 45 },
    { day: "Friday", activity: "Interactive practice set", duration_minutes: 45 },
    { day: "Saturday", activity: "Work on the mini project", duration_minutes: 60 },
  ];

  return {
    priority_gap: gapLabel,
    why_it_matters: `${gapLabel} underpins many advanced topics in ${payload.career_goal}. Strengthening it early makes later material dramatically easier.`,
    recommendations: recs,
    weekly_plan,
    responsibility_note: `This demonstration plan uses ${new Set(recs.map((r) => r.format)).size} different formats and stays within ${payload.weekly_hours} hours per week.`,
  };
}
