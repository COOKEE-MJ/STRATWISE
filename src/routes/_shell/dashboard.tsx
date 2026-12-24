import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Flag, MessageSquare, ShieldCheck, Target, TriangleAlert } from "lucide-react";
import { useState } from "react";

import { BeforeAfterBars } from "@/components/charts/before-after-bars";
import { SCENARIO_META, ScenarioChart } from "@/components/charts/scenario-chart";
import { Sparkline } from "@/components/charts/sparkline";
import { ActivePlanSnapshot } from "@/components/active-plan-snapshot";
import { DecisionButtons } from "@/components/decision-buttons";
import { EmptyDataCard } from "@/components/empty-data-card";
import { ExportDossierButton } from "@/components/ExportDossierModal";
import { InfoButton } from "@/components/InfoButton";
import { PageHeader } from "@/components/page-header";
import { Pill, SampleDataPill, TrustTag, type Tone } from "@/components/pill";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { DASHBOARD_COPY } from "@/i18n/dashboard-data";
import { INFO_POPOVERS } from "@/i18n/info-popovers";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAppState } from "@/lib/app-state";
import { getConfidenceSnapshot } from "@/lib/confidence";
import { inr, SCENARIO_IDS, simulate, type RiskLabel, type ScenarioId } from "@/lib/simulator";
import { IMPACT, KPIS, RECOMMENDATIONS, SWOT } from "@/lib/workspace-data";
import { cn } from "@/lib/utils";
import { ADVISORY_COPY } from "@/i18n/advisory-data";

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

const BSC_LENS = ["Financial", "Operations", "Customer", "Readiness"] as const;
const BCG_TAG: Record<string, string> = {
  markdown: "Slow/Dog",
  adspend: "Star",
  reorder: "Cash Cow",
};
const TRADEOFF_NOTE: Record<string, string> = {
  markdown: "Trade-off: Faster cash recovery vs. lower margin on clearance items.",
  adspend: "Trade-off: Reallocates existing ad budget vs. fewer cold walk-in ads.",
  reorder: "Trade-off: Protects working capital vs. slight stockout risk if peak hits early.",
};

function DashboardPage() {
  const { lang, t } = useLanguage();
  const dc = DASHBOARD_COPY[lang];
  const ac = ADVISORY_COPY[lang];
  const ip = INFO_POPOVERS[lang];
  const kpiInfoMap: Record<string, { title: string; body: string }> = {
    "Gross Margin": ip.dashGrossMargin,
    "Slow-Moving Stock": ip.dashSlowStock,
  };
  const {
    business,
    hasIntakeData,
    intakeSource,
    completeness,
    manualIntake,
    toggleEvidence,
    simInputs,
    followUpApplied,
  } = useAppState();
  const [scenario, setScenario] = useState<ScenarioId>("expected");
  const sim = simulate(simInputs);
  const isPartial = hasIntakeData && completeness.pct < 100 && intakeSource !== "sample";
  const confidenceSnapshot = getConfidenceSnapshot({
    hasIntakeData,
    intakeSource,
    manualIntake,
  });
  const confidenceTier =
    confidenceSnapshot.tier === "High"
      ? ac.badges.high
      : confidenceSnapshot.tier === "Medium"
        ? ac.badges.medium
        : ac.badges.low;
  const confidenceSource = {
    none: t("info.source.none"),
    sample: t("info.source.sample"),
    uploaded: t("info.source.uploaded"),
    owner: t("info.source.owner"),
  }[confidenceSnapshot.source];
  const confidenceDetail =
    confidenceSnapshot.tier === "High"
      ? t("info.confidence.high")
      : confidenceSnapshot.tier === "Medium"
        ? t("info.confidence.medium")
        : t("info.confidence.low");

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
            {KPIS.map((kpi, kpiIndex) => {
              const kpiCopy = ac.kpis[kpiIndex] ?? ac.kpis[0]!;
              const isConfidence = kpi.label === "Forecast Confidence";
              return (
                <div
                  key={kpi.label}
                  className="rounded-xl border bg-card p-4 shadow-card"
                  data-testid="kpi-card"
                >
                  <p className="mb-1 text-[10px] font-semibold tracking-[0.1em] text-[#78716C] uppercase">
                    {BSC_LENS[kpiIndex] ?? "Metric"}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                      <span>{kpiCopy.label}</span>
                      {kpiInfoMap[kpi.label] ? (
                        <InfoButton label={kpiCopy.label} title={kpiCopy.label}>
                          {isConfidence ? (
                            <div className="space-y-2">
                              <p>
                                {t("info.confidence.current", {
                                  score: confidenceSnapshot.score,
                                  tier: confidenceTier,
                                  source: confidenceSource,
                                  completed: confidenceSnapshot.filled,
                                  total: confidenceSnapshot.total,
                                })}
                              </p>
                              <p>{confidenceDetail}</p>
                            </div>
                          ) : (
                            kpiInfoMap[kpi.label]!.body
                          )}
                        </InfoButton>
                      ) : null}
                    </span>
                    <TrustTag level={kpi.tag} />
                  </div>
                  <div className="mt-2 grid grid-cols-[minmax(0,1fr)_5.5rem] items-end gap-3">
                    <div>
                      <div className="text-2xl font-semibold tracking-tight">
                        {isConfidence
                          ? `${confidenceSnapshot.score}% (${confidenceTier})`
                          : kpi.value}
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
                        {isConfidence ? confidenceSource : kpiCopy.note}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <section className="min-w-0 rounded-xl border bg-card p-5 shadow-card">
              <SectionHeading
                eyebrow={t("section.forecast")}
                title={dc.forecastHeading}
                info={{
                  label: dc.forecastHeading,
                  title: dc.forecastHeading,
                  body: ip.dashForecast.body,
                }}
              />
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
                  <span className="text-muted-foreground">{dc.day90CashLabel}</span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {inr(sim.scenarios[scenario].cash)}
                  </span>
                </span>
                <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />
                <span className="inline-flex items-baseline gap-2">
                  <span className="text-muted-foreground">{dc.marginLabel}</span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {sim.scenarios[scenario].margin.toFixed(1)}%
                  </span>
                </span>
                <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />
                <span className="inline-flex items-center gap-2">
                  <span className="text-muted-foreground">{dc.riskLabel}</span>
                  <Pill tone={RISK_TONE[sim.scenarios[scenario].riskLabel]}>
                    {sim.scenarios[scenario].riskLabel === "Low"
                      ? ac.badges.low
                      : sim.scenarios[scenario].riskLabel === "Medium"
                        ? ac.badges.medium
                        : ac.badges.high}
                  </Pill>
                </span>
              </div>
              <ScenarioChart series={sim.series} selected={scenario} />
              <Link
                to="/scenarios"
                className="mt-3 inline-block text-xs font-medium text-copper hover:underline"
              >
                {dc.adjustSimulatorLink}
              </Link>
            </section>

            <section className="rounded-xl border bg-card p-5 shadow-card">
              <SectionHeading
                eyebrow={t("section.swot")}
                title={dc.swotTitle}
                subtitle={dc.swotSubtitle}
                info={{
                  label: dc.swotTitle,
                  title: dc.swotTitle,
                  body: ip.dashSwot.body,
                }}
              />
              <div className="grid gap-3.5 sm:grid-cols-2">
                {SWOT.map((q, qIndex) => {
                  const swotCopy = ac.swot[qIndex] ?? ac.swot[0]!;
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
                        {dc.swotQuadrants[q.title] ?? q.title}
                      </span>
                      <ul className="mt-3 space-y-2 text-sm text-foreground">
                        {swotCopy.items.map((item) => (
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
            <SectionHeading
              eyebrow={t("section.recommendations")}
              title={t("dashboard.rankedRecs")}
              info={{
                label: t("dashboard.rankedRecs"),
                title: t("dashboard.rankedRecs"),
                body: ip.dashRecs.body,
              }}
            />
            <div className="grid gap-5 lg:grid-cols-3">
              {RECOMMENDATIONS.map((rec, recIndex) => {
                const recCopy = ac.recommendations[recIndex] ?? ac.recommendations[0]!;
                return (
                  <article
                    key={rec.rank}
                    className="flex flex-col rounded-xl border p-5 sm:p-6"
                    data-testid="recommendation"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="rounded border border-[#E5E2DC] bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-semibold text-[#57534E]">
                        {BCG_TAG[rec.id] ?? "Focus"}
                      </span>
                    </div>
                    <h3 className="text-base leading-snug font-semibold text-[#1C1917] sm:text-[17px]">
                      Rank #{rec.rank} · {recCopy.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {rec.badges.map((b) => (
                        <Pill
                          key={b.label}
                          tone={b.tone}
                          className="px-3 py-1 text-[13px] font-medium"
                        >
                          <span>
                            {ac.badges[
                              b.label.toLowerCase() as "impact" | "cost" | "effort" | "risk"
                            ] ?? b.label}
                            : {recCopy.levels[b.label] ?? b.level}
                          </span>
                          {b.label === "Impact" ? (
                            <InfoButton label={ac.badges.impact} title={ac.badges.impact}>
                              {ip.dashImpactRating.body}
                            </InfoButton>
                          ) : null}
                        </Pill>
                      ))}
                    </div>
                    <p className="mt-3.5 flex-1 text-[15px] leading-relaxed text-[#44403C]">
                      {recCopy.summary}
                    </p>
                    {TRADEOFF_NOTE[rec.id] && (
                      <p className="mt-2 mb-5 rounded-md border border-[#E5E2DC] bg-[#FAF7F2] px-3 py-2 text-xs leading-relaxed text-[#57534E]">
                        {TRADEOFF_NOTE[rec.id]}
                      </p>
                    )}
                    <DecisionButtons id={rec.id} />
                  </article>
                );
              })}
            </div>
          </section>

          <div data-tour="dashboard-roadmap">
            <ActivePlanSnapshot />
          </div>

          <section className="rounded-xl border bg-card p-5 shadow-card">
            <SectionHeading
              eyebrow={t("section.kpiImpact")}
              title={t("dashboard.kpiComparison")}
              subtitle={dc.kpiCompSubtitle}
              info={{
                label: t("dashboard.kpiComparison"),
                title: t("dashboard.kpiComparison"),
                body: ip.dashKpiComp.body,
              }}
            />
            <BeforeAfterBars rows={IMPACT} showActual />
          </section>
        </div>
      )}
    </>
  );
}
