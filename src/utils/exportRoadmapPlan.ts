import type { LangCode } from "@/i18n/translations";

export type RoadmapPlanPrintPayload = {
  lang: LangCode;
  title: string;
  badge: string;
  summary: { label: string; value: string }[];
  columns: {
    phase: string;
    action: string;
    why: string;
    outcome: string;
    owner: string;
  };
  assumptions: string;
  procedureHeading?: string;
  metricsHeading?: string;
  stepLabel?: string;
  tasks: {
    phase: string;
    title: string;
    instruction: string;
    why: string;
    outcome: string;
    owner: string;
    completed: boolean;
    steps?: string[];
    metrics?: string[];
  }[];
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export function buildRoadmapPlanHtml(payload: RoadmapPlanPrintPayload): string {
  const headers = [
    payload.columns.phase,
    payload.columns.action,
    payload.columns.why,
    payload.columns.outcome,
    payload.columns.owner,
  ];
  const procedureHeading = payload.procedureHeading ?? "Detailed Procedure";
  const metricsHeading = payload.metricsHeading ?? "Target Outcomes & Metrics";
  const stepLabel = payload.stepLabel ?? "Step";

  return `<!doctype html>
<html lang="${escapeHtml(payload.lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(payload.title)}</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    * { box-sizing: border-box; }
    body { background: #ffffff; color: #1c1917; font: 9.5pt/1.48 Arial, sans-serif; margin: 0; }
    header { align-items: flex-start; border-bottom: 1.5px solid #1c1917; display: flex; justify-content: space-between; gap: 16px; padding-bottom: 12px; }
    h1 { font-size: 18pt; margin: 0; }
    .badge { background: #fdf8f2; border: 1px solid #b45309; border-radius: 999px; color: #92400e; font-size: 8pt; font-weight: 700; padding: 4px 10px; white-space: nowrap; }
    .summary { background: #faf9f6; border: 1px solid #e5e2dc; display: grid; grid-template-columns: repeat(3, 1fr); margin: 12px 0; }
    .summary div { padding: 8px 10px; }
    .summary div + div { border-left: 1px solid #e5e2dc; }
    .label { color: #57534e; display: block; font-size: 7.5pt; margin-bottom: 2px; text-transform: uppercase; letter-spacing: 0.05em; }
    table { border-collapse: collapse; table-layout: fixed; width: 100%; }
    th, td { border: 1px solid #d6d3cd; overflow-wrap: anywhere; padding: 8px; text-align: left; vertical-align: top; }
    th { background: #f6f5f2; color: #57534e; font-size: 8pt; }
    th:first-child { width: 15%; }
    th:nth-child(2) { width: 35%; }
    th:nth-child(3) { width: 17%; }
    th:nth-child(4) { width: 18%; }
    th:nth-child(5) { width: 15%; }
    tr { break-inside: avoid; page-break-inside: avoid; }
    .action { font-weight: 700; font-size: 9.5pt; }
    .instruction { color: #44403c; margin-top: 3px; }
    .sop { background: #faf7f2; border: 1px solid #e5e2dc; border-radius: 6px; break-inside: avoid; margin-top: 8px; padding: 8px 10px; }
    .sop-title { color: #92400e; font-size: 7.5pt; font-weight: 700; letter-spacing: 0.06em; margin: 0 0 5px; text-transform: uppercase; }
    .sop-steps { margin: 0; padding: 0; list-style: none; }
    .sop-steps li { break-inside: avoid; font-size: 8.5pt; line-height: 1.45; margin-bottom: 4px; }
    .sop-steps li strong { color: #1c1917; }
    .sop-metrics { border-top: 1px solid #e5e2dc; margin-top: 6px; padding-top: 5px; }
    .sop-metrics ul { margin: 3px 0 0 14px; padding: 0; }
    .sop-metrics li { font-size: 8.2pt; color: #44403c; line-height: 1.4; margin-bottom: 2px; }
    .outcome-pill { background: #fef3c7; border-radius: 4px; color: #92400e; display: inline-block; font-size: 8.5pt; font-weight: 600; padding: 3px 6px; }
    .assumptions { border-top: 1px solid #e5e2dc; color: #57534e; font-size: 8pt; margin-top: 12px; padding-top: 8px; }
    @media print { thead { display: table-header-group; } .no-print { display: none !important; } }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(payload.title)}</h1>
    <div class="badge">${escapeHtml(payload.badge)}</div>
  </header>
  <section class="summary">
    ${payload.summary
      .map(
        (item) =>
          `<div><span class="label">${escapeHtml(item.label)}</span><strong>${escapeHtml(item.value)}</strong></div>`,
      )
      .join("")}
  </section>
  <table>
    <thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>
    <tbody>
      ${payload.tasks
        .map((task) => {
          const stepsHtml =
            task.steps && task.steps.length > 0
              ? `<div class="sop">
                  <p class="sop-title">${escapeHtml(procedureHeading)}</p>
                  <ol class="sop-steps">
                    ${task.steps
                      .map(
                        (s, i) =>
                          `<li><strong>${escapeHtml(stepLabel)} ${i + 1}:</strong> ${escapeHtml(s)}</li>`,
                      )
                      .join("")}
                  </ol>
                  ${
                    task.metrics && task.metrics.length > 0
                      ? `<div class="sop-metrics">
                          <p class="sop-title">${escapeHtml(metricsHeading)}</p>
                          <ul>${task.metrics.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}</ul>
                        </div>`
                      : ""
                  }
                </div>`
              : "";
          return `<tr>
            <td>${task.completed ? "☑" : "☐"} ${escapeHtml(task.phase)}</td>
            <td><span class="action">${escapeHtml(task.title)}</span><div class="instruction">${escapeHtml(task.instruction)}</div>${stepsHtml}</td>
            <td>${escapeHtml(task.why)}</td>
            <td><span class="outcome-pill">${escapeHtml(task.outcome)}</span></td>
            <td>${escapeHtml(task.owner)}</td>
          </tr>`;
        })
        .join("")}
    </tbody>
  </table>
  <p class="assumptions">${escapeHtml(payload.assumptions)}</p>
</body>
</html>`;
}

export function exportRoadmapPlanPdf(payload: RoadmapPlanPrintPayload): boolean {
  if (typeof window === "undefined") return false;
  const html = buildRoadmapPlanHtml(payload);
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
