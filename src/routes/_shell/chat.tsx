import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  ChartColumn,
  ChevronDown,
  ChevronUp,
  Cpu,
  FileText,
  Search,
  Send,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { DecisionButtons } from "@/components/decision-buttons";
import { EmptyDataCard } from "@/components/empty-data-card";
import { useEvidenceCount } from "@/components/evidence-drawer";
import { ExportDossierButton } from "@/components/ExportDossierModal";
import { InfoButton } from "@/components/InfoButton";
import { MethodologyBlock } from "@/components/methodology-block";
import { PageHeader } from "@/components/page-header";
import { Pill, SampleDataPill, type Tone } from "@/components/pill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppState, type ChatAnswer, type ChatMessage } from "@/lib/app-state";
import { IMPACT, impactVariance } from "@/lib/workspace-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/chat")({
  head: () => ({
    meta: [
      { title: "Consultation Workspace - Stratwise" },
      {
        name: "description",
        content:
          "Ask Stratwise about your business and get a structured diagnosis, recommended actions and a follow-up loop, with sources.",
      },
      { property: "og:title", content: "Consultation Workspace - Stratwise" },
      {
        property: "og:description",
        content: "A structured diagnosis, recommended actions and a follow-up loop, with sources.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ChatPage,
});

const AGENTS: {
  label: string;
  status: string;
  tone: "positive" | "warning";
  info: string;
  active?: boolean;
}[] = [
  {
    label: "Data & Validation",
    status: "Verified",
    tone: "positive",
    info: "Checks input data for missing fields and inconsistencies.",
  },
  {
    label: "Market Research",
    status: "Complete",
    tone: "positive",
    info: "Benchmarks local demand, competitor activity, and sector trends.",
  },
  {
    label: "Business Analysis",
    status: "Complete",
    tone: "positive",
    info: "Examines costs, margins, and operational leakages.",
  },
  {
    label: "Prediction Agent",
    status: "Modeling",
    tone: "warning",
    info: "Forecasts revenue, stock depletion, and best/worst scenarios.",
  },
  {
    label: "Strategy Agent",
    status: "Generating",
    tone: "warning",
    info: "Formulates tailored priority action plans and bundling ideas.",
    active: true,
  },
  {
    label: "Risk Review",
    status: "Reviewing",
    tone: "warning",
    info: "Evaluates downside risks, cash constraints, and trade-offs.",
  },
];

const DIAGNOSIS = [
  {
    text: "High stock of slow-moving items (28% of winter inventory tying up ₹1.45L in capital)",
    agent: "Business Agent",
  },
  { text: "Footfall decline on weekdays (−14% mid-week drop)", agent: "Market Research Agent" },
  { text: "Ad spending increased +18% without proportional sales lift", agent: "Business Agent" },
];
const ACTIONS_LIST: { text: string; agents: string; tone: Tone }[] = [
  {
    text: "Targeted Clearance Markdown & Bundling on Slow-Moving Stock (Unlocks Est. ₹1.2L cash flow in 30 days)",
    agents: "Strategy Agent · Risk Reviewed",
    tone: "warning",
  },
  {
    text: "Reallocate Weekday Ad Spend to Customer Loyalty Retention Offers",
    agents: "Strategy Agent · Market Research",
    tone: "positive",
  },
  {
    text: "Pause Winter Apparel Reorders & Adjust Stock Replenishment Thresholds",
    agents: "Prediction Agent · Risk Reviewed",
    tone: "warning",
  },
];
const SPECIALISTS = [
  {
    title: "Market Research",
    Icon: Search,
    text: "Competitor markdown campaigns up 12% locally in apparel.",
  },
  {
    title: "Business Analysis",
    Icon: ChartColumn,
    text: "Gross margin down to 31.2% from 34%. Inventory turnover down to 1.8x.",
  },
  {
    title: "Prediction",
    Icon: TrendingUp,
    text: "90-day cash flow forecast: +14% recovery with markdown; −6% margin drag if held.",
  },
];

const FOLLOW_UP_PROMPT = "Log Post-Action Results";
const PROMPTS = [
  "Why are weekday sales falling?",
  "Where is my money going?",
  "What should I sell next?",
  "Simulate worst-case scenario",
  FOLLOW_UP_PROMPT,
];

const ANSWERS: Record<string, ChatAnswer> = {
  "Why are weekday sales falling?": {
    diagnosis: [
      {
        text: "Weekday footfall is down 14% while weekends hold steady",
        agent: "Market Research Agent",
      },
      {
        text: "Repeat purchase rate is only 14%, so few weekday regulars",
        agent: "Business Agent",
      },
      {
        text: "Competitors raised local markdown campaigns by 12%",
        agent: "Market Research Agent",
      },
    ],
    action: "Run mid-week loyalty offers funded by reallocated weekday ad spend.",
    metrics: ["Weekday sales", "Repeat purchase rate", "Footfall by day"],
  },
  "Where is my money going?": {
    diagnosis: [
      { text: "₹1.45L of cash is sitting in slow-moving winter stock", agent: "Business Agent" },
      { text: "Ad spend is up 18% with no matching sales lift", agent: "Business Agent" },
      { text: "Gross margin slipped from 34% to 31.2%", agent: "Business Agent" },
    ],
    action:
      "Clear slow stock with a targeted markdown before buying more, and trim the weakest ad set.",
    metrics: ["Gross margin", "Ad spend per sale", "Cash tied in stock"],
  },
  "What should I sell next?": {
    diagnosis: [
      { text: "Basics sell fastest and carry your best margin", agent: "Business Agent" },
      { text: "Festive wear demand rises next quarter", agent: "Market Research Agent" },
      { text: "Category B & C winter lines are your slowest movers", agent: "Prediction Agent" },
    ],
    action: "Reorder basics first, test a small festive range, and hold winter reorders.",
    metrics: ["Sell-through rate", "Margin by category", "Inventory turnover"],
  },
  "Simulate worst-case scenario": {
    diagnosis: [
      { text: "Downside case: net cash flow of ₹68,000 over 90 days", agent: "Prediction Agent" },
      {
        text: "Margin falls to 28.1% if markdown conversion is delayed",
        agent: "Prediction Agent",
      },
      {
        text: "Risk rating High (68%) - slow winter clearance is the main driver",
        agent: "Risk Review Agent",
      },
    ],
    action:
      "Open the Decision & Risk Simulator to stress-test the markdown rate and inventory hold.",
    metrics: ["Net cash flow", "Clearance rate", "Risk rating"],
  },
};

const FALLBACK: ChatAnswer = {
  diagnosis: [
    {
      text: "This demo answers from the sample clothing store data",
      agent: "Central Orchestrator",
    },
    {
      text: "Its main issues: slow-moving winter stock, weak weekday footfall, and rising ad spend",
      agent: "Business Agent",
    },
  ],
  action: "Try one of the suggested questions, or open the dashboard for the full plan.",
  metrics: ["Repeat purchase rate", "Gross margin", "Inventory turnover"],
};

function Avatar() {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
      <Bot className="size-4" aria-hidden="true" />
    </span>
  );
}

function StrategyCard() {
  return (
    <article className="min-w-0 flex-1 rounded-xl border bg-card shadow-card">
      <h2 className="border-b bg-secondary/60 px-4 py-3 text-xs font-semibold tracking-wide sm:px-5">
        STRATWISE CENTRAL ORCHESTRATOR · Strategic Consultation Response
      </h2>
      <div className="space-y-5 p-4 sm:p-5">
        <section>
          <div className="flex items-center gap-1.5">
            <h3 className="font-semibold">Executive Diagnosis</h3>
            <InfoButton label="About Executive Diagnosis" title="Executive Diagnosis">
              The primary operational bottlenecks identified by our agents from your input numbers.
            </InfoButton>
          </div>
          <p className="text-xs text-muted-foreground">3 Root Causes Identified</p>
          <ol className="mt-2 space-y-2 text-sm">
            {DIAGNOSIS.map((d, i) => (
              <li
                key={d.text}
                className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1"
              >
                <span className="min-w-0 flex-1 basis-64">
                  {i + 1}. {d.text}
                </span>
                <Pill>{d.agent}</Pill>
              </li>
            ))}
          </ol>
        </section>
        <section className="border-t pt-4">
          <div className="flex items-center gap-1.5">
            <h3 className="font-semibold">Actionable Recommendations</h3>
            <InfoButton label="About Actionable Recommendations" title="Actionable Recommendations">
              Ranked priority tactics chosen to address your primary strategic goal with minimal
              risk.
            </InfoButton>
          </div>
          <ol className="mt-2 space-y-2 text-sm">
            {ACTIONS_LIST.map((a, i) => (
              <li
                key={a.text}
                className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1"
              >
                <span className="min-w-0 flex-1 basis-64">
                  <span className="font-semibold text-copper">#{i + 1}</span> {a.text}
                </span>
                <Pill tone={a.tone}>{a.agents}</Pill>
              </li>
            ))}
          </ol>
        </section>
        <div className="grid gap-3 md:grid-cols-3">
          {SPECIALISTS.map((s) => (
            <div
              key={s.title}
              className="rounded-lg border bg-background p-3"
              data-testid="specialist-card"
            >
              <h4 className="flex items-center gap-1.5 text-sm font-semibold">
                <s.Icon className="size-4" aria-hidden="true" /> {s.title}
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t px-4 py-3 sm:px-5">
        <Button asChild variant="outline" size="sm">
          <Link to="/agents">View Agent Flow</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/scenarios">Open Scenario Simulator</Link>
        </Button>
      </div>
    </article>
  );
}

function AnswerCard({ message }: { message: ChatAnswer }) {
  return (
    <article className="min-w-0 flex-1 rounded-xl border bg-card p-4 shadow-card sm:p-5">
      {message.missingNote && (
        <div
          className="mb-4 flex items-start gap-2 rounded-lg border border-warning/40 bg-warning-soft px-3 py-2 text-xs text-warning-foreground"
          data-testid="missing-data-note"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-copper" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-medium">{message.missingNote}</p>
            {message.followUps && message.followUps.length > 0 && (
              <ul className="list-disc space-y-0.5 pl-4">
                {message.followUps.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
      <h3 className="font-semibold">Diagnosis</h3>
      <ol className="mt-2 space-y-2 text-sm">
        {message.diagnosis.map((d, i) => (
          <li key={d.text} className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
            <span className="min-w-0 flex-1 basis-64">
              {i + 1}. {d.text}
            </span>
            <Pill>{d.agent}</Pill>
          </li>
        ))}
      </ol>
      <div className="mt-4 rounded-lg border border-copper/25 bg-copper-soft p-3">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-xs font-semibold tracking-wide text-copper uppercase">
            Recommended Action
          </h3>
          <Pill tone="warning">Estimate</Pill>
        </div>
        <p className="mt-1 text-sm font-medium">{message.action}</p>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="text-xs text-muted-foreground">Metrics to track:</span>
        {message.metrics.map((m) => (
          <Pill key={m}>{m}</Pill>
        ))}
      </div>
    </article>
  );
}

function FollowUpCard() {
  const { followUpApplied, applyFollowUp } = useAppState();
  return (
    <article
      className="min-w-0 flex-1 rounded-xl border border-copper/40 bg-card shadow-card"
      data-testid="follow-up-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5">
        <h3 className="font-semibold">Follow-Up Delta · Post-Action Results</h3>
        <Pill tone="copper">Follow-Up v2</Pill>
      </div>
      <div className="overflow-x-auto p-4 sm:p-5">
        <table className="w-full min-w-[420px] text-left text-sm">
          <thead className="text-xs text-muted-foreground">
            <tr className="border-b">
              <th className="py-2 pr-3 font-medium">Metric</th>
              <th className="py-2 pr-3 font-medium">Baseline</th>
              <th className="py-2 pr-3 font-medium">Actual</th>
              <th className="py-2 font-medium">Variance</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {IMPACT.map((row) => (
              <tr key={row.metric}>
                <td className="py-2.5 pr-3 font-medium">{row.metric}</td>
                <td className="py-2.5 pr-3 text-muted-foreground">
                  {row.baseline}
                  {row.unit}
                </td>
                <td className="py-2.5 pr-3">
                  → {row.actual}
                  {row.unit}
                </td>
                <td className="py-2.5 font-semibold text-positive">{impactVariance(row)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t px-4 py-3 sm:px-5">
        {followUpApplied ? (
          <>
            <Pill tone="positive">Dashboard &amp; forecast updated · added to Citations</Pill>
            <Button asChild size="sm" variant="outline">
              <Link to="/dashboard">
                View Dashboard <ArrowRight />
              </Link>
            </Button>
          </>
        ) : (
          <Button
            size="sm"
            variant="cta"
            onClick={() => {
              applyFollowUp();
              toast.success("Dashboard updated - Follow-Up v2 added to Citations & Assumptions");
            }}
          >
            Update Dashboard &amp; Forecast
          </Button>
        )}
      </div>
    </article>
  );
}

function Message({ m }: { m: ChatMessage }) {
  if (m.role === "user") {
    return (
      <div className="flex justify-end">
        <p className="max-w-xl rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
          {m.text}
        </p>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-3">
      <Avatar />
      {m.role === "strategy" ? (
        <StrategyCard />
      ) : m.role === "followup" ? (
        <FollowUpCard />
      ) : (
        <AnswerCard message={m} />
      )}
    </div>
  );
}

function ChatPage() {
  const {
    hasIntakeData,
    intakeSource,
    missingFields,
    completeness,
    decisions,
    messages,
    addMessages,
    toggleEvidence,
  } = useAppState();
  const evidenceCount = useEvidenceCount();
  const [draft, setDraft] = useState("");
  const [isDockMinimized, setIsDockMinimized] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const count = messages.length;
  const reorderDecision = decisions.reorder;
  const isSample = intakeSource === "sample";
  const hasMissing = hasIntakeData && missingFields.length > 0;

  useEffect(() => {
    if (hasIntakeData && count > 2) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [hasIntakeData, count]);

  const ask = (raw: string) => {
    if (!hasIntakeData) return;
    const text = raw.trim().slice(0, 500);
    if (!text) return;
    const nextId = (messages.at(-1)?.id ?? 0) + 1;
    const baseAnswer = ANSWERS[text] ?? FALLBACK;
    const reply: ChatMessage =
      text === FOLLOW_UP_PROMPT
        ? { id: nextId + 1, role: "followup" }
        : hasMissing
          ? {
              id: nextId + 1,
              role: "answer",
              ...baseAnswer,
              missingNote: `Partial intake (${completeness.pct}% complete) - missing/estimated: ${missingFields
                .map((f) => f.label)
                .join(", ")}. Recommendations below use conservative estimates for those gaps.`,
              followUps: missingFields
                .slice(0, 2)
                .map((f) => `What is your approximate ${f.label}?`),
            }
          : { id: nextId + 1, role: "answer", ...baseAnswer };
    addMessages([{ id: nextId, role: "user", text }, reply]);
    setDraft("");
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  const agentStrip = AGENTS.map((a, i) => {
    if (!hasIntakeData) {
      return { ...a, status: "Pending", tone: "warning" as const, active: false };
    }
    if (hasMissing && (i === 0 || i === 2 || i === 3)) {
      return { ...a, status: "Partial", tone: "warning" as const, active: i === 0 };
    }
    return a;
  });

  return (
    <div className="flex h-dvh flex-col">
      <PageHeader title="Consultation Workspace">
        {hasIntakeData ? (
          <>
            {isSample ? (
              <SampleDataPill />
            ) : hasMissing ? (
              <Pill tone="warning">Partial Data - Needs Review</Pill>
            ) : (
              <Pill tone="positive">Ready for Consultation</Pill>
            )}
            <div className="inline-flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleEvidence}
                className="border-[#3D3630] bg-[#241F1B] text-[#F6F5F2] hover:bg-[#2F2924] hover:text-[#F6F5F2] focus-visible:ring-[#B45309] focus-visible:ring-offset-[#181512]"
              >
                <FileText /> Evidence &amp; Sources ({evidenceCount})
              </Button>
              <InfoButton
                label="About Evidence & Sources"
                title="Evidence & Sources"
                align="end"
                className="text-[#C7C1B8] hover:text-[#F59E0B]"
              >
                View the verified business numbers and assumptions currently used for this
                consultation.
              </InfoButton>
            </div>
            <div className="inline-flex items-center gap-1">
              <ExportDossierButton />
              <InfoButton
                label="About Export Advisory Dossier"
                title="Export Advisory Dossier"
                align="end"
                className="text-[#C7C1B8] hover:text-[#F59E0B]"
              >
                Download a comprehensive PDF report containing your diagnosis, recommendations, and
                action plan.
              </InfoButton>
            </div>
          </>
        ) : (
          <Pill tone="warning">Awaiting Business Data</Pill>
        )}
        <Button asChild size="sm">
          <Link to="/dashboard">
            View Dashboard <ArrowRight />
          </Link>
        </Button>
      </PageHeader>

      <div className="border-b bg-card px-4 py-2.5 sm:px-6">
        <ol className="flex gap-2 overflow-x-auto pb-1" aria-label="Agent activity">
          {agentStrip.map((a, i) => (
            <li
              key={a.label}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-lg border bg-background px-2.5 py-1.5",
                a.active && "border-copper bg-copper-soft",
              )}
            >
              <span className="flex size-5 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                {i + 1}
              </span>
              <span className="leading-tight">
                <span className="flex items-center gap-1 text-xs font-medium">
                  <span>{a.label}</span>
                  <InfoButton label={`About ${a.label}`} title={a.label} className="size-3.5">
                    {a.info}
                  </InfoButton>
                </span>
                <span
                  className={cn(
                    "block text-xs",
                    !hasIntakeData
                      ? "text-muted-foreground"
                      : a.tone === "positive"
                        ? "text-positive"
                        : "text-warning-foreground",
                  )}
                >
                  ● {a.status}
                </span>
              </span>
            </li>
          ))}
          <li className="flex shrink-0 items-center">
            <Pill className="py-1" tone={hasIntakeData ? "neutral" : "warning"}>
              <Cpu className="size-3" aria-hidden="true" />{" "}
              {hasIntakeData ? "Central Orchestrator Active" : "Orchestrator Idle"}
            </Pill>
          </li>
        </ol>
      </div>

      <MethodologyBlock />

      <div
        className={cn(
          "min-h-0 flex-1 overflow-y-auto px-4 pt-5 sm:px-6",
          isDockMinimized ? "pb-3" : "pb-6",
        )}
      >
        <div className="mx-auto max-w-4xl space-y-4">
          {hasIntakeData ? (
            <>
              {messages.map((m) => (
                <Message key={m.id} m={m} />
              ))}
              <div ref={endRef} />
            </>
          ) : (
            <div className="py-8">
              <EmptyDataCard
                testId="chat-empty-data"
                title="Add your business data first"
                description="Enter key numbers in Quick Manual Entry, answer Conversational Intake questions, upload files, or load sample data to start a cited multi-agent consultation."
                ctaLabel="Go to Data Upload"
              />
            </div>
          )}
        </div>
      </div>

      <div
        className={cn("border-t bg-card px-4 sm:px-6", isDockMinimized ? "py-2" : "py-3")}
        data-testid="chat-bottom-dock"
        data-minimized={isDockMinimized}
      >
        <div className={cn("mx-auto max-w-4xl", !isDockMinimized && "space-y-3")}>
          {!isDockMinimized && (
            <>
              {hasMissing && (
                <div
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-warning/40 bg-warning-soft px-3 py-2 text-xs"
                  data-testid="missing-fields-bar"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-copper">
                      Missing Fields ({completeness.filled}/{completeness.total}):
                    </span>
                    {missingFields.map((f) => (
                      <span
                        key={f.key}
                        className="rounded-full border border-warning/30 bg-white px-2 py-0.5 font-medium text-[#57534E]"
                      >
                        {f.label}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setDraft(
                          `My ${missingFields
                            .slice(0, 2)
                            .map((f) => f.label)
                            .join(" and ")} are `,
                        )
                      }
                      className="cursor-pointer font-semibold text-copper underline underline-offset-2"
                    >
                      Fill in chat
                    </button>
                    <Link
                      to="/upload"
                      className="font-semibold text-[#1C1917] underline underline-offset-2"
                    >
                      Data Upload
                    </Link>
                  </div>
                </div>
              )}

              {hasIntakeData && (
                <div
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-warning/40 bg-warning-soft px-3 py-2.5"
                  data-testid="approval-bar"
                >
                  <p className="flex min-w-0 flex-1 basis-64 items-start gap-2 text-sm">
                    <TriangleAlert
                      className="mt-0.5 size-4 shrink-0 text-copper"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="flex items-center gap-1 text-xs font-semibold tracking-wide text-copper">
                        <span>HIGH-IMPACT ACTION REQUIRES OWNER SIGN-OFF</span>
                        <InfoButton
                          label="About owner sign-off"
                          title="Owner Sign-Off Required"
                          className="text-copper hover:text-[#92400E]"
                        >
                          High-priority strategic decisions that require your explicit approval
                          before integrating into your dashboard.
                        </InfoButton>
                      </span>
                      Pause winter apparel restocking for Categories B &amp; C (Est. ₹1.45L capital
                      preserved)
                    </span>
                  </p>
                  <DecisionButtons id="reorder" />
                </div>
              )}

              <div className="flex flex-wrap gap-2" data-testid="prompt-chips">
                {PROMPTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    disabled={!hasIntakeData}
                    onClick={() => ask(p)}
                    className={cn(
                      "rounded-full border bg-background px-3 py-1 text-xs font-medium transition-colors hover:border-copper/50 hover:bg-copper-soft disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-background",
                      p === FOLLOW_UP_PROMPT && "border-copper/40 text-copper",
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </>
          )}

          <form onSubmit={onSubmit} className="flex items-center gap-2">
            <Input
              value={draft}
              maxLength={500}
              disabled={!hasIntakeData}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={
                hasIntakeData
                  ? "Ask Stratwise about your strategy or request specific forecasts..."
                  : "Add business data on Data Upload to enable consultation prompts..."
              }
              aria-label="Message"
            />
            <Button type="submit" variant="cta" disabled={!hasIntakeData || !draft.trim()}>
              <Send /> Send
            </Button>

            {isDockMinimized && hasIntakeData && reorderDecision !== "pending" && (
              <Pill
                tone={reorderDecision === "approved" ? "positive" : "neutral"}
                className="hidden sm:inline-flex"
              >
                {reorderDecision === "approved" ? "Approved" : "Deferred"}
              </Pill>
            )}

            <button
              type="button"
              aria-expanded={!isDockMinimized}
              aria-label={
                isDockMinimized
                  ? reorderDecision !== "pending"
                    ? `Show controls (action ${reorderDecision})`
                    : "Show controls"
                  : "Minimize bottom dock"
              }
              title={
                isDockMinimized
                  ? reorderDecision !== "pending"
                    ? `Show controls (${reorderDecision === "approved" ? "Approved" : "Deferred"})`
                    : "Show controls"
                  : "Minimize dock"
              }
              onClick={() => setIsDockMinimized((prev) => !prev)}
              data-testid="dock-toggle"
              className="inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-md border bg-background px-2 text-xs font-medium text-muted-foreground transition-colors hover:border-copper/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:outline-none"
            >
              {isDockMinimized ? (
                <>
                  <ChevronUp className="size-4" aria-hidden="true" />
                  <span className="hidden md:inline">Show controls</span>
                </>
              ) : (
                <ChevronDown className="size-4" aria-hidden="true" />
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
