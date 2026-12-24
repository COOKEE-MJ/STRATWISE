import { createFileRoute } from "@tanstack/react-router";
import { RefreshCw, RotateCcw, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ScenarioChart } from "@/components/charts/scenario-chart";
import { DecisionButtons } from "@/components/decision-buttons";
import { EmptyDataCard } from "@/components/empty-data-card";
import { InfoButton } from "@/components/InfoButton";
import { PageHeader } from "@/components/page-header";
import { Pill, type Tone } from "@/components/pill";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { SIMULATOR_COPY } from "@/i18n/simulator-data";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAppState } from "@/lib/app-state";
import {
  BASELINE_INPUTS,
  inr,
  signedPct,
  simulate,
  type RiskLabel,
  type ScenarioId,
  type SimInputs,
} from "@/lib/simulator";
import { ACTIONS } from "@/lib/workspace-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/scenarios")({
  head: () => ({
    meta: [
      { title: "Decision & Risk Simulator - Stratwise" },
      {
        name: "description",
        content:
          "Adjust ad spend, markdown rate and inventory hold to compare best, expected and downside 90-day outcomes.",
      },
      { property: "og:title", content: "Decision & Risk Simulator - Stratwise" },
      {
        property: "og:description",
        content:
          "Compare best, expected and downside 90-day outcomes before approving high-impact decisions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ScenariosPage,
});

const CARDS: { id: ScenarioId; title: string; desc: string; pill: string; tone: Tone }[] = [
  {
    id: "best",
    title: "Best Case (Upside)",
    desc: "High promotional elasticity & rapid inventory turn",
    pill: "Upside Potential",
    tone: "positive",
  },
  {
    id: "expected",
    title: "Expected Strategy (Base)",
    desc: "Targeted markdown + dynamic marketing spend",
    pill: "Recommended · 6 Agents Aligned",
    tone: "copper",
  },
  {
    id: "downside",
    title: "Downside Risk (Stress Case)",
    desc: "Delayed markdown conversion & slow winter clearance",
    pill: "Vulnerability Flag",
    tone: "risk",
  },
];
const RISK_TEXT: Record<RiskLabel, string> = {
  Low: "text-positive",
  Medium: "text-copper",
  High: "text-risk",
};

function SliderRow({
  label,
  hint,
  info,
  value,
  display,
  min,
  max,
  step,
  minLabel,
  maxLabel,
  onChange,
}: {
  label: string;
  hint: string;
  info?: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  minLabel: string;
  maxLabel: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="grid gap-x-6 gap-y-2 sm:grid-cols-[13rem_minmax(0,1fr)]">
      <div>
        <div className="flex items-center gap-1.5 text-sm font-medium">
          <span>{label}</span>
          {info ? (
            <InfoButton label={`About ${label}`} title={label}>
              {info}
            </InfoButton>
          ) : null}
        </div>
        <div className="text-xs text-muted-foreground">{hint}</div>
      </div>
      <div>
        <div className="mb-2 text-right text-sm font-semibold">{display}</div>
        <Slider
          aria-label={label}
          value={[value]}
          min={min}
          max={max}
          step={step}
          onValueChange={(v) => onChange(v[0] ?? value)}
        />
        <div className="mt-1.5 flex justify-between text-xs text-muted-foreground">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      </div>
    </div>
  );
}

function ScenariosPage() {
  const { lang, t } = useLanguage();
  const sc = SIMULATOR_COPY[lang];
  const { hasIntakeData, intakeSource, completeness, simInputs, setSimInputs } = useAppState();
  const [draft, setDraft] = useState<SimInputs>(simInputs);
  const sim = simulate(simInputs);
  const dirty = (Object.keys(draft) as (keyof SimInputs)[]).some((k) => draft[k] !== simInputs[k]);
  const patch = (p: Partial<SimInputs>) => setDraft((d) => ({ ...d, ...p }));
  const isPartial = hasIntakeData && completeness.pct < 100 && intakeSource !== "sample";

  return (
    <>
      <PageHeader
        title={t("simulator.pageTitle")}
        badge={
          hasIntakeData ? (
            <Pill>{sc.liveBadge}</Pill>
          ) : (
            <Pill tone="warning">{sc.awaitingBadge}</Pill>
          )
        }
      >
        {hasIntakeData && (
          <>
            {intakeSource === "sample" ? (
              <Pill tone="warning">{sc.sampleBadge}</Pill>
            ) : isPartial ? (
              <Pill tone="warning">Estimated - {completeness.pct}%</Pill>
            ) : (
              <Pill tone="positive">{sc.intakeReadyBadge}</Pill>
            )}
            <Button
              variant="outline"
              size="sm"
              className="border-[#3D3630] bg-[#241F1B] text-[#F6F5F2] hover:bg-[#2F2924] hover:text-[#F6F5F2] focus-visible:ring-[#B45309] focus-visible:ring-offset-[#181512]"
              onClick={() => {
                setDraft(BASELINE_INPUTS);
                setSimInputs(BASELINE_INPUTS);
                toast("Reset to the baseline plan");
              }}
            >
              <RotateCcw /> {t("simulator.resetBaseline")}
            </Button>
          </>
        )}
      </PageHeader>

      {!hasIntakeData ? (
        <div className="px-4 py-12 sm:px-6">
          <EmptyDataCard
            testId="scenarios-empty-data"
            title="Upload data to generate your simulator"
            description="Add your sales, expense, or inventory files (or load the sample clothing store dataset) to unlock 90-day scenario cards, interactive sliders, and risk modeling."
            ctaLabel="Upload Business Data"
          />
        </div>
      ) : (
        <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6">
          <div className="grid gap-4 lg:grid-cols-3" data-tour="simulator-controls">
            {CARDS.map((c) => {
              const s = sim.scenarios[c.id];
              return (
                <section
                  key={c.id}
                  data-testid={`scenario-${c.id}`}
                  className={cn(
                    "rounded-xl border bg-card p-5 shadow-card",
                    c.id === "expected" && "border-copper bg-copper-soft/40 ring-1 ring-copper",
                  )}
                >
                  <h2 className="font-semibold">{sc.cards[c.id].title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{sc.cards[c.id].desc}</p>
                  <dl className="mt-4 grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)] gap-3">
                    <div>
                      <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                        <span>{sc.projectedCash}</span>
                        <InfoButton label={sc.projectedCash} title={sc.projectedCash}>
                          {sc.projectedCash}
                        </InfoButton>
                      </dt>
                      <dd className="mt-1 text-xl font-semibold">
                        {inr(s.cash)}{" "}
                        <span
                          className={cn(
                            "text-sm font-medium",
                            s.revenuePct >= 0 ? "text-positive" : "text-risk",
                          )}
                        >
                          ({signedPct(s.revenuePct)})
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">{sc.margin}</dt>
                      <dd className="mt-1.5 font-medium">{s.margin.toFixed(1)}%</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                        <span>{sc.riskRating}</span>
                        <InfoButton label={sc.riskRating} title={sc.riskRating} align="end">
                          {sc.riskRating}
                        </InfoButton>
                      </dt>
                      <dd className={cn("mt-1.5 font-medium", RISK_TEXT[s.riskLabel])}>
                        {sc.riskLabels[s.riskLabel]} ({s.risk}%)
                      </dd>
                    </div>
                  </dl>
                  <Pill tone={c.tone} className="mt-4">
                    {sc.cards[c.id].pill}
                  </Pill>
                </section>
              );
            })}
          </div>
          <p className="-mt-2 text-xs text-muted-foreground">{sc.footnote}</p>

          <div className="grid gap-5 xl:grid-cols-2">
            <section className="rounded-xl border bg-card p-5 shadow-card">
              <div className="mb-4 flex items-center gap-1.5">
                <h2 className="font-semibold">{sc.slidersHeading}</h2>
                <InfoButton label={sc.slidersHeading} title={sc.slidersHeading}>
                  {sc.slidersHeading}
                </InfoButton>
              </div>
              <div className="space-y-6">
                <SliderRow
                  label={sc.adLabel}
                  hint={sc.adHint(inr(draft.adRealloc * 1000))}
                  info={sc.adLabel}
                  value={draft.adRealloc}
                  display={sc.adDisplay(draft.adRealloc)}
                  min={0}
                  max={100}
                  step={5}
                  minLabel="₹0"
                  maxLabel="₹1L"
                  onChange={(v) => patch({ adRealloc: v })}
                />
                <SliderRow
                  label={sc.markdownLabel}
                  hint={sc.markdownHint(draft.markdown)}
                  info={sc.markdownLabel}
                  value={draft.markdown}
                  display={`${draft.markdown}%`}
                  min={5}
                  max={35}
                  step={1}
                  minLabel="5%"
                  maxLabel="35%"
                  onChange={(v) => patch({ markdown: v })}
                />
                <SliderRow
                  label={sc.holdLabel}
                  hint={sc.holdHint}
                  info={sc.holdLabel}
                  value={draft.holdDays}
                  display={sc.holdDisplay(draft.holdDays)}
                  min={15}
                  max={90}
                  step={5}
                  minLabel="15d"
                  maxLabel="90d"
                  onChange={(v) => patch({ holdDays: v })}
                />
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <label htmlFor="reorder-freeze" className="text-sm font-medium">
                        {sc.freezeLabel}
                      </label>
                      <InfoButton label={sc.freezeLabel} title={sc.freezeLabel}>
                        {sc.freezeHint}
                      </InfoButton>
                    </div>
                    <span className="block text-xs text-muted-foreground">{sc.freezeHint}</span>
                  </div>
                  <Switch
                    id="reorder-freeze"
                    checked={draft.reorderFreeze}
                    onCheckedChange={(v) => patch({ reorderFreeze: v })}
                    className="data-[state=checked]:bg-copper"
                  />
                </div>
                <div
                  className="flex flex-wrap items-center justify-end gap-3"
                  data-tour="simulator-actions"
                >
                  {dirty && (
                    <span className="text-xs text-warning-foreground">{sc.unsavedHint}</span>
                  )}
                  <Button
                    variant="cta"
                    disabled={!dirty}
                    onClick={() => {
                      setSimInputs(draft);
                      toast.success("90-day forecast recalculated");
                    }}
                  >
                    <RefreshCw /> {t("simulator.recalculate")}
                  </Button>
                </div>
              </div>
            </section>

            <section className="min-w-0 rounded-xl border bg-card p-5 shadow-card">
              <div className="mb-4 flex items-center gap-1.5">
                <h2 className="font-semibold">{sc.chartHeading}</h2>
                <InfoButton
                  label="About 90-Day Cash Flow & Revenue Simulation"
                  title="90-Day Simulation"
                  align="end"
                >
                  Compares projected cash paths across upside, base, and downside assumptions.
                </InfoButton>
              </div>
              <ScenarioChart series={sim.series} />
            </section>
          </div>

          <section className="rounded-xl border bg-card p-5 shadow-card">
            <div className="mb-4 flex items-center gap-1.5">
              <h2 className="font-semibold">{sc.queueHeading}</h2>
              <InfoButton label={sc.queueHeading} title={sc.queueHeading}>
                {sc.queueHeading}
              </InfoButton>
            </div>
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-secondary text-xs text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2.5 font-medium">{sc.colAction}</th>
                    <th className="px-3 py-2.5 font-medium">{sc.colCapital}</th>
                    <th className="px-3 py-2.5 font-medium">{sc.colRisk}</th>
                    <th className="px-3 py-2.5 font-medium">{sc.colStatus}</th>
                    <th className="px-3 py-2.5 text-right font-medium">{sc.colDecision}</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {ACTIONS.map((a) => (
                    <QueueRow key={a.id} action={a} />
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

function QueueRow({ action }: { action: (typeof ACTIONS)[number] }) {
  const { lang } = useLanguage();
  const sc = SIMULATOR_COPY[lang];
  const { decisions } = useAppState();
  const decision = decisions[action.id];
  return (
    <tr data-testid={`queue-${action.id}`}>
      <td className="px-3 py-3">{sc.actions[action.id]}</td>
      <td className="px-3 py-3">{action.capital}</td>
      <td className="px-3 py-3">{sc.riskLabels[action.risk]}</td>
      <td className="px-3 py-3">
        {decision === "pending" ? (
          <Pill tone="warning">
            <TriangleAlert className="size-3" aria-hidden="true" /> {sc.awaitingApproval}
          </Pill>
        ) : (
          <Pill tone={decision === "approved" ? "positive" : "neutral"}>
            {decision === "approved" ? sc.approved : sc.deferred}
          </Pill>
        )}
      </td>
      <td className="px-3 py-3">
        <div className="flex justify-end">
          <DecisionButtons id={action.id} />
        </div>
      </td>
    </tr>
  );
}
