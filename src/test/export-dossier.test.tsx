import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ExportDossierButton } from "@/components/ExportDossierModal";
import { AppStateProvider } from "@/lib/app-state";
import { BASELINE_INPUTS, simulate } from "@/lib/simulator";
import {
  buildDossierHtml,
  DEFAULT_DOSSIER_OPTIONS,
  DOSSIER_OPTION_ITEMS,
} from "@/utils/exportAdvisoryDossier";

describe("exportAdvisoryDossier", () => {
  it("renders all 10 sections as structured print-safe tables with rupee glyphs and no em-dashes", () => {
    const sim = simulate(BASELINE_INPUTS);
    const fullHtml = buildDossierHtml({
      businessName: "The <Clothing> Store",
      businessPriority: "Profit",
      industry: "Retail & Apparel",
      location: "Mumbai",
      generatedAt: new Date("2026-12-23T15:30:00+05:30"),
      sim,
      decisions: { markdown: "approved", reorder: "pending", adspend: "deferred" },
      roadmapDone: { "d30-0": true, "d30-1": true },
      options: { ...DEFAULT_DOSSIER_OPTIONS },
    });

    expect(fullHtml).toContain("The &lt;Clothing&gt; Store");
    expect(fullHtml).toContain("table-layout: fixed;");
    expect(fullHtml).toContain("display: table-header-group;");
    expect(fullHtml).toContain("break-inside: avoid;");
    expect(fullHtml).toContain("₹");
    expect(fullHtml).not.toContain("—");

    expect(fullHtml).toContain("Executive Strategy Summary");
    expect(fullHtml).toContain("Top KPI Snapshot &amp; Sparklines");
    expect(fullHtml).toContain("SWOT Analysis (Root Cause Diagnosis)");
    expect(fullHtml).toContain("90-Day Forecast &amp; KPI Impact Comparison");
    expect(fullHtml).toContain("Ranked Strategy Recommendations");
    expect(fullHtml).toContain("30-Day Stabilization Plan");
    expect(fullHtml).toContain("2 of 5 done (40%)");
    expect(fullHtml).toContain("60-Day Optimization Plan");
    expect(fullHtml).toContain("90-Day Scale Plan");
    expect(fullHtml).toContain("Agent Consultations Log (6-Agent Roster)");
    expect(fullHtml).toContain("Central AI Orchestrator:");
    expect(fullHtml).toContain("Quality Check Before Advice:");
    expect(fullHtml).toContain("A. Data &amp; Validation Agent");
    expect(fullHtml).toContain("B. Market Research Agent");
    expect(fullHtml).toContain("C. Business Analysis Agent");
    expect(fullHtml).toContain("D. Prediction Agent");
    expect(fullHtml).toContain("E. Strategy Agent");
    expect(fullHtml).toContain("F. Risk Review Agent");
    expect(fullHtml).toContain("Operational Action Queue");
    expect(fullHtml).toContain("Methodology, Sources &amp; Guardrails");
    expect(fullHtml).toContain("Evidence first");
    expect(fullHtml).toContain("No false certainty");
    expect(fullHtml).toContain("Human approval");
    expect(fullHtml).toContain("Privacy by design");
    expect(fullHtml).toContain("Risk disclaimer");
    expect(fullHtml).toContain("Knowledge Base");
    expect(fullHtml).toContain("RAG Retrieval");
    expect(fullHtml).toContain("Fine-tuning");
    expect(fullHtml).toContain("Evaluation");
  });

  it("completely omits unchecked sections from the exported HTML", () => {
    const sim = simulate(BASELINE_INPUTS);
    const html = buildDossierHtml({
      businessName: "Acme Corp",
      businessPriority: "Growth",
      industry: "Services",
      location: "Pune",
      generatedAt: new Date("2026-12-23T15:30:00+05:30"),
      sim,
      decisions: { markdown: "pending", reorder: "pending", adspend: "pending" },
      roadmapDone: {},
      options: {
        includeExecutiveSummary: true,
        includeKpiCards: false,
        includeSwot: false,
        includeFinancialCharts: false,
        includeRecommendations: false,
        includePlan30: false,
        includePlan60: false,
        includePlan90: false,
        includeAgentLogs: false,
        includeActionQueue: false,
        includeMethodology: false,
      },
    });

    expect(html).toContain("Executive Strategy Summary");
    expect(html).not.toContain("Top KPI Snapshot");
    expect(html).not.toContain("SWOT Analysis");
    expect(html).not.toContain("90-Day Forecast &amp; KPI Impact Comparison");
    expect(html).not.toContain("Ranked Strategy Recommendations");
    expect(html).not.toContain("30-Day Stabilization Plan");
    expect(html).not.toContain("60-Day Optimization Plan");
    expect(html).not.toContain("90-Day Scale Plan");
    expect(html).not.toContain("Agent Consultations Log");
    expect(html).not.toContain("Operational Action Queue");
    expect(html).not.toContain("Methodology, Sources &amp; Guardrails");
  });
});

describe("ExportDossierButton & ExportDossierModal", () => {
  it("supports all 10 checkboxes, disables export when 0 selected, and Select All restores", () => {
    render(
      <AppStateProvider>
        <ExportDossierButton />
      </AppStateProvider>,
    );

    fireEvent.click(screen.getByTestId("export-dossier-button"));
    expect(screen.getByText("EXPORT ADVISORY DOSSIER")).toBeInTheDocument();
    expect(
      screen.getByText(
        `Sections to Include (${DOSSIER_OPTION_ITEMS.length} of ${DOSSIER_OPTION_ITEMS.length})`,
      ),
    ).toBeInTheDocument();

    // Uncheck every checkbox
    for (const item of DOSSIER_OPTION_ITEMS) {
      fireEvent.click(screen.getByLabelText(item.label));
    }

    expect(screen.getByTestId("dossier-empty-warning")).toHaveTextContent(
      "Select at least one section to export.",
    );
    expect(screen.getByRole("button", { name: "Download PDF Dossier" })).toBeDisabled();

    // Click Select All to restore
    fireEvent.click(screen.getByRole("button", { name: "Select All" }));
    expect(screen.queryByTestId("dossier-empty-warning")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Download PDF Dossier" })).toBeEnabled();
    expect(screen.getByTestId("dossier-section-plan30")).toBeInTheDocument();
    expect(screen.getByTestId("dossier-section-plan60")).toBeInTheDocument();
    expect(screen.getByTestId("dossier-section-plan90")).toBeInTheDocument();
  });
});
