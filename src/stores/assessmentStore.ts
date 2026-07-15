import type { AssessmentPayload } from "@/types/recommendation";

let latest: AssessmentPayload | null = null;

export function setAssessment(p: AssessmentPayload) {
  latest = p;
  try { sessionStorage.setItem("skillbridge:assessment", JSON.stringify(p)); } catch {}
}

export function getAssessment(): AssessmentPayload | null {
  if (latest) return latest;
  try {
    const raw = sessionStorage.getItem("skillbridge:assessment");
    if (raw) latest = JSON.parse(raw) as AssessmentPayload;
  } catch {}
  return latest;
}
