import { toast } from "sonner";

import { Pill } from "@/components/pill";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/lib/app-state";
import type { ActionId } from "@/lib/workspace-data";

/** Approve / Defer for one high-impact action; the decision is shared across chat, dashboard and simulator. */
export function DecisionButtons({
  id,
  approveLabel = "Approve Action",
}: {
  id: ActionId;
  approveLabel?: string;
}) {
  const { decisions, setDecision } = useAppState();
  const decision = decisions[id];
  if (decision !== "pending") {
    return (
      <div className="flex shrink-0 items-center gap-2">
        <Pill tone={decision === "approved" ? "positive" : "neutral"}>
          {decision === "approved" ? "Approved by you" : "Deferred"}
        </Pill>
        <Button size="sm" variant="ghost" onClick={() => setDecision(id, "pending")}>
          Undo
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
          toast.success("Action approved");
        }}
      >
        {approveLabel}
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          setDecision(id, "deferred");
          toast("Deferred - no change made");
        }}
      >
        Defer
      </Button>
    </div>
  );
}
