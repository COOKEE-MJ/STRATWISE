import {
  ESSENTIAL_FIELDS,
  getEssentialMetricCount,
  type IntakeSource,
  type ManualIntakeValues,
} from "@/lib/manual-intake";

export type ConfidenceTier = "Low" | "Medium" | "High";
export type ConfidenceSource = "none" | "sample" | "uploaded" | "owner";

export type ConfidenceSnapshot = {
  score: number;
  tier: ConfidenceTier;
  source: ConfidenceSource;
  filled: number;
  total: number;
};

export function getConfidenceSnapshot({
  hasIntakeData,
  intakeSource,
  manualIntake,
}: {
  hasIntakeData: boolean;
  intakeSource: IntakeSource;
  manualIntake: ManualIntakeValues;
}): ConfidenceSnapshot {
  const source: ConfidenceSource = !hasIntakeData
    ? "none"
    : intakeSource === "sample"
      ? "sample"
      : intakeSource === "file"
        ? "uploaded"
        : "owner";

  const total = ESSENTIAL_FIELDS.length;
  const filled = getEssentialMetricCount(manualIntake);
  const completenessPct = Math.round((filled / total) * 100);
  const score = !hasIntakeData
    ? 0
    : source === "sample"
      ? Math.min(79, Math.round(20 + completenessPct * 0.5))
      : Math.min(79, Math.max(0, Math.round(completenessPct * 0.75)));
  const tier: ConfidenceTier = score >= 80 ? "High" : score >= 50 ? "Medium" : "Low";

  return { score, tier, source, filled, total };
}
