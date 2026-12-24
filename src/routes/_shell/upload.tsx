import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  FileArchive,
  FilePenLine,
  FileSpreadsheet,
  FileText,
  FileUp,
  ListChecks,
  MessageSquare,
  Package,
  Paperclip,
  Plus,
  TriangleAlert,
} from "lucide-react";
import { useState, type DragEvent } from "react";
import { toast } from "sonner";

import { QualityBar } from "@/components/charts/quality-bar";
import { InfoButton } from "@/components/InfoButton";
import { PageHeader, Panel } from "@/components/page-header";
import { Pill, SampleDataPill } from "@/components/pill";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ConversationalIntake, QuickManualEntry } from "@/components/upload/manual-intake";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";
import { useAppState, type ExtraFileKind, type ExtraUpload } from "@/lib/app-state";
import { parseInrNumber } from "@/lib/manual-intake";
import {
  QUALITY_CHECKS,
  SAMPLE_QUALITY,
  UPLOAD_ASSUMPTIONS,
  type SlotId,
} from "@/lib/workspace-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/upload")({
  head: () => ({
    meta: [
      { title: "Business Information & Data Intake - Stratwise" },
      {
        name: "description",
        content:
          "Enter key business numbers, answer conversational intake questions, or upload sales, expense, and inventory files.",
      },
      { property: "og:title", content: "Business Information & Data Intake - Stratwise" },
      {
        property: "og:description",
        content:
          "Enter key business numbers, answer conversational intake questions, or upload sales, expense, and inventory files.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: UploadPage,
});

type IntakeTab = "manual" | "conversational" | "upload";

const INTAKE_TABS: {
  id: IntakeTab;
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  Icon: typeof FilePenLine;
}[] = [
  {
    id: "manual",
    titleKey: "upload.tabManual",
    subtitleKey: "upload.tabManualSub",
    Icon: FilePenLine,
  },
  {
    id: "conversational",
    titleKey: "upload.tabConversational",
    subtitleKey: "upload.tabConversationalSub",
    Icon: MessageSquare,
  },
  {
    id: "upload",
    titleKey: "upload.tabFile",
    subtitleKey: "upload.tabFileSub",
    Icon: FileUp,
  },
];

const SLOTS: { id: SlotId; title: string; hint: string; info: string; Icon: typeof FileText }[] = [
  {
    id: "sales",
    title: "Sales Reports",
    hint: "Invoices or daily sales",
    info: "Upload POS summaries, daily sales sheets, or invoices.",
    Icon: FileText,
  },
  {
    id: "expenses",
    title: "Expenses & Financials",
    hint: "Rent, salaries, ads, supplies",
    info: "Upload rent, utility, payroll, or ad bills/spreadsheets.",
    Icon: FileSpreadsheet,
  },
  {
    id: "inventory",
    title: "Stock & Inventory",
    hint: "Items, quantities, purchase dates",
    info: "Upload current stock ledger, SKU lists, or purchase invoices.",
    Icon: Package,
  },
];

const DEFAULT_ACCEPTED = /\.(csv|xlsx|xls)$/i;
const EXTRA_ACCEPTED = /\.(csv|xlsx|xls|pdf|zip)$/i;

type GridDensity = {
  gridClass: string;
  cardPadding: string;
  pillPadding: string;
  titleSize: string;
  gap: string;
  addMinHeight: string;
};

function getGridDensity(totalFileCards: number): GridDensity {
  if (totalFileCards >= 7) {
    return {
      gridClass: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3",
      cardPadding: "p-3",
      pillPadding: "px-2.5 py-1.5",
      titleSize: "text-sm",
      gap: "gap-2.5",
      addMinHeight: "min-h-[112px]",
    };
  }
  if (totalFileCards >= 4) {
    return {
      gridClass: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5",
      cardPadding: "p-3.5",
      pillPadding: "px-2.5 py-1.5",
      titleSize: "text-sm",
      gap: "gap-2.5",
      addMinHeight: "min-h-[120px]",
    };
  }
  return {
    gridClass: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
    cardPadding: "p-5",
    pillPadding: "px-3 py-2",
    titleSize: "text-base",
    gap: "gap-3",
    addMinHeight: "min-h-[136px]",
  };
}

function getExtraIcon(kind: ExtraFileKind) {
  if (kind === "zip") return FileArchive;
  if (kind === "xlsx") return FileSpreadsheet;
  if (kind === "pdf") return Paperclip;
  return FileText;
}

function UploadSlot({ slot, density }: { slot: (typeof SLOTS)[number]; density: GridDensity }) {
  const { uploads, setUpload } = useAppState();
  const [dragging, setDragging] = useState(false);
  const upload = uploads[slot.id];
  const inputId = `file-${slot.id}`;

  const accept = (file: File | undefined) => {
    if (!file) return;
    if (!DEFAULT_ACCEPTED.test(file.name)) {
      toast.error("Please choose a CSV or Excel file");
      return;
    }
    setUpload(slot.id, file.name, file.size);
  };
  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    accept(e.dataTransfer.files[0]);
  };

  return (
    <div
      data-testid="upload-slot"
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={cn(
        "flex flex-col justify-between rounded-xl border bg-card shadow-card transition-colors",
        density.cardPadding,
        density.gap,
        dragging && "border-copper bg-copper-soft/40",
      )}
    >
      <h2
        className={cn("flex items-center gap-2 font-semibold text-foreground", density.titleSize)}
      >
        <slot.Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span className="truncate">{slot.title}</span>
        <InfoButton label={`About ${slot.title}`} title={slot.title}>
          {slot.info}
        </InfoButton>
      </h2>

      <input
        id={inputId}
        type="file"
        accept=".csv,.xlsx,.xls"
        className="sr-only"
        onChange={(e) => {
          accept(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {upload ? (
        <div
          className={cn(
            "flex items-center justify-between gap-2 rounded-lg border bg-background",
            density.pillPadding,
          )}
        >
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <slot.Icon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="truncate font-medium text-foreground">{upload.fileName}</span>
            <span className="shrink-0 text-muted-foreground tabular-nums">({upload.size})</span>
          </div>
          <Pill tone="positive" className="shrink-0">
            <Check className="size-3" aria-hidden="true" /> Uploaded
          </Pill>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          className={cn(
            "flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-dashed border-[#D6D3CD] bg-background/60 transition-colors hover:border-copper/60",
            density.pillPadding,
          )}
        >
          <span className="truncate text-xs text-muted-foreground">
            Drop CSV/Excel · {slot.hint}
          </span>
          <Pill tone="warning" className="shrink-0">
            Pending
          </Pill>
        </label>
      )}

      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <label
          htmlFor={inputId}
          className="cursor-pointer font-medium text-foreground underline underline-offset-2 hover:text-copper"
        >
          {upload ? "Replace" : "Choose File"}
        </label>
        <span aria-hidden="true">·</span>
        <span className="truncate">{upload ? upload.meta : "CSV or Excel"}</span>
      </div>
    </div>
  );
}

function ExtraFileCard({
  file,
  density,
  onRemove,
}: {
  file: ExtraUpload;
  density: GridDensity;
  onRemove: (id: string) => void;
}) {
  const Icon = getExtraIcon(file.kind);

  return (
    <div
      data-testid="extra-upload-card"
      className={cn(
        "flex flex-col justify-between rounded-xl border bg-card shadow-card",
        density.cardPadding,
        density.gap,
      )}
    >
      <h2
        className={cn("flex items-center gap-2 font-semibold text-foreground", density.titleSize)}
      >
        <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span className="truncate">{file.title}</span>
      </h2>

      <div
        className={cn(
          "flex items-center justify-between gap-2 rounded-lg border bg-background",
          density.pillPadding,
        )}
      >
        <div className="flex min-w-0 items-center gap-2 text-xs">
          <Icon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="truncate font-medium text-foreground">{file.fileName}</span>
          <span className="shrink-0 text-muted-foreground tabular-nums">({file.size})</span>
        </div>
        <Pill tone="positive" className="shrink-0">
          <Check className="size-3" aria-hidden="true" /> Uploaded
        </Pill>
      </div>

      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <button
          type="button"
          onClick={() => {
            onRemove(file.id);
            toast(`Removed ${file.fileName}`);
          }}
          className="cursor-pointer font-medium text-copper hover:underline"
        >
          Remove
        </button>
        <span aria-hidden="true">·</span>
        <span className="truncate">{file.meta}</span>
      </div>
    </div>
  );
}

function AddFileCard({ density }: { density: GridDensity }) {
  const { addExtraFile } = useAppState();
  const [dragging, setDragging] = useState(false);
  const inputId = "file-add-extra";

  const acceptFiles = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    let added = 0;
    let rejected = 0;
    Array.from(list).forEach((file) => {
      if (!EXTRA_ACCEPTED.test(file.name)) {
        rejected += 1;
        return;
      }
      addExtraFile(file.name, file.size);
      added += 1;
    });
    if (added > 0) {
      toast.success(added === 1 ? "Supporting file added" : `${added} supporting files added`);
    }
    if (rejected > 0) {
      toast.error("Supported formats: CSV, XLSX, PDF, or ZIP");
    }
  };

  return (
    <label
      htmlFor={inputId}
      data-testid="add-file-card"
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        acceptFiles(e.dataTransfer.files);
      }}
      className={cn(
        "flex h-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#D6D3CD] bg-card/70 text-center transition-colors hover:border-copper/60 hover:bg-copper-soft/30",
        density.cardPadding,
        density.addMinHeight,
        dragging && "border-copper bg-copper-soft/50",
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-copper-soft text-copper">
        <Plus className="size-4" aria-hidden="true" />
      </span>
      <span className={cn("mt-2 font-semibold text-foreground", density.titleSize)}>
        + Add File / Upload
      </span>
      <span className="mt-0.5 text-xs text-muted-foreground">Drop CSV, XLSX, PDF or browse</span>
      <input
        id={inputId}
        type="file"
        multiple
        accept=".csv,.xlsx,.xls,.pdf,.zip"
        className="sr-only"
        onChange={(e) => {
          acceptFiles(e.target.files);
          e.target.value = "";
        }}
      />
    </label>
  );
}

function UploadPage() {
  const { t } = useLanguage();
  const {
    uploads,
    extraFiles,
    removeExtraFile,
    loadSample,
    sampleLoaded,
    assumptions,
    setAssumption,
    manualIntake: intake,
    updateManualIntake: patchIntake,
    loadSampleIntake,
    clearManualIntake,
    sampleIntakeLoaded: usingSampleIntake,
    completeness,
    recordConversationalAnswer,
    resetConversationalAnswers,
  } = useAppState();
  const [activeTab, setActiveTab] = useState<IntakeTab>("manual");

  const handleLoadSampleIntake = () => {
    loadSampleIntake();
    toast.success("Sample / Illustrative Data loaded - you can edit or clear any field");
  };

  const handleClearIntake = () => {
    clearManualIntake();
    toast("Intake fields cleared");
  };

  const anyOwnFile = Object.values(uploads).some((u) => u && !u.sample) || extraFiles.length > 0;
  const issues = QUALITY_CHECKS.filter((c) => !c.ok).length;
  const totalFileCards = SLOTS.length + extraFiles.length;
  const density = getGridDensity(totalFileCards);

  const filledCount = completeness.filled;
  const completenessPct = completeness.pct;
  const isComplete = filledCount === completeness.total;
  const monthlySales = parseInrNumber(intake.monthlySales);
  const totalCosts =
    parseInrNumber(intake.rentUtilities) +
    parseInrNumber(intake.staffSalaries) +
    parseInrNumber(intake.marketingAds) +
    parseInrNumber(intake.inventoryPurchase);
  const hasSalesAndCosts = monthlySales > 0 && totalCosts > 0;
  const revenueCoversCosts = monthlySales >= totalCosts;

  return (
    <>
      <PageHeader
        title={t("upload.pageTitle")}
        badge={
          <>
            <Pill>Active Session · Retail</Pill>
            {usingSampleIntake && <SampleDataPill />}
          </>
        }
      >
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleLoadSampleIntake}
          className="border-[#3D3630] bg-[#241F1B] text-[#F6F5F2] hover:bg-[#2F2924] hover:text-[#F6F5F2] focus-visible:ring-[#B45309] focus-visible:ring-offset-[#181512]"
        >
          <ListChecks className="size-4" aria-hidden="true" /> Sample Data
        </Button>
        <Button
          asChild
          size="sm"
          className="border border-[#B45309] bg-[#B45309] text-sm font-medium text-white hover:bg-[#92400E] hover:text-white focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181512]"
        >
          <Link to="/chat">
            Workspace <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6">
        {/* Three-Option Navigation Bar (Tabs) */}
        <div
          role="tablist"
          aria-label="Business data intake options"
          data-tour="upload-options"
          className="grid grid-cols-1 gap-2 rounded-xl border border-[#E5E2DC] bg-[#F6F5F2] p-1.5 md:grid-cols-3"
        >
          {INTAKE_TABS.map(({ id, titleKey, subtitleKey, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(id)}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none",
                  active
                    ? "border-[#E5E2DC] border-b-2 border-b-[#B45309] bg-white shadow-xs"
                    : "border-transparent bg-transparent hover:bg-white/60",
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-lg border",
                    active
                      ? "border-[#F5D0A9] bg-[#FEF3C7] text-[#B45309]"
                      : "border-[#E5E2DC] bg-white text-[#57534E]",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-[#1C1917]">
                    {t(titleKey)}
                  </span>
                  <span className="block truncate text-xs text-[#57534E]">{t(subtitleKey)}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        {usingSampleIntake && activeTab === "manual" && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#F5D0A9] bg-[#FEF3C7]/60 px-4 py-2 text-xs text-[#92400E]">
            <span>
              <strong>Sample / Illustrative Data</strong> is loaded. Edit any figure directly or
              clear the form to enter your own numbers.
            </span>
            <button
              type="button"
              onClick={handleClearIntake}
              className="cursor-pointer font-semibold text-[#92400E] underline underline-offset-2 hover:text-[#78350F]"
            >
              Clear form
            </button>
          </div>
        )}

        {activeTab === "manual" && <QuickManualEntry values={intake} onChange={patchIntake} />}

        {activeTab === "conversational" && (
          <ConversationalIntake
            values={intake}
            onChange={patchIntake}
            onQuestionAnswered={recordConversationalAnswer}
            onRestart={resetConversationalAnswers}
          />
        )}

        {activeTab === "upload" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E2DC] bg-white px-5 py-3.5 shadow-card">
              <div>
                <h2 className="font-heading text-base font-semibold text-[#1C1917]">
                  Upload Business Datasets (Optional)
                </h2>
                <p className="text-xs text-[#57534E]">
                  Drop CSV, XLSX, PDF, or ZIP exports to supplement your manual intake figures.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-[#B45309] text-[#B45309] hover:bg-[#FEF3C7] hover:text-[#92400E]"
                onClick={() => {
                  loadSample();
                  [0, 1, 2].forEach((i) => setAssumption(i, true));
                  toast.success("Sample clothing store dataset loaded");
                }}
              >
                <ListChecks className="size-4" aria-hidden="true" /> Load Sample Clothing Store
                Dataset
              </Button>
            </div>

            <div
              className={cn("grid", density.gridClass)}
              data-testid="upload-grid"
              data-card-count={totalFileCards}
            >
              {SLOTS.map((slot) => (
                <UploadSlot key={slot.id} slot={slot} density={density} />
              ))}
              {extraFiles.map((file) => (
                <ExtraFileCard
                  key={file.id}
                  file={file}
                  density={density}
                  onRemove={removeExtraFile}
                />
              ))}
              <AddFileCard density={density} />
            </div>

            <section className="rounded-xl border bg-card p-5 shadow-card">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <h2 className="font-semibold">
                    Automated Data Quality Check · Data &amp; Validation Agent
                  </h2>
                  <InfoButton
                    label="About Automated Data Quality Check"
                    title="Automated Data Quality Check"
                  >
                    Our AI checks file format, rows, and figures for inconsistencies before sending
                    to strategy agents.
                  </InfoButton>
                </div>
                {sampleLoaded ? <Pill tone="warning">Sample / Illustrative Data</Pill> : null}
              </div>
              {sampleLoaded ? (
                <div className="space-y-4">
                  <p className="flex items-start gap-2 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning-foreground">
                    <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {issues} issues identified requiring your confirmation before running strategy
                    analysis.
                  </p>
                  <div className="rounded-lg border bg-background p-4">
                    <QualityBar quality={SAMPLE_QUALITY} />
                  </div>
                  <ul className="divide-y border-y">
                    {QUALITY_CHECKS.map((c) => (
                      <li
                        key={c.title}
                        className="grid gap-x-4 gap-y-1 py-2.5 text-sm md:grid-cols-[13rem_minmax(0,1fr)_16rem]"
                      >
                        <span className="font-medium">{c.title}</span>
                        <span className="flex items-start gap-2">
                          {c.ok ? (
                            <Check
                              className="mt-0.5 size-4 shrink-0 text-positive"
                              aria-hidden="true"
                            />
                          ) : (
                            <TriangleAlert
                              className="mt-0.5 size-4 shrink-0 text-risk"
                              aria-hidden="true"
                            />
                          )}
                          {c.text}
                        </span>
                        <span className="text-muted-foreground">
                          {c.action ? (
                            <>
                              <span className="font-medium text-foreground">Action:</span>{" "}
                              {c.action}
                            </>
                          ) : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {anyOwnFile
                    ? "Your files are attached. The automated check currently runs on the sample dataset only - load it to see the report."
                    : "Load the sample dataset or add your files to see the quality report."}
                </p>
              )}
            </section>

            {sampleLoaded && (
              <Panel title="Assumptions to Confirm Before Analysis">
                <p className="-mt-3 mb-4 text-sm text-muted-foreground">
                  Our AI agents will use these parameters to synthesize your strategy
                  recommendations.
                </p>
                <div className="space-y-3">
                  {UPLOAD_ASSUMPTIONS.map((text, i) => {
                    const id = `assumption-${i}`;
                    return (
                      <div key={id} className="flex items-start gap-3">
                        <Checkbox
                          id={id}
                          checked={assumptions[i] === true}
                          onCheckedChange={(v) => setAssumption(i, v === true)}
                          className="mt-0.5 data-[state=checked]:border-copper data-[state=checked]:bg-copper"
                        />
                        <label htmlFor={id} className="text-sm">
                          {text}
                        </label>
                      </div>
                    );
                  })}
                </div>
              </Panel>
            )}
          </div>
        )}

        {/* Step 03 Data Quality & Validation Check (Bottom Bar) */}
        <section
          data-testid="step-03-validation-card"
          className="flex flex-col gap-4 rounded-xl border border-[#E5E2DC] bg-white p-5 shadow-card lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <h2 className="font-heading text-sm font-bold text-[#1C1917]">
                Step 03 Data Quality &amp; Validation Check
              </h2>
              <InfoButton
                label="About Step 03 Data Quality & Validation Check"
                title="Step 03 Data Quality & Validation Check"
              >
                Checks if entered figures are complete and mathematically consistent before
                generating recommendations.
              </InfoButton>
            </div>
            <ul className="space-y-1.5 text-sm text-[#44403C]">
              <li className="flex items-start gap-2">
                {isComplete ? (
                  <Check className="mt-0.5 size-4 shrink-0 text-[#059669]" aria-hidden="true" />
                ) : (
                  <TriangleAlert
                    className="mt-0.5 size-4 shrink-0 text-[#B45309]"
                    aria-hidden="true"
                  />
                )}
                <span>
                  Data completeness: {completenessPct}% ({filledCount}/8 essential metrics entered)
                </span>
              </li>
              <li className="flex items-start gap-2">
                {hasSalesAndCosts && revenueCoversCosts ? (
                  <Check className="mt-0.5 size-4 shrink-0 text-[#059669]" aria-hidden="true" />
                ) : (
                  <TriangleAlert
                    className="mt-0.5 size-4 shrink-0 text-[#B45309]"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {!hasSalesAndCosts
                    ? "Consistency check: Enter your sales and cost figures (or click Sample Data) to validate margin."
                    : revenueCoversCosts
                      ? "Consistency check: Revenue exceeds operating costs; realistic retail margin detected."
                      : "Consistency check: Operating costs exceed entered revenue; review figures before forecasting."}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-[#059669]" aria-hidden="true" />
                <span>Estimated assumptions labeled where exact figures are approximate.</span>
              </li>
            </ul>
          </div>

          <Button
            asChild
            data-tour="upload-continue"
            className="shrink-0 border border-[#F5D0A9] bg-[#FEF3C7] text-sm font-semibold text-[#92400E] hover:bg-[#FDE68A] hover:text-[#78350F]"
          >
            <Link to="/chat">
              {t("upload.proceedToChat")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </section>
      </div>
    </>
  );
}
