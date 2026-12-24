import { Download, FileDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Pill } from "@/components/pill";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAppState } from "@/lib/app-state";
import { assetUrl } from "@/lib/asset-url";
import { INTELLIGENCE_LAYERS, TRUST_PILLARS } from "@/lib/methodology";
import { inr, signedPct, simulate } from "@/lib/simulator";
import {
  ACTIONS,
  IMPACT,
  impactVariance,
  KPIS,
  RECOMMENDATIONS,
  ROADMAP,
  SWOT,
} from "@/lib/workspace-data";
import {
  DEFAULT_DOSSIER_OPTIONS,
  DOSSIER_AGENT_LOGS,
  DOSSIER_OPTION_ITEMS,
  exportAdvisoryDossier,
  type DossierOptions,
} from "@/utils/exportAdvisoryDossier";

function MiniProjectionCurve({
  series,
}: {
  series: { best: number; expected: number; downside: number }[];
}) {
  const width = 440;
  const height = 108;
  const padX = 16;
  const padY = 12;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  const values = series.flatMap((pt) => [pt.best, pt.expected, pt.downside]);
  const minVal = Math.min(...values, 0);
  const maxVal = Math.max(...values, 1);
  const span = Math.max(1, maxVal - minVal);
  const stepX = series.length > 1 ? innerW / (series.length - 1) : innerW;

  const toPath = (key: "best" | "expected" | "downside") =>
    series
      .map((pt, i) => {
        const x = padX + i * stepX;
        const y = padY + innerH - ((pt[key] - minVal) / span) * innerH;
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-[108px] w-full"
      role="img"
      aria-label="90-day cash flow projection preview"
    >
      {[0, 0.5, 1].map((t) => (
        <line
          key={t}
          x1={padX}
          y1={padY + innerH * t}
          x2={width - padX}
          y2={padY + innerH * t}
          stroke="#E5E2DC"
          strokeWidth="1"
        />
      ))}
      <path
        d={toPath("downside")}
        fill="none"
        stroke="#B91C1C"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <path d={toPath("expected")} fill="none" stroke="#B45309" strokeWidth="2.5" />
      <path d={toPath("best")} fill="none" stroke="#059669" strokeWidth="2" />
    </svg>
  );
}

const ALL_SELECTED_OPTIONS: DossierOptions = { ...DEFAULT_DOSSIER_OPTIONS };

export function ExportDossierModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useLanguage();
  const { businessName, business, businessProfile, simInputs, decisions, roadmapDone } =
    useAppState();
  const [options, setOptions] = useState<DossierOptions>(DEFAULT_DOSSIER_OPTIONS);
  const sim = useMemo(() => simulate(simInputs), [simInputs]);
  const [generatedAt, setGeneratedAt] = useState(() => new Date());

  useEffect(() => {
    if (open) setGeneratedAt(new Date());
  }, [open]);

  const selectedCount = useMemo(
    () => DOSSIER_OPTION_ITEMS.filter((item) => options[item.key]).length,
    [options],
  );
  const noneSelected = selectedCount === 0;

  const timestamp = generatedAt.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const priority = businessProfile?.priority ?? business.priority;
  const industry = businessProfile?.industry ?? business.industry;
  const location = businessProfile?.location ?? business.city;

  const handleDownload = () => {
    if (noneSelected) return;
    const ok = exportAdvisoryDossier({
      businessName,
      businessPriority: priority,
      industry,
      location,
      generatedAt,
      sim,
      decisions,
      roadmapDone,
      options,
    });
    if (ok) {
      toast.success("Advisory dossier ready - choose Save as PDF in the print dialog");
      onOpenChange(false);
    } else {
      toast.error("Could not open print preview in this browser");
    }
  };

  const d30 = ROADMAP.find((p) => p.id === "d30");
  const d60 = ROADMAP.find((p) => p.id === "d60");
  const d90 = ROADMAP.find((p) => p.id === "d90");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-5xl overflow-hidden border-[#E5E2DC] bg-[#F6F5F2] p-0 sm:max-w-5xl">
        <DialogHeader className="border-b border-[#E5E2DC] bg-white px-6 py-4">
          <DialogTitle className="font-heading text-base font-bold tracking-wide text-[#1C1917] uppercase">
            {t("dossier.title")}
          </DialogTitle>
          <DialogDescription className="text-sm text-[#57534E]">
            {t("dossier.subtitle")}
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[calc(92vh-160px)] space-y-4 overflow-y-auto px-6 py-5">
          {/* Granular include/exclude checklist */}
          <div className="rounded-xl border border-[#E5E2DC] bg-white p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-2.5">
              <span className="text-sm font-semibold text-[#1C1917]">
                {t("dossier.sectionsHeader", {
                  count: selectedCount,
                  total: DOSSIER_OPTION_ITEMS.length,
                })}
              </span>
              <div className="flex items-center gap-4 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setOptions({ ...ALL_SELECTED_OPTIONS })}
                  className="cursor-pointer text-[#B45309] hover:underline"
                >
                  {t("dossier.selectAll")}
                </button>
                <button
                  type="button"
                  onClick={() => setOptions({ ...DEFAULT_DOSSIER_OPTIONS })}
                  className="cursor-pointer text-[#57534E] hover:text-[#1C1917] hover:underline"
                >
                  Reset Defaults
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {DOSSIER_OPTION_ITEMS.map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-[#1C1917]"
                >
                  <Checkbox
                    checked={options[item.key]}
                    onCheckedChange={(v) =>
                      setOptions((prev) => ({ ...prev, [item.key]: v === true }))
                    }
                    className="data-[state=checked]:border-[#B45309] data-[state=checked]:bg-[#B45309]"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Executive document preview */}
          <div
            data-testid="dossier-preview"
            className="space-y-4 rounded-xl border border-[#E5E2DC] bg-white p-5 shadow-xs"
          >
            {/* Dossier banner header */}
            <div className="flex flex-col gap-3 rounded-xl bg-[#1C1917] p-5 text-white sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <img
                  src={assetUrl("stratwise-logo-amber.png")}
                  alt="Stratwise"
                  className="h-9 w-auto shrink-0 object-contain"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#D97706] uppercase">
                    STRATWISE EXECUTIVE ADVISORY DOSSIER
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    {businessName} · 90-Day Operational Strategy
                  </h3>
                  <p className="mt-0.5 text-xs text-[#D6D3CD]">
                    {[priority + " Focus", industry, location].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-xs text-[#D6D3CD] tabular-nums">{timestamp}</span>
            </div>

            {noneSelected ? (
              <div className="rounded-lg border border-dashed border-[#E5E2DC] bg-[#FAF9F6] px-4 py-8 text-center text-sm text-[#57534E]">
                Select at least one section above to preview and export your PDF dossier.
              </div>
            ) : (
              <div className="space-y-4">
                {options.includeExecutiveSummary && (
                  <section
                    data-testid="dossier-section-summary"
                    className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                  >
                    <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                      Executive Strategy Summary
                    </h4>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {(
                        [
                          {
                            label: "Best Case (Upside)",
                            data: sim.scenarios.best,
                            color: "text-[#059669]",
                          },
                          {
                            label: "Expected Strategy (Base)",
                            data: sim.scenarios.expected,
                            color: "text-[#B45309]",
                          },
                          {
                            label: "Downside Risk (Stress)",
                            data: sim.scenarios.downside,
                            color: "text-[#B91C1C]",
                          },
                        ] as const
                      ).map((item) => (
                        <div
                          key={item.label}
                          className="rounded-md border border-[#E5E2DC] bg-white px-3 py-2 text-xs"
                        >
                          <div className="font-medium text-[#57534E]">{item.label}</div>
                          <div className={`mt-1 text-base font-bold tabular-nums ${item.color}`}>
                            {inr(item.data.cash)}
                          </div>
                          <div className="mt-0.5 text-[#57534E]">
                            {signedPct(item.data.revenuePct)} · {item.data.margin.toFixed(1)}%
                            margin
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {options.includeKpiCards && (
                  <section
                    data-testid="dossier-section-kpis"
                    className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                  >
                    <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                      Top KPI Cards &amp; Sparklines
                    </h4>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                      {KPIS.map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-md border border-[#E5E2DC] bg-white px-3 py-2 text-xs"
                        >
                          <div className="font-medium text-[#57534E]">{kpi.label}</div>
                          <div className="mt-1 text-base font-bold text-[#1C1917] tabular-nums">
                            {kpi.value}
                          </div>
                          <div className="mt-0.5 text-[#57534E]">{kpi.note}</div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {options.includeSwot && (
                  <section
                    data-testid="dossier-section-swot"
                    className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                  >
                    <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                      SWOT Analysis (2x2 Grid)
                    </h4>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {SWOT.map((q) => (
                        <div
                          key={q.title}
                          className="rounded-md border border-[#E5E2DC] bg-white px-3 py-2 text-xs"
                        >
                          <div className="font-semibold text-[#1C1917]">{q.title}</div>
                          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#44403C]">
                            {q.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {options.includeFinancialCharts && (
                  <section
                    data-testid="dossier-section-charts"
                    className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                        90-Day Forecast &amp; KPI Impact Comparison
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-[#57534E]">
                        <span className="inline-flex items-center gap-1">
                          <span className="size-2 rounded-xs bg-[#059669]" /> Best
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="size-2 rounded-xs bg-[#B45309]" /> Expected
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="size-2 rounded-xs bg-[#B91C1C]" /> Downside
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 rounded-md border border-[#E5E2DC] bg-white p-2">
                      <MiniProjectionCurve series={sim.series} />
                    </div>
                    <div className="mt-2.5 overflow-x-auto rounded-md border border-[#E5E2DC] bg-white">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead className="bg-[#F6F5F2] text-[#1C1917]">
                          <tr>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                              KPI Metric
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 text-right font-semibold">
                              Baseline
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 text-right font-semibold">
                              Actual
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 text-right font-semibold">
                              Target
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 text-right font-semibold">
                              Delta
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E2DC]">
                          {IMPACT.map((row) => (
                            <tr key={row.metric}>
                              <td className="px-3 py-2 font-medium text-[#1C1917]">{row.metric}</td>
                              <td className="px-3 py-2 text-right tabular-nums">
                                {row.baseline}
                                {row.unit}
                              </td>
                              <td className="px-3 py-2 text-right tabular-nums">
                                {row.actual}
                                {row.unit}
                              </td>
                              <td className="px-3 py-2 text-right font-semibold text-[#065F46] tabular-nums">
                                {row.target}
                                {row.unit}
                              </td>
                              <td className="px-3 py-2 text-right font-semibold text-[#B45309] tabular-nums">
                                {impactVariance(row)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {options.includeRecommendations && (
                  <section
                    data-testid="dossier-section-recommendations"
                    className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                  >
                    <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                      Ranked Strategy Recommendations
                    </h4>
                    <div className="mt-2.5 overflow-x-auto rounded-md border border-[#E5E2DC] bg-white">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead className="bg-[#F6F5F2] text-[#1C1917]">
                          <tr>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                              Rank
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                              Recommendation
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E2DC]">
                          {RECOMMENDATIONS.map((rec) => {
                            const status = decisions[rec.id];
                            return (
                              <tr key={rec.id}>
                                <td className="px-3 py-2 font-semibold tabular-nums">
                                  #{rec.rank}
                                </td>
                                <td className="px-3 py-2">
                                  <div className="font-medium text-[#1C1917]">{rec.title}</div>
                                  <div className="mt-0.5 text-[#57534E]">{rec.summary}</div>
                                </td>
                                <td className="px-3 py-2">
                                  <Pill
                                    tone={
                                      status === "approved"
                                        ? "positive"
                                        : status === "deferred"
                                          ? "neutral"
                                          : "warning"
                                    }
                                  >
                                    {status === "approved"
                                      ? "Approved"
                                      : status === "deferred"
                                        ? "Deferred"
                                        : "Pending"}
                                  </Pill>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {[
                  { enabled: options.includePlan30, phase: d30, testId: "dossier-section-plan30" },
                  { enabled: options.includePlan60, phase: d60, testId: "dossier-section-plan60" },
                  { enabled: options.includePlan90, phase: d90, testId: "dossier-section-plan90" },
                ]
                  .filter((item) => item.enabled && item.phase)
                  .map(({ phase, testId }) => {
                    if (!phase) return null;
                    const doneCount = phase.tasks.filter(
                      (_, idx) => roadmapDone[`${phase.id}-${idx}`] === true,
                    ).length;
                    const pct = Math.floor((doneCount / phase.tasks.length) * 100);
                    return (
                      <section
                        key={phase.id}
                        data-testid={testId}
                        className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                            {phase.planTitle}
                          </h4>
                          <Pill tone="positive">
                            {doneCount} of {phase.tasks.length} done ({pct}%)
                          </Pill>
                        </div>
                        <div className="mt-2.5 overflow-x-auto rounded-md border border-[#E5E2DC] bg-white">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead className="bg-[#F6F5F2] text-[#1C1917]">
                              <tr>
                                <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                                  #
                                </th>
                                <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                                  Task
                                </th>
                                <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                                  Status
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E5E2DC]">
                              {phase.tasks.map((task, idx) => {
                                const done = roadmapDone[`${phase.id}-${idx}`] === true;
                                return (
                                  <tr key={task.title}>
                                    <td className="px-3 py-2 tabular-nums">{idx + 1}</td>
                                    <td className="px-3 py-2">
                                      <div className="font-medium text-[#1C1917]">{task.title}</div>
                                      <div className="mt-0.5 text-[#57534E]">
                                        {task.instruction}
                                      </div>
                                    </td>
                                    <td className="px-3 py-2">
                                      <Pill
                                        tone={
                                          done
                                            ? "positive"
                                            : task.pendingStatus === "action-required"
                                              ? "warning"
                                              : "neutral"
                                        }
                                      >
                                        {done
                                          ? "Completed"
                                          : task.pendingStatus === "action-required"
                                            ? "Action Required"
                                            : "Upcoming"}
                                      </Pill>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    );
                  })}

                {options.includeAgentLogs && (
                  <section
                    data-testid="dossier-section-logs"
                    className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                  >
                    <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                      Agent Consultations Log (6-Agent Roster)
                    </h4>
                    <p className="mt-1.5 text-xs text-[#57534E]">
                      <strong className="text-[#1C1917]">Central AI Orchestrator:</strong>{" "}
                      Coordinates the request, assigns tasks across agents A-F, combines findings,
                      and asks for missing info.
                    </p>
                    <div className="mt-2.5 overflow-x-auto rounded-md border border-[#E5E2DC] bg-white">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead className="bg-[#F6F5F2] text-[#1C1917]">
                          <tr>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                              Agent
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                              Focus
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 text-right font-semibold">
                              Confidence
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                              Key Finding
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E2DC]">
                          {DOSSIER_AGENT_LOGS.map((log) => (
                            <tr key={log.agent}>
                              <td className="px-3 py-2 font-medium text-[#1C1917]">{log.agent}</td>
                              <td className="px-3 py-2 text-[#B45309]">{log.role}</td>
                              <td className="px-3 py-2 text-right tabular-nums">
                                {log.confidence}
                              </td>
                              <td className="px-3 py-2 text-[#44403C]">{log.finding}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-2 text-xs text-[#57534E]">
                      <strong className="text-[#1C1917]">Quality Check Before Advice:</strong>{" "}
                      Checks evidence, calculations, source dates, assumptions, and overconfidence.
                    </p>
                  </section>
                )}

                {options.includeActionQueue && (
                  <section
                    data-testid="dossier-section-actions"
                    className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                  >
                    <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                      Operational Action Queue
                    </h4>
                    <div className="mt-2.5 overflow-x-auto rounded-md border border-[#E5E2DC] bg-white">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead className="bg-[#F6F5F2] text-[#1C1917]">
                          <tr>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                              Action
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 text-right font-semibold">
                              Est. Capital Freed
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                              Risk
                            </th>
                            <th className="border-b border-[#E5E2DC] px-3 py-2 font-semibold">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E2DC]">
                          {ACTIONS.map((a) => {
                            const status = decisions[a.id];
                            return (
                              <tr key={a.id}>
                                <td className="px-3 py-2 font-medium text-[#1C1917]">{a.action}</td>
                                <td className="px-3 py-2 text-right tabular-nums">{a.capital}</td>
                                <td className="px-3 py-2">{a.risk}</td>
                                <td className="px-3 py-2">
                                  <Pill
                                    tone={
                                      status === "approved"
                                        ? "positive"
                                        : status === "deferred"
                                          ? "neutral"
                                          : "warning"
                                    }
                                  >
                                    {status === "approved"
                                      ? "Approved"
                                      : status === "deferred"
                                        ? "Deferred"
                                        : "Awaiting Approval"}
                                  </Pill>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {options.includeMethodology && (
                  <section
                    data-testid="dossier-section-methodology"
                    className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                  >
                    <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                      Methodology, Sources &amp; Guardrails
                    </h4>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
                      {TRUST_PILLARS.map((p) => (
                        <div
                          key={p.title}
                          className="rounded-md border border-[#E5E2DC] bg-white px-2.5 py-2 text-xs"
                        >
                          <div className="font-semibold text-[#1C1917]">{p.title}</div>
                          <div className="mt-0.5 text-[#44403C]">{p.detail}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                      {INTELLIGENCE_LAYERS.map((item, idx) => (
                        <div
                          key={item.layer}
                          className="rounded-md border border-[#E5E2DC] bg-white px-2.5 py-2 text-xs"
                        >
                          <div className="font-semibold text-[#B45309]">
                            {idx + 1}. {item.layer}
                          </div>
                          <div className="mt-0.5 text-[#44403C]">{item.scope}</div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 border-t border-[#E5E2DC] bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {noneSelected ? (
              <p className="text-sm font-medium text-[#B45309]" data-testid="dossier-empty-warning">
                {t("dossier.emptyWarning")}
              </p>
            ) : (
              <p className="text-xs text-[#57534E]" data-testid="dossier-print-hint">
                {t("dossier.printHint")}
              </p>
            )}
          </div>
          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              {t("dossier.cancel")}
            </Button>
            <Button
              type="button"
              disabled={noneSelected}
              onClick={handleDownload}
              className="bg-[#B45309] text-white hover:bg-[#92400E] disabled:opacity-50"
            >
              <FileDown className="size-4" aria-hidden="true" />
              {t("dossier.download")}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ExportDossierButton() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="default"
        size="sm"
        onClick={() => setOpen(true)}
        data-testid="export-dossier-button"
        className="border border-[#B45309] bg-[#B45309] text-sm font-medium text-white hover:bg-[#92400E] hover:text-white focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181512]"
      >
        <Download className="size-4" aria-hidden="true" />
        {t("dossier.trigger")}
      </Button>
      <ExportDossierModal open={open} onOpenChange={setOpen} />
    </>
  );
}
