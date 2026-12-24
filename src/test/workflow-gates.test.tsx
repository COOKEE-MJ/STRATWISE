import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AppStateProvider, useAppState } from "@/lib/app-state";
import {
  computeIntakeReadiness,
  EMPTY_MANUAL_INTAKE,
  SAMPLE_MANUAL_INTAKE,
} from "@/lib/manual-intake";
import {
  clearWorkflowState,
  countUploadedFiles,
  isProtectedRoute,
  isRouteLocked,
  readWorkflowState,
  WORKFLOW_STORAGE_KEY,
} from "@/lib/workflow-gates";
import { AppSidebar } from "@/components/app-sidebar";
import { EmptyDataCard } from "@/components/empty-data-card";
import { SidebarProvider } from "@/components/ui/sidebar";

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
    useNavigate: () => vi.fn(),
    useRouterState: ({ select }: { select: (s: { location: { pathname: string } }) => string }) =>
      select({ location: { pathname: "/register" } }),
  };
});

function Probe() {
  const state = useAppState();
  return (
    <div>
      <span data-testid="hydrated">{String(state.hydrated)}</span>
      <span data-testid="registered">{String(state.isRegistered)}</span>
      <span data-testid="uploaded">{String(state.hasUploadedData)}</span>
      <span data-testid="upload-count">{String(state.uploadedFileCount)}</span>
      <span data-testid="extra-count">{String(state.extraFiles.length)}</span>
      <span data-testid="biz-name">{state.businessProfile?.name ?? "none"}</span>
      <button
        type="button"
        onClick={() =>
          state.registerBusiness({
            name: "Acme Textiles",
            city: "Mumbai",
            industry: "Retail & Apparel",
            priority: "Profit",
          })
        }
      >
        Register
      </button>
      <button type="button" onClick={() => state.loadSample()}>
        Load Sample
      </button>
      <button type="button" onClick={() => state.addExtraFile("vendor_agreements.pdf", 2400000)}>
        Add Extra
      </button>
      <button
        type="button"
        onClick={() => {
          const first = state.extraFiles[0];
          if (first) state.removeExtraFile(first.id);
        }}
      >
        Remove Extra
      </button>
      <button type="button" onClick={() => state.signOutBusiness()}>
        Sign Out
      </button>
    </div>
  );
}

describe("workflow-gates helpers", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("locks protected routes only when unregistered", () => {
    for (const path of ["/upload", "/chat", "/agents", "/dashboard", "/scenarios"]) {
      expect(isProtectedRoute(path)).toBe(true);
      expect(isRouteLocked(path, false)).toBe(true);
      expect(isRouteLocked(path, true)).toBe(false);
    }
    expect(isRouteLocked("/", false)).toBe(false);
    expect(isRouteLocked("/register", false)).toBe(false);
  });

  it("counts uploaded files accurately", () => {
    expect(countUploadedFiles({ sales: null, expenses: null, inventory: null })).toBe(0);
    expect(
      countUploadedFiles(
        {
          sales: { fileName: "a.csv", size: "1 KB", meta: "", sample: false },
          expenses: null,
          inventory: null,
        },
        [
          {
            id: "1",
            title: "Vendor Agreements",
            fileName: "vendor.pdf",
            size: "2.4 MB",
            meta: "PDF document",
            kind: "pdf",
          },
        ],
      ),
    ).toBe(2);
  });

  it("computes unified intake readiness across manual, conversational, file, and sample modes", () => {
    const empty = computeIntakeReadiness({
      manualIntake: EMPTY_MANUAL_INTAKE,
      conversationalAnswered: 0,
      uploadedFileCount: 0,
      sampleLoaded: false,
      sampleIntakeLoaded: false,
    });
    expect(empty.hasIntakeData).toBe(false);
    expect(empty.intakeSource).toBeNull();
    expect(empty.missingFields).toHaveLength(8);
    expect(empty.completeness.pct).toBe(0);

    const manualPartial = computeIntakeReadiness({
      manualIntake: { ...EMPTY_MANUAL_INTAKE, monthlySales: "2,85,000" },
      conversationalAnswered: 0,
      uploadedFileCount: 0,
      sampleLoaded: false,
      sampleIntakeLoaded: false,
    });
    expect(manualPartial.hasIntakeData).toBe(true);
    expect(manualPartial.intakeSource).toBe("manual");
    expect(manualPartial.missingFields).toHaveLength(7);
    expect(manualPartial.completeness.filled).toBe(1);

    const conversational = computeIntakeReadiness({
      manualIntake: { ...EMPTY_MANUAL_INTAKE, monthlySales: "2,85,000" },
      conversationalAnswered: 1,
      uploadedFileCount: 0,
      sampleLoaded: false,
      sampleIntakeLoaded: false,
    });
    expect(conversational.hasIntakeData).toBe(true);
    expect(conversational.intakeSource).toBe("conversational");

    const sample = computeIntakeReadiness({
      manualIntake: SAMPLE_MANUAL_INTAKE,
      conversationalAnswered: 0,
      uploadedFileCount: 0,
      sampleLoaded: false,
      sampleIntakeLoaded: true,
    });
    expect(sample.hasIntakeData).toBe(true);
    expect(sample.intakeSource).toBe("sample");
    expect(sample.missingFields).toHaveLength(0);

    const file = computeIntakeReadiness({
      manualIntake: EMPTY_MANUAL_INTAKE,
      conversationalAnswered: 0,
      uploadedFileCount: 1,
      sampleLoaded: false,
      sampleIntakeLoaded: false,
    });
    expect(file.hasIntakeData).toBe(true);
    expect(file.intakeSource).toBe("file");
    expect(file.missingFields).toHaveLength(0);
  });
});

describe("persistent registration, reload, upload, and sign out flow", () => {
  beforeEach(() => {
    window.localStorage.clear();
    clearWorkflowState();
  });

  it("starts locked, persists registration across reload, tracks uploads, and resets on sign out", async () => {
    const first = render(
      <AppStateProvider>
        <Probe />
      </AppStateProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("hydrated")).toHaveTextContent("true"));
    expect(screen.getByTestId("registered")).toHaveTextContent("false");
    expect(screen.getByTestId("uploaded")).toHaveTextContent("false");

    // Step 2: Register business -> unlocks immediately and persists to localStorage
    act(() => {
      fireEvent.click(screen.getByText("Register"));
    });

    expect(screen.getByTestId("registered")).toHaveTextContent("true");
    expect(screen.getByTestId("biz-name")).toHaveTextContent("Acme Textiles");
    const saved = readWorkflowState();
    expect(saved?.businessProfile?.name).toBe("Acme Textiles");
    expect(saved?.businessProfile?.location).toBe("Mumbai");
    expect(saved?.businessProfile?.registeredAt).toBeTruthy();

    // Step 3: Simulate full browser reload by unmounting and remounting provider
    first.unmount();
    render(
      <AppStateProvider>
        <Probe />
      </AppStateProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("hydrated")).toHaveTextContent("true"));
    expect(screen.getByTestId("registered")).toHaveTextContent("true");
    expect(screen.getByTestId("biz-name")).toHaveTextContent("Acme Textiles");
    expect(screen.getByTestId("uploaded")).toHaveTextContent("false");

    // Step 4: Loading/uploading data flips hasUploadedData and persists
    act(() => {
      fireEvent.click(screen.getByText("Load Sample"));
    });
    expect(screen.getByTestId("uploaded")).toHaveTextContent("true");
    expect(window.localStorage.getItem(WORKFLOW_STORAGE_KEY)).toContain("sales_2026.csv");

    // Step 4b: Adding extra files persists across reload, counts toward hasUploadedData, and clears on sign out
    act(() => {
      fireEvent.click(screen.getByText("Add Extra"));
    });
    expect(screen.getByTestId("extra-count")).toHaveTextContent("1");
    expect(screen.getByTestId("upload-count")).toHaveTextContent("4");
    expect(window.localStorage.getItem(WORKFLOW_STORAGE_KEY)).toContain("vendor_agreements.pdf");

    // Step 5: Sign out clears state + extraFiles + localStorage and re-locks tabs
    act(() => {
      fireEvent.click(screen.getByText("Sign Out"));
    });
    expect(screen.getByTestId("registered")).toHaveTextContent("false");
    expect(screen.getByTestId("uploaded")).toHaveTextContent("false");
    expect(screen.getByTestId("extra-count")).toHaveTextContent("0");
    expect(screen.getByTestId("upload-count")).toHaveTextContent("0");
    expect(screen.getByTestId("biz-name")).toHaveTextContent("none");
    expect(window.localStorage.getItem(WORKFLOW_STORAGE_KEY)).toBeNull();
  });

  it("persists extra files alone across reload and supports removal", async () => {
    const first = render(
      <AppStateProvider>
        <Probe />
      </AppStateProvider>,
    );
    await waitFor(() => expect(screen.getByTestId("hydrated")).toHaveTextContent("true"));

    act(() => {
      fireEvent.click(screen.getByText("Add Extra"));
    });
    expect(screen.getByTestId("uploaded")).toHaveTextContent("true");
    expect(screen.getByTestId("upload-count")).toHaveTextContent("1");

    first.unmount();
    render(
      <AppStateProvider>
        <Probe />
      </AppStateProvider>,
    );
    await waitFor(() => expect(screen.getByTestId("hydrated")).toHaveTextContent("true"));
    expect(screen.getByTestId("uploaded")).toHaveTextContent("true");
    expect(screen.getByTestId("extra-count")).toHaveTextContent("1");

    act(() => {
      fireEvent.click(screen.getByText("Remove Extra"));
    });
    expect(screen.getByTestId("extra-count")).toHaveTextContent("0");
    expect(screen.getByTestId("uploaded")).toHaveTextContent("false");
  });

  it("locks all non-register sidebar items until registered and unlocks after registration", async () => {
    render(
      <AppStateProvider>
        <SidebarProvider>
          <AppSidebar />
          <Probe />
        </SidebarProvider>
      </AppStateProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("hydrated")).toHaveTextContent("true"));

    // Unregistered: Business Setup is a link, all 6 other sidebar tabs are disabled buttons
    expect(screen.getByRole("link", { name: "Business Setup" })).toHaveAttribute(
      "href",
      "/register",
    );
    for (const label of [
      "Overview",
      "Data Upload",
      "Consultation Workspace",
      "Input Audit",
      "Strategy Dashboard",
      "Decision & Risk Simulator",
    ]) {
      const btn = screen.getByRole("button", { name: label });
      expect(btn).toHaveAttribute("aria-disabled", "true");
    }
    expect(screen.getByTestId("unregistered-business")).toBeInTheDocument();
    expect(screen.queryByTestId("sign-out-button")).not.toBeInTheDocument();

    // Register -> all sidebar items turn into clickable links and Sign Out appears
    act(() => {
      fireEvent.click(screen.getByText("Register"));
    });

    for (const label of [
      "Overview",
      "Business Setup",
      "Data Upload",
      "Consultation Workspace",
      "Input Audit",
      "Strategy Dashboard",
      "Decision & Risk Simulator",
    ]) {
      expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
    }
    expect(screen.getByTestId("active-business")).toHaveTextContent("Acme Textiles");
    expect(screen.getByTestId("sign-out-button")).toBeInTheDocument();

    // Sign out -> footer resets and tabs lock again
    act(() => {
      fireEvent.click(screen.getByTestId("sign-out-button"));
    });

    expect(screen.getByTestId("unregistered-business")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Strategy Dashboard" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  });

  it("renders upload prompt linking to /upload in EmptyDataCard", () => {
    render(
      <EmptyDataCard
        title="Upload your business data first"
        description="Add files to continue."
        ctaLabel="Upload Business Data"
      />,
    );
    expect(screen.getByText("Upload your business data first")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Upload Business Data/i })).toHaveAttribute(
      "href",
      "/upload",
    );
  });
});
