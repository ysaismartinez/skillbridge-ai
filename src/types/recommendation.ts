export type CareerGoal =
  | "Data Science"
  | "Artificial Intelligence"
  | "Software Engineering"
  | "Cybersecurity"
  | "Business Analytics";

export type LearningFormat = "Video" | "Reading" | "Interactive Practice" | "Project" | "Course";
export type ExperienceLevel = "Beginner" | "Intermediate" | "Advanced";

export interface SkillScores {
  mathematics: number;
  statistics: number;
  python: number;
  machine_learning: number;
  data_visualization: number;
  sql: number;
}

export interface AssessmentPayload {
  career_goal: CareerGoal;
  skill_scores: SkillScores;
  preferred_formats: LearningFormat[];
  weekly_hours: number;
  experience_level: ExperienceLevel;
  free_only: boolean;
}

export interface Recommendation {
  title: string;
  format: LearningFormat | string;
  difficulty: ExperienceLevel | string;
  estimated_hours: number;
  description: string;
  reason: string;
}

export interface WeeklyPlanItem {
  day: string;
  activity: string;
  duration_minutes: number;
}

export interface RecommendationResponse {
  priority_gap: string;
  why_it_matters: string;
  recommendations: Recommendation[];
  weekly_plan: WeeklyPlanItem[];
  responsibility_note: string;
}