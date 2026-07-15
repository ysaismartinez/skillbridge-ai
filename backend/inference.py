import json
import os
import re
from pathlib import Path
from typing import Any

from .prompting import build_prompt
from .schemas import AssessmentPayload, RecommendationResponse


def extract_json(text: str) -> dict[str, Any]:
    """Extract the first JSON object from model text and reject non-object output."""
    text = text.strip()
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\s*", "", text)
        text = re.sub(r"\s*```$", "", text)
    try:
        parsed = json.loads(text)
        if isinstance(parsed, dict):
            return parsed
    except json.JSONDecodeError:
        pass

    start = text.find("{")
    end = text.rfind("}")
    if start == -1 or end == -1 or end <= start:
        raise ValueError("Model output did not contain a JSON object")
    parsed = json.loads(text[start : end + 1])
    if not isinstance(parsed, dict):
        raise ValueError("Model output JSON was not an object")
    return parsed


class SkillBridgeModel:
    def __init__(self, model_path: str | None = None) -> None:
        self.model_path = model_path or os.getenv("MODEL_PATH", "models/skillbridge-flan-t5-small")
        self._tokenizer = None
        self._model = None
        self.device = "not-loaded"

    @property
    def loaded(self) -> bool:
        return self._model is not None and self._tokenizer is not None

    def load(self) -> None:
        if self.loaded:
            return
        path = Path(self.model_path)
        if not path.exists() and "/" not in self.model_path:
            raise FileNotFoundError(
                f"Model not found at {self.model_path}. Run scripts/train_model.py or set MODEL_PATH."
            )
        try:
            import torch
            from transformers import AutoModelForSeq2SeqLM, AutoTokenizer
        except ImportError as exc:
            raise RuntimeError("Install requirements.txt before loading the model") from exc

        self._tokenizer = AutoTokenizer.from_pretrained(self.model_path)
        self._model = AutoModelForSeq2SeqLM.from_pretrained(self.model_path)
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        self._model.to(self.device)
        self._model.eval()

    def generate(self, payload: AssessmentPayload) -> RecommendationResponse:
        self.load()
        import torch

        prompt = build_prompt(payload)
        inputs = self._tokenizer(prompt, return_tensors="pt", truncation=True, max_length=512)
        inputs = {key: value.to(self.device) for key, value in inputs.items()}
        with torch.inference_mode():
            output = self._model.generate(
                **inputs,
                max_new_tokens=420,
                num_beams=4,
                do_sample=False,
                repetition_penalty=1.08,
                early_stopping=True,
            )
        decoded = self._tokenizer.decode(output[0], skip_special_tokens=True)
        response = RecommendationResponse.model_validate(extract_json(decoded))
        self._validate_time_budget(payload, response)
        return response

    @staticmethod
    def _validate_time_budget(
        payload: AssessmentPayload, response: RecommendationResponse
    ) -> None:
        total_minutes = sum(item.duration_minutes for item in response.weekly_plan)
        if total_minutes > payload.weekly_hours * 60:
            raise ValueError(
                f"Generated plan exceeds weekly budget: {total_minutes} > {payload.weekly_hours * 60} minutes"
            )
