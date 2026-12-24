export type TourScreenId =
  | "business-setup"
  | "data-upload"
  | "consultation-workspace"
  | "input-audit"
  | "strategy-dashboard"
  | "decision-simulator";

export type TourStep = {
  target: string;
  title: string;
  description: string;
};

export const TOUR_VOICE_STORAGE_KEY = "stratwise_tour_voice_enabled";
export const REPLAY_TOUR_EVENT = "stratwise:replay-tour";

export function getTourStorageKey(email: string, screenId: TourScreenId): string {
  const cleanEmail = email.trim().toLowerCase() || "guest";
  return `stratwise_tour_done:${cleanEmail}:${screenId}`;
}

export function isScreenTourDone(email: string, screenId: TourScreenId): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(getTourStorageKey(email, screenId)) === "true";
  } catch {
    return true;
  }
}

export function markScreenTourDone(email: string, screenId: TourScreenId): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(getTourStorageKey(email, screenId), "true");
  } catch {
    // Ignore storage errors in private mode.
  }
}

export function clearScreenTourDone(email: string, screenId: TourScreenId): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(getTourStorageKey(email, screenId));
  } catch {
    // Ignore storage errors in private mode.
  }
}

export function readTourVoiceEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const raw = window.localStorage.getItem(TOUR_VOICE_STORAGE_KEY);
    if (raw === null) return true;
    return raw === "true";
  } catch {
    return true;
  }
}

export function writeTourVoiceEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TOUR_VOICE_STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage errors in private mode.
  }
}

export function dispatchReplayScreenTour(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(REPLAY_TOUR_EVENT));
}

export function getTourScreenIdForPath(pathname: string): TourScreenId | null {
  switch (pathname) {
    case "/register":
      return "business-setup";
    case "/upload":
      return "data-upload";
    case "/chat":
      return "consultation-workspace";
    case "/agents":
      return "input-audit";
    case "/dashboard":
      return "strategy-dashboard";
    case "/scenarios":
      return "decision-simulator";
    default:
      return null;
  }
}

export const SCREEN_TOURS: Record<TourScreenId, TourStep[]> = {
  "business-setup": [
    {
      target: "setup-core-details",
      title: "Core Business Details",
      description:
        "Enter your business name, industry, stage, and city. These basics help tailor benchmarks and advice to your market.",
    },
    {
      target: "setup-priority",
      title: "Strategic Priority",
      description:
        "Pick Growth, Profit, Sales, or Expansion so Stratwise ranks recommendations around what matters most right now.",
    },
    {
      target: "setup-submit",
      title: "Save & Unlock Workspace",
      description:
        "Click here to register your business profile, save it, and unlock every tab in the sidebar.",
    },
    {
      target: "luna-trigger",
      title: "Ask Luna Anytime",
      description:
        "Need help finding a feature or understanding a term? Click Ask Luna anytime for quick step-by-step guidance.",
    },
  ],
  "data-upload": [
    {
      target: "upload-options",
      title: "Choose How to Share Numbers",
      description:
        "Enter key figures manually in 2 minutes, answer guided questions, or upload existing spreadsheets and files.",
    },
    {
      target: "upload-continue",
      title: "Check Quality & Continue",
      description:
        "Review your data completeness check here, then continue directly to the Consultation Workspace.",
    },
    {
      target: "luna-trigger",
      title: "Ask Luna Anytime",
      description:
        "Unsure what a metric means or which file to add? Click Ask Luna for plain-language help.",
    },
  ],
  "consultation-workspace": [
    {
      target: "chat-composer",
      title: "Ask Follow-Up Questions",
      description:
        "Type questions about your sales, margins, or next steps, or pick a suggested prompt right above the input.",
    },
    {
      target: "chat-controls",
      title: "Evidence & PDF Dossier",
      description:
        "Open Evidence & Sources to review the numbers behind each recommendation, or export an executive PDF dossier.",
    },
    {
      target: "luna-trigger",
      title: "Ask Luna Anytime",
      description:
        "Click Ask Luna whenever you want a quick tip on navigating Stratwise or using any workspace tool.",
    },
  ],
  "input-audit": [
    {
      target: "audit-summary",
      title: "Overall Readiness Summary",
      description:
        "See at a glance how complete your submitted business numbers are before relying on forecasts.",
    },
    {
      target: "audit-checks",
      title: "Checked vs. Needs Attention",
      description:
        "Each card highlights what looks solid and what still needs input so your advice stays grounded.",
    },
  ],
  "strategy-dashboard": [
    {
      target: "dashboard-recommendations",
      title: "Ranked Recommendations",
      description:
        "Review prioritized strategies and choose Approve or Defer to keep full control over every action.",
    },
    {
      target: "dashboard-roadmap",
      title: "30/60/90-Day Execution Plan",
      description:
        "Switch between 30, 60, and 90-day horizons and check off practical tasks as you execute them.",
    },
    {
      target: "dashboard-export",
      title: "Export Advisory Dossier",
      description:
        "Generate a clean PDF report containing your KPIs, diagnosis, recommendations, and action tables.",
    },
  ],
  "decision-simulator": [
    {
      target: "simulator-controls",
      title: "Scenarios & Assumption Sliders",
      description:
        "Compare Best, Expected, and Downside outcomes, then drag the sliders to test what-if changes safely.",
    },
    {
      target: "simulator-actions",
      title: "Recalculate or Reset",
      description:
        "Click Recalculate 90-Day Forecast to apply slider changes, or Reset Baseline at the top to return to defaults.",
    },
  ],
};
