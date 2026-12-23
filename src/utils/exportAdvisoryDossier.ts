import type { Decision } from "@/lib/app-state";
import { INTELLIGENCE_LAYERS, TRUST_PILLARS } from "@/lib/methodology";
import { inr, signedPct, type simulate } from "@/lib/simulator";
import {
  ACTIONS,
  IMPACT,
  impactVariance,
  KPIS,
  RECOMMENDATIONS,
  ROADMAP,
  SWOT,
  type ImpactRow,
  type RoadmapPhase,
} from "@/lib/workspace-data";

type SimResult = ReturnType<typeof simulate>;

export type DossierOptions = {
  includeExecutiveSummary: boolean;
  includeKpiCards: boolean;
  includeSwot: boolean;
  includeFinancialCharts: boolean;
  includeRecommendations: boolean;
  includePlan30: boolean;
  includePlan60: boolean;
  includePlan90: boolean;
  includeAgentLogs: boolean;
  includeActionQueue: boolean;
  includeMethodology: boolean;
};

export const DEFAULT_DOSSIER_OPTIONS: DossierOptions = {
  includeExecutiveSummary: true,
  includeKpiCards: true,
  includeSwot: true,
  includeFinancialCharts: true,
  includeRecommendations: true,
  includePlan30: true,
  includePlan60: true,
  includePlan90: true,
  includeAgentLogs: true,
  includeActionQueue: true,
  includeMethodology: true,
};

export type DossierOptionItem = {
  key: keyof DossierOptions;
  label: string;
};

export const DOSSIER_OPTION_ITEMS: DossierOptionItem[] = [
  { key: "includeExecutiveSummary", label: "Executive Summary & Scenario Cards" },
  { key: "includeKpiCards", label: "Top KPI Cards & Sparklines" },
  { key: "includeSwot", label: "SWOT Analysis (2x2 Grid)" },
  {
    key: "includeFinancialCharts",
    label: "90-Day Forecast Chart & KPI Impact Comparison Charts/Table",
  },
  { key: "includeRecommendations", label: "Ranked Strategy Recommendations Table" },
  { key: "includePlan30", label: "30-Day Stabilization Plan Table" },
  { key: "includePlan60", label: "60-Day Optimization Plan Table" },
  { key: "includePlan90", label: "90-Day Growth / Scale Plan Table" },
  { key: "includeAgentLogs", label: "Agent Consultations Log Table" },
  { key: "includeActionQueue", label: "Operational Action Queue Table" },
  { key: "includeMethodology", label: "Methodology, Sources & Guardrails" },
];

export type DossierPayload = {
  businessName: string;
  businessPriority: string;
  industry: string;
  location: string;
  generatedAt: Date;
  sim: SimResult;
  decisions: Record<string, Decision>;
  roadmapDone: Record<string, boolean>;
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
    agent: "A. Data & Validation Agent",
    role: "Data Integrity & Checks",
    finding:
      "Validated 1,405 rows across sales, expenses, and stock; flagged 12 missing categories and 3 duplicate IDs.",
    confidence: "96%",
  },
  {
    agent: "B. Market Research Agent",
    role: "External Benchmarks",
    finding: "Local apparel markdown campaigns up 12%; mid-week footfall trailing weekends by 14%.",
    confidence: "89%",
  },
  {
    agent: "C. Business Analysis Agent",
    role: "Revenue, Costs & SWOT",
    finding: "28.4% slow-moving winter stock tying up ₹1.45L; gross margin compressed to 31.2%.",
    confidence: "92%",
  },
  {
    agent: "D. Prediction Agent",
    role: "Scenario Forecasting",
    finding:
      "Expected 90-day cash recovery +14% with targeted clearance; downside risk if stock is held.",
    confidence: "78%",
  },
  {
    agent: "E. Strategy Agent",
    role: "Options & Prioritization",
    finding:
      "Ranked options by impact, cost, effort, timing, and resources into a 30/60/90-day roadmap.",
    confidence: "86%",
  },
  {
    agent: "F. Risk Review Agent",
    role: "Feasibility & Safeguards",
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

function decisionStyle(decision: Decision | undefined): string {
  if (decision === "approved") return "background:#D1FAE5;color:#065F46;";
  if (decision === "deferred") return "background:#F5F5F4;color:#57534E;";
  return "background:#FFEDD5;color:#B45309;";
}

function formatImpactValue(row: ImpactRow, value: number): string {
  const needsDecimal =
    row.unit === "x" || !Number.isInteger(row.baseline) || !Number.isInteger(row.actual);
  const formatted = needsDecimal ? value.toFixed(1) : String(value);
  return `${formatted}${row.unit}`;
}

function buildSparklineSvg(data: number[], width = 88, height = 28): string {
  if (data.length === 0) return "";
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = Math.max(0.001, max - min);
  const stepX = data.length > 1 ? (width - 4) / (data.length - 1) : 0;
  const pts = data
    .map((v, i) => {
      const x = 2 + i * stepX;
      const y = height - 4 - ((v - min) / span) * (height - 8);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg"><polyline points="${pts}" fill="none" stroke="#B45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>`;
}

export function buildProjectionSvg(sim: SimResult, width = 660, height = 148): string {
  const padX = 32;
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

function buildGroupedBarsSvg(row: ImpactRow): string {
  const width = 210;
  const height = 112;
  const baseY = 92;
  const maxBarH = 62;
  const maxVal = Math.max(row.baseline, row.actual, row.target, 1) * 1.15;
  const bars = [
    { label: "Base", value: row.baseline, color: "#B45309", x: 30 },
    { label: "Actual", value: row.actual, color: "#D97706", x: 86 },
    { label: "Target", value: row.target, color: "#059669", x: 142 },
  ];

  const barRects = bars
    .map((b) => {
      const h = Math.max(8, (b.value / maxVal) * maxBarH);
      const y = baseY - h;
      const textVal = escapeHtml(formatImpactValue(row, b.value));
      return `
        <text x="${b.x + 19}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#1C1917">${textVal}</text>
        <rect x="${b.x}" y="${y.toFixed(1)}" width="38" height="${h.toFixed(1)}" rx="3" fill="${b.color}" />
        <text x="${b.x + 19}" y="${height - 3}" text-anchor="middle" font-size="11" fill="#57534E">${b.label}</text>
      `;
    })
    .join("");

  return `
    <div class="mini-chart">
      <div class="mini-chart-title">${escapeHtml(row.metric)}</div>
      <svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <line x1="16" y1="${baseY}" x2="${width - 16}" y2="${baseY}" stroke="#E5E2DC" stroke-width="1" />
        ${barRects}
      </svg>
    </div>
  `;
}

function renderHorizonTable(phase: RoadmapPhase, roadmapDone: Record<string, boolean>): string {
  const completedCount = phase.tasks.filter(
    (_, idx) => roadmapDone[`${phase.id}-${idx}`] === true,
  ).length;
  const totalCount = phase.tasks.length;
  const pct = totalCount > 0 ? Math.floor((completedCount / totalCount) * 100) : 0;

  const metaTags = phase.tags
    .map(
      (tag) =>
        `<span class="meta-chip"><strong>${escapeHtml(tag.label)}:</strong> ${escapeHtml(tag.value)}</span>`,
    )
    .join("");

  const rows = phase.tasks
    .map((task, idx) => {
      const done = roadmapDone[`${phase.id}-${idx}`] === true;
      const badge = done
        ? { label: "Completed", style: "background:#D1FAE5;color:#065F46;" }
        : task.pendingStatus === "action-required"
          ? { label: "Action Required", style: "background:#FFEDD5;color:#B45309;" }
          : { label: "Upcoming", style: "background:#F3F4F6;color:#4B5563;" };

      return `
        <tr>
          <td class="num" style="width:6%;">${idx + 1}</td>
          <td style="width:27%;"><strong>${escapeHtml(task.title)}</strong></td>
          <td style="width:49%;color:#44403C;">${escapeHtml(task.instruction)}</td>
          <td style="width:18%;"><span class="status-pill" style="${badge.style}">${badge.label}</span></td>
        </tr>`;
    })
    .join("");

  return `
    <section class="card horizon-block">
      <div class="horizon-head">
        <div>
          <h2>${escapeHtml(phase.planTitle)}</h2>
          <div class="horizon-sub">${escapeHtml(phase.subtitle)}</div>
        </div>
        <div class="progress-badge">${completedCount} of ${totalCount} done (${pct}%)</div>
      </div>
      <div class="meta-row">${metaTags}</div>
      <table class="data-table">
        <thead>
          <tr>
            <th class="num" style="width:6%;">#</th>
            <th style="width:27%;">Task</th>
            <th style="width:49%;">What to Do (Execution Detail)</th>
            <th style="width:18%;">Status</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="horizon-foot"><strong>Next Milestone:</strong> ${escapeHtml(phase.nextMilestone)}</div>
    </section>`;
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
    roadmapDone,
    options,
  } = payload;
  const formattedDate = generatedAt.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const safeName = escapeHtml(businessName);
  const safeMeta = escapeHtml(
    [`${businessPriority} Focus`, industry, location].filter(Boolean).join(" · "),
  );

  const sections: string[] = [];

  if (options.includeExecutiveSummary) {
    const cards = (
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

    sections.push(`
      <section class="card">
        <h2>Executive Strategy Summary</h2>
        <div class="metrics-grid">${cards}</div>
      </section>`);
  }

  if (options.includeKpiCards) {
    const kpiHtml = KPIS.map(
      (kpi) => `
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="metric-label">${escapeHtml(kpi.label)}</span>
          <span class="pill-neutral">${escapeHtml(kpi.tag)}</span>
        </div>
        <div class="kpi-body">
          <div>
            <div class="kpi-value">${escapeHtml(kpi.value)}</div>
            <div class="kpi-note">${escapeHtml(kpi.note)}</div>
          </div>
          ${buildSparklineSvg(kpi.trend)}
        </div>
      </div>`,
    ).join("");

    sections.push(`
      <section class="card">
        <h2>Top KPI Snapshot &amp; Sparklines</h2>
        <div class="kpi-grid">${kpiHtml}</div>
      </section>`);
  }

  if (options.includeSwot) {
    const swotBadge: Record<string, string> = {
      Strengths: "background:#D1FAE5;color:#15803D;",
      Weaknesses: "background:#FEE2E2;color:#B91C1C;",
      Opportunities: "background:#E0F2FE;color:#0369A1;",
      Threats: "background:#FEF3C7;color:#B45309;",
    };
    const swotHtml = SWOT.map(
      (q) => `
      <div class="swot-cell">
        <span class="status-pill" style="${swotBadge[q.title] ?? ""}">${escapeHtml(q.title)}</span>
        <ul>${q.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </div>`,
    ).join("");

    sections.push(`
      <section class="card">
        <h2>SWOT Analysis (Root Cause Diagnosis)</h2>
        <div class="swot-grid">${swotHtml}</div>
      </section>`);
  }

  if (options.includeFinancialCharts) {
    const groupedBars = IMPACT.map((row) => buildGroupedBarsSvg(row)).join("");
    const impactRows = IMPACT.map(
      (row) => `
      <tr>
        <td style="width:28%;"><strong>${escapeHtml(row.metric)}</strong></td>
        <td class="num" style="width:17%;">${escapeHtml(formatImpactValue(row, row.baseline))}</td>
        <td class="num" style="width:18%;">${escapeHtml(formatImpactValue(row, row.actual))}</td>
        <td class="num" style="width:18%;color:#065F46;font-weight:600;">${escapeHtml(formatImpactValue(row, row.target))}</td>
        <td class="num" style="width:19%;color:#B45309;font-weight:600;">${escapeHtml(impactVariance(row))}</td>
      </tr>`,
    ).join("");

    sections.push(`
      <section class="card">
        <div class="section-head">
          <h2>90-Day Forecast &amp; KPI Impact Comparison</h2>
          <div class="legend">
            <span><i style="background:#059669"></i>Best / Target</span>
            <span><i style="background:#B45309"></i>Expected / Baseline</span>
            <span><i style="background:#D97706"></i>Actual</span>
            <span><i style="background:#B91C1C"></i>Downside</span>
          </div>
        </div>
        <div class="chart-wrap">${buildProjectionSvg(sim)}</div>
        <div class="mini-chart-grid">${groupedBars}</div>
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:28%;">KPI Metric</th>
              <th class="num" style="width:17%;">Baseline</th>
              <th class="num" style="width:18%;">Current Actual</th>
              <th class="num" style="width:18%;">90-Day Target</th>
              <th class="num" style="width:19%;">Trend / Delta</th>
            </tr>
          </thead>
          <tbody>${impactRows}</tbody>
        </table>
      </section>`);
  }

  if (options.includeRecommendations) {
    const recRows = RECOMMENDATIONS.map((rec) => {
      const findLevel = (label: string) => rec.badges.find((b) => b.label === label)?.level ?? "-";
      const status = decisions[rec.id];
      return `
      <tr>
        <td class="num" style="width:7%;">#${rec.rank}</td>
        <td style="width:37%;">
          <strong>${escapeHtml(rec.title)}</strong>
          <div class="cell-note">${escapeHtml(rec.summary)}</div>
        </td>
        <td style="width:10%;">${escapeHtml(findLevel("Impact"))}</td>
        <td style="width:9%;">${escapeHtml(findLevel("Cost"))}</td>
        <td style="width:9%;">${escapeHtml(findLevel("Effort"))}</td>
        <td style="width:10%;">${escapeHtml(findLevel("Risk"))}</td>
        <td style="width:18%;"><span class="status-pill" style="${decisionStyle(status)}">${decisionLabel(status)}</span></td>
      </tr>`;
    }).join("");

    sections.push(`
      <section class="card">
        <h2>Ranked Strategy Recommendations</h2>
        <table class="data-table">
          <thead>
            <tr>
              <th class="num" style="width:7%;">Rank</th>
              <th style="width:37%;">Strategy Recommendation</th>
              <th style="width:10%;">Impact</th>
              <th style="width:9%;">Cost</th>
              <th style="width:9%;">Effort</th>
              <th style="width:10%;">Risk</th>
              <th style="width:18%;">Status</th>
            </tr>
          </thead>
          <tbody>${recRows}</tbody>
        </table>
      </section>`);
  }

  const d30 = ROADMAP.find((p) => p.id === "d30");
  const d60 = ROADMAP.find((p) => p.id === "d60");
  const d90 = ROADMAP.find((p) => p.id === "d90");
  if (options.includePlan30 && d30) sections.push(renderHorizonTable(d30, roadmapDone));
  if (options.includePlan60 && d60) sections.push(renderHorizonTable(d60, roadmapDone));
  if (options.includePlan90 && d90) sections.push(renderHorizonTable(d90, roadmapDone));

  if (options.includeAgentLogs) {
    const logRows = DOSSIER_AGENT_LOGS.map(
      (log) => `
      <tr>
        <td style="width:24%;"><strong>${escapeHtml(log.agent)}</strong></td>
        <td style="width:19%;color:#B45309;font-weight:600;">${escapeHtml(log.role)}</td>
        <td class="num" style="width:13%;">${escapeHtml(log.confidence)}</td>
        <td style="width:44%;color:#44403C;">${escapeHtml(log.finding)}</td>
      </tr>`,
    ).join("");

    sections.push(`
      <section class="card">
        <h2>Agent Consultations Log (6-Agent Roster)</h2>
        <div class="horizon-foot" style="margin-top:0;margin-bottom:10px;">
          <strong>Central AI Orchestrator:</strong> Coordinates the request, assigns tasks across specialist agents A-F, combines findings, and asks for missing info.
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:24%;">Agent</th>
              <th style="width:19%;">Role / Focus</th>
              <th class="num" style="width:13%;">Confidence</th>
              <th style="width:44%;">Key Finding &amp; Evidence</th>
            </tr>
          </thead>
          <tbody>${logRows}</tbody>
        </table>
        <div class="horizon-foot">
          <strong>Quality Check Before Advice:</strong> Verified evidence, calculations, source dates, stated assumptions, and overconfidence calibration before delivery.
        </div>
      </section>`);
  }

  if (options.includeActionQueue) {
    const actionRows = ACTIONS.map((a) => {
      const status = decisions[a.id];
      return `
      <tr>
        <td style="width:46%;"><strong>${escapeHtml(a.action)}</strong></td>
        <td class="num" style="width:19%;">${escapeHtml(a.capital)}</td>
        <td style="width:14%;">${escapeHtml(a.risk)}</td>
        <td style="width:21%;"><span class="status-pill" style="${decisionStyle(status)}">${decisionLabel(status)}</span></td>
      </tr>`;
    }).join("");

    sections.push(`
      <section class="card">
        <h2>Operational Action Queue</h2>
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:46%;">Action</th>
              <th class="num" style="width:19%;">Est. Capital Freed</th>
              <th style="width:14%;">Risk Level</th>
              <th style="width:21%;">Approval Status</th>
            </tr>
          </thead>
          <tbody>${actionRows}</tbody>
        </table>
      </section>`);
  }

  if (options.includeMethodology) {
    const pillarRows = TRUST_PILLARS.map(
      (p) => `
      <tr>
        <td style="width:26%;"><strong>${escapeHtml(p.title)}</strong></td>
        <td style="width:74%;color:#44403C;">${escapeHtml(p.detail)}</td>
      </tr>`,
    ).join("");

    const layerRows = INTELLIGENCE_LAYERS.map(
      (item, idx) => `
      <tr>
        <td style="width:26%;"><strong>${idx + 1}. ${escapeHtml(item.layer)}</strong></td>
        <td style="width:74%;color:#44403C;">${escapeHtml(item.scope)}</td>
      </tr>`,
    ).join("");

    sections.push(`
      <section class="card">
        <h2>Methodology, Sources &amp; Guardrails</h2>
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:26%;">Responsibility Pillar</th>
              <th style="width:74%;">Guardrail Standard</th>
            </tr>
          </thead>
          <tbody>${pillarRows}</tbody>
        </table>
        <div style="margin-top:12px;">
          <div style="font-size:12px;font-weight:700;color:#1C1917;margin-bottom:6px;">4-Layer Intelligence Architecture</div>
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:26%;">Intelligence Layer</th>
                <th style="width:74%;">Role &amp; Scope</th>
              </tr>
            </thead>
            <tbody>${layerRows}</tbody>
          </table>
        </div>
      </section>`);
  }

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Stratwise Executive Advisory Dossier - ${safeName}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600;700&display=swap" />
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm;
      @top-left { content: none; }
      @top-center { content: none; }
      @top-right { content: none; }
      @bottom-left {
        content: "Stratwise Executive Advisory Dossier - Human approval required";
        font-family: "Inter", "Noto Sans", "Segoe UI", system-ui, sans-serif;
        font-size: 9pt;
        color: #57534E;
      }
      @bottom-center { content: none; }
      @bottom-right {
        content: "Page " counter(page) " of " counter(pages);
        font-family: "Inter", "Noto Sans", "Segoe UI", system-ui, sans-serif;
        font-size: 9pt;
        color: #57534E;
      }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 18px;
      font-family: "Inter", "Noto Sans", "Segoe UI", system-ui, -apple-system, Arial, sans-serif;
      background: #F6F5F2;
      color: #1C1917;
      font-size: 12px;
      line-height: 1.48;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet { max-width: 860px; margin: 0 auto; }
    .banner {
      background: #1C1917;
      color: #FFFFFF;
      border-radius: 10px;
      padding: 20px 22px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 14px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .eyebrow {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #D97706;
      text-transform: uppercase;
      margin-bottom: 5px;
    }
    h1 { margin: 0; font-size: 19px; line-height: 1.25; font-weight: 700; }
    .banner-sub { margin-top: 5px; font-size: 12px; color: #D6D3CD; }
    .banner-date { font-size: 11px; color: #D6D3CD; white-space: nowrap; }
    .card {
      background: #FFFFFF;
      border: 1px solid #E5E2DC;
      border-radius: 10px;
      padding: 16px 18px;
      margin-bottom: 12px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    h2 { margin: 0 0 10px; font-size: 14px; font-weight: 700; color: #1C1917; }
    .section-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
    .section-head h2 { margin: 0; }
    .legend { display: flex; gap: 12px; flex-wrap: wrap; font-size: 11px; color: #57534E; }
    .legend span { display: inline-flex; align-items: center; gap: 5px; }
    .legend i { display: inline-block; width: 9px; height: 9px; border-radius: 2px; }
    .metrics-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .metric-card { background: #FAF9F6; border: 1px solid #E5E2DC; border-radius: 8px; padding: 11px 12px; break-inside: avoid; page-break-inside: avoid; }
    .metric-label { font-size: 11px; font-weight: 600; color: #57534E; }
    .metric-value { margin-top: 4px; font-size: 18px; font-weight: 700; font-variant-numeric: tabular-nums; }
    .metric-sub { margin-top: 4px; font-size: 11px; color: #57534E; }
    .kpi-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .kpi-card { background: #FAF9F6; border: 1px solid #E5E2DC; border-radius: 8px; padding: 11px 12px; break-inside: avoid; page-break-inside: avoid; }
    .kpi-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .kpi-body { margin-top: 6px; display: flex; justify-content: space-between; align-items: flex-end; gap: 10px; }
    .kpi-value { font-size: 17px; font-weight: 700; font-variant-numeric: tabular-nums; }
    .kpi-note { font-size: 11px; color: #57534E; margin-top: 2px; }
    .swot-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .swot-cell { background: #FFFFFF; border: 1px solid #E5E2DC; border-radius: 8px; padding: 10px 12px; break-inside: avoid; page-break-inside: avoid; }
    .swot-cell ul { margin: 8px 0 0; padding-left: 16px; font-size: 12px; color: #1C1917; }
    .swot-cell li { margin-bottom: 4px; }
    .chart-wrap { background: #FAF9F6; border: 1px solid #E5E2DC; border-radius: 8px; padding: 10px; margin-bottom: 10px; break-inside: avoid; page-break-inside: avoid; }
    .mini-chart-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
    .mini-chart { background: #FAF9F6; border: 1px solid #E5E2DC; border-radius: 8px; padding: 8px 10px; break-inside: avoid; page-break-inside: avoid; }
    .mini-chart-title { font-size: 11px; font-weight: 600; color: #1C1917; text-align: center; margin-bottom: 4px; }
    .horizon-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 8px; }
    .horizon-head h2 { margin: 0 0 2px; }
    .horizon-sub { font-size: 11px; color: #57534E; }
    .progress-badge { background: #D1FAE5; color: #065F46; border-radius: 999px; padding: 3px 10px; font-size: 11px; font-weight: 600; white-space: nowrap; }
    .meta-row { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
    .meta-chip { background: #F6F5F2; border: 1px solid #E5E2DC; border-radius: 6px; padding: 2px 8px; font-size: 11px; color: #44403C; }
    .horizon-foot { margin-top: 8px; padding: 7px 10px; background: #FAF9F6; border: 1px solid #E5E2DC; border-radius: 6px; font-size: 11px; color: #44403C; }
    table.data-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      font-size: 11.5px;
      border: 1px solid #E5E2DC;
    }
    table.data-table thead { display: table-header-group; }
    table.data-table tr { break-inside: avoid; page-break-inside: avoid; }
    table.data-table th {
      text-align: left;
      padding: 8px 10px;
      background: #F6F5F2;
      color: #1C1917;
      font-weight: 700;
      border: 1px solid #E5E2DC;
      word-wrap: break-word;
    }
    table.data-table td {
      padding: 8px 10px;
      border: 1px solid #E5E2DC;
      vertical-align: top;
      color: #1C1917;
      word-wrap: break-word;
    }
    table.data-table th.num, table.data-table td.num {
      text-align: right;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .cell-note { margin-top: 3px; font-size: 11px; color: #57534E; line-height: 1.4; }
    .pill-neutral, .status-pill {
      display: inline-block;
      border-radius: 999px;
      padding: 2px 8px;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
    }
    .pill-neutral { background: #FFFFFF; border: 1px solid #E5E2DC; color: #44403C; }
    .foot {
      margin-top: 12px;
      padding-top: 8px;
      border-top: 1px solid #E5E2DC;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      font-size: 11px;
      color: #57534E;
    }
    @media print {
      body { background: #FFFFFF; padding: 0; margin: 0; }
      .sheet { max-width: none; padding: 0; }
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

    ${sections.join("\n")}

    <footer class="foot">
      <span>Stratwise Executive Advisory Dossier - Human approval required for financial and operational changes</span>
      <span>Sample / Illustrative Data</span>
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
    const popup = window.open("", "_blank", "width=960,height=740");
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
