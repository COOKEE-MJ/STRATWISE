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
import { EVIDENCE_ASSUMPTIONS, EVIDENCE_SOURCES, FOLLOW_UP_ENTRY } from "@/lib/workspace-data";

export function useEvidenceCount() {
  const { followUpApplied } = useAppState();
  return EVIDENCE_SOURCES.length + EVIDENCE_ASSUMPTIONS.length + (followUpApplied ? 1 : 0);
}

function EvidenceBody() {
  const { followUpApplied } = useAppState();
  return (
    <div className="space-y-6">
      {followUpApplied && (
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
        <h3 className="mb-2 text-sm font-semibold">Verified Sources</h3>
        <ul className="divide-y rounded-lg border">
          {EVIDENCE_SOURCES.map((s) => (
            <li key={s.name} className="flex items-start gap-2.5 p-3 text-sm">
              <FileText
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <div className="font-medium break-words">{s.name}</div>
                <div className="text-xs text-muted-foreground">{s.note}</div>
              </div>
              <TrustTag level={s.tag} />
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="mb-2 text-sm font-semibold">Working Assumptions</h3>
        <ul className="divide-y rounded-lg border">
          {EVIDENCE_ASSUMPTIONS.map((a) => (
            <li key={a.text} className="flex items-start gap-2.5 p-3 text-sm">
              {a.tag === "verified" ? (
                <CircleCheck className="mt-0.5 size-4 shrink-0 text-positive" aria-hidden="true" />
              ) : (
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
              )}
              <div>
                <p>{a.text}</p>
                <TrustTag level={a.tag} className="mt-1.5" />
              </div>
            </li>
          ))}
        </ul>
      </section>
      <Pill className="py-1">
        <Clock className="size-3" aria-hidden="true" />
        Forecast Confidence: {followUpApplied ? "Medium (76%)" : "Medium (72%)"}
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
              Sources and assumptions behind this sample analysis.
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
