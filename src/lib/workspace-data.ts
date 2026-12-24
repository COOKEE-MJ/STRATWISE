// Illustrative sample case (clothing store). All figures are demo values, not real analysis.

export type TrustLevel = "verified" | "estimate" | "assumption";
export type SlotId = "sales" | "expenses" | "inventory";
export type ActionId = "markdown" | "reorder" | "adspend";

export const SAMPLE_FILES: Record<SlotId, { fileName: string; size: string; meta: string }> = {
  sales: { fileName: "sales_2026.csv", size: "1.8 MB", meta: "1,420 rows · 14 columns · UTF-8" },
  expenses: {
    fileName: "expenses_2026.xlsx",
    size: "840 KB",
    meta: "320 rows · 8 columns · Monthly ledger",
  },
  inventory: {
    fileName: "inventory_2026.csv",
    size: "1.1 MB",
    meta: "680 SKUs · 9 columns · Stock levels",
  },
};

// Data quality of the sample sales file.
export const SAMPLE_QUALITY = { totalRows: 1420, missingRows: 12, duplicateRows: 3 };

export function qualityBreakdown(q: {
  totalRows: number;
  missingRows: number;
  duplicateRows: number;
}) {
  const valid = Math.max(0, q.totalRows - q.missingRows - q.duplicateRows);
  const pct = (n: number) => (q.totalRows === 0 ? 0 : Math.round((n / q.totalRows) * 1000) / 10);
  return {
    valid,
    missing: q.missingRows,
    duplicate: q.duplicateRows,
    total: q.totalRows,
    validPct: pct(valid),
    missingPct: pct(q.missingRows),
    duplicatePct: pct(q.duplicateRows),
  };
}

export const QUALITY_CHECKS = [
  {
    ok: false,
    title: "Missing Values",
    text: "12 rows missing product category in sales_2026.csv",
    action: "Will tag as 'Unclassified Apparel'",
  },
  {
    ok: false,
    title: "Duplicate Entries",
    text: "3 duplicate invoice IDs detected in sales_2026.csv",
    action: "Will deduplicate totals",
  },
  {
    ok: true,
    title: "Date Range Validity",
    text: "Valid: Jan 1, 2026 – Dec 15, 2026 (11.5 months data)",
    action: "",
  },
  {
    ok: true,
    title: "Column & Format Matching",
    text: "All required columns mapped successfully (Revenue, Costs, Stock Level, SKU)",
    action: "",
  },
];

export const UPLOAD_ASSUMPTIONS = [
  'Assume missing product category rows belong to "Unclassified Apparel" (impacts ~1.1% of revenue)',
  "Deduplicate the 3 duplicate invoice IDs from revenue and gross margin calculations",
  "Apply standard retail apparel seasonality adjustments for Q4 projections",
];

export const KPIS: {
  label: string;
  value: string;
  note: string;
  noteTone: "risk" | "warning" | "muted";
  tag: TrustLevel;
  trend: number[];
  trendLabel: string;
}[] = [
  {
    label: "Monthly Revenue",
    value: "₹4,82,400",
    note: "−6.2% vs last month",
    noteTone: "risk",
    tag: "verified",
    trend: [5.4, 5.5, 5.3, 5.35, 5.2, 5.14, 5.0, 4.82],
    trendLabel: "Monthly revenue, last 8 months, falling from ₹5.4L to ₹4.82L",
  },
  {
    label: "Gross Margin",
    value: "31.2%",
    note: "−2.1% trend",
    noteTone: "risk",
    tag: "verified",
    trend: [34, 33.8, 33.9, 33.1, 32.6, 32.4, 31.6, 31.2],
    trendLabel: "Gross margin, last 8 months, falling from 34% to 31.2%",
  },
  {
    label: "Slow-Moving Stock",
    value: "28.4%",
    note: "High risk threshold",
    noteTone: "warning",
    tag: "estimate",
    trend: [17, 18, 19, 21, 22, 25, 26, 28.4],
    trendLabel: "Slow-moving stock share, last 8 months, rising from 17% to 28.4%",
  },
  {
    label: "Forecast Confidence",
    value: "Medium (72%)",
    note: "Based on 12-mo data",
    noteTone: "muted",
    tag: "assumption",
    trend: [64, 66, 65, 69, 68, 71, 70, 72],
    trendLabel: "Forecast confidence score, last 8 model runs, rising to 72 out of 100",
  },
];

export const SWOT: { title: string; items: string[] }[] = [
  {
    title: "Strengths",
    items: ["Solid average order value (₹1,450 avg)", "Loyal weekend footfall"],
  },
  { title: "Weaknesses", items: ["28% slow-moving winter stock", "Weekday traffic down 14%"] },
  {
    title: "Opportunities",
    items: ["Targeted flash bundle markdown", "Mid-week loyalty promotions"],
  },
  {
    title: "Threats",
    items: ["Rising local competitor digital spend", "Competitor markdown campaigns up 12%"],
  },
];

// High-impact actions that need the owner's sign-off. Shared by chat, dashboard and simulator.
export const ACTIONS: {
  id: ActionId;
  action: string;
  capital: string;
  risk: "Low" | "Medium" | "High";
}[] = [
  {
    id: "markdown",
    action: "Implement 18% Markdown on Category B Winter Apparel (Clearance)",
    capital: "₹1,20,000",
    risk: "Low",
  },
  {
    id: "reorder",
    action: "Pause Winter Inventory Restocking for Categories B & C",
    capital: "₹1,45,000",
    risk: "Medium",
  },
  {
    id: "adspend",
    action: "Reallocate ₹30,000 Weekday Ad Budget to Retention Offers",
    capital: "₹30,000",
    risk: "Low",
  },
];

export const RECOMMENDATIONS: {
  rank: number;
  id: ActionId;
  title: string;
  summary: string;
  badges: { label: string; level: string; tone: "positive" | "warning" | "risk" | "neutral" }[];
}[] = [
  {
    rank: 1,
    id: "markdown",
    title: "Targeted Markdown & Clearance Bundling on Slow-Moving Apparel",
    summary: "Estimated ₹1.2L cash flow unlocked; 4% gross margin hit on clearance lines.",
    badges: [
      { label: "Impact", level: "High", tone: "positive" },
      { label: "Cost", level: "Low", tone: "neutral" },
      { label: "Effort", level: "Med", tone: "warning" },
      { label: "Risk", level: "Low", tone: "positive" },
    ],
  },
  {
    rank: 2,
    id: "adspend",
    title: "Mid-Week Loyalty Promotions Funded by Reallocated Ad Spend",
    summary: "Moves ₹30,000 of weekday ad budget into retention offers to lift repeat purchases.",
    badges: [
      { label: "Impact", level: "Med-High", tone: "positive" },
      { label: "Cost", level: "Med", tone: "warning" },
      { label: "Effort", level: "Low", tone: "neutral" },
      { label: "Risk", level: "Low-Med", tone: "warning" },
    ],
  },
  {
    rank: 3,
    id: "reorder",
    title: "Pause Winter Apparel Reorders & Adjust Replenishment Thresholds",
    summary:
      "Preserves an estimated ₹1.45L; bestsellers may run short if festive demand arrives early.",
    badges: [
      { label: "Impact", level: "High", tone: "positive" },
      { label: "Cost", level: "Low", tone: "neutral" },
      { label: "Effort", level: "Low", tone: "neutral" },
      { label: "Risk", level: "Medium", tone: "risk" },
    ],
  },
];

export type RoadmapTaskStatus = "action-required" | "upcoming";

export type RoadmapTask = {
  title: string;
  instruction: string;
  pendingStatus: RoadmapTaskStatus;
};

export type RoadmapPhaseId = "d30" | "d60" | "d90";

export type RoadmapPhase = {
  id: RoadmapPhaseId;
  tabLabel: string;
  planTitle: string;
  subtitle: string;
  summaryFocus: string;
  summaryKeyMetric: string;
  recommended?: boolean;
  tags: { label: string; value: string }[];
  nextMilestone: string;
  tasks: RoadmapTask[];
};

export const ROADMAP: RoadmapPhase[] = [
  {
    id: "d30",
    tabLabel: "30-Day Plan",
    planTitle: "30-Day Stabilization Plan",
    subtitle:
      "Suggested by Strategy Agent · Focus: Immediate cash protection & inventory clearance",
    summaryFocus: "Slow Stock Clearance",
    summaryKeyMetric: "Inventory Turnover +15%",
    recommended: true,
    tags: [
      { label: "Priority", value: "Urgent" },
      { label: "Horizon", value: "Days 1-30" },
      { label: "Estimated Impact", value: "+₹1.45L Cash Unlocked" },
    ],
    nextMilestone: "Review Day 30 milestones before transitioning to the 60-Day Optimization Plan.",
    tasks: [
      {
        title: "Launch 18% markdown on slow stock",
        instruction:
          "Apply an 18% discount to apparel inventory older than 90 days on your storefront to liquidate dormant capital.",
        pendingStatus: "action-required",
      },
      {
        title: "Pause winter apparel reorders",
        instruction:
          "Contact suppliers immediately to hold winter replenishment orders and avoid tying up cash in unneeded stock.",
        pendingStatus: "action-required",
      },
      {
        title: "Audit supplier payment terms",
        instruction:
          "Review active vendor contracts and request extending net terms from 30 days to 45 or 60 days.",
        pendingStatus: "upcoming",
      },
      {
        title: "Bundle slow stock with popular basics",
        instruction:
          "Pair remaining winter items with best-selling basics to move stock without discounting every product.",
        pendingStatus: "upcoming",
      },
      {
        title: "Review clearance results weekly",
        instruction:
          "Check units sold, margin, and cash recovered, then adjust the offer before Day 30.",
        pendingStatus: "upcoming",
      },
    ],
  },
  {
    id: "d60",
    tabLabel: "60-Day Plan",
    planTitle: "60-Day Optimization Plan",
    subtitle:
      "Suggested by Optimization Agent · Focus: Mid-week promotions & supplier term auditing",
    summaryFocus: "Weekday Promotions",
    summaryKeyMetric: "Gross Margin +3.2 pts",
    tags: [
      { label: "Priority", value: "High" },
      { label: "Horizon", value: "Days 31-60" },
      { label: "Estimated Impact", value: "+3.2 pts Margin" },
    ],
    nextMilestone: "Review Day 60 milestones before transitioning to the 90-Day Scale Plan.",
    tasks: [
      {
        title: "Initiate mid-week bundle promotions",
        instruction:
          "Pair slow-moving accessories with fast-selling basics from Tuesday to Thursday to lift weekday footfall and order value.",
        pendingStatus: "action-required",
      },
      {
        title: "Audit supplier terms",
        instruction:
          "Compare vendor lead times, minimum order quantities, and bulk discounts to lock in stronger margins ahead of next season.",
        pendingStatus: "upcoming",
      },
      {
        title: "Target loyal customer segment",
        instruction:
          "Send early-access retention offers via WhatsApp or SMS to repeat buyers using reallocated weekday ad budget.",
        pendingStatus: "upcoming",
      },
    ],
  },
  {
    id: "d90",
    tabLabel: "90-Day Plan",
    planTitle: "90-Day Scale Plan",
    subtitle: "Suggested by Prediction & Scale Agent · Focus: Reorder automation & ROI analysis",
    summaryFocus: "Reorder Planning",
    summaryKeyMetric: "Inventory Turnover 2.6x",
    tags: [
      { label: "Priority", value: "Strategic" },
      { label: "Horizon", value: "Days 61-90" },
      { label: "Estimated Impact", value: "2.6x Turnover" },
    ],
    nextMilestone: "Lock winning playbooks into your next quarterly operating plan.",
    tasks: [
      {
        title: "Automate reorder triggers",
        instruction:
          "Set low-stock alerts at 14 days of cover for top-selling basics so replenishment runs without manual tracking.",
        pendingStatus: "action-required",
      },
      {
        title: "Analyze ROI of promotions",
        instruction:
          "Compare net margin, repeat rate, and sell-through across each markdown and bundle campaign to keep only high-return plays.",
        pendingStatus: "upcoming",
      },
      {
        title: "Optimize inventory mix",
        instruction:
          "Shift next quarter's buying budget toward high-margin, fast-turn categories and phase out chronically slow SKUs.",
        pendingStatus: "upcoming",
      },
    ],
  },
];

export type ImpactRow = {
  metric: string;
  baseline: number;
  actual: number;
  target: number;
  unit: "%" | "x";
};

// Baseline vs. 90-day target; "actual" is the post-action result logged in the follow-up loop.
export const IMPACT: ImpactRow[] = [
  { metric: "Repeat Purchase Rate", baseline: 14, actual: 17, target: 25, unit: "%" },
  { metric: "Gross Margin", baseline: 31.2, actual: 32.1, target: 35, unit: "%" },
  { metric: "Inventory Turnover", baseline: 1.8, actual: 2.1, target: 2.6, unit: "x" },
];

export const impactVariance = (row: ImpactRow) => {
  const diff = Math.round((row.actual - row.baseline) * 10) / 10;
  return `${diff >= 0 ? "+" : "−"}${Math.abs(diff)}${row.unit === "%" ? " pts" : "x"}`;
};

export const EVIDENCE_SOURCES: { name: string; note: string; tag: TrustLevel }[] = [
  { name: "sales_2026.csv", note: "Rows 120–1140", tag: "verified" },
  { name: "expenses_2026.xlsx", note: "Valid dates", tag: "verified" },
  { name: "inventory_2026.csv", note: "680 SKUs · stock age", tag: "verified" },
  { name: "Market_Trends_Apparel_Q4.pdf", note: "Cited", tag: "estimate" },
  { name: "Indian Apparel SME Q3 Report", note: "Market benchmark", tag: "estimate" },
];

export const EVIDENCE_ASSUMPTIONS: { text: string; tag: TrustLevel }[] = [
  {
    text: "Assume 18% markdown price elasticity converts 40% of stagnant stock",
    tag: "assumption",
  },
  { text: "Exclude 3 duplicate invoice rows from revenue totals", tag: "verified" },
  { text: "Ad cost per acquisition capped at ₹240", tag: "estimate" },
];

export const FOLLOW_UP_ENTRY = {
  title: "Follow-Up v2 · Post-action results",
  text: "Repeat purchase rate 14% → 17%, gross margin 31.2% → 32.1%, inventory turnover 1.8x → 2.1x.",
};
