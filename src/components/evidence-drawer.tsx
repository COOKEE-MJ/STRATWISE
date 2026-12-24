import { Check, CircleAlert, CircleCheck, ClipboardCheck, Clock, FileText, X } from "lucide-react";

import { InfoButton } from "@/components/InfoButton";
import { Pill, TrustTag } from "@/components/pill";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useLanguage } from "@/i18n/LanguageContext";
import { WORKSPACE_COPY } from "@/i18n/workspace-data";
import { useAppState } from "@/lib/app-state";
import { buildEvidenceItems, type IntakeCardData } from "@/lib/evidence";
import { ADVISORY_COPY } from "@/i18n/advisory-data";
import { getConfidenceSnapshot } from "@/lib/confidence";

export function useEvidenceCount() {
  const { lang } = useLanguage();
  const state = useAppState();
  return buildEvidenceItems(
    {
      hasIntakeData: state.hasIntakeData,
      intakeSource: state.intakeSource,
      sampleLoaded: state.sampleLoaded,
      sampleIntakeLoaded: state.sampleIntakeLoaded,
      uploads: state.uploads,
      extraFiles: state.extraFiles,
      manualIntake: state.manualIntake,
      missingFields: state.missingFields,
      conversationalAnswered: state.conversationalAnswered,
      followUpApplied: state.followUpApplied,
    },
    lang,
  ).totalCount;
}

function IntakeEvidenceCard({ card }: { card: IntakeCardData }) {
  const { lang } = useLanguage();
  const wc = WORKSPACE_COPY[lang];
  return (
    <div
      className="rounded-xl border border-[#E5E2DC] bg-white p-4 shadow-xs"
      data-testid="intake-evidence-card"
    >
      {/* Top row: icon + badge aligned cleanly without squeezing title */}
      <div className="flex items-center justify-between gap-2">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] text-[#57534E]">
          <ClipboardCheck className="size-4" aria-hidden="true" />
        </span>
        <Pill tone={card.tone}>{card.badge}</Pill>
      </div>

      {/* Full-width title & subtitle so words never stack vertically */}
      <div className="mt-3">
        <h4 className="text-sm font-semibold break-words text-[#1C1917]">{card.title}</h4>
        <p className="mt-0.5 text-xs text-[#78716C]">{card.subtitle}</p>
      </div>

      {card.categories.length > 0 && (
        <div className="mt-3.5 border-t border-[#E5E2DC] pt-3">
          <p className="text-xs font-semibold tracking-wider text-[#78716C] uppercase">
            {wc.submittedMetrics}
          </p>
          <ul className="mt-2.5 space-y-2.5 text-xs leading-relaxed">
            {card.categories.map((cat) => (
              <li key={cat.label} className="flex items-start gap-2">
                <span
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#1C1917]"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1 break-words normal-case">
                  <span className="block font-semibold text-[#1C1917]">{cat.label}</span>
                  <span className="block text-[#57534E]">{cat.value}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-3.5 flex items-start gap-1.5 border-t border-[#E5E2DC] pt-3 text-xs font-medium text-[#15803D]">
        <Check className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        <span className="break-words">
          {card.complete ? wc.allVerified(card.total) : wc.partialProvided(card.count, card.total)}
        </span>
      </div>
    </div>
  );
}

function EvidenceBody() {
  const { lang, t } = useLanguage();
  const wc = WORKSPACE_COPY[lang];
  const ac = ADVISORY_COPY[lang];
  const state = useAppState();
  const { sources, assumptions } = buildEvidenceItems(
    {
      hasIntakeData: state.hasIntakeData,
      intakeSource: state.intakeSource,
      sampleLoaded: state.sampleLoaded,
      sampleIntakeLoaded: state.sampleIntakeLoaded,
      uploads: state.uploads,
      extraFiles: state.extraFiles,
      manualIntake: state.manualIntake,
      missingFields: state.missingFields,
      conversationalAnswered: state.conversationalAnswered,
      followUpApplied: state.followUpApplied,
    },
    lang,
  );

  const confidence = getConfidenceSnapshot({
    hasIntakeData: state.hasIntakeData,
    intakeSource: state.intakeSource,
    manualIntake: state.manualIntake,
  });
  const confidenceTier =
    confidence.tier === "High"
      ? ac.badges.high
      : confidence.tier === "Medium"
        ? ac.badges.medium
        : ac.badges.low;
  const confidenceSource = {
    none: t("info.source.none"),
    sample: t("info.source.sample"),
    uploaded: t("info.source.uploaded"),
    owner: t("info.source.owner"),
  }[confidence.source];
  const confidenceLabel = !state.hasIntakeData
    ? wc.awaitingData
    : `${confidence.score}% (${confidenceTier})`;
  const confidenceDetail =
    confidence.tier === "High"
      ? t("info.confidence.high")
      : confidence.tier === "Medium"
        ? t("info.confidence.medium")
        : t("info.confidence.low");

  const intakeCards = sources.filter((s) => Boolean(s.intakeCard));
  const fileSources = sources.filter((s) => !s.intakeCard);

  return (
    <div className="space-y-6">
      {state.followUpApplied && (
        <section data-testid="follow-up-entry">
          <h3 className="mb-2 text-sm font-semibold">Follow-Up Log</h3>
          <div className="rounded-lg border border-copper/25 bg-copper-soft p-3 text-sm">
            <div className="font-medium">{ac.followUp.title}</div>
            <p className="mt-1 text-muted-foreground">{ac.followUp.text}</p>
            <TrustTag level="estimate" className="mt-2" />
          </div>
        </section>
      )}

      <section>
        <div className="mb-2 flex items-center gap-1.5">
          <h3 className="text-sm font-semibold">{wc.verifiedSources}</h3>
          <InfoButton label={wc.verifiedSources} title={wc.verifiedSources}>
            {wc.verifiedSourcesInfo}
          </InfoButton>
        </div>
        {sources.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-background p-4 text-center text-sm text-muted-foreground">
            {wc.noSources}
          </div>
        ) : (
          <div className="space-y-3">
            {intakeCards.map((s) =>
              s.intakeCard ? <IntakeEvidenceCard key={s.id} card={s.intakeCard} /> : null,
            )}
            {fileSources.length > 0 && (
              <ul className="divide-y rounded-lg border">
                {fileSources.map((s) => (
                  <li key={s.id} className="flex items-start gap-2.5 p-3 text-sm">
                    <FileText
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-medium break-words">{s.name}</div>
                      <div className="text-xs text-muted-foreground">{s.note}</div>
                    </div>
                    <Pill tone={s.tone}>{s.badge}</Pill>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      <section>
        <div className="mb-2 flex items-center gap-1.5">
          <h3 className="text-sm font-semibold">{wc.workingAssumptions}</h3>
          <InfoButton label={wc.workingAssumptions} title={wc.workingAssumptions}>
            {wc.workingAssumptionsInfo}
          </InfoButton>
        </div>
        {assumptions.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-background p-4 text-center text-sm text-muted-foreground">
            {wc.noAssumptions}
          </div>
        ) : (
          <ul className="divide-y rounded-lg border">
            {assumptions.map((a) => (
              <li key={a.id} className="flex items-start gap-2.5 p-3 text-sm">
                {a.verified ? (
                  <CircleCheck
                    className="mt-0.5 size-4 shrink-0 text-positive"
                    aria-hidden="true"
                  />
                ) : (
                  <CircleAlert className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
                )}
                <div className="min-w-0 flex-1 break-words">
                  <p>{a.text}</p>
                  <Pill tone={a.tone} className="mt-1.5">
                    {a.badge}
                  </Pill>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="flex items-center gap-1.5">
        <Pill className="py-1">
          <Clock className="size-3" aria-hidden="true" />
          {wc.forecastConfidence}: {confidenceLabel}
        </Pill>
        <InfoButton label={wc.forecastConfidence} title={wc.forecastConfidence}>
          <div className="space-y-2">
            <p>
              {t("info.confidence.current", {
                score: confidence.score,
                tier: confidenceTier,
                source: confidenceSource,
                completed: confidence.filled,
                total: confidence.total,
              })}
            </p>
            <p>{confidenceDetail}</p>
          </div>
        </InfoButton>
        <InfoButton label={t("info.confidence.learnMore")} title={t("info.confidence.learnMore")}>
          {wc.forecastConfidenceInfo}
        </InfoButton>
      </div>
    </div>
  );
}

export function EvidenceDrawer({ inline }: { inline: boolean }) {
  const { lang } = useLanguage();
  const wc = WORKSPACE_COPY[lang];
  const { evidenceOpen, setEvidenceOpen, evidenceSheetOpen, setEvidenceSheetOpen } = useAppState();
  const count = useEvidenceCount();
  return (
    <>
      {inline && evidenceOpen && (
        <aside
          aria-label={wc.drawerTitle(count)}
          className="sticky top-0 hidden h-dvh w-[352px] shrink-0 overflow-y-auto border-l bg-card xl:block"
        >
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 className="font-semibold">{wc.drawerTitle(count)}</h2>
            <button
              type="button"
              onClick={() => setEvidenceOpen(false)}
              aria-label="Close citations panel"
              className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="p-5">
            <EvidenceBody />
          </div>
        </aside>
      )}
      <Sheet open={evidenceSheetOpen} onOpenChange={setEvidenceSheetOpen}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
          <SheetHeader>
            <SheetTitle>{wc.drawerTitle(count)}</SheetTitle>
            <SheetDescription>{wc.drawerDesc}</SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-6">
            <EvidenceBody />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
