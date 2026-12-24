import { Copy, Download } from "lucide-react";
import { useMemo } from "react";
import { toast } from "sonner";

import { InfoButton } from "@/components/InfoButton";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DASHBOARD_COPY } from "@/i18n/dashboard-data";
import { INFO_POPOVERS } from "@/i18n/info-popovers";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAppState } from "@/lib/app-state";
import { getDayRangeForTask, isStandardHorizon } from "@/lib/plan-horizon";
import { cn } from "@/lib/utils";
import { ROADMAP, type RoadmapPhaseId } from "@/lib/workspace-data";
import { exportRoadmapPlanPdf, type RoadmapPlanPrintPayload } from "@/utils/exportRoadmapPlan";

type WorkspacePlanCardProps = {
  phaseId?: RoadmapPhaseId;
  customDays?: number;
  showTabs?: boolean;
};

export function WorkspacePlanCard({
  phaseId,
  customDays,
  showTabs = true,
}: WorkspacePlanCardProps) {
  const { lang, t } = useLanguage();
  const copy = DASHBOARD_COPY[lang];
  const planInfo = INFO_POPOVERS[lang].planCard;
  const { activeRoadmapId, setActiveRoadmapId, roadmapDone, toggleRoadmap } = useAppState();

  const resolvedPhaseId = phaseId ?? activeRoadmapId;
  const phase = ROADMAP.find((item) => item.id === resolvedPhaseId) ?? ROADMAP[0]!;
  const phaseCopy = copy.phases[phase.id];
  const impact = phaseCopy.tagValues["Estimated Impact"] ?? "";

  const isCustom = typeof customDays === "number" && !isStandardHorizon(customDays);
  const effectiveDays =
    typeof customDays === "number" && customDays > 0
      ? customDays
      : phase.id === "d30"
        ? 30
        : phase.id === "d60"
          ? 60
          : 90;

  const planTitle = isCustom
    ? t("plan.customTitle", { days: new Intl.NumberFormat(lang).format(effectiveDays) })
    : phaseCopy.planTitle;

  const horizonLabel =
    typeof customDays === "number" && customDays > 0
      ? t("plan.badgeDays", { days: new Intl.NumberFormat(lang).format(effectiveDays) })
      : (phaseCopy.tagValues["Horizon"] ?? "");
  const badge = `0${phase.id === "d30" ? "1" : phase.id === "d60" ? "2" : "3"} · ${horizonLabel.toUpperCase()}`;

  const rows = useMemo(
    () =>
      phase.tasks.map((task, index) => {
        const range =
          typeof customDays === "number" && customDays > 0
            ? getDayRangeForTask(index, phase.tasks.length, effectiveDays)
            : {
                start:
                  (phase.id === "d30" ? 1 : phase.id === "d60" ? 31 : 61) +
                  Math.floor((index * 30) / phase.tasks.length),
                end:
                  (phase.id === "d30" ? 1 : phase.id === "d60" ? 31 : 61) +
                  Math.floor(((index + 1) * 30) / phase.tasks.length) -
                  1,
              };
        const taskCopy = phaseCopy.tasks[index] ?? task;
        return {
          key: `${phase.id}-${index}`,
          phase: t("plan.phaseRow", {
            start: new Intl.NumberFormat(lang).format(range.start),
            end: new Intl.NumberFormat(lang).format(range.end),
            phase: new Intl.NumberFormat(lang).format(index + 1),
          }),
          title: taskCopy.title,
          instruction: taskCopy.instruction,
          why: t("plan.whyDetail"),
          outcome: impact ? impact : t("plan.impactContribution", { impact: "-" }),
          owner: t("plan.ownerEffortValue"),
          completed: roadmapDone[`${phase.id}-${index}`] === true,
        };
      }),
    [customDays, effectiveDays, impact, lang, phase, phaseCopy.tasks, roadmapDone, t],
  );

  const summary = [
    { label: t("plan.estimatedImpact"), value: impact },
    { label: t("plan.priorityFocus"), value: phaseCopy.summaryFocus },
    { label: t("plan.keyMetric"), value: phaseCopy.summaryKeyMetric },
  ];
  const columnLabels = {
    phase: t("plan.phaseTiming"),
    action: t("plan.action"),
    why: t("plan.why"),
    outcome: t("plan.outcome"),
    owner: t("plan.ownerEffort"),
  };

  const makePrintPayload = (): RoadmapPlanPrintPayload => ({
    lang,
    title: planTitle,
    badge,
    summary,
    columns: columnLabels,
    assumptions: t("plan.assumptions"),
    tasks: rows.map((row) => ({
      phase: row.phase,
      title: row.title,
      instruction: row.instruction,
      why: row.why,
      outcome: row.outcome,
      owner: row.owner,
      completed: row.completed,
    })),
  });

  const copyPlan = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard access is unavailable");
      }
      const contents = [
        planTitle,
        badge,
        ...summary.map(({ label, value }) => `${label}: ${value}`),
        "",
        Object.values(columnLabels).join(" | "),
        ...rows.map(
          (row) =>
            `${row.completed ? "[x]" : "[ ]"} ${row.phase} | ${row.title}: ${row.instruction} | ${row.why} | ${row.outcome} | ${row.owner}`,
        ),
        "",
        t("plan.assumptions"),
      ].join("\n");
      await navigator.clipboard.writeText(contents);
      toast.success(t("plan.copySuccess"));
    } catch {
      toast.error(t("plan.copyError"));
    }
  };

  const downloadPlan = () => {
    if (!exportRoadmapPlanPdf(makePrintPayload())) {
      toast.error(t("plan.pdfError"));
    }
  };

  return (
    <section
      id={showTabs ? "active-plan" : undefined}
      className="min-w-0 flex-1 space-y-3"
      aria-label={planTitle}
      data-testid="workspace-plan"
    >
      {showTabs && (
        <div role="tablist" aria-label={t("plan.activeSnapshot")} className="flex flex-wrap gap-2">
          {ROADMAP.map((item, index) => {
            const selected = item.id === phase.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="active-roadmap-panel"
                onClick={() => setActiveRoadmapId(item.id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  selected
                    ? "border-[#1C1917] bg-[#1C1917] text-white"
                    : "border-[#E5E2DC] bg-white text-[#57534E] hover:border-[#B45309]/50",
                )}
                data-testid={`plan-tab-${item.id}`}
              >
                {copy.phases[item.id].tabLabel}
                <span className="sr-only">{` ${index + 1}`}</span>
              </button>
            );
          })}
        </div>
      )}

      <article
        id={showTabs ? "active-roadmap-panel" : undefined}
        role={showTabs ? "tabpanel" : undefined}
        className="overflow-hidden rounded-xl border border-[#E5E2DC] bg-white shadow-sm"
        data-testid="workspace-plan-card"
      >
        <header className="flex flex-col gap-3 border-b border-[#E5E2DC] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold tracking-tight text-[#1C1917] sm:text-xl">
              {planTitle}
            </h2>
            <InfoButton label={planInfo.title} title={planInfo.title}>
              {planInfo.body}
            </InfoButton>
            <span className="rounded-full border border-[#B45309]/30 bg-[#FEF3C7] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#92400E]">
              {badge}
            </span>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={copyPlan}>
              <Copy aria-hidden="true" />
              {t("plan.copy")}
            </Button>
            <Button type="button" variant="cta" size="sm" onClick={downloadPlan}>
              <Download aria-hidden="true" />
              {t("plan.downloadPdf")}
            </Button>
          </div>
        </header>

        <div className="grid gap-px border-b border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-3">
          {summary.map((item) => (
            <div key={item.label} className="min-w-0 bg-[#FAF9F6] px-4 py-3 sm:px-5">
              <p className="text-xs font-medium text-[#78716C]">{item.label}</p>
              <p className="mt-1 break-words text-sm font-semibold text-[#1C1917]">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="p-3 sm:p-5">
          <table className="block w-full text-left text-sm md:table md:table-fixed">
            <thead className="hidden bg-[#F6F5F2] text-xs text-[#57534E] md:table-header-group">
              <tr>
                <th className="w-[18%] border border-[#E5E2DC] px-3 py-2.5 font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true">[ ]</span>
                    {columnLabels.phase}
                  </span>
                </th>
                <th className="w-[29%] border border-[#E5E2DC] px-3 py-2.5 font-semibold">
                  {columnLabels.action}
                </th>
                <th className="w-[19%] border border-[#E5E2DC] px-3 py-2.5 font-semibold">
                  {columnLabels.why}
                </th>
                <th className="w-[18%] border border-[#E5E2DC] px-3 py-2.5 font-semibold">
                  {columnLabels.outcome}
                </th>
                <th className="w-[16%] border border-[#E5E2DC] px-3 py-2.5 font-semibold">
                  {columnLabels.owner}
                </th>
              </tr>
            </thead>
            <tbody className="block divide-y divide-[#E5E2DC] md:table-row-group md:divide-y-0">
              {rows.map((row) => {
                const checkboxId = `${showTabs ? "tab" : `msg-${effectiveDays}`}-${row.key}`;
                return (
                  <tr
                    key={row.key}
                    className="block py-2 first:pt-0 last:pb-0 md:table-row md:py-0"
                    data-testid="plan-task-row"
                  >
                    <td className="flex items-start gap-3 px-2 py-2 md:table-cell md:border md:border-[#E5E2DC] md:px-3 md:py-3">
                      <span className="w-28 shrink-0 pt-0.5 text-xs font-medium text-[#78716C] md:hidden">
                        {columnLabels.phase}
                      </span>
                      <span className="flex min-w-0 items-start gap-2">
                        <Checkbox
                          id={checkboxId}
                          checked={row.completed}
                          onCheckedChange={() => toggleRoadmap(row.key)}
                          aria-label={row.title}
                          className="mt-0.5 size-4 rounded-sm border-[#A8A29E] data-[state=checked]:border-[#15803D] data-[state=checked]:bg-[#15803D] data-[state=checked]:text-white"
                        />
                        <label
                          htmlFor={checkboxId}
                          className={cn(
                            "cursor-pointer text-xs leading-relaxed font-medium text-[#44403C]",
                            row.completed && "text-[#15803D]",
                          )}
                        >
                          {row.phase}
                        </label>
                      </span>
                    </td>
                    <td className="flex items-start gap-3 px-2 py-2 md:table-cell md:border md:border-[#E5E2DC] md:px-3 md:py-3">
                      <span className="w-28 shrink-0 pt-0.5 text-xs font-medium text-[#78716C] md:hidden">
                        {columnLabels.action}
                      </span>
                      <span className="min-w-0">
                        <span className="block leading-snug font-semibold text-[#1C1917]">
                          {row.title}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-[#57534E]">
                          {row.instruction}
                        </span>
                      </span>
                    </td>
                    <td className="flex items-start gap-3 px-2 py-2 md:table-cell md:border md:border-[#E5E2DC] md:px-3 md:py-3">
                      <span className="w-28 shrink-0 pt-0.5 text-xs font-medium text-[#78716C] md:hidden">
                        {columnLabels.why}
                      </span>
                      <span className="min-w-0 text-xs leading-relaxed text-[#57534E]">
                        {row.why}
                      </span>
                    </td>
                    <td className="flex items-start gap-3 px-2 py-2 align-top md:table-cell md:border md:border-[#E5E2DC] md:px-3 md:py-3">
                      <span className="w-28 shrink-0 pt-0.5 text-xs font-medium text-[#78716C] md:hidden">
                        {columnLabels.outcome}
                      </span>
                      <span className="inline-block max-w-full rounded-md bg-[#FEF3C7] px-2.5 py-1 text-xs leading-snug font-semibold break-words text-[#92400E]">
                        {row.outcome}
                      </span>
                    </td>
                    <td className="flex items-start gap-3 px-2 py-2 md:table-cell md:border md:border-[#E5E2DC] md:px-3 md:py-3">
                      <span className="w-28 shrink-0 pt-0.5 text-xs font-medium text-[#78716C] md:hidden">
                        {columnLabels.owner}
                      </span>
                      <span className="min-w-0 text-xs leading-relaxed text-[#44403C]">
                        {row.owner}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <footer className="border-t border-[#E5E2DC] bg-[#FAF9F6] px-4 py-3 text-xs leading-relaxed text-[#78716C] sm:px-5">
          {t("plan.assumptions")}
        </footer>
      </article>
    </section>
  );
}
