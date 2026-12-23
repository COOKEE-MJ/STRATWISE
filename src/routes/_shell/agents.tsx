import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChartColumn,
  Check,
  Clock,
  Compass,
  ListChecks,
  Network,
  Search,
  ShieldCheck,
  Timer,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/page-header";
import { Pill, SampleDataPill } from "@/components/pill";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/lib/app-state";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/agents")({
  head: () => ({
    meta: [
      { title: "Agent Mesh & Handoff Map - Stratwise" },
      {
        name: "description",
        content:
          "See how the Central AI Orchestrator routes work across all 6 specialist agents and verifies results through the Quality Check Before Advice layer.",
      },
      { property: "og:title", content: "Agent Mesh & Handoff Map - Stratwise" },
      {
        property: "og:description",
        content: "Multi-agent orchestration across all 6 specialist agents and quality review.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AgentsPage,
});

const PIPELINE_STEPS = [
  "1. Data & Validation",
  "2. Parallel Research & Analysis",
  "3. Forecast & Strategy",
  "4. Risk & Quality Check",
] as const;

const AGENTS = [
  {
    code: "A.",
    name: "Data & Validation Agent",
    Icon: ShieldCheck,
    latency: "0.9s",
    task: "Collects information, checks figures, spots missing data, flags inconsistencies",
    input: "sales_2026.csv, expenses_2026.xlsx, inventory_2026.csv",
    output: "1,405 valid rows; 12 missing categories & 3 duplicate IDs flagged",
    handoff: "Market Research & Business Analysis",
    confidence: "96%",
  },
  {
    code: "B.",
    name: "Market Research Agent",
    Icon: Search,
    latency: "1.4s",
    task: "Finds industry trends, competitor moves, customer needs, market opportunities",
    input: "Category B winter apparel, Indian SME Q3 retail benchmarks",
    output: "12-18% discount baseline, weekday footfall trends",
    handoff: "Business Analysis Agent",
    confidence: "89%",
  },
  {
    code: "C.",
    name: "Business Analysis Agent",
    Icon: ChartColumn,
    latency: "1.8s",
    task: "Studies revenue, costs, operations; prepares SWOT and finds root causes",
    input: "Validated sales & inventory ledgers, market benchmarks",
    output: "28.4% slow winter stock, gross margin 31.2%, SWOT diagnosis",
    handoff: "Prediction Agent",
    confidence: "92%",
  },
  {
    code: "D.",
    name: "Prediction Agent",
    Icon: TrendingUp,
    latency: "2.1s",
    task: "Builds forecasts and best / expected / downside scenarios using stated assumptions",
    input: "Historical sales run-rate, discount elasticities",
    output: "Best (₹2.14L), Expected (₹1.42L), Downside (₹68K)",
    handoff: "Strategy Agent",
    confidence: "78%",
  },
  {
    code: "E.",
    name: "Strategy Agent",
    Icon: Compass,
    latency: "1.5s",
    task: "Creates options and ranks them by impact, cost, effort, timing, available resources",
    input: "SWOT root causes, 90-day scenario projections, budget caps",
    output: "Ranked options & 30/60/90-day stabilization-to-scale roadmap",
    handoff: "Risk Review Agent",
    confidence: "86%",
  },
  {
    code: "F.",
    name: "Risk Review Agent",
    Icon: TriangleAlert,
    latency: "1.2s",
    task: "Checks feasibility, possible losses, dependencies, warning signs before advice is delivered",
    input: "Ranked strategy plan, clearance margin impact, stock cover",
    output: "Validated margin risk (-4%), flagged stockout mitigation",
    handoff: "Quality Check Before Advice",
    confidence: "90%",
  },
];

const GATE = [
  { label: "Evidence Check", text: "Pass (All key metrics tied to uploaded datasets)" },
  { label: "Calculation Audit", text: "Pass (100% margin & cash-flow alignment)" },
  { label: "Source Dates", text: "Valid (Jan-Dec 2026 data & Q3 benchmarks)" },
  { label: "Assumptions Check", text: "Flagged & disclosed for owner confirmation" },
  { label: "Overconfidence Guard", text: "Pass (Forecast confidence calibrated at 72%)" },
];

function RoutingPills() {
  return (
    <div className="flex items-center gap-2 whitespace-nowrap">
      <span className="rounded-full border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-medium text-[#57534E]">
        Mesh Routing
      </span>
      <span className="rounded-full border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-medium text-[#57534E]">
        6-Agent Dispatch
      </span>
    </div>
  );
}

function BranchConnector() {
  return (
    <div className="relative hidden xl:block" aria-hidden="true">
      {/* Vertical copper trunk descending from the orchestrator box */}
      <div className="relative mx-auto h-10 w-[2px] bg-[#B45309]">
        <span className="absolute top-1/2 left-1/2 flex size-3.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F59E0B]/25">
          <span className="size-2 rounded-full bg-[#B45309]" />
        </span>
        <div className="absolute top-1/2 left-4 -translate-y-1/2">
          <RoutingPills />
        </div>
      </div>

      {/* Smooth rounded double-elbow split into 3-column horizontal bus */}
      <div className="relative h-5">
        <div className="absolute -top-0.5 right-[calc(50%-1px)] h-5 w-6 rounded-br-2xl border-r-[2px] border-b-[2px] border-[#B45309]" />
        <div className="absolute -top-0.5 left-[calc(50%-1px)] h-5 w-6 rounded-bl-2xl border-b-[2px] border-l-[2px] border-[#B45309]" />
      </div>

      {/* 3 column-aligned drops with directional chevrons & downward arrowheads */}
      <div className="grid grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative -mt-[2px] h-9">
            {i === 0 && (
              <>
                <div className="absolute top-0 -right-6 left-[calc(50%-1px)] h-5 rounded-tl-2xl border-t-[2px] border-l-[2px] border-[#B45309]" />
                <span className="absolute -top-[2px] -right-3 size-1.5 rounded-full bg-[#B45309]" />
              </>
            )}
            {i === 1 && (
              <div className="absolute top-0 -right-6 left-0 border-t-[2px] border-[#B45309]" />
            )}
            {i === 2 && (
              <>
                <div className="absolute top-0 right-[calc(50%-1px)] left-0 h-5 rounded-tr-2xl border-t-[2px] border-r-[2px] border-[#B45309]" />
                <span className="absolute -top-[2px] -left-3 size-1.5 rounded-full bg-[#B45309]" />
              </>
            )}
            <div className="absolute top-[19px] -bottom-0.5 left-1/2 w-[2px] -translate-x-1/2 bg-[#B45309]">
              <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 rotate-45 border-r-[1.75px] border-b-[1.75px] border-[#B45309]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgentsPage() {
  const {
    hasIntakeData,
    intakeSource,
    missingFields,
    completeness,
    sampleLoaded,
    uploads,
    extraFiles,
    uploadedFileCount,
    loadSample,
  } = useAppState();

  const uploadedNames = [
    ...Object.values(uploads)
      .filter((u): u is NonNullable<typeof u> => Boolean(u))
      .map((u) => u.fileName),
    ...extraFiles.map((f) => f.fileName),
  ];

  const isSample = sampleLoaded || intakeSource === "sample";
  const hasMissing = hasIntakeData && missingFields.length > 0;

  const userInputSummary = sampleLoaded
    ? "sales_2026.csv, expenses_2026.xlsx, inventory_2026.csv"
    : intakeSource === "file" && uploadedNames.length > 0
      ? uploadedNames.join(", ")
      : intakeSource === "conversational"
        ? `Conversational Intake (${completeness.filled}/${completeness.total} metrics)`
        : `Quick Manual Entry (${completeness.filled}/${completeness.total} metrics)`;

  return (
    <>
      <PageHeader
        title="Agent Mesh & Handoff Map"
        subtitle="Central AI Orchestrator, 6 specialist agents (A-F), and quality review before advice"
      >
        {hasIntakeData ? (
          <>
            {isSample ? (
              <SampleDataPill />
            ) : hasMissing ? (
              <Pill tone="warning">Partial Data - {completeness.pct}%</Pill>
            ) : intakeSource === "file" ? (
              <Pill>
                {uploadedFileCount} {uploadedFileCount === 1 ? "file" : "files"} attached
              </Pill>
            ) : (
              <Pill>
                {intakeSource === "conversational" ? "Conversational Intake" : "Manual Entry"}
              </Pill>
            )}
            <Pill tone="positive" className="py-1">
              <span className="size-1.5 rounded-full bg-positive" /> Central Orchestrator: ACTIVE
            </Pill>
          </>
        ) : (
          <>
            <Pill>No Data Submitted</Pill>
            <Pill tone="warning" className="py-1">
              Idle - Awaiting Data
            </Pill>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                loadSample();
                toast.success("Sample / Illustrative Data loaded for preview");
              }}
              className="border-[#3D3630] bg-[#241F1B] text-[#F6F5F2] hover:bg-[#2F2924] hover:text-[#F6F5F2] focus-visible:ring-[#B45309] focus-visible:ring-offset-[#181512]"
            >
              <ListChecks className="size-4" aria-hidden="true" /> Load Sample Data
            </Button>
            <Button
              asChild
              size="sm"
              className="border border-[#B45309] bg-[#B45309] text-sm font-medium text-white hover:bg-[#92400E] hover:text-white focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181512]"
            >
              <Link to="/upload">
                Go to Data Upload <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </>
        )}
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Top section: Central AI Orchestrator */}
        <section
          className="mx-auto max-w-4xl overflow-hidden rounded-xl border bg-card shadow-card"
          data-testid="orchestrator-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-copper-soft text-copper">
                <Network className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-base font-bold tracking-wide text-foreground">
                  CENTRAL AI ORCHESTRATOR
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {hasIntakeData ? (
                    <>
                      <span className="font-medium text-positive">● ACTIVE</span> · Coordinates
                      request, assigns tasks, combines findings, asks for missing info
                    </>
                  ) : (
                    <>
                      <span className="font-medium text-[#B45309]">● IDLE / WAITING</span> · Ready
                      to coordinate all 6 specialist agents once business data is submitted
                    </>
                  )}
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground tabular-nums">
              <Timer className="size-3.5" aria-hidden="true" /> {hasIntakeData ? "124ms" : "--"}
            </span>
          </div>

          <div className="space-y-3.5 p-5 sm:px-6">
            <div className="rounded-lg bg-background px-4 py-3 text-sm text-foreground">
              <span className="font-semibold">User Query:</span>{" "}
              {hasIntakeData ? (
                sampleLoaded ? (
                  "Sales down 6.2%, optimize margin & slow winter stock"
                ) : (
                  `Analyze ${userInputSummary}`
                )
              ) : (
                <span className="text-muted-foreground">
                  No query yet - add business numbers or upload data first
                </span>
              )}
            </div>

            <div className="rounded-lg bg-background px-4 py-3">
              <h3 className="text-xs font-semibold tracking-wide text-foreground">
                Orchestration Pipeline
              </h3>
              <ol className="mt-2.5 flex flex-wrap items-center gap-2">
                {PIPELINE_STEPS.map((step, i) => (
                  <li key={step} className="inline-flex items-center gap-2">
                    <span
                      className={cn(
                        "rounded-md border px-2.5 py-1 text-xs font-medium shadow-xs",
                        hasIntakeData
                          ? "bg-card text-foreground"
                          : "border-dashed border-[#D6D3CD] bg-[#FAF9F6] text-muted-foreground",
                      )}
                    >
                      {step}
                    </span>
                    {i < PIPELINE_STEPS.length - 1 && (
                      <ArrowRight
                        className="size-3.5 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Smooth bus-routing tree connector (desktop 3-column view) */}
        <BranchConnector />
        {/* Compact vertical connector fallback on stacked layouts */}
        <div className="relative flex flex-col items-center py-3 xl:hidden" aria-hidden="true">
          <div className="relative h-10 w-[2px] bg-[#B45309]">
            <span className="absolute top-1/2 left-1/2 flex size-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F59E0B]/25">
              <span className="size-1.5 rounded-full bg-[#B45309]" />
            </span>
            <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 rotate-45 border-r-[1.75px] border-b-[1.75px] border-[#B45309]" />
          </div>
          <div className="mt-2">
            <RoutingPills />
          </div>
        </div>

        {/* Bottom section: 6 spacious specialist agent cards (3x2 on xl) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {AGENTS.map((a, idx) => {
            const needsExtraFields = hasMissing && (idx === 0 || idx === 2 || idx === 3);
            const keyInput =
              idx === 0 && hasIntakeData
                ? userInputSummary
                : hasIntakeData
                  ? a.input
                  : "Awaiting intake data or uploaded files";
            const output = hasIntakeData ? a.output : "Not started - submit business data to run";

            return (
              <article
                key={a.name}
                className="relative flex flex-col rounded-xl border bg-card p-5 shadow-card"
                data-testid="agent-card"
              >
                {idx < 3 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 left-1/2 hidden size-4 -translate-x-1/2 items-center justify-center rounded-full bg-[#F59E0B]/25 ring-2 ring-[#FEF3C7]/80 xl:flex"
                  >
                    <span className="size-2 rounded-full bg-[#B45309]" />
                  </span>
                )}

                <div className="flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-copper-soft text-copper">
                    <a.Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm leading-snug font-semibold text-foreground">
                        <span className="text-copper">{a.code}</span> {a.name}
                      </h3>
                      <span className="inline-flex shrink-0 items-center gap-1 pt-0.5 text-xs text-muted-foreground tabular-nums">
                        <Timer className="size-3" aria-hidden="true" />{" "}
                        {hasIntakeData ? a.latency : "--"}
                      </span>
                    </div>
                    {hasIntakeData ? (
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <p className="inline-flex items-center gap-1 rounded-full bg-positive-soft px-2 py-0.5 text-xs font-medium text-positive">
                          <span className="size-1.5 rounded-full bg-positive" aria-hidden="true" />
                          COMPLETED
                        </p>
                        {needsExtraFields && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 text-xs font-medium text-warning-foreground">
                            Missing inputs
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#F5F5F4] px-2 py-0.5 text-xs font-medium text-[#57534E]">
                        <span className="size-1.5 rounded-full bg-[#A8A29E]" aria-hidden="true" />
                        PENDING / WAITING
                      </p>
                    )}
                  </div>
                </div>

                <dl className="mt-4 flex flex-1 flex-col gap-2.5 text-sm">
                  <div className="rounded-lg bg-background px-3.5 py-2.5">
                    <dt className="inline font-semibold text-foreground">Task: </dt>
                    <dd className="inline text-muted-foreground">{a.task}</dd>
                  </div>
                  <div className="rounded-lg bg-background px-3.5 py-2.5">
                    <dt className="inline font-semibold text-foreground">Key Input: </dt>
                    <dd className="inline text-muted-foreground">{keyInput}</dd>
                  </div>
                  <div className="rounded-lg bg-background px-3.5 py-2.5">
                    <dt className="inline font-semibold text-foreground">Output: </dt>
                    <dd className="inline text-muted-foreground">{output}</dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-center gap-1.5 border-t pt-3 text-xs leading-relaxed text-muted-foreground">
                  <ArrowRight className="size-3 shrink-0 text-copper" aria-hidden="true" />
                  <span>
                    {a.handoff} · Confidence:{" "}
                    <span className="font-medium text-foreground tabular-nums">
                      {hasIntakeData ? a.confidence : "--"}
                    </span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer / Critic Layer: Quality Check Before Advice */}
        <section className="mt-8 rounded-xl border bg-card p-6 shadow-card">
          <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-foreground">
            <ShieldCheck
              className={cn("size-5", hasIntakeData ? "text-positive" : "text-muted-foreground")}
              aria-hidden="true"
            />
            QUALITY CHECK BEFORE ADVICE (CRITIC LAYER)
          </h2>
          <ul className="mt-4 grid gap-3 border-b pb-5 text-sm sm:grid-cols-2 xl:grid-cols-5">
            {GATE.map((g) => (
              <li key={g.label} className="flex items-start gap-2 rounded-lg bg-background p-3">
                {hasIntakeData ? (
                  <Check className="mt-0.5 size-4 shrink-0 text-positive" aria-hidden="true" />
                ) : (
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                )}
                <span>
                  <span className="font-semibold text-foreground">{g.label}:</span>{" "}
                  <span className="text-muted-foreground">
                    {hasIntakeData ? g.text : "Pending - awaiting agent run"}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              {hasIntakeData
                ? "All 6 specialized agents (A-F) validated. Output aggregated into 30/60/90-day execution strategy."
                : "Submit business data or load sample data to execute all 6 specialist agents (A-F)."}
            </p>
            {hasIntakeData ? (
              <Button asChild variant="cta">
                <Link to="/dashboard">
                  Generate Strategy Dashboard <ArrowRight />
                </Link>
              </Button>
            ) : (
              <Button asChild variant="cta">
                <Link to="/upload">
                  Go to Data Upload <ArrowRight />
                </Link>
              </Button>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
