import type { ManualIntakeValues } from "@/lib/manual-intake";
import type { SimInputs } from "@/lib/simulator";
import type { ActionId, RoadmapPhaseId, SlotId } from "@/lib/workspace-data";

export type Priority = "Growth" | "Profit" | "Sales" | "Expansion";

export type Business = {
  name: string;
  industry: string;
  stage: string;
  city: string;
  priority: Priority;
  challenge: string;
};

export type BusinessProfile = {
  name: string;
  industry: string;
  stage: string;
  location: string;
  priority: Priority;
  challenge: string;
  registeredAt: string;
};

export type Upload = { fileName: string; size: string; meta: string; sample: boolean };
export type ExtraFileKind = "csv" | "xlsx" | "pdf" | "zip";
export type ExtraUpload = {
  id: string;
  title: string;
  fileName: string;
  size: string;
  meta: string;
  kind: ExtraFileKind;
};
export type Decision = "pending" | "approved" | "deferred";

export type PersistedWorkflowState = {
  businessProfile: BusinessProfile | null;
  uploads: Record<SlotId, Upload | null>;
  extraFiles: ExtraUpload[];
  manualIntake?: ManualIntakeValues;
  conversationalAnswered?: number;
  sampleIntakeLoaded?: boolean;
  assumptions: boolean[];
  decisions: Record<ActionId, Decision>;
  roadmapDone: Record<string, boolean>;
  activeRoadmapId?: RoadmapPhaseId;
  activePlanDays?: number | null;
  simInputs: SimInputs;
  followUpApplied: boolean;
};

export const WORKFLOW_STORAGE_KEY = "stratwise:workflow-state:v1";

export const PROTECTED_ROUTES = [
  "/upload",
  "/chat",
  "/agents",
  "/dashboard",
  "/scenarios",
] as const;

export const LOCKED_TAB_MESSAGE = "Register your business first to unlock this tab";

export function isProtectedRoute(pathname: string): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PROTECTED_ROUTES.some(
    (route) => normalized === route || normalized.startsWith(`${route}/`),
  );
}

export function isRouteLocked(pathname: string, isRegistered: boolean): boolean {
  return !isRegistered && isProtectedRoute(pathname);
}

export function countUploadedFiles(
  uploads: Record<SlotId, Upload | null>,
  extraFiles: ExtraUpload[] = [],
): number {
  return (
    Object.values(uploads).filter((item): item is Upload => Boolean(item)).length +
    extraFiles.length
  );
}

export function readWorkflowState(): Partial<PersistedWorkflowState> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(WORKFLOW_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    return parsed as Partial<PersistedWorkflowState>;
  } catch {
    return null;
  }
}

export function writeWorkflowState(state: PersistedWorkflowState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(WORKFLOW_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or privacy-mode errors so UI stays responsive.
  }
}

export function clearWorkflowState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(WORKFLOW_STORAGE_KEY);
  } catch {
    // Ignore storage errors on sign out.
  }
}
