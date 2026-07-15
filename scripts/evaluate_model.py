#!/usr/bin/env python3
"""Evaluate base and fine-tuned models with behavioral, rubric-aligned metrics."""
import argparse
import json
from pathlib import Path
from typing import Any

from backend.inference import SkillBridgeModel
from backend.schemas import AssessmentPayload, RecommendationResponse


def normalized_gap(value: str) -> str:
    return value.lower().replace("_", " ").strip()


def score_response(expected: dict, predicted: RecommendationResponse, payload: AssessmentPayload) -> dict[str, bool]:
    total_minutes = sum(item.duration_minutes for item in predicted.weekly_plan)
    formats = {item.format.lower() for item in predicted.recommendations}
    return {
        "gap": normalized_gap(predicted.priority_gap) == normalized_gap(expected["priority_gap"]),
        "format": bool(predicted.why_it_matters and predicted.responsibility_note and len(predicted.recommendations) >= 2),
        "constraint": total_minutes <= payload.weekly_hours * 60,
        "diversity": len(formats) >= 2,
    }


def aggregate(rows: list[dict[str, bool]]) -> dict[str, int]:
    if not rows:
        return {"gap": 0, "format": 0, "constraint": 0, "diversity": 0}
    return {key: round(100 * sum(row[key] for row in rows) / len(rows)) for key in rows[0]}


def evaluate(model_path: str, samples: list[dict], limit: int) -> tuple[dict[str, int], list[dict[str, Any]]]:
    model = SkillBridgeModel(model_path)
    scores = []
    examples = []
    for record in samples[:limit]:
        payload = AssessmentPayload.model_validate(record["input"])
        try:
            predicted = model.generate(payload)
            row = score_response(record["output"], predicted, payload)
            predicted_gap = predicted.priority_gap
        except Exception:
            row = {"gap": False, "format": False, "constraint": False, "diversity": False}
            predicted_gap = "Invalid output"
        scores.append(row)
        examples.append(
            {
                "id": record["id"],
                "profile": f"{payload.career_goal} / low {record['output']['priority_gap'].lower()}",
                "expectedGap": record["output"]["priority_gap"],
                "predictedGap": predicted_gap,
                "formatOk": row["format"],
                "constraintOk": row["constraint"],
            }
        )
    return aggregate(scores), examples


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", default="data/raw/skillbridge_sft.jsonl")
    parser.add_argument("--base-model", default="google/flan-t5-small")
    parser.add_argument("--fine-tuned-model", default="models/skillbridge-flan-t5-small")
    parser.add_argument("--limit", type=int, default=30)
    parser.add_argument("--output", default="data/outputs/evaluation-results.json")
    parser.add_argument("--frontend-output", default="src/data/evaluation-results.json")
    args = parser.parse_args()

    with open(args.data, encoding="utf-8") as handle:
        samples = [json.loads(line) for line in handle if line.strip()]
    test_samples = samples[-args.limit :]
    base, _ = evaluate(args.base_model, test_samples, args.limit)
    fine, examples = evaluate(args.fine_tuned_model, test_samples, args.limit)

    labels = [
        ("Gap Accuracy", "gap", 75),
        ("Format Compliance", "format", 80),
        ("Constraint Compliance", "constraint", 75),
        ("Recommendation Diversity", "diversity", 70),
    ]
    output = {
        "status": "measured",
        "sampleSize": len(test_samples),
        "metrics": [
            {"name": label, "base": base[key], "fineTuned": fine[key], "unit": "%", "passing": passing}
            for label, key, passing in labels
        ],
        "examples": examples[:8],
        "note": "Measured by scripts/evaluate_model.py on the held-out synthetic test set.",
    }
    for path_string in [args.output, args.frontend_output]:
        path = Path(path_string)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(output, indent=2), encoding="utf-8")
    print(json.dumps(output["metrics"], indent=2))


if __name__ == "__main__":
    main()
