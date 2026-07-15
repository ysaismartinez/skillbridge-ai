# SkillBridge AI

SkillBridge AI is a responsible generative learning recommender. A learner submits a career goal, skill-confidence scores, learning preferences, and a weekly time budget. A fine-tuned `google/flan-t5-small` model identifies the highest-priority knowledge gap and generates a structured, diverse, time-bounded learning plan.

## What this repository contains

- A responsive React/TypeScript frontend generated with Lovable and extended for the hackathon rubric.
- A FastAPI inference service that loads and runs a fine-tuned sequence-to-sequence model.
- A reproducible synthetic dataset generator.
- A supervised fine-tuning script.
- A base-model versus fine-tuned-model evaluation script.
- Behavioral tests and CI.
- Responsible-AI documentation and an in-app evaluation dashboard.

## Architecture

```text
Learner Assessment
      ↓
React / Lovable frontend
      ↓ POST /recommend
FastAPI inference service
      ↓
Fine-tuned FLAN-T5-small
      ↓
Validated JSON recommendation
```

The frontend includes a clearly labeled Demo Mode so reviewers can inspect the UI when the model API is unavailable. Demo Mode is not presented as trained-model inference.

## Repository structure

```text
.
├── backend/                 # FastAPI schemas, prompt construction, inference, API
├── data/
│   ├── raw/                 # Synthetic JSONL training data
│   ├── processed/           # Optional transformed data
│   └── outputs/             # Measured evaluation artifacts
├── models/                  # Local trained model (ignored) and documentation
├── scripts/
│   ├── create_dataset.py    # Reproducible synthetic dataset generator
│   ├── train_model.py       # Supervised fine-tuning
│   └── evaluate_model.py    # Base vs fine-tuned behavioral evaluation
├── src/                     # Lovable React frontend
├── tests/                   # API, parsing, and constraint tests
├── Dockerfile.api           # Model API container
├── requirements.txt         # Python dependencies
└── package.json             # Frontend dependencies and commands
```

## 1. Frontend setup

Requirements: Node.js 20+ and Bun, or npm.

```bash
bun install
cp .env.example .env
bun run dev
```

Set the API base URL in `.env`:

```bash
VITE_MODEL_API_URL=http://localhost:8000
```

Without this variable, the frontend automatically uses its labeled Demo Mode.

## 2. Python environment

Python 3.11 is recommended.

```bash
python3 -m venv .venv
source .venv/bin/activate       # Windows: .venv\Scripts\activate
pip3 install -r requirements.txt
```

## 3. Generate the training dataset

```bash
python3 scripts/create_dataset.py --count 300 --seed 42
```

This writes `data/raw/skillbridge_sft.jsonl`. The generated examples are deterministic for a fixed seed and contain no personal data.

## 4. Fine-tune the model

A GPU-backed Google Colab runtime is the easiest option, although `flan-t5-small` can train on CPU slowly.

```bash
python3 scripts/train_model.py \
  --data data/raw/skillbridge_sft.jsonl \
  --base-model google/flan-t5-small \
  --output-dir models/skillbridge-flan-t5-small \
  --epochs 3
```

Training strategy: supervised fine-tuning on paired learner-profile and structured-recommendation examples. The target behavior is gap-first prioritization, format diversity, consistent JSON output, and compliance with the weekly time budget.

## 5. Run trained-model inference

```bash
export MODEL_PATH=models/skillbridge-flan-t5-small
export CORS_ORIGINS=http://localhost:5173
uvicorn backend.main:app --reload --port 8000
```

Endpoints:

- `GET /health` reports whether the model is loaded.
- `POST /recommend` runs inference and validates the generated response.
- Interactive API documentation is available at `/docs`.

Example request:

```json
{
  "career_goal": "Data Science",
  "skill_scores": {
    "mathematics": 2,
    "statistics": 1,
    "python": 4,
    "machine_learning": 3,
    "data_visualization": 3,
    "sql": 2
  },
  "preferred_formats": ["Video", "Interactive Practice"],
  "weekly_hours": 4,
  "experience_level": "Beginner",
  "free_only": true
}
```

## 6. Evaluate before and after fine-tuning

```bash
python3 scripts/evaluate_model.py \
  --base-model google/flan-t5-small \
  --fine-tuned-model models/skillbridge-flan-t5-small \
  --limit 30
```

The script evaluates both models on the same held-out profiles and writes results to:

- `data/outputs/evaluation-results.json`
- `src/data/evaluation-results.json`

The frontend evaluation dashboard then displays measured results instead of placeholders.

Metrics:

- **Gap Accuracy:** predicted priority gap matches the labeled expected gap.
- **Format Compliance:** output validates against the application schema.
- **Constraint Compliance:** planned minutes do not exceed the weekly budget.
- **Recommendation Diversity:** at least two learning formats appear in the plan.

These metrics evaluate learned behavior, not long-term educational outcomes.

## 7. Tests and quality checks

```bash
pytest
bun run lint
bun run build
```

## Responsible-AI considerations

The model can generate plausible but nonexistent resources, embed assumptions about learners, or produce a plan that appears more authoritative than it is. The prototype mitigates these risks by prohibiting generated URLs, validating time budgets, promoting format diversity, showing why a gap was selected, and clearly labeling the output as guidance rather than a guaranteed educational or career outcome.

The synthetic evaluation set measures consistency and constraint following. It does not establish fairness across demographic groups or prove that users learn more effectively.

## Deployment

Frontend: deploy the Lovable project or a standard Vite build.

Backend: deploy `Dockerfile.api` to Render, Railway, Hugging Face Docker Spaces, or another container service. Set:

```text
MODEL_PATH=<local model directory or model registry identifier>
PRELOAD_MODEL=true
CORS_ORIGINS=<deployed frontend origin>
```

Do not commit large trained-model binaries. Store them in a model registry and record the final model identifier in `models/README.md`.

## Git workflow for the submission

The rubric requires branches and pull requests, including for solo projects. Recommended sequence:

1. `feature/training-pipeline`
2. `feature/model-api`
3. `feature/evaluation`
4. `feature/frontend-integration`
5. `docs/pitch-and-readme`

Open a PR for each branch, describe the change and testing performed, review the diff, and merge into `main`.

## Pitch checklist

- Identify `google/flan-t5-small` and supervised fine-tuning.
- Show the same profiles through the base and fine-tuned models.
- Present measured behavioral metrics, not placeholder values.
- Demonstrate live inference in the deployed app.
- Discuss hallucination, access assumptions, overreliance, and evaluation limits.
- Provide the GitHub repository and deployed application links.
