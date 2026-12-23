export type IntakeSource = "manual" | "conversational" | "file" | "sample" | null;

export type ManualIntakeValues = {
  monthlySales: string;
  grossMargin: string;
  rentUtilities: string;
  staffSalaries: string;
  marketingAds: string;
  inventoryPurchase: string;
  estimatedStock: string;
  slowMovingStock: string;
  topPriority: string;
  businessType: string;
  avgSpend: string;
  paymentMode: string;
  currentGoal: string;
};

export type EssentialField = {
  key: keyof ManualIntakeValues;
  label: string;
};

export const ESSENTIAL_FIELDS: EssentialField[] = [
  { key: "monthlySales", label: "Monthly Sales" },
  { key: "grossMargin", label: "Gross Margin (%)" },
  { key: "rentUtilities", label: "Rent & Utilities" },
  { key: "staffSalaries", label: "Staff / Salaries" },
  { key: "marketingAds", label: "Marketing & Ads" },
  { key: "inventoryPurchase", label: "Inventory Cost" },
  { key: "estimatedStock", label: "Stock Value" },
  { key: "slowMovingStock", label: "Slow-Moving Stock" },
];

export const EMPTY_MANUAL_INTAKE: ManualIntakeValues = {
  monthlySales: "",
  grossMargin: "",
  rentUtilities: "",
  staffSalaries: "",
  marketingAds: "",
  inventoryPurchase: "",
  estimatedStock: "",
  slowMovingStock: "",
  topPriority: "",
  businessType: "",
  avgSpend: "",
  paymentMode: "",
  currentGoal: "",
};

export const SAMPLE_MANUAL_INTAKE: ManualIntakeValues = {
  monthlySales: "2,85,000",
  grossMargin: "32",
  rentUtilities: "45,000",
  staffSalaries: "65,000",
  marketingAds: "35,000",
  inventoryPurchase: "96,000",
  estimatedStock: "1,40,000",
  slowMovingStock: "35,000",
  topPriority: "Falling footfall & slow inventory turnover",
  businessType: "Retail / Clothing Store",
  avgSpend: "1,200",
  paymentMode: "UPI / Cash (75%)",
  currentGoal: "Improve Profit Margin & Clear Stock",
};

export const DEFAULT_MANUAL_INTAKE: ManualIntakeValues = SAMPLE_MANUAL_INTAKE;

export function parseInrNumber(raw: string): number {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function getEssentialMetricCount(values: ManualIntakeValues): number {
  return ESSENTIAL_FIELDS.filter((f) => values[f.key].trim().length > 0).length;
}

export function getMissingEssentialFields(values: ManualIntakeValues): EssentialField[] {
  return ESSENTIAL_FIELDS.filter((f) => values[f.key].trim().length === 0);
}

export function hasAnyManualIntakeValue(values: ManualIntakeValues): boolean {
  return Object.values(values).some((v) => v.trim().length > 0);
}

export type IntakeCompleteness = {
  filled: number;
  total: number;
  pct: number;
};

export type IntakeReadiness = {
  hasIntakeData: boolean;
  intakeSource: IntakeSource;
  missingFields: EssentialField[];
  completeness: IntakeCompleteness;
};

export function computeIntakeReadiness({
  manualIntake,
  conversationalAnswered,
  uploadedFileCount,
  sampleLoaded,
  sampleIntakeLoaded,
}: {
  manualIntake: ManualIntakeValues;
  conversationalAnswered: number;
  uploadedFileCount: number;
  sampleLoaded: boolean;
  sampleIntakeLoaded: boolean;
}): IntakeReadiness {
  const hasManual = hasAnyManualIntakeValue(manualIntake);
  const hasConversational = conversationalAnswered > 0;
  const hasFile = uploadedFileCount > 0 && !sampleLoaded;
  const isSample = sampleLoaded || sampleIntakeLoaded;

  let intakeSource: IntakeSource = null;
  if (isSample) intakeSource = "sample";
  else if (hasFile) intakeSource = "file";
  else if (hasConversational) intakeSource = "conversational";
  else if (hasManual) intakeSource = "manual";

  const hasIntakeData = isSample || hasFile || hasConversational || hasManual;
  const total = ESSENTIAL_FIELDS.length;
  const filledFromManual = getEssentialMetricCount(manualIntake);
  const missingFromManual = getMissingEssentialFields(manualIntake);

  if (sampleLoaded || hasFile) {
    return {
      hasIntakeData: true,
      intakeSource,
      missingFields: [],
      completeness: { filled: total, total, pct: 100 },
    };
  }

  return {
    hasIntakeData,
    intakeSource,
    missingFields: missingFromManual,
    completeness: {
      filled: filledFromManual,
      total,
      pct: Math.round((filledFromManual / total) * 100),
    },
  };
}
