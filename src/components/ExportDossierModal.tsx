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
import { useAppState } from "@/lib/app-state";
import { assetUrl } from "@/lib/asset-url";
import { inr, signedPct, simulate } from "@/lib/simulator";
import { ACTIONS, IMPACT } from "@/lib/workspace-data";
import {
  DOSSIER_AGENT_LOGS,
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

export function ExportDossierModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { businessName, business, businessProfile, simInputs, decisions } = useAppState();
  const [options, setOptions] = useState<DossierOptions>({
    includeAgentLogs: true,
    includeFinancialCharts: true,
    includeActionQueue: true,
  });
  const sim = useMemo(() => simulate(simInputs), [simInputs]);
  const [generatedAt, setGeneratedAt] = useState(() => new Date());
  useEffect(() => {
    if (open) setGeneratedAt(new Date());
  }, [open]);
  const timestamp = generatedAt.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const priority = businessProfile?.priority ?? business.priority;
  const industry = businessProfile?.industry ?? business.industry;
  const location = businessProfile?.location ?? business.city;

  const handleDownload = () => {
    const ok = exportAdvisoryDossier({
      businessName,
      businessPriority: priority,
      industry,
      location,
      generatedAt,
      sim,
      decisions,
      options,
    });
    if (ok) {
      toast.success("Advisory dossier ready - choose Save as PDF in the print dialog");
      onOpenChange(false);
    } else {
      toast.error("Could not open print preview in this browser");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-4xl overflow-hidden border-[#E5E2DC] bg-[#F6F5F2] p-0 sm:max-w-4xl">
        <DialogHeader className="border-b border-[#E5E2DC] bg-white px-6 py-4">
          <DialogTitle className="font-heading text-base font-bold tracking-wide text-[#1C1917] uppercase">
            EXPORT ADVISORY DOSSIER
          </DialogTitle>
          <DialogDescription className="text-sm text-[#57534E]">
            Review and generate your formal strategy dossier (PDF)
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[calc(92vh-160px)] space-y-4 overflow-y-auto px-6 py-5">
          {/* Customization toggles */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 rounded-xl border border-[#E5E2DC] bg-white px-4 py-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#1C1917]">
              <Checkbox
                checked={options.includeAgentLogs}
                onCheckedChange={(v) =>
                  setOptions((prev) => ({ ...prev, includeAgentLogs: v === true }))
                }
                className="data-[state=checked]:border-[#B45309] data-[state=checked]:bg-[#B45309]"
              />
              Include Agent Consultation Logs
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#1C1917]">
              <Checkbox
                checked={options.includeFinancialCharts}
                onCheckedChange={(v) =>
                  setOptions((prev) => ({ ...prev, includeFinancialCharts: v === true }))
                }
                className="data-[state=checked]:border-[#B45309] data-[state=checked]:bg-[#B45309]"
              />
              Include 90-Day Financial Projections &amp; Charts
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#1C1917]">
              <Checkbox
                checked={options.includeActionQueue}
                onCheckedChange={(v) =>
                  setOptions((prev) => ({ ...prev, includeActionQueue: v === true }))
                }
                className="data-[state=checked]:border-[#B45309] data-[state=checked]:bg-[#B45309]"
              />
              Include Approved Action Queue
            </label>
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

            {/* 2-column executive body */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Section 1: Executive Strategy Summary */}
              <section className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4">
                <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                  1. Executive Strategy Summary
                </h4>
                <div className="mt-3 space-y-2.5">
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
                      className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#E5E2DC] bg-white px-3 py-2 text-xs"
                    >
                      <span className="font-medium text-[#44403C]">{item.label}</span>
                      <span className="inline-flex items-center gap-2 tabular-nums">
                        <strong className={item.color}>{inr(item.data.cash)}</strong>
                        <span className="text-[#57534E]">
                          ({signedPct(item.data.revenuePct)} · {item.data.margin.toFixed(1)}%)
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 2: Cash-Flow & KPI Charts */}
              {options.includeFinancialCharts && (
                <section
                  data-testid="dossier-section-charts"
                  className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                      2. Cash-Flow &amp; KPI Charts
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
                  <div className="mt-2.5 grid grid-cols-3 gap-2 text-xs">
                    {IMPACT.map((row) => (
                      <div
                        key={row.metric}
                        className="rounded-md border border-[#E5E2DC] bg-white px-2.5 py-1.5"
                      >
                        <div className="truncate text-[#57534E]">{row.metric}</div>
                        <div className="mt-0.5 font-semibold text-[#1C1917] tabular-nums">
                          {row.actual}
                          {row.unit} to {row.target}
                          {row.unit}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Section 3: Agent Consultations Log */}
              {options.includeAgentLogs && (
                <section
                  data-testid="dossier-section-logs"
                  className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                >
                  <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                    3. Agent Consultations Log
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs">
                    {DOSSIER_AGENT_LOGS.map((log) => (
                      <li
                        key={log.agent}
                        className="rounded-md border border-[#E5E2DC] bg-white px-3 py-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#1C1917]">{log.agent}</span>
                          <span className="text-[#57534E] tabular-nums">{log.confidence}</span>
                        </div>
                        <p className="mt-0.5 text-[#44403C]">{log.finding}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Section 4: Approved 30/60/90-Day Operational Action Queue */}
              {options.includeActionQueue && (
                <section
                  data-testid="dossier-section-actions"
                  className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                >
                  <h4 className="font-heading text-sm font-semibold text-[#1C1917]">
                    4. Approved 30/60/90-Day Action Queue
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs">
                    {ACTIONS.map((a) => {
                      const status = decisions[a.id];
                      const tone =
                        status === "approved"
                          ? "positive"
                          : status === "deferred"
                            ? "neutral"
                            : "warning";
                      return (
                        <li
                          key={a.id}
                          className="flex flex-wrap items-start justify-between gap-2 rounded-md border border-[#E5E2DC] bg-white px-3 py-2"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="font-medium text-[#1C1917]">{a.action}</div>
                            <div className="mt-0.5 text-[#57534E]">
                              Capital freed: {a.capital} · Risk: {a.risk}
                            </div>
                          </div>
                          <Pill tone={tone} className="text-xs">
                            {status === "approved"
                              ? "Approved"
                              : status === "deferred"
                                ? "Deferred"
                                : "Pending"}
                          </Pill>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>

        <DialogFooter className="border-t border-[#E5E2DC] bg-white px-6 py-4">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleDownload}
            className="bg-[#B45309] text-white hover:bg-[#92400E]"
          >
            <FileDown className="size-4" aria-hidden="true" />
            Download PDF Dossier
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ExportDossierButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        data-testid="export-dossier-button"
        className="border-[#E5E2DC] bg-white text-sm font-medium text-[#1C1917] hover:bg-[#FAF9F6]"
      >
        <Download className="size-4" aria-hidden="true" />
        Export Advisory Dossier
      </Button>
      <ExportDossierModal open={open} onOpenChange={setOpen} />
    </>
  );
}
