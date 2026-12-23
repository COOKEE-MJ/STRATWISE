import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import { RoadmapCard } from "@/components/dashboard/roadmap-card";

function Harness() {
  const [done, setDone] = useState<Record<string, boolean>>({ "d30-0": true });
  return (
    <RoadmapCard
      roadmapDone={done}
      onToggleTask={(key) => setDone((prev) => ({ ...prev, [key]: !prev[key] }))}
    />
  );
}

describe("RoadmapCard", () => {
  it("shows single-horizon 30-Day Stabilization Plan with AI Recommended badge and reactive progress", () => {
    render(<Harness />);

    expect(screen.getByText("30-Day Stabilization Plan")).toBeInTheDocument();
    expect(screen.getByTestId("ai-recommended-badge")).toHaveTextContent("AI Recommended");
    expect(screen.getAllByTestId("roadmap-task-row")).toHaveLength(3);
    expect(screen.getByText("Completed")).toBeInTheDocument();
    expect(screen.getByText("Action Required")).toBeInTheDocument();
    expect(screen.getByText("Upcoming")).toBeInTheDocument();
    expect(screen.getByTestId("roadmap-progress")).toHaveTextContent(
      "1 of 3 tasks completed (33%)",
    );

    fireEvent.click(screen.getByLabelText("Pause winter apparel reorders"));

    expect(screen.getByTestId("roadmap-progress")).toHaveTextContent(
      "2 of 3 tasks completed (66%)",
    );
    expect(screen.getAllByText("Completed")).toHaveLength(2);
  });

  it("switches cleanly between 30-Day, 60-Day, and 90-Day horizons", () => {
    render(<Harness />);

    fireEvent.click(screen.getByRole("tab", { name: "60-Day Plan" }));
    expect(screen.getByText("60-Day Optimization Plan")).toBeInTheDocument();
    expect(screen.queryByTestId("ai-recommended-badge")).not.toBeInTheDocument();
    expect(screen.getByText("Initiate mid-week bundle promotions")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "90-Day Plan" }));
    expect(screen.getByText("90-Day Scale Plan")).toBeInTheDocument();
    expect(screen.getByText("Automate reorder triggers")).toBeInTheDocument();
  });
});
