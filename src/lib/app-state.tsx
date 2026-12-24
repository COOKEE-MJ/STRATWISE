import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  clearDemoSession,
  createDemoSession,
  readDemoSession,
  type DemoSession,
} from "@/lib/demoAuth";
import {
  computeIntakeReadiness,
  EMPTY_MANUAL_INTAKE,
  hasAnyManualIntakeValue,
  SAMPLE_MANUAL_INTAKE,
  type EssentialField,
  type IntakeCompleteness,
  type IntakeSource,
  type ManualIntakeValues,
} from "@/lib/manual-intake";
import { BASELINE_INPUTS, type SimInputs } from "@/lib/simulator";
import {
  clearWorkflowState,
  countUploadedFiles,
  readWorkflowState,
  writeWorkflowState,
  type Business,
  type BusinessProfile,
  type Decision,
  type ExtraFileKind,
  type ExtraUpload,
  type Priority,
  type Upload,
} from "@/lib/workflow-gates";
import {
  SAMPLE_FILES,
  type ActionId,
  type RoadmapPhaseId,
  type SlotId,
} from "@/lib/workspace-data";

export type { Business, BusinessProfile, Decision, ExtraFileKind, ExtraUpload, Priority, Upload };

export type ChatAnswer = {
  diagnosis: { text: string; agent: string }[];
  action: string;
  metrics: string[];
  missingNote?: string;
  followUps?: string[];
};
export type ChatMessage =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "strategy" }
  | { id: number; role: "followup" }
  | { id: number; role: "plan"; phaseId: RoadmapPhaseId; days: number }
  | ({ id: number; role: "answer" } & ChatAnswer);

const DEFAULT_BUSINESS: Business = {
  name: "",
  industry: "Retail & Apparel",
  stage: "Growing (1–3 years)",
  city: "",
  priority: "Profit",
  challenge: "",
};

const EMPTY_UPLOADS: Record<SlotId, Upload | null> = {
  sales: null,
  expenses: null,
  inventory: null,
};

const EMPTY_EXTRA_FILES: ExtraUpload[] = [];

const getExtraFileKind = (fileName: string): ExtraFileKind => {
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".pdf")) return "pdf";
  if (lower.endsWith(".zip")) return "zip";
  if (lower.endsWith(".xlsx") || lower.endsWith(".xls")) return "xlsx";
  return "csv";
};

const getExtraFileTitle = (fileName: string): string => {
  const stem = fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .trim();
  if (!stem) return "Additional File";
  return stem
    .split(/\s+/)
    .slice(0, 4)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const getExtraFileMeta = (kind: ExtraFileKind): string => {
  if (kind === "pdf") return "PDF document";
  if (kind === "zip") return "Archive bundle";
  if (kind === "xlsx") return "Excel workbook";
  return "CSV dataset";
};

const DEFAULT_ASSUMPTIONS = [false, false, false];

const DEFAULT_DECISIONS: Record<ActionId, Decision> = {
  markdown: "pending",
  reorder: "pending",
  adspend: "pending",
};

const DEFAULT_ROADMAP_DONE: Record<string, boolean> = {
  "d30-0": true,
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 1,
    role: "user",
    text: "I run a small clothing store. Sales are flat and I want to improve profit.",
  },
  { id: 2, role: "strategy" },
];

const formatSize = (bytes: number) =>
  bytes >= 1_048_576
    ? `${(bytes / 1_048_576).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

type AppState = {
  hydrated: boolean;
  demoSession: DemoSession | null;
  isAuthenticated: boolean;
  signInDemoAccount: (args: {
    email: string;
    ownerName?: string;
    remember: boolean;
    isFirstTimeSignup?: boolean;
  }) => DemoSession;
  signOutDemoAccount: () => void;
  business: Business;
  businessProfile: BusinessProfile | null;
  isRegistered: boolean;
  hasUploadedData: boolean;
  uploadedFileCount: number;
  hasIntakeData: boolean;
  intakeSource: IntakeSource;
  missingFields: EssentialField[];
  completeness: IntakeCompleteness;
  manualIntake: ManualIntakeValues;
  updateManualIntake: (patch: Partial<ManualIntakeValues>) => void;
  loadSampleIntake: () => void;
  clearManualIntake: () => void;
  sampleIntakeLoaded: boolean;
  conversationalAnswered: number;
  recordConversationalAnswer: (count?: number) => void;
  resetConversationalAnswers: () => void;
  updateBusiness: (patch: Partial<Business>) => void;
  registerBusiness: (override?: Partial<Business>) => BusinessProfile;
  signOutBusiness: () => void;
  businessName: string;
  businessLabel: string;
  uploads: Record<SlotId, Upload | null>;
  extraFiles: ExtraUpload[];
  setUpload: (slot: SlotId, fileName: string, bytes: number) => void;
  addExtraFile: (fileName: string, bytes: number) => ExtraUpload;
  removeExtraFile: (id: string) => void;
  loadSample: () => void;
  sampleLoaded: boolean;
  assumptions: boolean[];
  setAssumption: (index: number, value: boolean) => void;
  /** Inline citations panel on wide screens. */
  evidenceOpen: boolean;
  setEvidenceOpen: (open: boolean) => void;
  /** Slide-over citations panel on narrower screens. */
  evidenceSheetOpen: boolean;
  setEvidenceSheetOpen: (open: boolean) => void;
  toggleEvidence: () => void;
  messages: ChatMessage[];
  addMessages: (messages: ChatMessage[]) => void;
  decisions: Record<ActionId, Decision>;
  setDecision: (id: ActionId, d: Decision) => void;
  roadmapDone: Record<string, boolean>;
  toggleRoadmap: (key: string) => void;
  activeRoadmapId: RoadmapPhaseId;
  setActiveRoadmapId: (id: RoadmapPhaseId) => void;
  activePlanDays: number | null;
  planGenerated: boolean;
  setActivePlan: (id: RoadmapPhaseId, days: number) => void;
  simInputs: SimInputs;
  setSimInputs: (inputs: SimInputs) => void;
  followUpApplied: boolean;
  applyFollowUp: () => void;
};

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [demoSession, setDemoSession] = useState<DemoSession | null>(null);
  const [business, setBusiness] = useState<Business>(DEFAULT_BUSINESS);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);
  const [uploads, setUploads] = useState<Record<SlotId, Upload | null>>(EMPTY_UPLOADS);
  const [extraFiles, setExtraFiles] = useState<ExtraUpload[]>(EMPTY_EXTRA_FILES);
  const [manualIntake, setManualIntake] = useState<ManualIntakeValues>(EMPTY_MANUAL_INTAKE);
  const [conversationalAnswered, setConversationalAnswered] = useState(0);
  const [sampleIntakeLoaded, setSampleIntakeLoaded] = useState(false);
  const [assumptions, setAssumptions] = useState<boolean[]>(DEFAULT_ASSUMPTIONS);
  const [evidenceOpen, setEvidenceOpen] = useState(true);
  const [evidenceSheetOpen, setEvidenceSheetOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [decisions, setDecisions] = useState<Record<ActionId, Decision>>(DEFAULT_DECISIONS);
  const [roadmapDone, setRoadmapDone] = useState<Record<string, boolean>>(DEFAULT_ROADMAP_DONE);
  const [activeRoadmapId, setActiveRoadmapId] = useState<RoadmapPhaseId>("d30");
  const [activePlanDays, setActivePlanDays] = useState<number | null>(null);
  const [simInputs, setSimInputs] = useState<SimInputs>(BASELINE_INPUTS);
  const [followUpApplied, setFollowUpApplied] = useState(false);

  // Hydrate persisted workflow state after mount to stay SSR-safe.
  useEffect(() => {
    const existingSession = readDemoSession();
    if (existingSession) {
      setDemoSession(existingSession);
    }
    const saved = readWorkflowState();
    if (saved) {
      if (saved.businessProfile && saved.businessProfile.name) {
        setBusinessProfile(saved.businessProfile);
        setBusiness({
          name: saved.businessProfile.name,
          industry: saved.businessProfile.industry,
          stage: saved.businessProfile.stage,
          city: saved.businessProfile.location,
          priority: saved.businessProfile.priority,
          challenge: saved.businessProfile.challenge ?? "",
        });
      }
      if (saved.uploads) {
        setUploads({
          sales: saved.uploads.sales ?? null,
          expenses: saved.uploads.expenses ?? null,
          inventory: saved.uploads.inventory ?? null,
        });
      }
      if (Array.isArray(saved.extraFiles)) {
        setExtraFiles(saved.extraFiles);
      }
      if (saved.manualIntake && typeof saved.manualIntake === "object") {
        setManualIntake({ ...EMPTY_MANUAL_INTAKE, ...saved.manualIntake });
      }
      if (typeof saved.conversationalAnswered === "number") {
        setConversationalAnswered(saved.conversationalAnswered);
      }
      if (typeof saved.sampleIntakeLoaded === "boolean") {
        setSampleIntakeLoaded(saved.sampleIntakeLoaded);
      }
      if (Array.isArray(saved.assumptions) && saved.assumptions.length === 3) {
        setAssumptions(saved.assumptions.map((v) => v === true));
      }
      if (saved.decisions) {
        setDecisions({
          markdown: saved.decisions.markdown ?? "pending",
          reorder: saved.decisions.reorder ?? "pending",
          adspend: saved.decisions.adspend ?? "pending",
        });
      }
      if (saved.roadmapDone) {
        setRoadmapDone(saved.roadmapDone);
      }
      if (
        saved.activeRoadmapId === "d30" ||
        saved.activeRoadmapId === "d60" ||
        saved.activeRoadmapId === "d90"
      ) {
        setActiveRoadmapId(saved.activeRoadmapId);
      }
      if (typeof saved.activePlanDays === "number" && saved.activePlanDays > 0) {
        setActivePlanDays(saved.activePlanDays);
      }
      if (saved.simInputs) {
        setSimInputs(saved.simInputs);
      }
      if (typeof saved.followUpApplied === "boolean") {
        setFollowUpApplied(saved.followUpApplied);
      }
    }
    setHydrated(true);
  }, []);

  // Persist workflow state whenever registration or session data changes.
  useEffect(() => {
    if (!hydrated) return;
    const hasAnyData =
      countUploadedFiles(uploads, extraFiles) > 0 ||
      hasAnyManualIntakeValue(manualIntake) ||
      conversationalAnswered > 0 ||
      sampleIntakeLoaded;
    if (!businessProfile && !hasAnyData) {
      clearWorkflowState();
      return;
    }
    writeWorkflowState({
      businessProfile,
      uploads,
      extraFiles,
      manualIntake,
      conversationalAnswered,
      sampleIntakeLoaded,
      assumptions,
      decisions,
      roadmapDone,
      activeRoadmapId,
      activePlanDays,
      simInputs,
      followUpApplied,
    });
  }, [
    hydrated,
    businessProfile,
    uploads,
    extraFiles,
    manualIntake,
    conversationalAnswered,
    sampleIntakeLoaded,
    assumptions,
    decisions,
    roadmapDone,
    activeRoadmapId,
    activePlanDays,
    simInputs,
    followUpApplied,
  ]);

  const updateBusiness = useCallback(
    (patch: Partial<Business>) => setBusiness((b) => ({ ...b, ...patch })),
    [],
  );

  const registerBusiness = useCallback(
    (override?: Partial<Business>): BusinessProfile => {
      const merged: Business = { ...business, ...override };
      const profile: BusinessProfile = {
        name: merged.name.trim() || "The Clothing Store",
        industry: merged.industry,
        stage: merged.stage,
        location: merged.city.trim(),
        priority: merged.priority,
        challenge: merged.challenge.trim(),
        registeredAt: businessProfile?.registeredAt ?? new Date().toISOString(),
      };
      setBusiness({
        ...merged,
        name: profile.name,
        city: profile.location,
        challenge: profile.challenge,
      });
      setBusinessProfile(profile);
      writeWorkflowState({
        businessProfile: profile,
        uploads,
        extraFiles,
        manualIntake,
        conversationalAnswered,
        sampleIntakeLoaded,
        assumptions,
        decisions,
        roadmapDone,
        activeRoadmapId,
        simInputs,
        followUpApplied,
      });
      return profile;
    },
    [
      business,
      businessProfile,
      uploads,
      extraFiles,
      manualIntake,
      conversationalAnswered,
      sampleIntakeLoaded,
      assumptions,
      decisions,
      roadmapDone,
      activeRoadmapId,
      simInputs,
      followUpApplied,
    ],
  );

  const signInDemoAccount = useCallback(
    (args: {
      email: string;
      ownerName?: string;
      remember: boolean;
      isFirstTimeSignup?: boolean;
    }): DemoSession => {
      const session = createDemoSession(args);
      setDemoSession(session);
      return session;
    },
    [],
  );

  const signOutDemoAccount = useCallback(() => {
    clearDemoSession();
    setDemoSession(null);
  }, []);

  const signOutBusiness = useCallback(() => {
    clearWorkflowState();
    clearDemoSession();
    setDemoSession(null);
    setBusiness(DEFAULT_BUSINESS);
    setBusinessProfile(null);
    setUploads(EMPTY_UPLOADS);
    setExtraFiles(EMPTY_EXTRA_FILES);
    setManualIntake(EMPTY_MANUAL_INTAKE);
    setConversationalAnswered(0);
    setSampleIntakeLoaded(false);
    setAssumptions(DEFAULT_ASSUMPTIONS);
    setDecisions(DEFAULT_DECISIONS);
    setRoadmapDone(DEFAULT_ROADMAP_DONE);
    setActiveRoadmapId("d30");
    setSimInputs(BASELINE_INPUTS);
    setFollowUpApplied(false);
    setMessages(INITIAL_MESSAGES);
    setEvidenceSheetOpen(false);
  }, []);

  const updateManualIntake = useCallback((patch: Partial<ManualIntakeValues>) => {
    setManualIntake((prev) => ({ ...prev, ...patch }));
  }, []);
  const loadSampleIntake = useCallback(() => {
    setManualIntake(SAMPLE_MANUAL_INTAKE);
    setSampleIntakeLoaded(true);
  }, []);
  const clearManualIntake = useCallback(() => {
    setManualIntake(EMPTY_MANUAL_INTAKE);
    setSampleIntakeLoaded(false);
    setConversationalAnswered(0);
  }, []);
  const recordConversationalAnswer = useCallback((count?: number) => {
    setConversationalAnswered((prev) => (typeof count === "number" ? count : prev + 1));
  }, []);
  const resetConversationalAnswers = useCallback(() => {
    setConversationalAnswered(0);
  }, []);

  const setUpload = useCallback(
    (slot: SlotId, fileName: string, bytes: number) =>
      setUploads((u) => ({
        ...u,
        [slot]: {
          fileName,
          size: formatSize(bytes),
          meta: "Attached · not analysed in this demo",
          sample: false,
        },
      })),
    [],
  );
  const addExtraFile = useCallback((fileName: string, bytes: number): ExtraUpload => {
    const kind = getExtraFileKind(fileName);
    const entry: ExtraUpload = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: getExtraFileTitle(fileName),
      fileName,
      size: formatSize(bytes),
      meta: getExtraFileMeta(kind),
      kind,
    };
    setExtraFiles((prev) => [...prev, entry]);
    return entry;
  }, []);
  const removeExtraFile = useCallback((id: string) => {
    setExtraFiles((prev) => prev.filter((item) => item.id !== id));
  }, []);
  const loadSample = useCallback(() => {
    setUploads({
      sales: { ...SAMPLE_FILES.sales, sample: true },
      expenses: { ...SAMPLE_FILES.expenses, sample: true },
      inventory: { ...SAMPLE_FILES.inventory, sample: true },
    });
  }, []);
  const setAssumption = useCallback(
    (index: number, value: boolean) =>
      setAssumptions((a) => a.map((v, i) => (i === index ? value : v))),
    [],
  );
  const toggleEvidence = useCallback(() => {
    if (window.matchMedia("(min-width: 1280px)").matches) setEvidenceOpen((o) => !o);
    else setEvidenceSheetOpen(true);
  }, []);
  const addMessages = useCallback((next: ChatMessage[]) => setMessages((m) => [...m, ...next]), []);
  const setDecision = useCallback(
    (id: ActionId, d: Decision) => setDecisions((r) => ({ ...r, [id]: d })),
    [],
  );
  const toggleRoadmap = useCallback(
    (key: string) => setRoadmapDone((r) => ({ ...r, [key]: !r[key] })),
    [],
  );
  const setActivePlan = useCallback((id: RoadmapPhaseId, days: number) => {
    setActiveRoadmapId(id);
    setActivePlanDays(days);
  }, []);
  const applyFollowUp = useCallback(() => setFollowUpApplied(true), []);

  const value = useMemo<AppState>(() => {
    const sampleLoaded = Object.values(uploads).some((u) => u?.sample === true);
    const uploadedFileCount = countUploadedFiles(uploads, extraFiles);
    const isRegistered = Boolean(businessProfile);
    const hasUploadedData = uploadedFileCount > 0;
    const readiness = computeIntakeReadiness({
      manualIntake,
      conversationalAnswered,
      uploadedFileCount,
      sampleLoaded,
      sampleIntakeLoaded,
    });
    const activeName = businessProfile?.name ?? business.name.trim();
    const businessName = activeName || "The Clothing Store";
    const activePriority = businessProfile?.priority ?? business.priority;
    return {
      hydrated,
      demoSession,
      isAuthenticated: Boolean(demoSession?.signedIn),
      signInDemoAccount,
      signOutDemoAccount,
      business,
      businessProfile,
      isRegistered,
      hasUploadedData,
      uploadedFileCount,
      hasIntakeData: readiness.hasIntakeData,
      intakeSource: readiness.intakeSource,
      missingFields: readiness.missingFields,
      completeness: readiness.completeness,
      manualIntake,
      updateManualIntake,
      loadSampleIntake,
      clearManualIntake,
      sampleIntakeLoaded,
      conversationalAnswered,
      recordConversationalAnswer,
      resetConversationalAnswers,
      updateBusiness,
      registerBusiness,
      signOutBusiness,
      businessName,
      businessLabel: `${businessName} · ${activePriority} Focus`,
      uploads,
      extraFiles,
      setUpload,
      addExtraFile,
      removeExtraFile,
      loadSample,
      sampleLoaded,
      assumptions,
      setAssumption,
      evidenceOpen,
      setEvidenceOpen,
      evidenceSheetOpen,
      setEvidenceSheetOpen,
      toggleEvidence,
      messages,
      addMessages,
      decisions,
      setDecision,
      roadmapDone,
      toggleRoadmap,
      activeRoadmapId,
      setActiveRoadmapId,
      activePlanDays,
      planGenerated: activePlanDays !== null && activePlanDays > 0,
      setActivePlan,
      simInputs,
      setSimInputs,
      followUpApplied,
      applyFollowUp,
    };
  }, [
    hydrated,
    demoSession,
    signInDemoAccount,
    signOutDemoAccount,
    business,
    businessProfile,
    updateBusiness,
    registerBusiness,
    signOutBusiness,
    uploads,
    extraFiles,
    manualIntake,
    conversationalAnswered,
    sampleIntakeLoaded,
    updateManualIntake,
    loadSampleIntake,
    clearManualIntake,
    recordConversationalAnswer,
    resetConversationalAnswers,
    setUpload,
    addExtraFile,
    removeExtraFile,
    loadSample,
    assumptions,
    setAssumption,
    evidenceOpen,
    evidenceSheetOpen,
    toggleEvidence,
    messages,
    addMessages,
    decisions,
    setDecision,
    roadmapDone,
    toggleRoadmap,
    activeRoadmapId,
    setActiveRoadmapId,
    activePlanDays,
    setActivePlan,
    simInputs,
    followUpApplied,
    applyFollowUp,
  ]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAppState must be used inside AppStateProvider");
  return ctx;
}
