export const LUNA_GREETING =
  "Hi! I'm Luna, your assistant here. Ask me any question about navigating the website, where to upload things, or how to use any feature!";

export const LUNA_SETUP_CHIPS = [
  "Why are the other tabs locked?",
  "What should I pick as my strategic priority?",
  "Can I change these details later?",
  "What do the i icons do?",
] as const;

export const LUNA_WORKSPACE_CHIPS = [
  "How do I upload data?",
  "What is Input Audit?",
  "Where do I find action plans?",
  "How do I export the report?",
  "How do I test what-if risks?",
  "Luna vs Workspace?",
  "Why do some say Estimate?",
  "How do I reset baseline?",
] as const;

type IntentRule = {
  keywords: string[];
  reply: string;
};

const RULES: IntentRule[] = [
  {
    keywords: ["lock", "locked", "disabled", "unlock", "other tabs", "cant click", "can't click"],
    reply:
      "Complete Business Setup (Step 1 of 4) and click 'Register & Continue to Data Upload' to unlock the rest of the workspace.",
  },
  {
    keywords: ["priority", "strategic priority", "growth", "profit", "sales", "expansion"],
    reply:
      "Pick the single outcome that matters most right now - Growth (more customers), Profit (better margins), Sales (moving stock), or Expansion (new products or locations).",
  },
  {
    keywords: [
      "change",
      "edit profile",
      "update details",
      "later",
      "switch business",
      "sign out",
      "logout",
    ],
    reply:
      "You can return to Business Setup anytime to update your profile, or use 'Sign Out / Switch Business' in the bottom-left sidebar to switch profiles.",
  },
  {
    keywords: ["i icon", "info icon", "info button", "tooltip", "question mark", "i icons"],
    reply:
      "Click any circular i button next to a label, metric, or heading for a short, plain-language explanation of what it means.",
  },
  {
    keywords: [
      "upload",
      "csv",
      "excel",
      "enter numbers",
      "manual",
      "conversational",
      "sample data",
    ],
    reply:
      "Open Data Upload from the left sidebar and choose Option 1: Quick Manual Entry, Option 2: Conversational Intake, or Option 3: Upload Any File (Optional). You can also load Sample Data to preview the flow.",
  },
  {
    keywords: ["input audit", "audit", "verify", "check", "checks", "readiness"],
    reply:
      "Input Audit is a plain-language readiness check on your submitted figures before recommendations are reviewed. It shows your overall readiness score, checked areas, estimated items, and what still needs your input.",
  },
  {
    keywords: [
      "action plan",
      "action plans",
      "recommendation",
      "recommendations",
      "strategy",
      "roadmap",
      "30/60/90",
      "dashboard",
    ],
    reply:
      "Go to Strategy Dashboard to view Ranked Strategy Recommendations (Rank #1, #2, #3 with Approve/Defer controls), the 30/60/90-Day Stabilization Plan checklist, and KPI Impact Comparison charts.",
  },
  {
    keywords: ["export", "pdf", "dossier", "report", "download", "print"],
    reply:
      "Click 'Export Advisory Dossier' in the top action bar of the Strategy Dashboard or Consultation Workspace to download the summary report.",
  },
  {
    keywords: [
      "simulator",
      "risk",
      "what-if",
      "what if",
      "slider",
      "sliders",
      "reset baseline",
      "baseline",
      "scenario",
    ],
    reply:
      "Open Decision & Risk Simulator to compare Best Case, Expected Strategy, and Downside Risk, adjust sliders or the Reorder Freeze Threshold, and click 'Recalculate 90-Day Forecast'. Use 'Reset Baseline' to return to starting values.",
  },
  {
    keywords: ["luna vs", "workspace", "consultation", "difference", "advice", "diagnose"],
    reply:
      "Use Luna for app navigation, buttons, and where to find features. Use Consultation Workspace for strategic Q&A, root-cause diagnosis, or sign-off on high-impact actions using your business numbers.",
  },
  {
    keywords: ["estimate", "assumption", "assumptions", "missing", "partial"],
    reply:
      "When an exact figure has not been entered yet, Stratwise marks it as an Estimate or Assumption and lists it under Working Assumptions in Citations & Evidence.",
  },
  {
    keywords: ["approve", "defer", "undo", "sign-off", "sign off", "approval"],
    reply:
      "On Strategy Dashboard cards and in the Human Approval Queue inside Decision & Risk Simulator, you can approve, defer, or click Undo on approved items.",
  },
];

export function getLunaReply(rawInput: string, isRegistered: boolean): string {
  const query = rawInput.trim().toLowerCase();
  if (!query) {
    return "Ask me anything about navigating Stratwise, uploading data, checking Input Audit, or exporting your report.";
  }

  for (const rule of RULES) {
    if (rule.keywords.some((kw) => query.includes(kw))) {
      return rule.reply;
    }
  }

  if (!isRegistered) {
    return "Start by completing Business Setup (Step 1 of 4) and clicking 'Register & Continue to Data Upload' to unlock Data Upload, Input Audit, Consultation Workspace, Strategy Dashboard, and Decision & Risk Simulator.";
  }

  return "I can help you navigate Stratwise! Try the sidebar tabs: Business Setup (profile), Data Upload (enter numbers or upload files), Input Audit (readiness check), Consultation Workspace (strategic Q&A), Strategy Dashboard (plans & KPIs), or Decision & Risk Simulator (what-if scenarios).";
}
