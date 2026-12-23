import { qualityBreakdown } from "@/lib/workspace-data";

export function QualityBar({
  quality,
}: {
  quality: { totalRows: number; missingRows: number; duplicateRows: number };
}) {
  const q = qualityBreakdown(quality);
  const segments = [
    { label: "Valid rows", count: q.valid, pct: q.validPct, className: "bg-positive" },
    { label: "Missing values", count: q.missing, pct: q.missingPct, className: "bg-warning" },
    { label: "Duplicates", count: q.duplicate, pct: q.duplicatePct, className: "bg-risk" },
  ];
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">sales_2026.csv · {q.total.toLocaleString("en-IN")} rows</span>
        <span className="text-muted-foreground">{q.validPct}% usable</span>
      </div>
      <div
        className="flex h-3 gap-0.5 overflow-hidden rounded-full"
        role="img"
        aria-label={`${q.valid} valid rows, ${q.missing} rows with missing values, ${q.duplicate} duplicate rows out of ${q.total}`}
      >
        {segments.map((s) => (
          <div
            key={s.label}
            className={`h-full min-w-2 ${s.className}`}
            style={{ flexGrow: Math.max(s.count, 0.0001), flexBasis: 0 }}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-1.5">
            <span className={`size-2 rounded-full ${s.className}`} />
            {s.label}
            <span className="font-semibold text-foreground">{s.count.toLocaleString("en-IN")}</span>
            <span>({s.pct}%)</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
