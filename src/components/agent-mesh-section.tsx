import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChartPie,
  Check,
  Compass,
  Search,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

type SpecialistAgent = {
  code: string;
  name: string;
  pill: string;
  summary: string;
  capabilities: string[];
  output: string;
  Icon: typeof Search;
};

const SPECIALIST_AGENTS: SpecialistAgent[] = [
  {
    code: "A.",
    name: "Data & Validation Agent",
    pill: "Data Integrity & Verification",
    summary:
      "Collects information, checks figures, spots missing data, and flags inconsistencies before analysis begins.",
    capabilities: ["Schema & Figure Checks", "Missing Data Detection", "Duplicate Resolution"],
    output: "Validated dataset quality report & anomaly confirmations",
    Icon: ShieldCheck,
  },
  {
    code: "B.",
    name: "Market Research Agent",
    pill: "Industry & Competitor Intelligence",
    summary:
      "Finds industry trends, competitor moves, customer needs, and market opportunities tied to your sector.",
    capabilities: ["Sector Benchmarking", "Competitor Moves", "Opportunity Mapping"],
    output: "Cited industry baseline comparisons & macro context",
    Icon: Search,
  },
  {
    code: "C.",
    name: "Business Analysis Agent",
    pill: "Internal Diagnostic Engine",
    summary:
      "Studies revenue, costs, and operations; prepares SWOT and finds root causes behind performance shifts.",
    capabilities: ["Revenue & Cost Audit", "Root-Cause Analysis", "SWOT Synthesis"],
    output: "Primary internal strengths, weaknesses & margin drivers",
    Icon: ChartPie,
  },
  {
    code: "D.",
    name: "Prediction Agent",
    pill: "Scenario & Financial Modeling",
    summary: "Builds forecasts and best / expected / downside scenarios using stated assumptions.",
    capabilities: ["90-Day Cash Flow", "Best / Expected / Downside", "Assumption Sensitivity"],
    output: "Baseline, target, and risk-adjusted outcome forecasts",
    Icon: TrendingUp,
  },
  {
    code: "E.",
    name: "Strategy Agent",
    pill: "Options & Ranking Engine",
    summary:
      "Creates options and ranks them by impact, cost, effort, timing, and available resources.",
    capabilities: ["Option Ranking", "Resource Fit Check", "30/60/90-Day Sequencing"],
    output: "Prioritized strategy recommendations & execution plan",
    Icon: Compass,
  },
  {
    code: "F.",
    name: "Risk Review Agent",
    pill: "Feasibility & Safeguard Gate",
    summary:
      "Checks feasibility, possible losses, dependencies, and warning signs before advice is delivered.",
    capabilities: ["Feasibility Stress-Test", "Loss & Dependency Check", "Warning Indicators"],
    output: "Probability scores and risk-reduction guardrails",
    Icon: ShieldAlert,
  },
];

const SAFEGUARD_PILLS = [
  "Evidence & Calculations",
  "Source Dates & Assumptions",
  "Overconfidence Check",
] as const;

export function AgentMeshSection() {
  return (
    <section id="agents" className="scroll-mt-16 border-t border-[#E5E2DC] bg-[#F6F5F2]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        {/* Section header row */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#B45309] uppercase">
              THE STRATWISE MULTI-AGENT MESH
            </p>
            <h2 className="font-heading mt-2 text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-4xl">
              Six specialist agents, one orchestrator
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              The Central AI Orchestrator coordinates your request, assigns tasks across all 6
              specialist agents (A-F), combines findings, and asks for missing info before delivery.
            </p>
          </div>

          <Link
            to="/agents"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-[#E5E2DC] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#FAF9F6]"
          >
            View Agent Flow
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 6-card specialist grid */}
        <div
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          data-testid="landing-agent-grid"
        >
          {SPECIALIST_AGENTS.map((agent) => (
            <article
              key={agent.code}
              className="flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6 shadow-sm"
            >
              <div>
                <span className="inline-flex size-10 items-center justify-center rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] text-[#B45309]">
                  <agent.Icon className="size-5" aria-hidden="true" />
                </span>

                <div className="mt-4">
                  <span className="block text-xs font-semibold text-[#B45309]">{agent.code}</span>
                  <h3 className="font-heading mt-1 text-lg leading-[1.25] font-semibold tracking-[-0.01em] text-[#1C1917]">
                    {agent.name}
                  </h3>
                </div>

                <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-[#F5F5F4] px-2.5 py-1 text-xs font-medium text-[#44403C]">
                  <span
                    className="size-1.5 shrink-0 rounded-full bg-[#B45309]"
                    aria-hidden="true"
                  />
                  {agent.pill}
                </span>

                <p className="mt-4 text-sm leading-relaxed text-[#44403C]">{agent.summary}</p>

                <div className="mt-4">
                  <h4 className="font-heading text-xs leading-[1.25] font-semibold tracking-[-0.01em] text-[#1C1917]">
                    Key Capability:
                  </h4>
                  <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[13px] leading-relaxed text-[#57534E]">
                    {agent.capabilities.map((cap) => (
                      <li key={cap} className="inline-flex items-center gap-1.5">
                        <span className="size-1 shrink-0 rounded-full bg-[#57534E]" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E5E2DC] pt-3.5">
                <h4 className="font-heading text-xs leading-[1.25] font-semibold tracking-[-0.01em] text-[#1C1917]">
                  Output:
                </h4>
                <p className="mt-1 text-[13px] leading-relaxed text-[#44403C]">{agent.output}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom orchestrator & critic banner */}
        <div
          className="mt-5 flex flex-col gap-4 rounded-2xl border border-[#E5E2DC] bg-[#FAF9F6] px-6 py-5 lg:flex-row lg:items-center lg:justify-between"
          data-testid="landing-orchestrator-banner"
        >
          <div className="min-w-0">
            <h3 className="font-heading text-base leading-[1.25] font-semibold tracking-[-0.01em] text-[#1C1917]">
              Central AI Orchestrator · Quality Check Before Advice
            </h3>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[#57534E]">
              The Orchestrator coordinates the request, assigns tasks, combines findings, and asks
              for missing info. Before delivery, the Quality Check layer verifies evidence,
              calculations, source dates, assumptions, and overconfidence.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
            {SAFEGUARD_PILLS.map((label) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-white px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[#44403C]"
              >
                <Check className="size-3.5 shrink-0 text-[#44403C]" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
