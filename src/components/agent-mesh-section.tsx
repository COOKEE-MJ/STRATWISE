import { Link } from "@tanstack/react-router";
import { ArrowRight, ChartPie, Check, Search, ShieldAlert, TrendingUp } from "lucide-react";

type SpecialistAgent = {
  number: string;
  name: string;
  pill: string;
  summary: string;
  capabilities: string[];
  output: string;
  Icon: typeof Search;
};

const SPECIALIST_AGENTS: SpecialistAgent[] = [
  {
    number: "01.",
    name: "Market Research Agent",
    pill: "Industry & Competitor Intelligence",
    summary:
      "Fetches live external market data, competitor pricing benchmarks, consumer demand shifts, and industry sector trends.",
    capabilities: ["Sector Benchmarking", "Competitor Scraping", "Opportunity Mapping"],
    output: "Cited industry baseline comparisons & macro context",
    Icon: Search,
  },
  {
    number: "02.",
    name: "Business Analysis Agent",
    pill: "Internal Diagnostic Engine",
    summary:
      "Scans raw sales, operational ledgers, and inventory data to identify cash leaks, low-margin products, and cost bottlenecks.",
    capabilities: ["Cost Health Audit", "Margin Leak Detection", "SWOT Synthesis"],
    output: "Primary internal operational strengths & vulnerabilities",
    Icon: ChartPie,
  },
  {
    number: "03.",
    name: "Prediction Agent",
    pill: "Scenario & Financial Modeling",
    summary:
      "Models 90-day cash flow projections, demand forecasting, and predictive growth scenarios under varying business decisions.",
    capabilities: ["90-Day Cash Flow", "What-If Scenarios", "Demand Forecasting"],
    output: "Baseline, target, and risk-adjusted outcome forecasts",
    Icon: TrendingUp,
  },
  {
    number: "04.",
    name: "Risk Review Agent",
    pill: "Feasibility & Safeguard Gate",
    summary:
      "Stress-tests recommendations against resource caps, working capital constraints, and regulatory requirements.",
    capabilities: ["Feasibility Stress-Test", "Capital Threshold Check", "Risk Mitigation"],
    output: "Probability scores and risk-reduction guardrails",
    Icon: ShieldAlert,
  },
];

const SAFEGUARD_PILLS = [
  "Human Sign-off Required",
  "Verification Gate",
  "Zero Auto-Execution",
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
              Four specialist agents, one orchestrator
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              See how work is routed between autonomous specialized agents and checked by a quality
              gate before reaching you.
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

        {/* 4-card specialist grid */}
        <div
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
          data-testid="landing-agent-grid"
        >
          {SPECIALIST_AGENTS.map((agent) => (
            <article
              key={agent.number}
              className="flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6 shadow-sm"
            >
              <div>
                <span className="inline-flex size-10 items-center justify-center rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] text-[#B45309]">
                  <agent.Icon className="size-5" aria-hidden="true" />
                </span>

                <div className="mt-4">
                  <span className="block text-xs font-semibold text-[#B45309] tabular-nums">
                    {agent.number}
                  </span>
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

        {/* Bottom orchestrator banner */}
        <div
          className="mt-5 flex flex-col gap-4 rounded-2xl border border-[#E5E2DC] bg-[#FAF9F6] px-6 py-5 lg:flex-row lg:items-center lg:justify-between"
          data-testid="landing-orchestrator-banner"
        >
          <div className="min-w-0">
            <h3 className="font-heading text-base leading-[1.25] font-semibold tracking-[-0.01em] text-[#1C1917]">
              Orchestrated &amp; Supervised by Human-in-the-Loop Orchestrator
            </h3>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[#57534E]">
              The Stratwise Orchestrator coordinates parallel routing, synthesizes agent findings
              into a cohesive 30/60/90-day strategy, and enforces human review before any action.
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
