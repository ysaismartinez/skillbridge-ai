import type { AssessmentPayload, RecommendationResponse } from "@/types/recommendation";
import { mockRecommendation } from "@/data/mockRecommendation";

const API_URL = import.meta.env.VITE_MODEL_API_URL as string | undefined;

export class ModelApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.status = status;
  }
}

export async function fetchRecommendation(
  payload: AssessmentPayload,
  opts: { demo?: boolean } = {},
): Promise<RecommendationResponse> {
  if (opts.demo || !API_URL) {
    await new Promise((r) => setTimeout(r, 700));
    return mockRecommendation(payload);
  }
  let res: Response;
  try {
    res = await fetch(`${API_URL.replace(/\/$/, "")}/recommend`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    throw new ModelApiError(err instanceof Error ? err.message : "Network request failed");
  }
  if (!res.ok) throw new ModelApiError(`Model API returned ${res.status}`, res.status);
  return (await res.json()) as RecommendationResponse;
}

export function hasConfiguredApi(): boolean {
  return typeof API_URL === "string" && API_URL.length > 0;
}
