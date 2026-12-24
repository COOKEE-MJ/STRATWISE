import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileSearch,
  ListChecks,
  ShieldCheck,
  TrendingUp,
  Upload,
} from "lucide-react";
import { useState } from "react";

import { LANDING_COPY } from "@/i18n/landing-data";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

type JourneyStep = {
  id: number;
  number: string;
  title: string;
  desc: string;
  actionTitle: string;
  actionHint: string;
  Icon: typeof Upload;
  isInteractive?: boolean;
};

const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 1,
    number: "01",
    title: "Understand Business",
    desc: "Define your company profile, core objectives, and operating constraints through a guided conversational intake.",
    actionTitle: "Conversational profile & goal intake",
    actionHint: "Capture industry, stage, location, and your top strategic focus area.",
    Icon: Briefcase,
  },
  {
    id: 2,
    number: "02",
    title: "Collect Data",
    desc: "Gather localized offline and online operational and financial information to build your strategy foundation. Submit sales ledgers, expenses, and inventory records for review.",
    actionTitle: "Upload business data & records",
    actionHint: "Preview only - uploads are handled inside the workspace",
    Icon: Upload,
    isInteractive: true,
  },
  {
    id: 3,
    number: "03",
    title: "Check Quality",
    desc: "Check for missing, outdated, or conflicting records, ask targeted follow-up questions, and label assumptions clearly instead of guessing.",
    actionTitle: "Data quality & assumption check",
    actionHint:
      "Flag missing, outdated, or conflicting entries and confirm assumptions before modeling.",
    Icon: ShieldCheck,
  },
  {
    id: 4,
    number: "04",
    title: "Research Market",
    desc: "Compile competitive benchmarks, industry trends, and target market insights.",
    actionTitle: "Synthesize market benchmarks",
    actionHint: "Pair local demand signals and competitor trends directly with your numbers.",
    Icon: FileSearch,
  },
  {
    id: 5,
    number: "05",
    title: "Diagnose Problem",
    desc: "Assess root causes, performance bottlenecks, and SWOT factors.",
    actionTitle: "Run root-cause & SWOT diagnosis",
    actionHint: "Pinpoint margin leaks, slow-moving categories, and core growth strengths.",
    Icon: Compass,
  },
  {
    id: 6,
    number: "06",
    title: "Forecast Outcomes",
    desc: "Simulate cash-flow, sales trends, and 90-day scenario projections.",
    actionTitle: "Model 90-day scenarios",
    actionHint: "Compare upside, expected, and downside projections before committing capital.",
    Icon: TrendingUp,
  },
  {
    id: 7,
    number: "07",
    title: "Compare & Recommend",
    desc: "Evaluate strategic alternatives, risk profiles, and expected returns.",
    actionTitle: "Review ranked strategic options",
    actionHint: "Weigh impact, cost, effort, and risk side by side with human approval controls.",
    Icon: BarChart3,
  },
  {
    id: 8,
    number: "08",
    title: "Act, Measure & Improve",
    desc: "Track KPIs before and after execution, review 30/60/90-day milestones, and re-evaluate recommendations whenever actual results miss targets.",
    actionTitle: "Execute, measure & iterate",
    actionHint:
      "Compare pre- and post-action KPIs across 30/60/90-day milestones and recalibrate plans.",
    Icon: ListChecks,
  },
];

export function ConsultationJourney() {
  const { lang, t } = useLanguage();
  const jc = LANDING_COPY[lang].journey;
  const [activeStep, setActiveStep] = useState(1);
  const localizedSteps = JOURNEY_STEPS.map((s, idx) => ({
    ...s,
    ...jc.steps[idx]!,
  }));
  const current = localizedSteps[activeStep - 1] ?? localizedSteps[0]!;
  const prevStep = activeStep > 1 ? localizedSteps[activeStep - 2] : undefined;
  const nextStep = activeStep < localizedSteps.length ? localizedSteps[activeStep] : undefined;
  const ActionIcon = current.Icon;

  return (
    <section id="journey" className="scroll-mt-16 border-y bg-background">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <h2 className="font-heading text-2xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#1C1917] uppercase sm:text-3xl">
            {jc.heading}
          </h2>
          <p className="mt-2 text-base text-[#57534E]">{jc.subtitle}</p>
        </div>

        {/* Compact horizontal progress tracker */}
        <ol
          aria-label="Consultation journey steps"
          className="mt-8 flex flex-wrap items-center justify-center gap-y-2"
        >
          {localizedSteps.map((step, idx) => {
            const isCompleted = step.id < activeStep;
            const isActive = step.id === activeStep;
            return (
              <li key={step.id} className="flex items-center">
                {idx > 0 && (
                  <span
                    className="hidden h-px w-4 shrink-0 bg-[#E5E2DC] sm:inline-block"
                    aria-hidden="true"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setActiveStep(step.id)}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Step ${step.number}: ${step.title}`}
                  data-testid="journey-step-pill"
                  data-state={isActive ? "active" : isCompleted ? "completed" : "upcoming"}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    isCompleted && "bg-[#D1FAE5] font-medium text-[#15803D] hover:bg-[#bbf7d0]",
                    isActive &&
                      "border border-[#F59E0B] bg-[#FEF3C7] px-3.5 text-sm font-semibold text-[#B45309] shadow-xs",
                    !isCompleted &&
                      !isActive &&
                      "border border-transparent bg-[#F5F5F4] font-medium text-[#57534E] hover:border-[#E5E2DC] hover:text-[#1C1917]",
                  )}
                >
                  {isCompleted && <Check className="size-3 shrink-0" aria-hidden="true" />}
                  {isActive && (
                    <span
                      className="size-1.5 shrink-0 rounded-full bg-[#B45309]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{isActive ? `${step.number}. ${step.title}` : step.number}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Centered single-active-step card */}
        <article
          className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-xl border border-[#E5E2DC] bg-white shadow-card"
          data-testid="journey-active-card"
        >
          {/* Card top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2DC] px-6 py-4">
            <span className="inline-flex items-center rounded bg-[#FEF3C7] px-2.5 py-1 text-xs font-semibold tracking-wide text-[#B45309]">
              {jc.stepBadge(activeStep, localizedSteps.length)}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!prevStep}
                onClick={() => prevStep && setActiveStep(prevStep.id)}
                className="inline-flex items-center gap-1 rounded-md border border-[#E5E2DC] bg-white px-3 py-1.5 text-sm font-medium text-[#57534E] transition-colors hover:bg-[#FAF9F6] hover:text-[#1C1917] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
                {jc.previous}
              </button>
              <button
                type="button"
                disabled={!nextStep}
                onClick={() => nextStep && setActiveStep(nextStep.id)}
                className="inline-flex items-center gap-1 rounded-md border border-[#E5E2DC] bg-white px-3 py-1.5 text-sm font-medium text-[#57534E] transition-colors hover:bg-[#FAF9F6] hover:text-[#1C1917] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {jc.next}
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Card body */}
          <div className="p-6">
            <h3 className="font-heading mb-2 text-2xl leading-[1.2] font-semibold tracking-[-0.015em] text-[#1C1917]">
              {current.number}. {current.title}
            </h3>
            <p className="text-base leading-relaxed text-[#44403C]">{current.desc}</p>

            {current.isInteractive ? (
              <div
                data-testid="journey-dropzone"
                className="pointer-events-none mt-6 flex select-none flex-col items-center justify-center rounded-lg border border-dashed border-[#D6D3CD] bg-[#FAF9F6] p-6 text-center"
              >
                <span className="mb-2.5 flex size-10 items-center justify-center rounded-full bg-white text-[#57534E] shadow-xs ring-1 ring-[#E5E2DC]">
                  <Upload className="size-4" aria-hidden="true" />
                </span>
                <span className="text-base font-semibold text-[#1C1917]">
                  {current.actionTitle}
                </span>
                <span className="mt-1 text-sm text-[#57534E]">{current.actionHint}</span>
              </div>
            ) : (
              <div
                data-testid="journey-action-preview"
                className="mt-6 flex items-center gap-4 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#B45309]">
                  <ActionIcon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-base font-semibold text-[#1C1917]">
                    {current.actionTitle}
                  </div>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#57534E]">
                    {current.actionHint}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Card footer */}
          <div className="flex flex-col gap-3 border-t border-[#E5E2DC] bg-[#FAF9F6]/60 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-[#57534E]">
              {nextStep ? (
                <>
                  {jc.nextLabel}: {nextStep.number}. {nextStep.title}
                </>
              ) : (
                <>{jc.finalStep}</>
              )}
              {prevStep && (
                <>
                  {" "}
                  · {jc.previousLabel}: {prevStep.number}. {prevStep.title}
                </>
              )}
            </p>

            {nextStep ? (
              <button
                type="button"
                onClick={() => setActiveStep(nextStep.id)}
                className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg bg-[#B45309] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#92400E]"
              >
                {jc.nextStepPrefix} {nextStep.title}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            ) : (
              <Link
                to="/register"
                className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg bg-[#B45309] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#92400E]"
              >
                {t("landing.registerBusiness")}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
