import pytest
from backend.inference import SkillBridgeModel, extract_json
from backend.schemas import AssessmentPayload, RecommendationResponse


def test_extract_json_from_fenced_output():
    parsed = extract_json('```json\n{"priority_gap":"Statistics"}\n```')
    assert parsed["priority_gap"] == "Statistics"


def test_time_budget_validation_rejects_overrun():
    payload = AssessmentPayload(
        career_goal="Data Science",
        skill_scores={
            "mathematics": 2,
            "statistics": 1,
            "python": 4,
            "machine_learning": 3,
            "data_visualization": 3,
            "sql": 2,
        },
        preferred_formats=["Video", "Project"],
        weekly_hours=2,
        experience_level="Beginner",
        free_only=True,
    )
    response = RecommendationResponse.model_validate(
        {
            "priority_gap": "Statistics",
            "why_it_matters": "Foundational.",
            "recommendations": [
                {"title": "A", "format": "Video", "difficulty": "Beginner", "estimated_hours": 1, "description": "A", "reason": "A"},
                {"title": "B", "format": "Project", "difficulty": "Beginner", "estimated_hours": 1, "description": "B", "reason": "B"},
            ],
            "weekly_plan": [{"day": "Saturday", "activity": "Study", "duration_minutes": 180}],
            "responsibility_note": "Diverse.",
        }
    )
    with pytest.raises(ValueError):
        SkillBridgeModel._validate_time_budget(payload, response)
