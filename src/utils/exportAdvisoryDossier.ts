import type { Decision } from "@/lib/app-state";
import { inr, signedPct, type simulate } from "@/lib/simulator";

type SimResult = ReturnType<typeof simulate>;
import { ACTIONS, IMPACT } from "@/lib/workspace-data";

export type DossierOptions = {
  includeAgentLogs: boolean;
  includeFinancialCharts: boolean;
  includeActionQueue: boolean;
};

export type DossierPayload = {
  businessName: string;
  businessPriority: string;
  industry: string;
  location: string;
  generatedAt: Date;
  sim: SimResult;
  decisions: Record<string, Decision>;
  options: DossierOptions;
};

export type DossierAgentLog = {
  agent: string;
  role: string;
  finding: string;
  confidence: string;
};

export const DOSSIER_AGENT_LOGS: DossierAgentLog[] = [
  {
    agent: "Market Research Agent",
    role: "External Benchmarks",
    finding: "Local apparel markdown campaigns up 12%; mid-week footfall trailing weekends by 14%.",
    confidence: "89%",
  },
  {
    agent: "Business Analysis Agent",
    role: "Internal Diagnosis",
    finding: "28.4% slow-moving winter stock tying up Rs 1.45L; gross margin compressed to 31.2%.",
    confidence: "92%",
  },
  {
    agent: "Prediction Agent",
    role: "90-Day Forecast",
    finding: "Expected cash recovery +14% with targeted clearance; downside risk if stock held.",
    confidence: "78%",
  },
  {
    agent: "Risk Review Agent",
    role: "Safeguard Gate",
    finding: "Validated 4% clearance margin hit; flagged stockout buffer for top-selling basics.",
    confidence: "90%",
  },
];

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function decisionLabel(decision: Decision | undefined): string {
  if (decision === "approved") return "Approved";
  if (decision === "deferred") return "Deferred";
  return "Awaiting Approval";
}

function decisionColor(decision: Decision | undefined): string {
  if (decision === "approved") return "background:#D1FAE5;color:#065F46;";
  if (decision === "deferred") return "background:#F5F5F4;color:#57534E;";
  return "background:#FFEDD5;color:#B45309;";
}

export function buildProjectionSvg(sim: SimResult, width = 520, height = 132): string {
  const padX = 28;
  const padY = 16;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  const values = sim.series.flatMap((pt) => [pt.best, pt.expected, pt.downside]);
  const minVal = Math.min(...values, 0);
  const maxVal = Math.max(...values, 1);
  const span = Math.max(1, maxVal - minVal);
  const stepX = sim.series.length > 1 ? innerW / (sim.series.length - 1) : innerW;

  const toPath = (key: "best" | "expected" | "downside") =>
    sim.series
      .map((pt, i) => {
        const x = padX + i * stepX;
        const y = padY + innerH - ((pt[key] - minVal) / span) * innerH;
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ");

  const gridYs = [0, 0.5, 1].map((t) => padY + innerH * t);
  return `
    <svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="90-day cash flow projection curves">
      ${gridYs.map((y) => `<line x1="${padX}" y1="${y.toFixed(1)}" x2="${width - padX}" y2="${y.toFixed(1)}" stroke="#E5E2DC" stroke-width="1" />`).join("")}
      <path d="${toPath("downside")}" fill="none" stroke="#B91C1C" stroke-width="2" stroke-dasharray="4 3" />
      <path d="${toPath("expected")}" fill="none" stroke="#B45309" stroke-width="2.5" />
      <path d="${toPath("best")}" fill="none" stroke="#059669" stroke-width="2" />
      <text x="${padX}" y="${height - 2}" font-size="12" fill="#57534E">Day 0</text>
      <text x="${width / 2}" y="${height - 2}" text-anchor="middle" font-size="12" fill="#57534E">Day 45</text>
      <text x="${width - padX}" y="${height - 2}" text-anchor="end" font-size="12" fill="#57534E">Day 90</text>
    </svg>
  `;
}

export function buildDossierHtml(payload: DossierPayload): string {
  const {
    businessName,
    businessPriority,
    industry,
    location,
    generatedAt,
    sim,
    decisions,
    options,
  } = payload;
  const formattedDate = generatedAt.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const safeName = escapeHtml(businessName);
  const safeMeta = escapeHtml(
    [businessPriority + " Focus", industry, location].filter(Boolean).join(" · "),
  );

  const summaryCards = (
    [
      { label: "Best Case (Upside)", data: sim.scenarios.best, accent: "#059669" },
      { label: "Expected Strategy (Base)", data: sim.scenarios.expected, accent: "#B45309" },
      { label: "Downside Risk (Stress)", data: sim.scenarios.downside, accent: "#B91C1C" },
    ] as const
  )
    .map(
      (s) => `
      <div class="metric-card">
        <div class="metric-label">${s.label}</div>
        <div class="metric-value" style="color:${s.accent}">${escapeHtml(inr(s.data.cash))}</div>
        <div class="metric-sub">Revenue ${escapeHtml(signedPct(s.data.revenuePct))} · Margin ${s.data.margin.toFixed(1)}% · Risk ${s.data.riskLabel} (${s.data.risk}%)</div>
      </div>`,
    )
    .join("");

  const chartsSection = options.includeFinancialCharts
    ? `
      <section class="card">
        <div class="section-head">
          <h2>2. Cash-Flow &amp; KPI Projections</h2>
          <div class="legend">
            <span><i style="background:#059669"></i>Best</span>
            <span><i style="background:#B45309"></i>Expected</span>
            <span><i style="background:#B91C1C"></i>Downside</span>
          </div>
        </div>
        ${buildProjectionSvg(sim)}
        <table class="kpi-table">
          <thead>
            <tr>
              <th>KPI</th>
              <th>Baseline</th>
              <th>Actual</th>
              <th>90-Day Target</th>
            </tr>
          </thead>
          <tbody>
            ${IMPACT.map(
              (row) => `
              <tr>
                <td><strong>${escapeHtml(row.metric)}</strong></td>
                <td>${row.baseline}${row.unit}</td>
                <td>${row.actual}${row.unit}</td>
                <td style="color:#065F46;font-weight:600">${row.target}${row.unit}</td>
              </tr>`,
            ).join("")}
          </tbody>
        </table>
      </section>`
    : "";

  const logsSection = options.includeAgentLogs
    ? `
      <section class="card">
        <h2>3. Agent Consultations Log</h2>
        <div class="log-grid">
          ${DOSSIER_AGENT_LOGS.map(
            (log) => `
            <div class="log-item">
              <div class="log-top">
                <strong>${escapeHtml(log.agent)}</strong>
                <span class="pill-neutral">${escapeHtml(log.confidence)}</span>
              </div>
              <div class="log-role">${escapeHtml(log.role)}</div>
              <p>${escapeHtml(log.finding)}</p>
            </div>`,
          ).join("")}
        </div>
      </section>`
    : "";

  const actionsSection = options.includeActionQueue
    ? `
      <section class="card">
        <h2>4. Approved 30/60/90-Day Operational Action Queue</h2>
        <table class="kpi-table">
          <thead>
            <tr>
              <th>Action</th>
              <th>Capital Freed</th>
              <th>Risk</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${ACTIONS.map((a) => {
              const status = decisions[a.id];
              return `
              <tr>
                <td>${escapeHtml(a.action)}</td>
                <td>${escapeHtml(a.capital)}</td>
                <td>${escapeHtml(a.risk)}</td>
                <td><span class="status-pill" style="${decisionColor(status)}">${decisionLabel(status)}</span></td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </section>`
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Stratwise Executive Advisory Dossier - ${safeName}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 20px;
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      background: #F6F5F2;
      color: #1C1917;
      font-size: 13px;
      line-height: 1.5;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet { max-width: 820px; margin: 0 auto; }
    .banner {
      background: #1C1917;
      color: #FFFFFF;
      border-radius: 12px;
      padding: 22px 24px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 16px;
    }
    .eyebrow {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #D97706;
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    h1 { margin: 0; font-size: 20px; line-height: 1.2; font-weight: 700; }
    .banner-sub { margin-top: 6px; font-size: 13px; color: #D6D3CD; }
    .banner-date { font-size: 12px; color: #D6D3CD; white-space: nowrap; }
    .card {
      background: #FFFFFF;
      border: 1px solid #E5E2DC;
      border-radius: 12px;
      padding: 18px 20px;
      margin-bottom: 14px;
      break-inside: avoid;
    }
    h2 { margin: 0 0 12px; font-size: 15px; font-weight: 700; color: #1C1917; }
    .section-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 10px; }
    .section-head h2 { margin: 0; }
    .legend { display: flex; gap: 12px; font-size: 12px; color: #57534E; }
    .legend span { display: inline-flex; align-items: center; gap: 5px; }
    .legend i { display: inline-block; width: 10px; height: 10px; border-radius: 2px; }
    .metrics-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    .metric-card { background: #FAF9F6; border: 1px solid #E5E2DC; border-radius: 10px; padding: 12px; }
    .metric-label { font-size: 12px; font-weight: 600; color: #57534E; }
    .metric-value { margin-top: 4px; font-size: 20px; font-weight: 700; font-variant-numeric: tabular-nums; }
    .metric-sub { margin-top: 4px; font-size: 12px; color: #57534E; }
    .log-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .log-item { background: #FAF9F6; border: 1px solid #E5E2DC; border-radius: 8px; padding: 12px; }
    .log-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 13px; }
    .log-role { font-size: 12px; color: #B45309; font-weight: 600; margin: 2px 0 6px; }
    .log-item p { margin: 0; font-size: 12px; color: #44403C; }
    .pill-neutral, .status-pill {
      display: inline-block;
      border-radius: 999px;
      padding: 2px 8px;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    .pill-neutral { background: #FFFFFF; border: 1px solid #E5E2DC; color: #44403C; }
    .kpi-table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 12px; }
    .kpi-table th {
      text-align: left;
      padding: 8px;
      background: #FAF9F6;
      border-bottom: 1px solid #E5E2DC;
      color: #57534E;
      font-weight: 600;
    }
    .kpi-table td { padding: 8px; border-bottom: 1px solid #E5E2DC; color: #1C1917; font-variant-numeric: tabular-nums; }
    .kpi-table tr:last-child td { border-bottom: none; }
    .foot { margin-top: 10px; text-align: center; font-size: 12px; color: #57534E; }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .sheet { max-width: none; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <header class="banner">
      <div>
        <div class="eyebrow">Stratwise Executive Advisory Dossier</div>
        <h1>${safeName} - 90-Day Operational Strategy</h1>
        <div class="banner-sub">${safeMeta}</div>
      </div>
      <div class="banner-date">Generated ${escapeHtml(formattedDate)}</div>
    </header>

    <section class="card">
      <h2>1. Executive Strategy Summary</h2>
      <div class="metrics-grid">${summaryCards}</div>
    </section>

    ${chartsSection}
    ${logsSection}
    ${actionsSection}

    <footer class="foot">
      Prepared with Stratwise AI Strategy Consultant · Sample / Illustrative Data · Human Approval Required for Financial and Operational Changes
    </footer>
  </div>
</body>
</html>`;
}

export function exportAdvisoryDossier(payload: DossierPayload): boolean {
  if (typeof window === "undefined") return false;
  const html = buildDossierHtml(payload);

  // Prefer a clean hidden iframe so print/Save as PDF works even when popups are blocked.
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  const frameDoc = iframe.contentDocument ?? iframe.contentWindow?.document;
  if (!frameDoc || !iframe.contentWindow) {
    iframe.remove();
    const popup = window.open("", "_blank", "width=900,height=720");
    if (!popup) return false;
    popup.document.open();
    popup.document.write(html);
    popup.document.close();
    popup.focus();
    popup.print();
    return true;
  }

  frameDoc.open();
  frameDoc.write(html);
  frameDoc.close();

  window.setTimeout(() => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      window.setTimeout(() => iframe.remove(), 1500);
    }
  }, 150);

  return true;
}
