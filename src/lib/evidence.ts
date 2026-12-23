import {
  ESSENTIAL_FIELDS,
  parseInrNumber,
  type EssentialField,
  type IntakeSource,
  type ManualIntakeValues,
} from "@/lib/manual-intake";
import type { ExtraUpload, Upload } from "@/lib/workflow-gates";
import { EVIDENCE_ASSUMPTIONS, type SlotId } from "@/lib/workspace-data";

export type EvidenceTone = "positive" | "warning" | "neutral" | "copper";

export type IntakeSummaryCategory = {
  label: string;
  value: string;
};

export type IntakeCardData = {
  title: string;
  subtitle: string;
  badge: string;
  tone: EvidenceTone;
  count: number;
  total: number;
  complete: boolean;
  categories: IntakeSummaryCategory[];
};

export type EvidenceSourceItem = {
  id: string;
  name: string;
  note: string;
  badge: string;
  tone: EvidenceTone;
  intakeCard?: IntakeCardData;
};

export type EvidenceAssumptionItem = {
  id: string;
  text: string;
  badge: string;
  tone: EvidenceTone;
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

function formatCompactInr(raw: string): string {
  const n = parseInrNumber(raw);
  if (n <= 0) return `₹${raw.trim()}`;
  if (n >= 100_000) return `₹${(n / 100_000).toFixed(2)}L`;
  if (n >= 1_000) return `₹${Math.round(n / 1_000)}k`;
  return `₹${n.toLocaleString("en-IN")}`;
}

function buildIntakeCategories(values: ManualIntakeValues): IntakeSummaryCategory[] {
  const categories: IntakeSummaryCategory[] = [];

  const revParts: string[] = [];
  if (values.monthlySales.trim()) {
    revParts.push(`Monthly Sales (${formatCompactInr(values.monthlySales)})`);
  }
  if (values.grossMargin.trim()) {
    revParts.push(`${values.grossMargin.trim()}% Margin`);
  }
  if (revParts.length > 0) {
    categories.push({ label: "Revenue & Sales", value: revParts.join(", ") });
  }

  const expParts: string[] = [];
  if (values.rentUtilities.trim()) expParts.push("Rent");
  if (values.staffSalaries.trim()) expParts.push("Salaries");
  if (values.marketingAds.trim()) expParts.push("Marketing");
  if (values.inventoryPurchase.trim()) expParts.push("Inventory");
  if (expParts.length > 0) {
    categories.push({ label: "Key Expenses", value: expParts.join(", ") });
  }

  const stockParts: string[] = [];
  if (values.estimatedStock.trim()) {
    stockParts.push(`${formatCompactInr(values.estimatedStock)} Value`);
  }
  if (values.slowMovingStock.trim()) {
    const slowText = `${formatCompactInr(values.slowMovingStock)} Slow-Moving`;
    if (stockParts.length > 0) {
      stockParts[0] = `${stockParts[0]} (${slowText})`;
    } else {
      stockParts.push(slowText);
    }
  }
  if (stockParts.length > 0) {
    categories.push({ label: "Inventory Status", value: stockParts.join(", ") });
  }

  const ctxParts: string[] = [];
  if (values.businessType.trim()) {
    ctxParts.push(values.businessType.trim().replace(/\s*Store$/i, ""));
  }
  if (values.avgSpend.trim()) {
    ctxParts.push(`₹${values.avgSpend.trim()} Avg Spend`);
  }
  if (ctxParts.length === 0 && values.paymentMode.trim()) {
    ctxParts.push(values.paymentMode.trim());
  }
  if (ctxParts.length === 0 && values.currentGoal.trim()) {
    ctxParts.push(values.currentGoal.trim());
  }
  if (ctxParts.length > 0) {
    categories.push({ label: "Business Context", value: ctxParts.join(", ") });
  }

  return categories;
}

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

  // 2. Manual / Conversational intake structured card
  const totalFields = 13;
  const filledEssential = ESSENTIAL_FIELDS.filter(
    (f) => input.manualIntake[f.key].trim().length > 0,
  ).length;
  const filledContext = [
    input.manualIntake.topPriority,
    input.manualIntake.businessType,
    input.manualIntake.avgSpend,
    input.manualIntake.paymentMode,
    input.manualIntake.currentGoal,
  ].filter((v) => v.trim().length > 0).length;
  const filledTotal = filledEssential + filledContext;

  if (filledTotal > 0 || input.conversationalAnswered > 0) {
    const isSampleIntake = input.sampleIntakeLoaded && !input.sampleLoaded;
    const isConversational = input.intakeSource === "conversational";
    const categories = buildIntakeCategories(input.manualIntake);
    const pointCount = Math.max(filledTotal, input.conversationalAnswered);
    const title = isSampleIntake ? "Retail Intake Profile" : "Business Intake Profile";

    sources.push({
      id: "intake-entry",
      name: title,
      note: `${isConversational ? "Conversational Intake" : "Manual Entry"} · ${pointCount} ${
        isConversational ? "metrics" : "data points"
      }`,
      badge: isSampleIntake ? "Sample Data" : "User Input",
      tone: isSampleIntake ? "warning" : "positive",
      intakeCard: {
        title,
        subtitle: `${isConversational ? "Conversational Intake" : "Manual Entry"} · ${pointCount} ${
          isConversational ? "metrics" : "data points"
        }`,
        badge: isSampleIntake ? "Sample Data" : "User Input",
        tone: isSampleIntake ? "warning" : "positive",
        count: pointCount,
        total: totalFields,
        complete: filledTotal === totalFields,
        categories,
      },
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
    if (filledTotal > 0 && input.missingFields.length === 0) {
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
