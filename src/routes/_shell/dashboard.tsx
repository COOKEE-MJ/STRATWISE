import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Flag, MessageSquare, ShieldCheck, Target, TriangleAlert } from "lucide-react";
import { useState } from "react";

import { BeforeAfterBars } from "@/components/charts/before-after-bars";
import { SCENARIO_META, ScenarioChart } from "@/components/charts/scenario-chart";
import { Sparkline } from "@/components/charts/sparkline";
import { RoadmapCard } from "@/components/dashboard/roadmap-card";
import { DecisionButtons } from "@/components/decision-buttons";
import { EmptyDataCard } from "@/components/empty-data-card";
import { ExportDossierButton } from "@/components/ExportDossierModal";
import { InfoButton } from "@/components/InfoButton";
import { PageHeader } from "@/components/page-header";
import { Pill, SampleDataPill, TrustTag, type Tone } from "@/components/pill";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAppState } from "@/lib/app-state";
import { inr, SCENARIO_IDS, simulate, type RiskLabel, type ScenarioId } from "@/lib/simulator";
import { IMPACT, KPIS, RECOMMENDATIONS, SWOT } from "@/lib/workspace-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/dashboard")({
  head: () => ({
    meta: [
      { title: "Results & Strategy Dashboard - Stratwise" },
      {
        name: "description",
        content:
          "KPIs, 90-day scenario forecast, SWOT, ranked recommendations and a 30/60/90-day roadmap for your business.",
      },
      { property: "og:title", content: "Results & Strategy Dashboard - Stratwise" },
      {
        property: "og:description",
        content:
          "KPIs, 90-day scenario forecast, SWOT, ranked recommendations and a 30/60/90-day roadmap.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DashboardPage,
});

const NOTE_TONE = {
  risk: "text-risk",
  warning: "text-warning-foreground",
  muted: "text-muted-foreground",
} as const;

const RISK_TONE: Record<RiskLabel, Tone> = {
  Low: "positive",
  Medium: "warning",
  High: "risk",
};

const SWOT_BADGE: Record<string, { className: string; Icon: typeof ShieldCheck }> = {
  Strengths: { className: "bg-[#D1FAE5] text-[#15803D]", Icon: ShieldCheck },
  Weaknesses: { className: "bg-[#FEE2E2] text-[#B91C1C]", Icon: Flag },
  Opportunities: { className: "bg-[#E0F2FE] text-[#0369A1]", Icon: Target },
  Threats: { className: "bg-[#FEF3C7] text-[#B45309]", Icon: TriangleAlert },
};

const KPI_INFO: Record<string, string> = {
  "Gross Margin":
    "Profit after product cost. E.g., if you sell an item for ₹100 and it costs you ₹60 to buy, your margin is 40%.",
  "Slow-Moving Stock":
    "Inventory sitting on shelves for >60/90 days without selling. High slow-moving stock ties up cash that could be used elsewhere.",
  "Forecast Confidence":
    "How reliable the AI predictions are, based on how complete and accurate your entered business numbers are.",
};

function DashboardPage() {
  const { t } = useLanguage();
  const {
    business,
    hasIntakeData,
    intakeSource,
    completeness,
    toggleEvidence,
    roadmapDone,
    toggleRoadmap,
    simInputs,
    followUpApplied,
  } = useAppState();
  const [scenario, setScenario] = useState<ScenarioId>("expected");
  const sim = simulate(simInputs);
  const isPartial = hasIntakeData && completeness.pct < 100 && intakeSource !== "sample";

  return (
    <>
      <PageHeader
        title={t("dashboard.pageTitle")}
        badge={<Pill>{business.priority} Focus - Retail</Pill>}
      >
        {hasIntakeData ? (
          <>
            {intakeSource === "sample" ? (
              <SampleDataPill />
            ) : isPartial ? (
              <Pill tone="warning">Partial Data - {completeness.pct}%</Pill>
            ) : (
              <Pill tone="positive">Intake Ready</Pill>
            )}
            {followUpApplied && <Pill tone="copper">Follow-Up v2 applied</Pill>}
          </>
        ) : (
          <Pill tone="warning">Awaiting Business Data</Pill>
        )}
        <Button
          asChild
          variant="outline"
          size="sm"
          className="border-[#3D3630] bg-[#241F1B] text-[#F6F5F2] hover:bg-[#2F2924] hover:text-[#F6F5F2] focus-visible:ring-[#B45309] focus-visible:ring-offset-[#181512]"
        >
          <Link to="/chat">
            <MessageSquare /> {t("dashboard.askFollowUp")}
          </Link>
        </Button>
        {hasIntakeData && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleEvidence}
              className="border-[#3D3630] bg-[#241F1B] text-[#F6F5F2] hover:bg-[#2F2924] hover:text-[#F6F5F2] focus-visible:ring-[#B45309] focus-visible:ring-offset-[#181512]"
            >
              <FileText /> {t("dashboard.citations")}
            </Button>
            <div data-tour="dashboard-export">
              <ExportDossierButton />
            </div>
          </>
        )}
      </PageHeader>

      {!hasIntakeData ? (
        <div className="px-4 py-12 sm:px-6">
          <EmptyDataCard
            testId="dashboard-empty-data"
            title="Upload data to generate your Strategy Dashboard"
            description="Your KPI cards, 90-day scenario forecast, SWOT analysis, ranked recommendations, and execution roadmap will appear here once you upload business data."
            ctaLabel="Upload Business Data"
          />
        </div>
      ) : (
        <div className="space-y-4 px-4 py-6 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {KPIS.map((kpi) => {
              const confidence = kpi.label === "Forecast Confidence" && followUpApplied;
              return (
                <div
                  key={kpi.label}
                  className="rounded-xl border bg-card p-4 shadow-card"
                  data-testid="kpi-card"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                      <span>{kpi.label}</span>
                      {KPI_INFO[kpi.label] ? (
                        <InfoButton label={`About ${kpi.label}`} title={kpi.label}>
                          {KPI_INFO[kpi.label]}
                        </InfoButton>
                      ) : null}
                    </span>
                    <TrustTag level={kpi.tag} />
                  </div>
                  <div className="mt-2 grid grid-cols-[minmax(0,1fr)_5.5rem] items-end gap-3">
                    <div>
                      <div className="text-2xl font-semibold tracking-tight">
                        {confidence ? "Medium (76%)" : kpi.value}
                      </div>
                      <div
                        className={cn(
                          "mt-1 flex items-center gap-1 text-xs",
                          NOTE_TONE[kpi.noteTone],
                        )}
                      >
                        {kpi.noteTone === "warning" && (
                          <TriangleAlert className="size-3" aria-hidden="true" />
                        )}
                        {confidence ? "Recalibrated with post-action results" : kpi.note}
                      </div>
                    </div>
                    <Sparkline data={kpi.trend} label={kpi.trendLabel} className="text-copper" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <section className="min-w-0 rounded-xl border bg-card p-5 shadow-card">
              <div className="mb-4 flex items-center gap-1.5">
                <h2 className="font-semibold">Forecast &amp; Outcome Scenarios (90-Day Outlook)</h2>
                <InfoButton
                  label="About Forecast & Outcome Scenarios"
                  title="90-Day Outcome Scenarios"
                >
                  Simulates cash flow path based on implementing recommended strategies (Expected)
                  vs doing nothing (Downside).
                </InfoButton>
              </div>
              <div
                role="tablist"
                aria-label="Scenario"
                className="mb-3 flex flex-wrap gap-x-5 border-b"
              >
                {SCENARIO_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={scenario === id}
                    onClick={() => setScenario(id)}
                    className={cn(
                      "-mb-px border-b-2 border-transparent pb-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
                      scenario === id && "border-copper font-medium text-copper",
                    )}
                  >
                    {SCENARIO_META[id].label}
                  </button>
                ))}
              </div>
              <div
                data-testid="forecast-summary"
                className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border bg-background/70 px-3.5 py-2 text-sm"
              >
                <span className="inline-flex items-baseline gap-2">
                  <span className="text-muted-foreground">Day 90 net cash flow</span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {inr(sim.scenarios[scenario].cash)}
                  </span>
                </span>
                <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />
                <span className="inline-flex items-baseline gap-2">
                  <span className="text-muted-foreground">Margin</span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {sim.scenarios[scenario].margin.toFixed(1)}%
                  </span>
                </span>
                <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />
                <span className="inline-flex items-center gap-2">
                  <span className="text-muted-foreground">Risk</span>
                  <Pill tone={RISK_TONE[sim.scenarios[scenario].riskLabel]}>
                    {sim.scenarios[scenario].riskLabel}
                  </Pill>
                </span>
              </div>
              <ScenarioChart series={sim.series} selected={scenario} />
              <Link
                to="/scenarios"
                className="mt-3 inline-block text-xs font-medium text-copper hover:underline"
              >
                Adjust assumptions in the simulator →
              </Link>
            </section>

            <section className="rounded-xl border bg-card p-5 shadow-card">
              <div className="mb-4">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-base font-semibold tracking-tight text-foreground">
                    SWOT Analysis · Root Cause Diagnosis
                  </h2>
                  <InfoButton label="About SWOT Analysis" title="SWOT Analysis">
                    AI synthesis of strengths, weaknesses, opportunities, and threats based on your
                    uploaded data.
                  </InfoButton>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  AI-synthesized from uploaded transaction &amp; inventory data
                </p>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {SWOT.map((q) => {
                  const style = SWOT_BADGE[q.title] ?? {
                    className: "bg-secondary text-foreground",
                    Icon: ShieldCheck,
                  };
                  return (
                    <div
                      key={q.title}
                      className="rounded-lg border border-border bg-card p-4"
                      data-testid={`swot-${q.title.toLowerCase()}`}
                    >
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                          style.className,
                        )}
                      >
                        <style.Icon className="size-3.5 shrink-0" aria-hidden="true" />
                        {q.title}
                      </span>
                      <ul className="mt-3 space-y-2 text-sm text-foreground">
                        {q.items.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-2 size-1 shrink-0 rounded-full bg-foreground" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <section
            className="rounded-xl border bg-card p-5 shadow-card"
            data-tour="dashboard-recommendations"
          >
            <div className="mb-4 flex items-center gap-1.5">
              <h2 className="font-semibold">{t("dashboard.rankedRecs")}</h2>
              <InfoButton
                label="About Ranked Strategy Recommendations"
                title="Ranked Strategy Recommendations"
              >
                Strategies are ordered by priority. Rank #1 offers the fastest cash flow relief with
                the lowest risk and upfront cost.
              </InfoButton>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {RECOMMENDATIONS.map((rec) => (
                <article
                  key={rec.rank}
                  className="flex flex-col rounded-xl border p-5 sm:p-6"
                  data-testid="recommendation"
                >
                  <h3 className="text-base leading-snug font-semibold text-[#1C1917] sm:text-[17px]">
                    Rank #{rec.rank} · {rec.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {rec.badges.map((b) => (
                      <Pill
                        key={b.label}
                        tone={b.tone}
                        className="px-3 py-1 text-[13px] font-medium"
                      >
                        <span>
                          {b.label}: {b.level}
                        </span>
                        {b.label === "Impact" ? (
                          <InfoButton label="About Impact rating" title="Impact Rating">
                            Estimated financial lift vs operational difficulty.
                          </InfoButton>
                        ) : null}
                      </Pill>
                    ))}
                  </div>
                  <p className="mt-3.5 mb-5 flex-1 text-[15px] leading-relaxed text-[#44403C]">
                    {rec.summary}
                  </p>
                  <DecisionButtons id={rec.id} />
                </article>
              ))}
            </div>
          </section>

          <div data-tour="dashboard-roadmap">
            <RoadmapCard roadmapDone={roadmapDone} onToggleTask={toggleRoadmap} />
          </div>

          <section className="rounded-xl border bg-card p-5 shadow-card">
            <div className="mb-3">
              <div className="flex items-center gap-1.5">
                <h2 className="text-base font-semibold tracking-tight text-foreground">
                  {t("dashboard.kpiComparison")}
                </h2>
                <InfoButton label="About KPI Impact Comparison" title="KPI Impact Comparison">
                  Tracks how much your key business metrics improve from your starting point
                  (Baseline) to now (Actual) vs your 90-day goal (Target).
                </InfoButton>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Baseline vs. Current Actual vs. 90-Day Target
              </p>
            </div>
            <BeforeAfterBars rows={IMPACT} showActual />
          </section>
        </div>
      )}
    </>
  );
}
