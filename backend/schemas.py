from typing import Dict, List, Literal
from pydantic import BaseModel, Field, field_validator

CareerGoal = Literal[
    "Data Science",
    "Artificial Intelligence",
    "Software Engineering",
    "Cybersecurity",
    "Business Analytics",
]
ExperienceLevel = Literal["Beginner", "Intermediate", "Advanced"]


class AssessmentPayload(BaseModel):
    career_goal: CareerGoal
    skill_scores: Dict[str, int]
    preferred_formats: List[str] = Field(min_length=1)
    weekly_hours: int = Field(ge=1, le=40)
    experience_level: ExperienceLevel
    free_only: bool = True

    @field_validator("skill_scores")
    @classmethod
    def validate_skill_scores(cls, value: Dict[str, int]) -> Dict[str, int]:
        expected = {
            "mathematics",
            "statistics",
            "python",
            "machine_learning",
            "data_visualization",
            "sql",
        }
        missing = expected - set(value)
        if missing:
            raise ValueError(f"Missing skill scores: {sorted(missing)}")
        if any(score < 1 or score > 5 for score in value.values()):
            raise ValueError("All skill scores must be between 1 and 5")
        return value


class RecommendationItem(BaseModel):
    title: str
    format: str
    difficulty: str
    estimated_hours: float = Field(gt=0)
    description: str
    reason: str


class WeeklyPlanItem(BaseModel):
    day: str
    activity: str
    duration_minutes: int = Field(gt=0)


class RecommendationResponse(BaseModel):
    priority_gap: str
    why_it_matters: str
    recommendations: List[RecommendationItem] = Field(min_length=2, max_length=5)
    weekly_plan: List[WeeklyPlanItem] = Field(min_length=1)
    responsibility_note: str


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    model_path: str
    device: str
