import {
  ESSENTIAL_FIELDS,
  parseInrNumber,
  type EssentialField,
  type IntakeSource,
  type ManualIntakeValues,
} from "@/lib/manual-intake";
import type { ExtraUpload, Upload } from "@/lib/workflow-gates";
import { EVIDENCE_ASSUMPTIONS, type SlotId } from "@/lib/workspace-data";
import { ADVISORY_COPY } from "@/i18n/advisory-data";
import type { LangCode } from "@/i18n/translations";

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

function buildIntakeCategories(
  values: ManualIntakeValues,
  lang: LangCode,
): IntakeSummaryCategory[] {
  const ac = ADVISORY_COPY[lang];
  const categories: IntakeSummaryCategory[] = [];

  const revParts: string[] = [];
  if (values.monthlySales.trim()) {
    revParts.push(`${ac.evidence.monthlySales} (${formatCompactInr(values.monthlySales)})`);
  }
  if (values.grossMargin.trim()) {
    revParts.push(`${values.grossMargin.trim()}% ${ac.evidence.margin}`);
  }
  if (revParts.length > 0) {
    categories.push({ label: ac.evidence.revenueSales, value: revParts.join(", ") });
  }

  const expParts: string[] = [];
  if (values.rentUtilities.trim()) expParts.push(ac.evidence.rent);
  if (values.staffSalaries.trim()) expParts.push(ac.evidence.salaries);
  if (values.marketingAds.trim()) expParts.push(ac.evidence.marketing);
  if (values.inventoryPurchase.trim()) expParts.push(ac.evidence.inventory);
  if (expParts.length > 0) {
    categories.push({ label: ac.evidence.keyExpenses, value: expParts.join(", ") });
  }

  const stockParts: string[] = [];
  if (values.estimatedStock.trim()) {
    stockParts.push(`${formatCompactInr(values.estimatedStock)} ${ac.evidence.value}`);
  }
  if (values.slowMovingStock.trim()) {
    const slowText = `${formatCompactInr(values.slowMovingStock)} ${ac.evidence.slowMoving}`;
    if (stockParts.length > 0) {
      stockParts[0] = `${stockParts[0]} (${slowText})`;
    } else {
      stockParts.push(slowText);
    }
  }
  if (stockParts.length > 0) {
    categories.push({ label: ac.evidence.inventoryStatus, value: stockParts.join(", ") });
  }

  const ctxParts: string[] = [];
  if (values.businessType.trim()) {
    ctxParts.push(values.businessType.trim().replace(/\s*Store$/i, ""));
  }
  if (values.avgSpend.trim()) {
    ctxParts.push(`₹${values.avgSpend.trim()} ${ac.evidence.avgSpend}`);
  }
  if (ctxParts.length === 0 && values.paymentMode.trim()) {
    ctxParts.push(values.paymentMode.trim());
  }
  if (ctxParts.length === 0 && values.currentGoal.trim()) {
    ctxParts.push(values.currentGoal.trim());
  }
  if (ctxParts.length > 0) {
    categories.push({ label: ac.evidence.businessContext, value: ctxParts.join(", ") });
  }

  return categories;
}

export function buildEvidenceItems(
  input: EvidenceInput,
  lang: LangCode = "en",
): {
  sources: EvidenceSourceItem[];
  assumptions: EvidenceAssumptionItem[];
  totalCount: number;
} {
  const ac = ADVISORY_COPY[lang];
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
      badge: file.sample ? ac.badges.sample : ac.badges.userProvided,
      tone: file.sample ? "warning" : "positive",
    });
  }
  for (const extra of input.extraFiles) {
    sources.push({
      id: `extra-${extra.id}`,
      name: extra.fileName,
      note: extra.meta || extra.size,
      badge: ac.badges.userProvided,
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
    const categories = buildIntakeCategories(input.manualIntake, lang);
    const pointCount = Math.max(filledTotal, input.conversationalAnswered);
    const title = isSampleIntake ? ac.evidence.retailIntake : ac.evidence.businessIntake;
    const entryType = isConversational ? ac.evidence.conversational : ac.evidence.manualEntry;
    const countUnit = isConversational ? ac.evidence.metrics : ac.evidence.dataPoints;

    sources.push({
      id: "intake-entry",
      name: title,
      note: `${entryType} · ${pointCount} ${countUnit}`,
      badge: isSampleIntake ? ac.evidence.sampleData : ac.evidence.userInput,
      tone: isSampleIntake ? "warning" : "positive",
      intakeCard: {
        title,
        subtitle: `${entryType} · ${pointCount} ${countUnit}`,
        badge: isSampleIntake ? ac.evidence.sampleData : ac.evidence.userInput,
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
        badge: ac.badges.sample,
        tone: "warning",
        verified: a.tag === "verified",
      });
    }
  } else if (input.sampleIntakeLoaded) {
    assumptions.push({
      id: "sample-intake-note",
      text: ac.evidence.retailFootnote,
      badge: ac.badges.sample,
      tone: "warning",
    });
  } else {
    for (const field of input.missingFields) {
      assumptions.push({
        id: `missing-${field.key}`,
        text: `${ac.evidence.missingField}: ${field.label} - ${ac.badges.assumption}`,
        badge: ac.badges.assumption,
        tone: "warning",
      });
    }
    if (slotEntries.length > 0 || input.extraFiles.length > 0) {
      assumptions.push({
        id: "uploaded-files-note",
        text: ac.evidence.uploadedFiles,
        badge: ac.badges.estimate,
        tone: "warning",
      });
    }
    if (filledTotal > 0 && input.missingFields.length === 0) {
      assumptions.push({
        id: "manual-complete-note",
        text: ac.evidence.ownerProvided,
        badge: ac.badges.userProvided,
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
