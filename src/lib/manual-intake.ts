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
  const required = [
    values.monthlySales,
    values.grossMargin,
    values.rentUtilities,
    values.staffSalaries,
    values.marketingAds,
    values.inventoryPurchase,
    values.estimatedStock,
    values.slowMovingStock,
  ];
  return required.filter((v) => v.trim().length > 0).length;
}
