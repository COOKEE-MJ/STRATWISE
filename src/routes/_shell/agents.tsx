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
import { Pill } from "@/components/pill";
import { Button } from "@/components/ui/button";
import { ADVISORY_COPY } from "@/i18n/advisory-data";
import { AUDIT_COPY } from "@/i18n/audit-data";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAppState } from "@/lib/app-state";
import { getConfidenceSnapshot } from "@/lib/confidence";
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
};

function InputAuditPage() {
  const { lang, t } = useLanguage();
  const ac = AUDIT_COPY[lang];
  const badges = ADVISORY_COPY[lang].badges;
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
  const confidence = getConfidenceSnapshot({
    hasIntakeData,
    intakeSource: isSample ? "sample" : intakeSource,
    manualIntake,
  });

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

  const readinessScore = confidence.score;
  const readinessLabel =
    confidence.tier === "High"
      ? ac.levelHigh
      : confidence.tier === "Medium"
        ? ac.levelMedium
        : ac.levelNeedsInput;

  const sourceLabel =
    confidence.source === "sample"
      ? ac.sampleSource
      : confidence.source === "uploaded"
        ? `${t("info.source.uploaded")} (${uploadedFileCount})`
        : confidence.source === "owner" && intakeSource === "conversational"
          ? ac.convSource
          : confidence.source === "owner"
            ? ac.manualSource
            : t("info.source.none");
  const confidenceSource = {
    none: t("info.source.none"),
    sample: t("info.source.sample"),
    uploaded: t("info.source.uploaded"),
    owner: t("info.source.owner"),
  }[confidence.source];
  const confidenceTier =
    confidence.tier === "High"
      ? badges.high
      : confidence.tier === "Medium"
        ? badges.medium
        : badges.low;

  const auditCards: AuditCard[] = [
    {
      id: "completeness",
      title: ac.cards.completenessTitle,
      Icon: ClipboardCheck,
      status: hasMissing ? "Needs attention" : "Checked",
      summary: hasMissing
        ? ac.cards.completenessMissingSum(completeness.filled, completeness.total)
        : ac.cards.completenessOkSum(completeness.total),
      impact: hasMissing ? ac.cards.completenessMissingImp : ac.cards.completenessOkImp,
    },
    {
      id: "market",
      title: ac.cards.marketTitle,
      Icon: Compass,
      status: manualIntake.businessType.trim() || isSample ? "Checked" : "Needs attention",
      summary: manualIntake.businessType.trim()
        ? ac.cards.marketCustomSum(manualIntake.businessType.trim())
        : isSample
          ? ac.cards.marketSampleSum
          : ac.cards.marketDefaultSum,
      impact: ac.cards.marketImp,
    },
    {
      id: "cost-margin",
      title: ac.cards.costTitle,
      Icon: ChartColumn,
      status:
        (missingKeys.has("grossMargin") || missingKeys.has("monthlySales") || costsLookHigh) &&
        !isSample &&
        intakeSource !== "file"
          ? "Needs attention"
          : "Checked",
      summary: costsLookHigh
        ? ac.cards.costHighSum
        : marginProvided || isSample || intakeSource === "file"
          ? ac.cards.costOkSum
          : ac.cards.costMissingSum,
      impact: costsLookHigh ? ac.cards.costHighImp : ac.cards.costOkImp,
    },
    {
      id: "forecast",
      title: ac.cards.forecastTitle,
      Icon: TrendingUp,
      status: hasMissing ? "Needs attention" : "Checked",
      summary: hasMissing ? ac.cards.forecastMissingSum : ac.cards.forecastOkSum,
      impact: ac.cards.forecastImp,
    },
    {
      id: "priority",
      title: ac.cards.priorityTitle,
      Icon: ShieldCheck,
      status: goalProvided ? "Checked" : "Needs attention",
      summary: manualIntake.currentGoal.trim()
        ? ac.cards.priorityGoalSum(manualIntake.currentGoal.trim())
        : ac.cards.prioritySetupSum(business.priority),
      impact: ac.cards.priorityImp,
    },
    {
      id: "cash-safety",
      title: ac.cards.cashTitle,
      Icon: Wallet,
      status: stockProvided || isSample || intakeSource === "file" ? "Checked" : "Needs attention",
      summary:
        stockProvided || isSample || intakeSource === "file"
          ? ac.cards.cashOkSum
          : ac.cards.cashMissingSum,
      impact: ac.cards.cashImp,
    },
  ];

  return (
    <>
      <PageHeader title={t("audit.pageTitle")} subtitle={ac.subtitle}>
        {hasIntakeData ? (
          <>
            {isSample ? (
              <Pill tone="warning">{ac.sampleBadge}</Pill>
            ) : hasMissing ? (
              <Pill tone="warning">
                {ac.needsAttention} - {completeness.pct}%
              </Pill>
            ) : (
              <Pill tone="positive">{ac.readyForConsult}</Pill>
            )}
          </>
        ) : (
          <Pill>{ac.noDataSubmitted}</Pill>
        )}
        {!hasIntakeData && (
          <Button
            asChild
            size="sm"
            className="border border-[#B45309] bg-[#B45309] text-sm font-medium text-white hover:bg-[#92400E] hover:text-white focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181512]"
          >
            <Link to="/upload">
              {t("audit.goToUpload")} <ArrowRight className="size-4" aria-hidden="true" />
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
              {t("audit.emptyTitle")}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#57534E]">
              {t("audit.emptyDesc")}
            </p>
            <div className="mt-6 flex justify-center">
              <Button asChild variant="cta">
                <Link to="/upload">
                  {t("audit.goToUpload")} <ArrowRight className="size-4" aria-hidden="true" />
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
                      {ac.overallReadiness(readinessLabel, readinessScore)}
                    </h2>
                    <InfoButton
                      label={ac.overallReadiness(readinessLabel, readinessScore)}
                      title={ac.overallReadiness(readinessLabel, readinessScore)}
                    >
                      <div className="space-y-2">
                        <p>
                          {t("info.readiness.current", {
                            score: readinessScore,
                            tier: confidenceTier,
                            source: confidenceSource,
                            completed: confidence.filled,
                            total: confidence.total,
                          })}
                        </p>
                        <p>{t("info.readiness.low")}</p>
                        <p>{t("info.readiness.medium")}</p>
                        <p>{t("info.readiness.high")}</p>
                      </div>
                    </InfoButton>
                  </div>
                  <p className="mt-1 text-sm text-[#57534E]">
                    {ac.sourceLabel}:{" "}
                    <span className="font-medium text-[#1C1917]">{sourceLabel}</span> ·{" "}
                    {ac.metricsSubmitted(completeness.filled, completeness.total)}
                  </p>
                </div>
                <Pill tone={hasMissing ? "warning" : "positive"}>
                  {hasMissing ? ac.reviewMissing : ac.allChecksReady}
                </Pill>
              </div>
              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#F5F5F4]">
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    readinessScore >= 80
                      ? "bg-[#15803D]"
                      : readinessScore >= 50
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
                        {isChecked ? ac.checked : ac.needsAttention}
                      </Pill>
                    </div>

                    <div className="mt-3.5 flex items-center gap-1.5">
                      <h3 className="text-sm leading-snug font-semibold text-[#1C1917]">
                        {card.title}
                      </h3>
                      {card.id === "market" ||
                      card.id === "forecast" ||
                      card.id === "cash-safety" ? (
                        <InfoButton label={card.title} title={card.title}>
                          {t(
                            card.id === "market"
                              ? "info.audit.market"
                              : card.id === "forecast"
                                ? "info.audit.forecast"
                                : "info.audit.cash",
                          )}
                        </InfoButton>
                      ) : null}
                    </div>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#44403C]">
                      {card.summary}
                    </p>

                    <p className="mt-3 border-t border-[#E5E2DC] pt-3 text-xs leading-relaxed text-[#57534E]">
                      <span className="font-semibold text-[#1C1917]">{ac.whyItMatters}</span>{" "}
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
                  {ac.needsInputTitle}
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
                          {ac.addOnUpload}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-sm text-[#065F46]">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{ac.allCoveredBanner}</span>
                  </div>
                )}
              </section>

              <aside className="flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-white p-5 shadow-card sm:p-6">
                <div>
                  <h2 className="font-heading text-base font-semibold text-[#1C1917]">
                    {ac.nextStepTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {hasMissing ? ac.nextStepMissingDesc : ac.nextStepReadyDesc}
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  <Button asChild variant="cta" className="w-full justify-center">
                    <Link to="/chat">
                      {ac.openWorkspace}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  {hasMissing && (
                    <Button asChild variant="outline" className="w-full justify-center">
                      <Link to="/upload">{ac.completeMissing}</Link>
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
