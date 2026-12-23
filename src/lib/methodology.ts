export type TrustPillar = {
  title: string;
  detail: string;
};

export type IntelligenceLayer = {
  layer: string;
  scope: string;
};

export const TRUST_PILLARS: TrustPillar[] = [
  {
    title: "Evidence first",
    detail: "Cite sources and explicitly separate verified figures from estimates.",
  },
  {
    title: "No false certainty",
    detail: "Surface stated assumptions, forecast confidence scores, and scenario ranges.",
  },
  {
    title: "Human approval",
    detail: "Require sign-off for high-impact financial, operational, or legal decisions.",
  },
  {
    title: "Privacy by design",
    detail:
      "Use encryption, least-privilege access, minimized data collection, and retention rules.",
  },
  {
    title: "Risk disclaimer",
    detail:
      "No guaranteed profit - disclaimers do not replace real-world accountability or owner judgment.",
  },
];

export const INTELLIGENCE_LAYERS: IntelligenceLayer[] = [
  { layer: "Knowledge Base", scope: "Case studies, frameworks, and sector reports." },
  {
    layer: "RAG Retrieval",
    scope: "Grounded lookup across Strategy, Finance, Marketing, and Operations.",
  },
  { layer: "Fine-tuning", scope: "Planned for a later phase after verified domain feedback." },
  { layer: "Evaluation", scope: "Ongoing checks for accuracy, usefulness, and risk." },
];
