import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  ChartColumn,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  ShieldCheck,
  TrendingUp,
  TriangleAlert,
  Wallet,
} from "lucide-react";

import { InfoButton } from "@/components/InfoButton";
import { PageHeader } from "@/components/page-header";
import { Pill, SampleDataPill } from "@/components/pill";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/lib/app-state";
import { parseInrNumber } from "@/lib/manual-intake";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/agents")({
  head: () => ({
    meta: [
      { title: "Input Audit - Stratwise" },
      {
        name: "description",
        content:
          "Plain-language checks on your submitted numbers before recommendations are shown.",
      },
      { property: "og:title", content: "Input Audit - Stratwise" },
      {
        property: "og:description",
        content:
          "Plain-language checks on your submitted numbers before recommendations are shown.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: InputAuditPage,
});

type AuditCard = {
  id: string;
  title: string;
  Icon: typeof ClipboardCheck;
  status: "Checked" | "Needs attention";
  summary: string;
  impact: string;
  info?: string;
};

function InputAuditPage() {
  const {
    hasIntakeData,
    intakeSource,
    missingFields,
    completeness,
    manualIntake,
    uploadedFileCount,
    sampleLoaded,
    sampleIntakeLoaded,
    business,
  } = useAppState();

  const isSample = sampleLoaded || sampleIntakeLoaded || intakeSource === "sample";
  const missingKeys = new Set(missingFields.map((f) => f.key));
  const hasMissing = missingFields.length > 0;

  const monthlySales = parseInrNumber(manualIntake.monthlySales);
  const totalCosts =
    parseInrNumber(manualIntake.rentUtilities) +
    parseInrNumber(manualIntake.staffSalaries) +
    parseInrNumber(manualIntake.marketingAds) +
    parseInrNumber(manualIntake.inventoryPurchase);
  const marginProvided = manualIntake.grossMargin.trim().length > 0;
  const costsLookHigh = monthlySales > 0 && totalCosts > monthlySales;
  const stockProvided =
    manualIntake.estimatedStock.trim().length > 0 || manualIntake.slowMovingStock.trim().length > 0;
  const goalProvided = Boolean(
    manualIntake.currentGoal.trim() || manualIntake.topPriority.trim() || business.priority,
  );

  const readinessScore = !hasIntakeData
    ? 0
    : isSample || intakeSource === "file"
      ? 72
      : Math.max(20, Math.min(92, Math.round(completeness.pct * 0.9)));

  const readinessLabel =
    readinessScore >= 80 ? "High" : readinessScore >= 55 ? "Medium" : "Needs Input";

  const sourceLabel =
    intakeSource === "sample"
      ? "Sample Data"
      : intakeSource === "file"
        ? `${uploadedFileCount} uploaded ${uploadedFileCount === 1 ? "file" : "files"}`
        : intakeSource === "conversational"
          ? "Conversational Intake"
          : "Quick Manual Entry";

  const auditCards: AuditCard[] = [
    {
      id: "completeness",
      title: "Numbers & Completeness Check",
      Icon: ClipboardCheck,
      status: hasMissing ? "Needs attention" : "Checked",
      summary: hasMissing
        ? `${completeness.filled} of ${completeness.total} essential figures provided so far.`
        : `All ${completeness.total} essential business figures are ready for review.`,
      impact: hasMissing
        ? "Adding the missing figures reduces guesswork in your action plan."
        : "Solid starting baseline for comparing recommendations.",
    },
    {
      id: "market",
      title: "Market & Demand Context",
      Icon: Compass,
      status: manualIntake.businessType.trim() || isSample ? "Checked" : "Needs attention",
      summary: manualIntake.businessType.trim()
        ? `Using ${manualIntake.businessType.trim()} context to frame benchmarks.`
        : isSample
          ? "Using illustrative retail clothing context for preview benchmarks."
          : "Business type not entered yet; general SME benchmarks will be used.",
      impact: "Sector context keeps pricing and footfall advice relevant to your store.",
      info: "Industry benchmarks are contextual reference ranges and may vary by city and season.",
    },
    {
      id: "cost-margin",
      title: "Cost & Margin Review",
      Icon: ChartColumn,
      status:
        (missingKeys.has("grossMargin") || missingKeys.has("monthlySales") || costsLookHigh) &&
        !isSample &&
        intakeSource !== "file"
          ? "Needs attention"
          : "Checked",
      summary: costsLookHigh
        ? "Entered monthly expenses appear higher than monthly sales."
        : marginProvided || isSample || intakeSource === "file"
          ? "Sales, operating costs, and margin figures align for an initial check."
          : "Gross margin or sales figure is still blank.",
      impact: costsLookHigh
        ? "Double-check your monthly revenue and expense entries before acting."
        : "Helps spot where cash is leaking between sales and profit.",
    },
    {
      id: "forecast",
      title: "Forecast Assumptions",
      Icon: TrendingUp,
      status: hasMissing ? "Needs attention" : "Checked",
      summary: hasMissing
        ? "Missing values will use conservative estimates during forecasting."
        : "90-day scenarios are grounded in your provided baseline numbers.",
      impact: "Estimated figures are clearly labeled so you know what to verify.",
      info: "Forecasts always show best, expected, and downside ranges rather than one guaranteed outcome.",
    },
    {
      id: "priority",
      title: "Priority & Goal Alignment",
      Icon: ShieldCheck,
      status: goalProvided ? "Checked" : "Needs attention",
      summary: manualIntake.currentGoal.trim()
        ? `Recommendations are ranked for "${manualIntake.currentGoal.trim()}".`
        : `Using your setup priority (${business.priority}) to rank next steps.`,
      impact: "Keeps your top 30/60/90-day actions focused on one clear outcome.",
    },
    {
      id: "cash-safety",
      title: "Cash & Downside Safety Check",
      Icon: Wallet,
      status: stockProvided || isSample || intakeSource === "file" ? "Checked" : "Needs attention",
      summary:
        stockProvided || isSample || intakeSource === "file"
          ? "Stock value and cash commitments are included in risk guardrails."
          : "Add stock value and slow-moving inventory to sharpen cash protection.",
      impact: "Flags high-impact actions for your explicit approval before execution.",
      info: "Stratwise never executes spending, pricing, or ordering changes without your sign-off.",
    },
  ];

  return (
    <>
      <PageHeader
        title="Input Audit"
        subtitle="Plain-language checks on your submitted numbers before recommendations are shown"
      >
        {hasIntakeData ? (
          <>
            {isSample ? (
              <SampleDataPill />
            ) : hasMissing ? (
              <Pill tone="warning">Needs Attention - {completeness.pct}%</Pill>
            ) : (
              <Pill tone="positive">Ready for Consultation</Pill>
            )}
          </>
        ) : (
          <Pill>No Data Submitted</Pill>
        )}
        {!hasIntakeData && (
          <Button
            asChild
            size="sm"
            className="border border-[#B45309] bg-[#B45309] text-sm font-medium text-white hover:bg-[#92400E] hover:text-white focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181512]"
          >
            <Link to="/upload">
              Go to Data Upload <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        )}
      </PageHeader>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {!hasIntakeData ? (
          <section
            className="mx-auto max-w-2xl rounded-xl border border-[#E5E2DC] bg-white p-8 text-center shadow-card"
            data-testid="audit-empty-state"
          >
            <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-[#E5E2DC] bg-[#FAF9F6] text-[#B45309]">
              <ClipboardCheck className="size-6" aria-hidden="true" />
            </span>
            <h2 className="font-heading mt-4 text-xl font-semibold text-[#1C1917]">
              Waiting for your business numbers
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#57534E]">
              Enter a few quick figures, answer guided questions, or upload a file on Data Upload.
              Stratwise will check what looks complete and flag anything that still needs your input
              before showing advice.
            </p>
            <div className="mt-6 flex justify-center">
              <Button asChild variant="cta">
                <Link to="/upload">
                  Go to Data Upload <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </section>
        ) : (
          <>
            {/* Top Readiness Summary Card */}
            <section
              className="rounded-xl border border-[#E5E2DC] bg-white p-5 shadow-card sm:p-6"
              data-testid="readiness-summary-card"
              data-tour="audit-summary"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-heading text-lg font-semibold text-[#1C1917]">
                      Overall Readiness: {readinessLabel} ({readinessScore}%)
                    </h2>
                    <InfoButton label="About Overall Readiness" title="Overall Readiness">
                      Shows how complete and consistent your submitted business numbers are. Adding
                      missing fields improves the reliability of your recommendations.
                    </InfoButton>
                  </div>
                  <p className="mt-1 text-sm text-[#57534E]">
                    Source: <span className="font-medium text-[#1C1917]">{sourceLabel}</span> ·{" "}
                    {completeness.filled} of {completeness.total} essential metrics submitted
                  </p>
                </div>
                <Pill tone={hasMissing ? "warning" : "positive"}>
                  {hasMissing ? "Review Missing Items" : "All Key Checks Ready"}
                </Pill>
              </div>
              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#F5F5F4]">
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    readinessScore >= 80
                      ? "bg-[#15803D]"
                      : readinessScore >= 55
                        ? "bg-[#B45309]"
                        : "bg-[#D97706]",
                  )}
                  style={{ width: `${readinessScore}%` }}
                />
              </div>
            </section>

            {/* 3-Column Grid of Plain-Language Audit Cards */}
            <div
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
              data-tour="audit-checks"
            >
              {auditCards.map((card) => {
                const isChecked = card.status === "Checked";
                return (
                  <article
                    key={card.id}
                    data-testid="audit-card"
                    className="flex flex-col rounded-xl border border-[#E5E2DC] bg-white p-5 shadow-card"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] text-[#B45309]">
                        <card.Icon className="size-4" aria-hidden="true" />
                      </span>
                      <Pill tone={isChecked ? "positive" : "warning"}>
                        {isChecked ? (
                          <Check className="size-3" aria-hidden="true" />
                        ) : (
                          <TriangleAlert className="size-3" aria-hidden="true" />
                        )}
                        {card.status}
                      </Pill>
                    </div>

                    <div className="mt-3.5 flex items-center gap-1.5">
                      <h3 className="text-sm leading-snug font-semibold text-[#1C1917]">
                        {card.title}
                      </h3>
                      {card.info ? (
                        <InfoButton label={`About ${card.title}`} title={card.title}>
                          {card.info}
                        </InfoButton>
                      ) : null}
                    </div>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#44403C]">
                      {card.summary}
                    </p>

                    <p className="mt-3 border-t border-[#E5E2DC] pt-3 text-xs leading-relaxed text-[#57534E]">
                      <span className="font-semibold text-[#1C1917]">Why it matters:</span>{" "}
                      {card.impact}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* What Still Needs Your Input + Next Recommended Step */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
              <section className="rounded-xl border border-[#E5E2DC] bg-white p-5 shadow-card sm:p-6">
                <h2 className="font-heading text-base font-semibold text-[#1C1917]">
                  What Still Needs Your Input
                </h2>
                {hasMissing ? (
                  <ul className="mt-3 divide-y divide-[#E5E2DC]">
                    {missingFields.map((field) => (
                      <li
                        key={field.key}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
                      >
                        <span className="flex items-center gap-2 text-[#1C1917]">
                          <AlertCircle
                            className="size-4 shrink-0 text-[#B45309]"
                            aria-hidden="true"
                          />
                          {field.label}
                        </span>
                        <Link
                          to="/upload"
                          className="text-xs font-semibold text-[#B45309] hover:underline"
                        >
                          Add on Data Upload
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-sm text-[#065F46]">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>
                      All essential checks are covered. You can proceed directly to your
                      consultation or update figures anytime on Data Upload.
                    </span>
                  </div>
                )}
              </section>

              <aside className="flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-white p-5 shadow-card sm:p-6">
                <div>
                  <h2 className="font-heading text-base font-semibold text-[#1C1917]">
                    Next Recommended Step
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {hasMissing
                      ? "You can continue to Consultation Workspace now (missing figures will be labeled as estimates) or complete the remaining fields first."
                      : "Your business inputs are ready. Review your diagnosis, ask follow-up questions, and approve actions in Consultation Workspace."}
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  <Button asChild variant="cta" className="w-full justify-center">
                    <Link to="/chat">
                      Open Consultation Workspace
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  {hasMissing && (
                    <Button asChild variant="outline" className="w-full justify-center">
                      <Link to="/upload">Complete Missing Figures</Link>
                    </Button>
                  )}
                </div>
              </aside>
            </div>
          </>
        )}
      </div>
    </>
  );
}
