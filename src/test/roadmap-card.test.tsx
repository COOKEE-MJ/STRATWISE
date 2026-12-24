import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { ActivePlanSnapshot } from "@/components/active-plan-snapshot";
import { WorkspacePlanCard } from "@/components/workspace-plan-card";
import { AppStateProvider } from "@/lib/app-state";
import { WORKFLOW_STORAGE_KEY } from "@/lib/workflow-gates";
import { buildRoadmapPlanHtml } from "@/utils/exportRoadmapPlan";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, ...props }: { children: ReactNode; to: string }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

function Harness() {
  return (
    <AppStateProvider>
      <WorkspacePlanCard />
      <ActivePlanSnapshot />
    </AppStateProvider>
  );
}

describe("workspace roadmap plans", () => {
  it("renders a responsive five-step plan and syncs completion to the dashboard snapshot", async () => {
    window.localStorage.clear();
    window.localStorage.setItem(
      WORKFLOW_STORAGE_KEY,
      JSON.stringify({
        roadmapDone: { "d30-0": true },
        activeRoadmapId: "d30",
        activePlanDays: 30,
      }),
    );
    render(<Harness />);

    expect(screen.getAllByText("30-Day Stabilization Plan")).toHaveLength(2);
    expect(screen.getByText("01 · DAYS 1-30")).toBeInTheDocument();
    expect(screen.getAllByTestId("plan-task-row")).toHaveLength(5);
    expect(screen.getAllByText("Action & What to Do").length).toBeGreaterThan(1);
    expect(screen.getAllByText("Owner & Effort").length).toBeGreaterThan(1);
    expect(screen.getByTestId("active-plan-snapshot")).toHaveTextContent("1 of 5 steps done");

    fireEvent.click(screen.getByRole("checkbox", { name: "Launch 20% weekend clearance bundles" }));

    await waitFor(() => {
      expect(screen.getByTestId("active-plan-snapshot")).toHaveTextContent("2 of 5 steps done");
    });

    fireEvent.click(screen.getByRole("tab", { name: "60-Day Plan 2" }));

    await waitFor(() => {
      expect(screen.getAllByText("60-Day Optimization Plan")).toHaveLength(2);
      expect(screen.getByTestId("active-plan-snapshot")).toHaveTextContent(
        "60-Day Optimization Plan",
      );
    });
  });

  it("prints only the supplied plan and escapes cell content", () => {
    const html = buildRoadmapPlanHtml({
      lang: "en",
      title: "30-Day Plan",
      badge: "01 · DAYS 1-30",
      summary: [{ label: "Estimated Impact", value: "+₹1.45L" }],
      columns: {
        phase: "Phase / Timing",
        action: "Action & What to Do",
        why: "Why It Matters",
        outcome: "Target Outcome",
        owner: "Owner & Effort",
      },
      assumptions: "Sample assumptions.",
      tasks: [
        {
          phase: "Days 1-6 / Phase 1",
          title: "<Clear stock>",
          instruction: "Apply a discount.",
          why: "Unlocks cash.",
          outcome: "Clear ₹1.2L stock.",
          owner: "Owner · 1 hour",
          completed: true,
        },
      ],
    });

    expect(html).toContain("<table>");
    expect(html).toContain("Days 1-6 / Phase 1");
    expect(html).toContain("&lt;Clear stock&gt;");
    expect(html).not.toContain("60-Day");
    expect(html).toContain("@page { size: A4 landscape;");
  });
});
