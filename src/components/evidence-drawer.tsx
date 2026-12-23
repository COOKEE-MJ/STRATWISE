import { CircleAlert, CircleCheck, Clock, FileText, X } from "lucide-react";

import { Pill, TrustTag } from "@/components/pill";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useAppState } from "@/lib/app-state";
import { buildEvidenceItems } from "@/lib/evidence";
import { FOLLOW_UP_ENTRY } from "@/lib/workspace-data";

export function useEvidenceCount() {
  const state = useAppState();
  return buildEvidenceItems({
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
  }).totalCount;
}

function EvidenceBody() {
  const state = useAppState();
  const { sources, assumptions } = buildEvidenceItems({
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
  });

  const confidenceLabel = !state.hasIntakeData
    ? "N/A - awaiting data"
    : state.missingFields.length > 0
      ? `Low (${Math.max(25, Math.round(state.completeness.pct * 0.7))}%)`
      : state.followUpApplied
        ? "Medium (76%)"
        : "Medium (72%)";

  return (
    <div className="space-y-6">
      {state.followUpApplied && (
        <section data-testid="follow-up-entry">
          <h3 className="mb-2 text-sm font-semibold">Follow-Up Log</h3>
          <div className="rounded-lg border border-copper/25 bg-copper-soft p-3 text-sm">
            <div className="font-medium">{FOLLOW_UP_ENTRY.title}</div>
            <p className="mt-1 text-muted-foreground">{FOLLOW_UP_ENTRY.text}</p>
            <TrustTag level="verified" className="mt-2" />
          </div>
        </section>
      )}

      <section>
        <h3 className="mb-2 text-sm font-semibold">Verified Sources / Data</h3>
        {sources.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-background p-4 text-center text-sm text-muted-foreground">
            No verified sources or data provided yet
          </div>
        ) : (
          <ul className="divide-y rounded-lg border">
            {sources.map((s) => (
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
      </section>

      <section>
        <h3 className="mb-2 text-sm font-semibold">Working Assumptions</h3>
        {assumptions.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-background p-4 text-center text-sm text-muted-foreground">
            No assumptions generated yet.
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
                <div>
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

      <Pill className="py-1">
        <Clock className="size-3" aria-hidden="true" />
        Forecast Confidence: {confidenceLabel}
      </Pill>
    </div>
  );
}

export function EvidenceDrawer({ inline }: { inline: boolean }) {
  const { evidenceOpen, setEvidenceOpen, evidenceSheetOpen, setEvidenceSheetOpen } = useAppState();
  const count = useEvidenceCount();
  return (
    <>
      {inline && evidenceOpen && (
        <aside
          aria-label="Citations and evidence"
          className="sticky top-0 hidden h-dvh w-80 shrink-0 overflow-y-auto border-l bg-card xl:block"
        >
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 className="font-semibold">Citations &amp; Evidence ({count})</h2>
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
            <SheetTitle>Citations &amp; Evidence ({count})</SheetTitle>
            <SheetDescription>
              Sources and assumptions derived strictly from your current session.
            </SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-6">
            <EvidenceBody />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
