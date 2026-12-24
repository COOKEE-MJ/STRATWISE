import { toast } from "sonner";

import { Pill } from "@/components/pill";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { WORKSPACE_COPY } from "@/i18n/workspace-data";
import { useAppState } from "@/lib/app-state";
import type { ActionId } from "@/lib/workspace-data";

/** Approve / Defer for one high-impact action; the decision is shared across chat, dashboard and simulator. */
export function DecisionButtons({ id, approveLabel }: { id: ActionId; approveLabel?: string }) {
  const { lang } = useLanguage();
  const wc = WORKSPACE_COPY[lang];
  const { decisions, setDecision } = useAppState();
  const decision = decisions[id];
  if (decision !== "pending") {
    return (
      <div className="flex shrink-0 flex-wrap items-center gap-2.5">
        <Pill
          tone={decision === "approved" ? "positive" : "neutral"}
          className="px-3 py-1 text-[13px] font-semibold"
        >
          {decision === "approved" ? wc.approvedByYou : wc.deferred}
        </Pill>
        <Button
          size="sm"
          variant="ghost"
          className="text-sm font-medium"
          onClick={() => setDecision(id, "pending")}
        >
          {wc.undo}
        </Button>
      </div>
    );
  }
  return (
    <div className="flex shrink-0 items-center gap-2">
      <Button
        size="sm"
        variant="cta"
        onClick={() => {
          setDecision(id, "approved");
          toast.success(wc.approvedByYou);
        }}
      >
        {approveLabel ?? wc.approveAction}
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          setDecision(id, "deferred");
          toast(wc.deferred);
        }}
      >
        {wc.defer}
      </Button>
    </div>
  );
}
