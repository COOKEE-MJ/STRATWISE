import { useLanguage } from "@/i18n/LanguageContext";
import { UPLOAD_COPY } from "@/i18n/upload-data";
import { qualityBreakdown } from "@/lib/workspace-data";

export function QualityBar({
  quality,
}: {
  quality: { totalRows: number; missingRows: number; duplicateRows: number };
}) {
  const { lang } = useLanguage();
  const copy = UPLOAD_COPY[lang];
  const q = qualityBreakdown(quality);
  const numberFormat = new Intl.NumberFormat(lang);
  const segments = [
    { label: copy.qualityValidRows, count: q.valid, pct: q.validPct, className: "bg-positive" },
    {
      label: copy.qualityMissingValues,
      count: q.missing,
      pct: q.missingPct,
      className: "bg-warning",
    },
    {
      label: copy.qualityDuplicates,
      count: q.duplicate,
      pct: q.duplicatePct,
      className: "bg-risk",
    },
  ];

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">
          {copy.qualityFileName} · {numberFormat.format(q.total)} {copy.qualityRowsUnit}
        </span>
        <span className="text-muted-foreground">
          {q.validPct}% {copy.qualityUsable}
        </span>
      </div>
      <div
        className="flex h-3 gap-0.5 overflow-hidden rounded-full"
        role="img"
        aria-label={copy.qualityChartAria(q.valid, q.missing, q.duplicate, q.total)}
      >
        {segments.map((segment) => (
          <div
            key={segment.label}
            className={`h-full min-w-2 ${segment.className}`}
            style={{ flexGrow: Math.max(segment.count, 0.0001), flexBasis: 0 }}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-1.5">
            <span className={`size-2 rounded-full ${segment.className}`} />
            {segment.label}
            <span className="font-semibold text-foreground">
              {numberFormat.format(segment.count)}
            </span>
            <span>({segment.pct}%)</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
