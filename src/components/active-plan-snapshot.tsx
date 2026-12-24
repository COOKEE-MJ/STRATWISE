import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { InfoButton } from "@/components/InfoButton";
import { Button } from "@/components/ui/button";
import { DASHBOARD_COPY } from "@/i18n/dashboard-data";
import { INFO_POPOVERS } from "@/i18n/info-popovers";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAppState } from "@/lib/app-state";
import { ROADMAP } from "@/lib/workspace-data";

export function ActivePlanSnapshot() {
  const { lang, t } = useLanguage();
  const { activeRoadmapId, roadmapDone } = useAppState();
  const phase = ROADMAP.find((item) => item.id === activeRoadmapId) ?? ROADMAP[0]!;
  const phaseCopy = DASHBOARD_COPY[lang].phases[phase.id];
  const planInfo = INFO_POPOVERS[lang].roadmapImpact;
  const completed = phase.tasks.filter((_, index) => roadmapDone[`${phase.id}-${index}`]).length;
  const total = phase.tasks.length;
  const progress = total ? Math.round((completed / total) * 100) : 0;
  const impact = phaseCopy.tagValues["Estimated Impact"] ?? "";

  return (
    <section
      className="rounded-xl border border-[#E5E2DC] bg-white p-4 shadow-sm sm:p-5"
      data-testid="active-plan-snapshot"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm font-semibold text-[#57534E]">{t("plan.activeSnapshot")}</h2>
              <InfoButton label={planInfo.title} title={planInfo.title}>
                {planInfo.body}
              </InfoButton>
            </div>
            <span className="text-xs tabular-nums text-[#78716C]">
              {t("plan.stepsDone", { done: completed, total })}
            </span>
          </div>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#1C1917]">
            {phaseCopy.planTitle}
          </h3>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
            <span className="text-xs text-[#78716C]">{t("plan.estimatedImpact")}</span>
            <span className="font-semibold text-[#1C1917]">{impact}</span>
          </div>
          <div
            className="mt-3 h-2 max-w-xl overflow-hidden rounded-full bg-[#E7E5E4]"
            role="progressbar"
            aria-label={t("plan.stepsDone", { done: completed, total })}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={completed}
          >
            <div
              className="h-full rounded-full bg-[#15803D] transition-[width]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <Button asChild size="sm" variant="cta" className="shrink-0">
          <Link to="/chat">
            {t("plan.openWorkspace")}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
