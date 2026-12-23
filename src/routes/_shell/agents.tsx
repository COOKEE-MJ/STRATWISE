import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChartColumn,
  Check,
  Network,
  Search,
  ShieldCheck,
  Timer,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Pill, SampleDataPill } from "@/components/pill";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_shell/agents")({
  head: () => ({
    meta: [
      { title: "Agent Mesh & Handoff Map - Stratwise" },
      {
        name: "description",
        content:
          "See how the Stratwise orchestrator routes work to the Market Research, Business Analysis, Prediction and Risk Review agents.",
      },
      { property: "og:title", content: "Agent Mesh & Handoff Map - Stratwise" },
      {
        property: "og:description",
        content: "Multi-agent orchestration, task routing and the quality review pipeline.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AgentsPage,
});

const PIPELINE_STEPS = [
  "1. Data Verification",
  "2. Parallel Routing",
  "3. Analysis Synthesis",
  "4. Quality Review Gate",
] as const;

const AGENTS = [
  {
    name: "Market Research Agent",
    Icon: Search,
    latency: "1.4s",
    task: "Competitor markdown analysis & search intent",
    input: "Category B winter apparel, Indian SME Q3 retail benchmarks",
    output: "12-18% discount baseline, weekday footfall trends",
    handoff: "Business Analysis Agent",
    confidence: "89%",
  },
  {
    name: "Business Analysis Agent",
    Icon: ChartColumn,
    latency: "1.8s",
    task: "SWOT, financial diagnosis, inventory health",
    input: "sales_2026.csv, inventory_2026.csv",
    output: "Detected 28.4% slow winter stock, margin 31.2%",
    handoff: "Prediction Agent",
    confidence: "92%",
  },
  {
    name: "Prediction Agent",
    Icon: TrendingUp,
    latency: "2.1s",
    task: "90-day cash flow & scenario forecasting",
    input: "Historical sales run-rate, discount elasticities",
    output: "Best (₹2.14L), Expected (₹1.42L), Downside (₹68K)",
    handoff: "Risk Review Agent",
    confidence: "78%",
  },
  {
    name: "Risk Review Agent",
    Icon: TriangleAlert,
    latency: "1.2s",
    task: "Feasibility review, cash constraint check",
    input: "Expected 90-day plan, clearance margin impact",
    output: "Validated margin risk (-4%), flagged stockout mitigation",
    handoff: "Critic / Quality Gate",
    confidence: "90%",
  },
];

const GATE = [
  { label: "Evidence Check", text: "Pass (All 3 metrics tied to sales_2026.csv)" },
  { label: "Calculation Audit", text: "Pass (100% margin alignment)" },
  { label: "Source Freshness", text: "Valid (Dec 2026 data)" },
  { label: "Feasibility Check", text: "Approved (Operational risk < 5%)" },
];

function RoutingPills() {
  return (
    <div className="flex items-center gap-2 whitespace-nowrap">
      <span className="rounded-full border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#57534E]">
        Mesh Routing
      </span>
      <span className="rounded-full border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#57534E]">
        Orchestrated Dispatch
      </span>
    </div>
  );
}

function BranchConnector() {
  return (
    <div className="relative hidden xl:block" aria-hidden="true">
      {/* Vertical copper trunk descending from the 4-stage pipeline box */}
      <div className="relative mx-auto h-10 w-[2px] bg-[#B45309]">
        {/* Solid copper node dot with soft halo + inline pills */}
        <span className="absolute top-1/2 left-1/2 flex size-3.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F59E0B]/25">
          <span className="size-2 rounded-full bg-[#B45309]" />
        </span>
        <div className="absolute top-1/2 left-4 -translate-y-1/2">
          <RoutingPills />
        </div>
      </div>

      {/* Smooth rounded double-elbow split from trunk into the horizontal bus */}
      <div className="relative h-5">
        {/* Left sweep: curves smoothly left from center */}
        <div className="absolute -top-0.5 right-[calc(50%-1px)] h-5 w-6 rounded-br-2xl border-r-[2px] border-b-[2px] border-[#B45309]" />
        {/* Right sweep: curves smoothly right from center */}
        <div className="absolute -top-0.5 left-[calc(50%-1px)] h-5 w-6 rounded-bl-2xl border-b-[2px] border-l-[2px] border-[#B45309]" />
      </div>

      {/* 4 column-aligned smooth bus drops with directional chevrons & downward arrowheads */}
      <div className="grid grid-cols-4 gap-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="relative -mt-[2px] h-9">
            {/* Horizontal bus segments per column */}
            {i === 0 && (
              <>
                <div className="absolute top-0 -right-6 left-[calc(50%-1px)] h-5 rounded-tl-2xl border-t-[2px] border-l-[2px] border-[#B45309]" />
                {/* Subtle dot along left outer segment */}
                <span className="absolute -top-[2px] -right-3 size-1.5 rounded-full bg-[#B45309]" />
              </>
            )}
            {i === 1 && (
              <>
                {/* Main continuous bus from col 0 to center split */}
                <div className="absolute top-0 -right-3 left-0 border-t-[2px] border-[#B45309]" />
                {/* Smooth elbow peeling down into card 2 */}
                <div className="absolute top-0 left-[calc(50%-1px)] h-5 w-5 rounded-tl-2xl border-t-[2px] border-l-[2px] border-[#B45309]" />
                {/* Left-pointing directional chevron + dot */}
                <span className="absolute -top-[2px] right-2 flex items-center gap-0.5">
                  <span className="size-1.5 -rotate-45 border-t-[1.5px] border-l-[1.5px] border-[#B45309]" />
                  <span className="size-1 rounded-full bg-[#D97706]" />
                </span>
              </>
            )}
            {i === 2 && (
              <>
                {/* Main continuous bus from center split to col 3 */}
                <div className="absolute top-0 -right-6 -left-3 border-t-[2px] border-[#B45309]" />
                {/* Smooth elbow peeling down into card 3 */}
                <div className="absolute top-0 right-[calc(50%-1px)] h-5 w-5 rounded-tr-2xl border-t-[2px] border-r-[2px] border-[#B45309]" />
                {/* Right-pointing directional dot + chevron */}
                <span className="absolute -top-[2px] left-2 flex items-center gap-0.5">
                  <span className="size-1 rounded-full bg-[#D97706]" />
                  <span className="size-1.5 rotate-45 border-t-[1.5px] border-r-[1.5px] border-[#B45309]" />
                </span>
                {/* Right-pointing chevron toward col 4 */}
                <span className="absolute -top-[2px] -right-3 size-1.5 rotate-45 border-t-[1.5px] border-r-[1.5px] border-[#B45309]" />
              </>
            )}
            {i === 3 && (
              <div className="absolute top-0 right-[calc(50%-1px)] left-0 h-5 rounded-tr-2xl border-t-[2px] border-r-[2px] border-[#B45309]" />
            )}

            {/* Vertical drop stem + crisp downward arrow tip into card top border */}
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
  return (
    <>
      <PageHeader
        crumbs={["Workspace", "Agent Mesh & Handoff Map"]}
        title="Agent Mesh & Handoff Map"
        subtitle="Multi-agent orchestration, task routing, and quality review pipeline"
      >
        <SampleDataPill />
        <Pill tone="positive" className="py-1">
          <span className="size-1.5 rounded-full bg-positive" /> Central Orchestrator: ACTIVE
        </Pill>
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
                  <span className="font-medium text-positive">● ACTIVE</span> · Task Decomposition
                  &amp; Routing
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground tabular-nums">
              <Timer className="size-3.5" aria-hidden="true" /> 124ms
            </span>
          </div>

          <div className="space-y-3.5 p-5 sm:px-6">
            <div className="rounded-lg bg-background px-4 py-3 text-sm text-foreground">
              <span className="font-semibold">User Query:</span> Sales down 6.2%, optimize margin
              &amp; slow winter stock
            </div>

            <div className="rounded-lg bg-background px-4 py-3">
              <h3 className="text-xs font-semibold tracking-wide text-foreground">
                Orchestration Pipeline
              </h3>
              <ol className="mt-2.5 flex flex-wrap items-center gap-2">
                {PIPELINE_STEPS.map((step, i) => (
                  <li key={step} className="inline-flex items-center gap-2">
                    <span className="rounded-md border bg-card px-2.5 py-1 text-xs font-medium text-foreground shadow-xs">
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

        {/* Smooth bus-routing tree connector (desktop 4-column view) */}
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

        {/* Bottom section: 4 spacious specialized agent cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {AGENTS.map((a) => (
            <article
              key={a.name}
              className="relative flex flex-col rounded-xl border bg-card p-5 shadow-card"
              data-testid="agent-card"
            >
              {/* Soft amber/copper landing halo dot on top border where the arrow lands */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-1/2 hidden size-4 -translate-x-1/2 items-center justify-center rounded-full bg-[#F59E0B]/25 ring-2 ring-[#FEF3C7]/80 xl:flex"
              >
                <span className="size-2 rounded-full bg-[#B45309]" />
              </span>
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-copper-soft text-copper">
                  <a.Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm leading-snug font-semibold text-foreground">{a.name}</h3>
                    <span className="inline-flex shrink-0 items-center gap-1 pt-0.5 text-xs text-muted-foreground tabular-nums">
                      <Timer className="size-3" aria-hidden="true" /> {a.latency}
                    </span>
                  </div>
                  <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-positive-soft px-2 py-0.5 text-[11px] font-medium text-positive">
                    <span className="size-1.5 rounded-full bg-positive" aria-hidden="true" />
                    COMPLETED
                  </p>
                </div>
              </div>

              <dl className="mt-4 flex flex-1 flex-col gap-2.5 text-sm">
                <div className="rounded-lg bg-background px-3.5 py-2.5">
                  <dt className="inline font-semibold text-foreground">Task: </dt>
                  <dd className="inline text-muted-foreground">{a.task}</dd>
                </div>
                <div className="rounded-lg bg-background px-3.5 py-2.5">
                  <dt className="inline font-semibold text-foreground">Key Input: </dt>
                  <dd className="inline text-muted-foreground">{a.input}</dd>
                </div>
                <div className="rounded-lg bg-background px-3.5 py-2.5">
                  <dt className="inline font-semibold text-foreground">Output: </dt>
                  <dd className="inline text-muted-foreground">{a.output}</dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center gap-1.5 border-t pt-3 text-xs leading-relaxed text-muted-foreground">
                <ArrowRight className="size-3 shrink-0 text-copper" aria-hidden="true" />
                <span>
                  {a.handoff} · Confidence:{" "}
                  <span className="font-medium text-foreground tabular-nums">{a.confidence}</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Critic & Quality Gate verification summary */}
        <section className="mt-8 rounded-xl border bg-card p-6 shadow-card">
          <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-foreground">
            <ShieldCheck className="size-5 text-positive" aria-hidden="true" />
            CRITIC &amp; QUALITY GATE VERIFICATION
          </h2>
          <ul className="mt-4 grid gap-3 border-b pb-5 text-sm sm:grid-cols-2 xl:grid-cols-4">
            {GATE.map((g) => (
              <li key={g.label} className="flex items-start gap-2 rounded-lg bg-background p-3">
                <Check className="mt-0.5 size-4 shrink-0 text-positive" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-foreground">{g.label}:</span>{" "}
                  <span className="text-muted-foreground">{g.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              All 4 specialized sub-agents validated. Output aggregated into 30/60/90-day execution
              strategy.
            </p>
            <Button asChild variant="cta">
              <Link to="/dashboard">
                Generate Strategy Dashboard <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
