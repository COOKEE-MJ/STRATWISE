import { Star, Users } from "lucide-react";
import { useState } from "react";

import { InfoButton } from "@/components/InfoButton";
import { Checkbox } from "@/components/ui/checkbox";
import { DASHBOARD_COPY } from "@/i18n/dashboard-data";
import { INFO_POPOVERS } from "@/i18n/info-popovers";
import { useLanguage } from "@/i18n/LanguageContext";
import { ROADMAP, type RoadmapPhase } from "@/lib/workspace-data";
import { cn } from "@/lib/utils";

export function RoadmapCard({
  roadmapDone,
  onToggleTask,
}: {
  roadmapDone: Record<string, boolean>;
  onToggleTask: (key: string) => void;
}) {
  const { lang } = useLanguage();
  const dc = DASHBOARD_COPY[lang];
  const ip = INFO_POPOVERS[lang];
  const [activeId, setActiveId] = useState<RoadmapPhase["id"]>("d30");
  const activePhase = ROADMAP.find((phase) => phase.id === activeId) ?? ROADMAP[0]!;
  const isEn = lang === "en";
  const phaseCopy = dc.phases[activePhase.id];
  const planTitle = isEn ? activePhase.planTitle : phaseCopy.planTitle;
  const phaseSubtitle = isEn ? activePhase.subtitle : phaseCopy.subtitle;
  const phaseNextMilestone = isEn ? activePhase.nextMilestone : phaseCopy.nextMilestone;
  const completedCount = activePhase.tasks.filter(
    (_, idx) => roadmapDone[`${activePhase.id}-${idx}`] === true,
  ).length;
  const totalCount = activePhase.tasks.length;
  const completionPct = totalCount > 0 ? Math.floor((completedCount / totalCount) * 100) : 0;

  return (
    <section
      className="overflow-hidden rounded-xl border bg-card shadow-card"
      data-testid="roadmap-card"
    >
      <div className="flex flex-col gap-5 border-b px-5 py-5 lg:flex-row lg:items-start lg:justify-between sm:px-6">
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <h2 className="text-xl font-bold tracking-tight text-foreground">{planTitle}</h2>
              {activePhase.id === "d30" ? (
                <InfoButton label={planTitle} title={planTitle}>
                  {phaseSubtitle}
                </InfoButton>
              ) : null}
            </div>
            {activePhase.recommended && (
              <span
                className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#B45309]"
                data-testid="ai-recommended-badge"
              >
                <Star className="size-3 fill-current" aria-hidden="true" />
                {dc.aiRecommended}
              </span>
            )}
            <span className="inline-flex items-center rounded-full bg-[#D1FAE5] px-2.5 py-0.5 text-xs font-medium text-[#065F46]">
              {dc.activeHorizon}
            </span>
          </div>

          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm leading-relaxed text-[#57534E]">
            <Users className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span>{phaseSubtitle}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-foreground tabular-nums">
              {dc.progressText(completedCount, totalCount, completionPct)}
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {activePhase.tags.map((tag) => (
              <span
                key={tag.label}
                className="inline-flex items-center gap-1 rounded-md border bg-background px-2.5 py-1 text-xs font-medium text-foreground tabular-nums"
              >
                <span>
                  <span className="text-muted-foreground">
                    {dc.tagLabels[tag.label] ?? tag.label}:&nbsp;
                  </span>
                  {phaseCopy.tagValues[tag.label] ?? tag.value}
                </span>
                {tag.label === "Estimated Impact" ? (
                  <InfoButton label={ip.roadmapImpact.title} title={ip.roadmapImpact.title}>
                    {ip.roadmapImpact.body}
                  </InfoButton>
                ) : null}
              </span>
            ))}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Implementation roadmap horizon"
          className="inline-flex w-fit shrink-0 items-center rounded-lg border bg-card p-1"
        >
          {ROADMAP.map((phase) => {
            const isActive = phase.id === activePhase.id;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(phase.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                  isActive
                    ? "bg-[#1C1917] text-white shadow-xs"
                    : "text-[#78716C] hover:bg-secondary/70 hover:text-foreground",
                )}
              >
                {isActive && (
                  <span
                    className="size-1.5 shrink-0 rounded-full bg-[#10B981]"
                    aria-hidden="true"
                  />
                )}
                {dc.phases[phase.id].tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="divide-y" role="list">
        {activePhase.tasks.map((task, idx) => {
          const key = `${activePhase.id}-${idx}`;
          const checked = roadmapDone[key] === true;
          const taskCopy = isEn ? task : (phaseCopy.tasks[idx] ?? task);
          const badge = checked
            ? { label: dc.completedStatus, className: "bg-[#D1FAE5] text-[#065F46]" }
            : task.pendingStatus === "action-required"
              ? { label: dc.actionRequiredStatus, className: "bg-[#FFEDD5] text-[#B45309]" }
              : { label: dc.upcomingStatus, className: "bg-[#F3F4F6] text-[#4B5563]" };

          return (
            <li
              key={key}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6"
              data-testid="roadmap-task-row"
            >
              <div className="flex min-w-0 flex-1 items-start gap-3.5">
                <Checkbox
                  id={key}
                  checked={checked}
                  onCheckedChange={() => onToggleTask(key)}
                  className="mt-0.5 size-5 rounded-md border-border data-[state=checked]:border-[#10B981] data-[state=checked]:bg-[#10B981] data-[state=checked]:text-white"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <label
                      htmlFor={key}
                      className="cursor-pointer text-sm font-semibold text-[#1C1917]"
                    >
                      {taskCopy.title}
                    </label>
                    {task.title.toLowerCase().includes("supplier payment terms") ? (
                      <InfoButton
                        label="About auditing supplier payment terms"
                        title={taskCopy.title}
                      >
                        {taskCopy.instruction}
                      </InfoButton>
                    ) : null}
                  </div>
                  <p className="mt-1 text-sm text-[#57534E]">
                    <span className="font-semibold text-[#1C1917]">{dc.whatToDo}</span>{" "}
                    {taskCopy.instruction}
                  </p>
                </div>
              </div>

              <span
                className={cn(
                  "inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1 text-xs font-medium sm:self-center",
                  badge.className,
                )}
              >
                {badge.label}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col gap-2 border-t bg-background/60 px-5 py-3.5 text-xs text-[#57534E] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          <span className="font-semibold text-[#1C1917]">{dc.nextMilestoneLabel}</span>{" "}
          {phaseNextMilestone}
        </p>
        <p
          className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#1C1917]"
          data-testid="roadmap-progress"
        >
          <span className="size-2 shrink-0 rounded-full bg-[#10B981]" aria-hidden="true" />
          {dc.progressText(completedCount, totalCount, completionPct)}
        </p>
      </div>
    </section>
  );
}
