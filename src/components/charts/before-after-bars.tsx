import { InfoButton } from "@/components/InfoButton";
import { DASHBOARD_COPY } from "@/i18n/dashboard-data";
import { INFO_POPOVERS } from "@/i18n/info-popovers";
import { useLanguage } from "@/i18n/LanguageContext";
import type { ImpactRow } from "@/lib/workspace-data";

const SERIES = [
  { key: "baseline", label: "Baseline", color: "#B45309" },
  { key: "actual", label: "Actual", color: "#D97706" },
  { key: "target", label: "Target", color: "#059669" },
] as const;

function formatMetricValue(row: ImpactRow, value: number): string {
  const needsDecimal =
    row.unit === "x" || !Number.isInteger(row.baseline) || !Number.isInteger(row.actual);
  const formatted = needsDecimal ? value.toFixed(1) : String(value);
  return `${formatted}${row.unit}`;
}

export function BeforeAfterBars({
  rows,
  showActual = true,
}: {
  rows: ImpactRow[];
  showActual?: boolean;
}) {
  const { lang } = useLanguage();
  const dc = DASHBOARD_COPY[lang];
  const ip = INFO_POPOVERS[lang];
  const metricInfoMap: Record<string, { title: string; body: string }> = {
    "Repeat Purchase Rate": ip.metricRepeat,
    "Inventory Turnover": ip.metricTurnover,
  };
  const seriesLabels: Record<(typeof SERIES)[number]["key"], string> = {
    baseline: dc.baseline,
    actual: dc.actual,
    target: dc.target,
  };
  const visibleSeries = showActual ? SERIES : SERIES.filter((s) => s.key !== "actual");

  return (
    <div className="space-y-5" data-testid="kpi-impact-charts">
      <div className="flex flex-wrap items-center justify-end gap-4 text-xs text-muted-foreground">
        {visibleSeries.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5">
            <span
              className="size-2.5 shrink-0 rounded-xs"
              style={{ backgroundColor: s.color }}
              aria-hidden="true"
            />
            {seriesLabels[s.key]}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {rows.map((row) => {
          const maxVal = Math.max(row.baseline, row.actual, row.target);
          const scale = maxVal * 1.18;
          const localizedMetric = dc.metrics[row.metric] ?? row.metric;

          return (
            <div key={row.metric} className="flex min-w-0 flex-col">
              <h3 className="mb-3 flex items-center justify-center gap-1.5 text-center text-sm font-semibold text-foreground">
                <span>{localizedMetric}</span>
                {metricInfoMap[row.metric] ? (
                  <InfoButton
                    label={metricInfoMap[row.metric]!.title}
                    title={metricInfoMap[row.metric]!.title}
                  >
                    {metricInfoMap[row.metric]!.body}
                  </InfoButton>
                ) : null}
              </h3>

              <div className="relative h-44 px-2 pt-6">
                {/* Subtle horizontal gridlines */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-6 bottom-0 flex flex-col justify-between"
                  aria-hidden="true"
                >
                  {[0, 1, 2, 3].map((line) => (
                    <div
                      key={line}
                      className={
                        line === 3 ? "border-b border-border" : "border-b border-border/50"
                      }
                    />
                  ))}
                </div>

                {/* Vertical grouped bars */}
                <div className="relative z-10 flex h-full items-end justify-center gap-3.5 sm:gap-4">
                  {visibleSeries.map((s) => {
                    const value = row[s.key];
                    const heightPct = Math.max(12, Math.round((value / scale) * 100));
                    return (
                      <div
                        key={s.key}
                        className="flex h-full w-10 flex-col items-center justify-end sm:w-11"
                      >
                        <span className="mb-1 text-xs font-semibold text-foreground tabular-nums">
                          {formatMetricValue(row, value)}
                        </span>
                        <div
                          className="w-full rounded-t-sm transition-all"
                          style={{ height: `${heightPct}%`, backgroundColor: s.color }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-2 flex justify-center gap-3.5 px-2 sm:gap-4">
                {visibleSeries.map((s) => (
                  <span
                    key={s.key}
                    className="w-10 text-center text-xs text-muted-foreground sm:w-11"
                  >
                    {seriesLabels[s.key]}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
