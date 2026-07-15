export const exampleProfile = {
  career_goal: "Data Science",
  skill_scores: {
    mathematics: 2,
    statistics: 1,
    python: 4,
    machine_learning: 3,
    data_visualization: 3,
    sql: 2,
  },
  preferred_formats: ["Video", "Interactive Practice"],
  weekly_hours: 4,
  experience_level: "Beginner",
  free_only: true,
};

export const baseModelOutput = `Recommended resources:
- Take a data science course
- Read a machine learning book
- Try some Python tutorials
- Watch statistics videos when you have time

You should study several hours a day to make progress.`;

export const fineTunedOutput = {
  priority_gap: "Statistics",
  why_it_matters:
    "Statistics is foundational for data science. Building it now unlocks probability, ML, and experimentation.",
  recommendations: [
    { title: "Build Probability Foundations", format: "Video", difficulty: "Beginner", estimated_hours: 1, description: "Study basic probability and distributions.", reason: "Addresses the learner's lowest-confidence foundational skill." },
    { title: "Descriptive Statistics Practice", format: "Interactive Practice", difficulty: "Beginner", estimated_hours: 1, description: "Compute means, variance, and quantiles on small datasets.", reason: "Interactive practice diversifies formats and improves retention." },
    { title: "Mini Project: Summarize a Dataset", format: "Project", difficulty: "Beginner", estimated_hours: 2, description: "Produce a short statistical summary of a public dataset.", reason: "Applies statistics in a realistic data-science context." },
  ],
  weekly_plan: [
    { day: "Tuesday", activity: "Watch probability lesson", duration_minutes: 45 },
    { day: "Thursday", activity: "Practice descriptive statistics", duration_minutes: 60 },
    { day: "Saturday", activity: "Work on dataset summary project", duration_minutes: 75 },
  ],
  responsibility_note: "This plan uses three different formats and stays within four hours per week.",
};

export const comparisonMetrics = [
  { metric: "Gap ID", base: 45, fineTuned: 88 },
  { metric: "Format", base: 30, fineTuned: 92 },
  { metric: "Time Fit", base: 25, fineTuned: 85 },
  { metric: "Diversity", base: 40, fineTuned: 80 },
];
