#!/usr/bin/env python3
"""Generate reproducible synthetic SFT examples for SkillBridge AI."""
import argparse
import json
import random
from pathlib import Path

SKILLS = ["mathematics", "statistics", "python", "machine_learning", "data_visualization", "sql"]
GOALS = {
    "Data Science": ["statistics", "python", "sql", "data_visualization", "mathematics", "machine_learning"],
    "Artificial Intelligence": ["mathematics", "python", "machine_learning", "statistics", "sql", "data_visualization"],
    "Software Engineering": ["python", "sql", "mathematics", "data_visualization", "statistics", "machine_learning"],
    "Cybersecurity": ["python", "sql", "mathematics", "statistics", "data_visualization", "machine_learning"],
    "Business Analytics": ["sql", "data_visualization", "statistics", "mathematics", "python", "machine_learning"],
}
FORMATS = ["Video", "Reading", "Interactive Practice", "Project", "Course"]
DAYS = ["Tuesday", "Thursday", "Saturday"]


def priority_gap(goal: str, scores: dict[str, int]) -> str:
    rank = {skill: index for index, skill in enumerate(GOALS[goal])}
    return min(SKILLS, key=lambda skill: (scores[skill], rank[skill]))


def title_case(skill: str) -> str:
    return skill.replace("_", " ").title()


def make_target(profile: dict, rng: random.Random) -> dict:
    gap = priority_gap(profile["career_goal"], profile["skill_scores"])
    gap_label = title_case(gap)
    preferred = list(dict.fromkeys(profile["preferred_formats"] + FORMATS))
    selected = preferred[:3]
    budget_minutes = profile["weekly_hours"] * 60
    minutes = max(30, min(75, budget_minutes // 3))
    plan_minutes = [minutes, minutes, max(30, budget_minutes - (2 * minutes))]
    while sum(plan_minutes) > budget_minutes:
        plan_minutes[-1] -= 5

    recommendations = []
    verbs = ["Build", "Practice", "Apply"]
    for i, fmt in enumerate(selected):
        recommendations.append(
            {
                "title": f"{verbs[i]} {gap_label} Foundations",
                "format": fmt,
                "difficulty": profile["experience_level"],
                "estimated_hours": round(plan_minutes[i] / 60, 1),
                "description": f"Complete a focused {fmt.lower()} activity covering core {gap_label.lower()} concepts.",
                "reason": f"{gap_label} is the highest-priority gap for the learner's {profile['career_goal']} goal.",
            }
        )

    weekly_plan = [
        {
            "day": DAYS[i],
            "activity": recommendations[i]["title"],
            "duration_minutes": plan_minutes[i],
        }
        for i in range(3)
    ]
    return {
        "priority_gap": gap_label,
        "why_it_matters": f"{gap_label} is a low-confidence foundational skill that supports progress toward {profile['career_goal']}.",
        "recommendations": recommendations,
        "weekly_plan": weekly_plan,
        "responsibility_note": f"This plan uses {len(set(selected))} learning formats and stays within {profile['weekly_hours']} hours per week.",
    }


def make_profile(rng: random.Random) -> dict:
    goal = rng.choice(list(GOALS))
    scores = {skill: rng.randint(1, 5) for skill in SKILLS}
    forced_gap = rng.choice(GOALS[goal][:4])
    scores[forced_gap] = 1
    formats = rng.sample(FORMATS, k=rng.choice([2, 3]))
    return {
        "career_goal": goal,
        "skill_scores": scores,
        "preferred_formats": formats,
        "weekly_hours": rng.choice([2, 4, 6, 8]),
        "experience_level": rng.choice(["Beginner", "Intermediate", "Advanced"]),
        "free_only": rng.choice([True, True, False]),
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--count", type=int, default=300)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--output", default="data/raw/skillbridge_sft.jsonl")
    args = parser.parse_args()
    rng = random.Random(args.seed)
    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)

    with output.open("w", encoding="utf-8") as handle:
        for index in range(args.count):
            profile = make_profile(rng)
            record = {
                "id": f"sample-{index:04d}",
                "input": profile,
                "output": make_target(profile, rng),
            }
            handle.write(json.dumps(record, ensure_ascii=False) + "\n")
    print(f"Wrote {args.count} examples to {output}")


if __name__ == "__main__":
    main()
