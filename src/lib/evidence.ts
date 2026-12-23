import {
  ESSENTIAL_FIELDS,
  type EssentialField,
  type IntakeSource,
  type ManualIntakeValues,
} from "@/lib/manual-intake";
import type { ExtraUpload, Upload } from "@/lib/workflow-gates";
import { EVIDENCE_ASSUMPTIONS, type SlotId } from "@/lib/workspace-data";

export type EvidenceSourceItem = {
  id: string;
  name: string;
  note: string;
  badge: string;
  tone: "positive" | "warning" | "neutral" | "copper";
};

export type EvidenceAssumptionItem = {
  id: string;
  text: string;
  badge: string;
  tone: "positive" | "warning" | "neutral" | "copper";
  verified?: boolean;
};

export type EvidenceInput = {
  hasIntakeData: boolean;
  intakeSource: IntakeSource;
  sampleLoaded: boolean;
  sampleIntakeLoaded: boolean;
  uploads: Record<SlotId, Upload | null>;
  extraFiles: ExtraUpload[];
  manualIntake: ManualIntakeValues;
  missingFields: EssentialField[];
  conversationalAnswered: number;
  followUpApplied: boolean;
};

export function buildEvidenceItems(input: EvidenceInput): {
  sources: EvidenceSourceItem[];
  assumptions: EvidenceAssumptionItem[];
  totalCount: number;
} {
  const sources: EvidenceSourceItem[] = [];
  const assumptions: EvidenceAssumptionItem[] = [];

  if (!input.hasIntakeData) {
    return { sources, assumptions, totalCount: input.followUpApplied ? 1 : 0 };
  }

  // 1. Real or sample uploaded files (only files actually present in session state)
  const slotEntries = Object.values(input.uploads).filter((u): u is Upload => Boolean(u));
  for (const file of slotEntries) {
    sources.push({
      id: `slot-${file.fileName}`,
      name: file.fileName,
      note: file.meta || file.size,
      badge: file.sample ? "Sample / Illustrative Data" : "User Provided",
      tone: file.sample ? "warning" : "positive",
    });
  }
  for (const extra of input.extraFiles) {
    sources.push({
      id: `extra-${extra.id}`,
      name: extra.fileName,
      note: extra.meta || extra.size,
      badge: "User Provided",
      tone: "positive",
    });
  }

  // 2. Manual / Conversational intake (when entered or sample-intake loaded)
  const filledLabels = ESSENTIAL_FIELDS.filter(
    (f) => input.manualIntake[f.key].trim().length > 0,
  ).map((f) => f.label);

  const contextLabels: string[] = [];
  if (input.manualIntake.businessType.trim()) contextLabels.push("Business Type");
  if (input.manualIntake.avgSpend.trim()) contextLabels.push("Average Spend");
  if (input.manualIntake.paymentMode.trim()) contextLabels.push("Payment Mode");
  if (input.manualIntake.currentGoal.trim()) contextLabels.push("Current Goal");
  if (input.manualIntake.topPriority.trim()) contextLabels.push("Top Priority");

  const allEnteredLabels = [...filledLabels, ...contextLabels];
  if (allEnteredLabels.length > 0 || input.conversationalAnswered > 0) {
    const isSampleIntake = input.sampleIntakeLoaded && !input.sampleLoaded;
    sources.push({
      id: "intake-entry",
      name: isSampleIntake
        ? "Sample Retail Intake Profile"
        : input.intakeSource === "conversational"
          ? "Conversational Intake Answers"
          : "Manual Intake Entry",
      note:
        allEnteredLabels.length > 0
          ? `Entered fields: ${allEnteredLabels.join(", ")}`
          : `${input.conversationalAnswered} conversational answer(s) recorded`,
      badge: isSampleIntake ? "Sample / Illustrative Data" : "User Provided",
      tone: isSampleIntake ? "warning" : "positive",
    });
  }

  // 3. Working Assumptions (strictly session-grounded)
  if (input.sampleLoaded) {
    for (const a of EVIDENCE_ASSUMPTIONS) {
      assumptions.push({
        id: `sample-${a.text}`,
        text: a.text,
        badge: "Sample / Illustrative Data",
        tone: "warning",
        verified: a.tag === "verified",
      });
    }
  } else if (input.sampleIntakeLoaded) {
    assumptions.push({
      id: "sample-intake-note",
      text: "Illustrative retail figures loaded via Sample Data for preview only.",
      badge: "Sample / Illustrative Data",
      tone: "warning",
    });
  } else {
    for (const field of input.missingFields) {
      assumptions.push({
        id: `missing-${field.key}`,
        text: `Missing field: ${field.label} - conservative estimate used until provided.`,
        badge: "Assumption",
        tone: "warning",
      });
    }
    if (slotEntries.length > 0 || input.extraFiles.length > 0) {
      assumptions.push({
        id: "uploaded-files-note",
        text: "Uploaded files are attached in this browser session and have not been server-parsed for invoice duplicates or row-level audits.",
        badge: "Estimate",
        tone: "warning",
      });
    }
    if (allEnteredLabels.length > 0 && input.missingFields.length === 0) {
      assumptions.push({
        id: "manual-complete-note",
        text: "All 8 essential metrics were supplied directly by you; figures are treated as owner-provided estimates.",
        badge: "User Provided",
        tone: "positive",
        verified: true,
      });
    }
  }

  return {
    sources,
    assumptions,
    totalCount: sources.length + assumptions.length + (input.followUpApplied ? 1 : 0),
  };
}
