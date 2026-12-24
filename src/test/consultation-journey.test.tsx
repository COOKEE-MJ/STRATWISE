import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ConsultationJourney } from "@/components/consultation-journey";

vi.mock("@tanstack/react-router", async () => {
  const React = await import("react");
  return {
    Link: ({
      to,
      children,
      ...rest
    }: {
      to: string;
      children: React.ReactNode;
      [key: string]: unknown;
    }) => React.createElement("a", { href: to, ...rest }, children),
  };
});

describe("ConsultationJourney", () => {
  it("defaults to step 1 with Previous disabled and no completed pills", () => {
    render(<ConsultationJourney />);

    expect(screen.getByText("STEP 1 OF 8 · ACTIVE")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "01. Understand Business" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.queryByTestId("journey-dropzone")).not.toBeInTheDocument();
    expect(screen.queryByText("Next: 02. Collect Data")).not.toBeInTheDocument();

    const pills = screen.getAllByTestId("journey-step-pill");
    expect(pills).toHaveLength(8);
    expect(pills[0]).toHaveAttribute("data-state", "active");
    expect(pills[1]).toHaveAttribute("data-state", "upcoming");
  });

  it("navigates to Step 2 dropzone, Step 3 preview, and Step 8 boundary", () => {
    render(<ConsultationJourney />);

    fireEvent.click(screen.getByRole("button", { name: "Next Step: Collect Data" }));
    expect(screen.getByText("STEP 2 OF 8 · ACTIVE")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "02. Collect Data" })).toBeInTheDocument();
    const dropzone = screen.getByTestId("journey-dropzone");
    expect(dropzone.tagName).toBe("DIV");
    expect(dropzone).toHaveClass("pointer-events-none");
    expect(dropzone).toHaveTextContent("Upload business data & records");
    expect(dropzone).toHaveTextContent("Preview only - uploads are handled inside the workspace");
    expect(screen.getAllByTestId("journey-step-pill")[0]).toHaveAttribute(
      "data-state",
      "completed",
    );

    fireEvent.click(screen.getByRole("button", { name: "Next Step: Check Quality" }));
    expect(screen.getByText("STEP 3 OF 8 · ACTIVE")).toBeInTheDocument();
    expect(screen.queryByTestId("journey-dropzone")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Step 08: Act, Measure & Improve" }));
    expect(screen.getByText("STEP 8 OF 8 · ACTIVE")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });
});
