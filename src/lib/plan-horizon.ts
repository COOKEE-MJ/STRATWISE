import type { RoadmapPhaseId } from "@/lib/workspace-data";

export type ParsedPlanRequest = {
  phaseId: RoadmapPhaseId;
  days: number;
};

export const MIN_PLAN_DAYS = 1;
export const MAX_CUSTOM_PLAN_DAYS = 90;
export const MAX_PARSED_PLAN_DAYS = 180;

export function phaseIdForDays(days: number): RoadmapPhaseId {
  if (days <= 40) return "d30";
  if (days <= 75) return "d60";
  return "d90";
}

export function clampDays(raw: number, max = MAX_PARSED_PLAN_DAYS): number {
  if (!Number.isFinite(raw)) return 30;
  return Math.max(MIN_PLAN_DAYS, Math.min(max, Math.round(raw)));
}

/**
 * Splits `1..totalDays` evenly across `taskCount` rows with no gaps or overlaps.
 */
export function getDayRangeForTask(
  index: number,
  taskCount: number,
  totalDays: number,
): { start: number; end: number } {
  const safeTotal = Math.max(1, totalDays);
  const safeCount = Math.max(1, taskCount);
  const start = 1 + Math.floor((index * safeTotal) / safeCount);
  const rawEnd = Math.floor(((index + 1) * safeTotal) / safeCount);
  const end = Math.max(start, Math.min(safeTotal, rawEnd));
  return { start: Math.min(safeTotal, start), end };
}

const PLAN_INTENT_RE =
  /\b(plan|roadmap|stabilization|turnaround|action\s*plan|growth\s*plan|execution|strategy\s*plan|योजना|পরিকল্পনা|आराखडा|திட்டம்|ప్రణాళిక)\b/i;

const DAY_RE = /(\d{1,3})\s*(?:-|\s)?\s*(?:day|days|d\b|दिन|দিন|दिवस|நாள்|நாட்கள்|రోజు|రోజులు)/i;
const WEEK_RE = /(\d{1,2})\s*(?:-|\s)?\s*(?:week|weeks|wk|wks\b|सप्ताह|সপ্তাহ|आठवडे|வாரம்|వారం)/i;
const MONTH_RE = /(\d{1,2})\s*(?:-|\s)?\s*(?:month|months|mo\b|महीना|महीने|মাস|महिने|மாதம்|నెల)/i;

/**
 * Detects whether a user message is requesting a horizon-based action plan.
 * Returns null for ordinary Q&A prompts so plan tables only appear on demand.
 */
export function parsePlanRequest(text: string): ParsedPlanRequest | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  const hasPlanWord = PLAN_INTENT_RE.test(trimmed);
  const dayMatch = DAY_RE.exec(trimmed);
  const weekMatch = WEEK_RE.exec(trimmed);
  const monthMatch = MONTH_RE.exec(trimmed);

  // Require either an explicit plan intent keyword or a clear horizon phrase ("next 3 weeks", "14-day").
  if (dayMatch?.[1]) {
    const parsedDays = clampDays(Number(dayMatch[1]), MAX_PARSED_PLAN_DAYS);
    if (
      hasPlanWord ||
      /^\d{1,3}[-\s]?day/i.test(trimmed) ||
      /\bnext\s+\d{1,3}\s*day/i.test(trimmed)
    ) {
      return { phaseId: phaseIdForDays(parsedDays), days: parsedDays };
    }
  }

  if (weekMatch?.[1]) {
    const parsedDays = clampDays(Number(weekMatch[1]) * 7, MAX_PARSED_PLAN_DAYS);
    if (
      hasPlanWord ||
      /\bnext\s+\d{1,2}\s*week/i.test(trimmed) ||
      /^\d{1,2}[-\s]?week/i.test(trimmed)
    ) {
      return { phaseId: phaseIdForDays(parsedDays), days: parsedDays };
    }
  }

  if (monthMatch?.[1]) {
    const parsedDays = clampDays(Number(monthMatch[1]) * 30, MAX_PARSED_PLAN_DAYS);
    if (hasPlanWord || /\bnext\s+\d{1,2}\s*month/i.test(trimmed)) {
      return { phaseId: phaseIdForDays(parsedDays), days: parsedDays };
    }
  }

  if (hasPlanWord) {
    return { phaseId: "d30", days: 30 };
  }

  return null;
}

export function isStandardHorizon(days: number): boolean {
  return days === 30 || days === 60 || days === 90;
}
