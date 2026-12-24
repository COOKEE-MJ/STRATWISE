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
  tasks: {
    phase: string;
    title: string;
    instruction: string;
    why: string;
    outcome: string;
    owner: string;
    completed: boolean;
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
  return `<!doctype html>
<html lang="${escapeHtml(payload.lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(payload.title)}</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    * { box-sizing: border-box; }
    body { color: #1c1917; font: 10pt/1.45 Arial, sans-serif; margin: 0; }
    header { align-items: flex-start; border-bottom: 1px solid #1c1917; display: flex; justify-content: space-between; gap: 16px; padding-bottom: 12px; }
    h1 { font-size: 19pt; margin: 0; }
    .badge { border: 1px solid #b45309; color: #92400e; font-size: 8pt; font-weight: 700; padding: 4px 8px; white-space: nowrap; }
    .summary { border: 1px solid #e5e2dc; display: grid; grid-template-columns: repeat(3, 1fr); margin: 12px 0; }
    .summary div { padding: 8px 10px; }
    .summary div + div { border-left: 1px solid #e5e2dc; }
    .label { color: #57534e; display: block; font-size: 8pt; margin-bottom: 2px; }
    table { border-collapse: collapse; table-layout: fixed; width: 100%; }
    th, td { border: 1px solid #a8a29e; overflow-wrap: anywhere; padding: 7px; text-align: left; vertical-align: top; }
    th { background: #f6f5f2; font-size: 8pt; }
    th:first-child { width: 15%; }
    th:nth-child(2) { width: 29%; }
    th:nth-child(3) { width: 20%; }
    th:nth-child(4) { width: 18%; }
    th:nth-child(5) { width: 18%; }
    tr { break-inside: avoid; }
    .action { font-weight: 700; }
    .assumptions { border-top: 1px solid #e5e2dc; color: #57534e; font-size: 8pt; margin-top: 12px; padding-top: 8px; }
    @media print { thead { display: table-header-group; } }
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
        .map(
          (task) => `<tr>
            <td>${task.completed ? "☑" : "☐"} ${escapeHtml(task.phase)}</td>
            <td><span class="action">${escapeHtml(task.title)}</span><br>${escapeHtml(task.instruction)}</td>
            <td>${escapeHtml(task.why)}</td>
            <td>${escapeHtml(task.outcome)}</td>
            <td>${escapeHtml(task.owner)}</td>
          </tr>`,
        )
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
