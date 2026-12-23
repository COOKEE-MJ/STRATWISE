import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ExportDossierButton } from "@/components/ExportDossierModal";
import { AppStateProvider } from "@/lib/app-state";
import { BASELINE_INPUTS, simulate } from "@/lib/simulator";
import { buildDossierHtml } from "@/utils/exportAdvisoryDossier";

describe("exportAdvisoryDossier", () => {
  it("builds executive HTML dossier honoring toggles and escaping business name", () => {
    const sim = simulate(BASELINE_INPUTS);
    const fullHtml = buildDossierHtml({
      businessName: "The <Clothing> Store",
      businessPriority: "Profit",
      industry: "Retail & Apparel",
      location: "Mumbai",
      generatedAt: new Date("2026-12-23T14:45:00+05:30"),
      sim,
      decisions: { markdown: "approved", reorder: "pending", adspend: "deferred" },
      options: {
        includeAgentLogs: true,
        includeFinancialCharts: true,
        includeActionQueue: true,
      },
    });

    expect(fullHtml).toContain("The &lt;Clothing&gt; Store");
    expect(fullHtml).toContain("Stratwise Executive Advisory Dossier");
    expect(fullHtml).toContain("Cash-Flow &amp; KPI Projections");
    expect(fullHtml).toContain("Agent Consultations Log");
    expect(fullHtml).toContain("Approved 30/60/90-Day Operational Action Queue");
    expect(fullHtml).toContain("Approved");
    expect(fullHtml).not.toContain("—");

    const summaryOnly = buildDossierHtml({
      businessName: "Acme Corp",
      businessPriority: "Growth",
      industry: "Services",
      location: "Pune",
      generatedAt: new Date("2026-12-23T14:45:00+05:30"),
      sim,
      decisions: { markdown: "pending", reorder: "pending", adspend: "pending" },
      options: {
        includeAgentLogs: false,
        includeFinancialCharts: false,
        includeActionQueue: false,
      },
    });

    expect(summaryOnly).toContain("Executive Strategy Summary");
    expect(summaryOnly).not.toContain("Cash-Flow &amp; KPI Projections");
    expect(summaryOnly).not.toContain("Agent Consultations Log");
    expect(summaryOnly).not.toContain("Approved 30/60/90-Day Operational Action Queue");
  });
});

describe("ExportDossierButton & ExportDossierModal", () => {
  it("opens preview modal and toggles dossier sections live", () => {
    render(
      <AppStateProvider>
        <ExportDossierButton />
      </AppStateProvider>,
    );

    fireEvent.click(screen.getByTestId("export-dossier-button"));
    expect(screen.getByText("EXPORT ADVISORY DOSSIER")).toBeInTheDocument();
    expect(screen.getByTestId("dossier-section-logs")).toBeInTheDocument();
    expect(screen.getByTestId("dossier-section-charts")).toBeInTheDocument();
    expect(screen.getByTestId("dossier-section-actions")).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Include Agent Consultation Logs"));
    expect(screen.queryByTestId("dossier-section-logs")).not.toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Include 90-Day Financial Projections & Charts"));
    expect(screen.queryByTestId("dossier-section-charts")).not.toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Include Approved Action Queue"));
    expect(screen.queryByTestId("dossier-section-actions")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByTestId("dossier-preview")).not.toBeInTheDocument();
  });
});
