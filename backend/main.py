import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .inference import SkillBridgeModel
from .schemas import AssessmentPayload, HealthResponse, RecommendationResponse

model = SkillBridgeModel()


@asynccontextmanager
async def lifespan(_: FastAPI):
    if os.getenv("PRELOAD_MODEL", "false").lower() == "true":
        model.load()
    yield


app = FastAPI(
    title="SkillBridge AI Model API",
    version="1.0.0",
    description="Inference API for a fine-tuned FLAN-T5-small learning recommender.",
    lifespan=lifespan,
)

origins = [origin.strip() for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(
        status="ok",
        model_loaded=model.loaded,
        model_path=model.model_path,
        device=model.device,
    )


@app.post("/recommend", response_model=RecommendationResponse)
def recommend(payload: AssessmentPayload) -> RecommendationResponse:
    try:
        return model.generate(payload)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=f"Invalid model output: {exc}") from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Inference failed: {exc}") from exc
