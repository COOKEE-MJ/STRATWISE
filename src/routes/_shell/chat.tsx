import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  ChartColumn,
  ChevronUp,
  FileText,
  Plus,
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
import { WorkspacePlanCard } from "@/components/workspace-plan-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { INFO_POPOVERS } from "@/i18n/info-popovers";
import { useLanguage } from "@/i18n/LanguageContext";
import { WORKSPACE_COPY } from "@/i18n/workspace-data";
import { useAppState, type ChatAnswer, type ChatMessage } from "@/lib/app-state";
import {
  clampDays,
  MAX_CUSTOM_PLAN_DAYS,
  MIN_PLAN_DAYS,
  parsePlanRequest,
  phaseIdForDays,
} from "@/lib/plan-horizon";
import { IMPACT, impactVariance } from "@/lib/workspace-data";
import { cn } from "@/lib/utils";
import { CHAT_ADVISORY_COPY } from "@/i18n/advisory-data";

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
  const { lang } = useLanguage();
  const wc = WORKSPACE_COPY[lang];
  const cc = CHAT_ADVISORY_COPY[lang];
  const specialistIcons = [Search, ChartColumn, TrendingUp];
  return (
    <article className="min-w-0 flex-1 rounded-xl border bg-card shadow-card">
      <h2 className="border-b bg-secondary/60 px-4 py-3 text-xs font-semibold tracking-wide sm:px-5">
        {wc.orchestratorTitle}
      </h2>
      <div className="space-y-5 p-4 sm:p-5">
        <section>
          <div className="flex items-center gap-1.5">
            <h3 className="font-semibold">{wc.execDiagnosis}</h3>
            <InfoButton label={wc.execDiagnosis} title={wc.execDiagnosis}>
              {wc.execDiagnosisInfo}
            </InfoButton>
          </div>
          <p className="text-xs text-muted-foreground">{wc.rootCausesSub}</p>
          <ol className="mt-2 space-y-2 text-sm">
            {cc.diagnosis.map((text, i) => (
              <li key={text} className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                <span className="min-w-0 flex-1 basis-64">
                  {i + 1}. {text}
                </span>
                <Pill>{i === 1 ? "Market Research" : "Business Agent"}</Pill>
              </li>
            ))}
          </ol>
        </section>
        <section className="border-t pt-4">
          <div className="flex items-center gap-1.5">
            <h3 className="font-semibold">{wc.actionableRecs}</h3>
            <InfoButton label={wc.actionableRecs} title={wc.actionableRecs}>
              {wc.actionableRecsInfo}
            </InfoButton>
          </div>
          <ol className="mt-2 space-y-2 text-sm">
            {cc.actions.map((text, i) => (
              <li key={text} className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                <span className="min-w-0 flex-1 basis-64">
                  <span className="font-semibold text-copper">#{i + 1}</span> {text}
                </span>
                <Pill tone={i === 1 ? "positive" : "warning"}>
                  {i === 0
                    ? "Strategy Agent · Risk Reviewed"
                    : i === 1
                      ? "Strategy Agent · Market Research"
                      : "Prediction Agent · Risk Reviewed"}
                </Pill>
              </li>
            ))}
          </ol>
        </section>
        <div className="grid gap-3 md:grid-cols-3">
          {cc.specialists.map((s, i) => {
            const Icon = specialistIcons[i] ?? Search;
            return (
              <div
                key={s.title}
                className="rounded-lg border bg-background p-3"
                data-testid="specialist-card"
              >
                <h4 className="flex items-center gap-1.5 text-sm font-semibold">
                  <Icon className="size-4" aria-hidden="true" /> {s.title}
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">{s.text}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t px-4 py-3 sm:px-5">
        <Button asChild variant="outline" size="sm">
          <Link to="/agents">{wc.viewInputAudit}</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/scenarios">{wc.openSimulator}</Link>
        </Button>
      </div>
    </article>
  );
}

function AnswerCard({ message }: { message: ChatAnswer }) {
  const { lang } = useLanguage();
  const cc = CHAT_ADVISORY_COPY[lang];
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
            {cc.recommendedAction}
          </h3>
          <Pill tone="warning">{cc.estimate}</Pill>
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
  const { t } = useLanguage();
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
                {t("chat.viewDashboard")} <ArrowRight />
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
      ) : m.role === "plan" ? (
        <WorkspacePlanCard phaseId={m.phaseId} customDays={m.days} showTabs={false} />
      ) : (
        <AnswerCard message={m} />
      )}
    </div>
  );
}

function ChatPage() {
  const { lang, t } = useLanguage();
  const wc = WORKSPACE_COPY[lang];
  const cc = CHAT_ADVISORY_COPY[lang];
  const ip = INFO_POPOVERS[lang];
  const {
    hasIntakeData,
    intakeSource,
    missingFields,
    completeness,
    decisions,
    messages,
    addMessages,
    setActivePlan,
    toggleEvidence,
  } = useAppState();
  const evidenceCount = useEvidenceCount();
  const [draft, setDraft] = useState("");
  const [customDaysInput, setCustomDaysInput] = useState("45");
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
    const promptIndex = cc.prompts.findIndex((prompt) => prompt === text);
    const englishText = promptIndex >= 0 ? (PROMPTS[promptIndex] ?? text) : text;
    const planRequest = parsePlanRequest(englishText) ?? parsePlanRequest(text);
    const baseAnswer = ANSWERS[englishText] ?? FALLBACK;
    let reply: ChatMessage;
    if (text === cc.followUpPrompt) {
      reply = { id: nextId + 1, role: "followup" };
    } else if (planRequest) {
      setActivePlan(planRequest.phaseId, planRequest.days);
      reply = {
        id: nextId + 1,
        role: "plan",
        phaseId: planRequest.phaseId,
        days: planRequest.days,
      };
    } else if (hasMissing) {
      reply = {
        id: nextId + 1,
        role: "answer",
        ...baseAnswer,
        missingNote: `Partial intake (${completeness.pct}% complete) - missing/estimated: ${missingFields
          .map((f) => f.label)
          .join(", ")}. Recommendations below use conservative estimates for those gaps.`,
        followUps: missingFields.slice(0, 2).map((f) => `What is your approximate ${f.label}?`),
      };
    } else {
      reply = { id: nextId + 1, role: "answer", ...baseAnswer };
    }
    addMessages([{ id: nextId, role: "user", text }, reply]);
    setDraft("");
  };

  const requestPlanForDays = (days: number) => {
    if (!hasIntakeData) return;
    const safeDays = clampDays(days, MAX_CUSTOM_PLAN_DAYS);
    const phaseId = phaseIdForDays(safeDays);
    const nextId = (messages.at(-1)?.id ?? 0) + 1;
    const promptText =
      safeDays === 30
        ? t("plan.chip30")
        : safeDays === 60
          ? t("plan.chip60")
          : safeDays === 90
            ? t("plan.chip90")
            : t("plan.customTitle", { days: safeDays });
    setActivePlan(phaseId, safeDays);
    addMessages([
      { id: nextId, role: "user", text: promptText },
      { id: nextId + 1, role: "plan", phaseId, days: safeDays },
    ]);
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  return (
    <div className="flex h-dvh flex-col">
      <PageHeader title={t("chat.pageTitle")}>
        {hasIntakeData ? (
          <>
            {isSample ? (
              <SampleDataPill />
            ) : hasMissing ? (
              <Pill tone="warning">Partial Data - Needs Review</Pill>
            ) : (
              <Pill tone="positive">Ready for Consultation</Pill>
            )}
            <div className="inline-flex items-center gap-1" data-tour="chat-controls">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleEvidence}
                className="border-[#3D3630] bg-[#241F1B] text-[#F6F5F2] hover:bg-[#2F2924] hover:text-[#F6F5F2] focus-visible:ring-[#B45309] focus-visible:ring-offset-[#181512]"
              >
                <FileText /> {t("chat.evidenceSources")} ({evidenceCount})
              </Button>
              <InfoButton
                label={ip.chatEvidence.title}
                title={ip.chatEvidence.title}
                align="end"
                className="text-[#C7C1B8] hover:text-[#F59E0B]"
              >
                {ip.chatEvidence.body}
              </InfoButton>
            </div>
            <div className="inline-flex items-center gap-1">
              <ExportDossierButton />
              <InfoButton
                label={ip.chatExport.title}
                title={ip.chatExport.title}
                align="end"
                className="text-[#C7C1B8] hover:text-[#F59E0B]"
              >
                {ip.chatExport.body}
              </InfoButton>
            </div>
          </>
        ) : (
          <Pill tone="warning">Awaiting Business Data</Pill>
        )}
        <Button asChild size="sm">
          <Link to="/dashboard">
            {t("chat.viewDashboard")} <ArrowRight />
          </Link>
        </Button>
        <InfoButton
          label={ip.chatDashboard.title}
          title={ip.chatDashboard.title}
          align="end"
          className="text-[#C7C1B8] hover:text-[#F59E0B]"
        >
          {ip.chatDashboard.body}
        </InfoButton>
      </PageHeader>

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
                description="Enter key numbers in Quick Manual Entry, answer Conversational Intake questions, upload files, or load sample data to start a cited strategy consultation."
                ctaLabel="Go to Data Upload"
              />
            </div>
          )}
        </div>
      </div>

      <div
        className={cn(
          "border-t border-[#E5E2DC] bg-[#F6F5F2] px-4 pb-5 sm:px-6 sm:pb-7",
          isDockMinimized ? "pt-2" : "pt-3",
        )}
        data-testid="chat-bottom-dock"
        data-tour="chat-composer"
        data-minimized={isDockMinimized}
      >
        <div
          className={cn("mx-auto max-w-4xl", !isDockMinimized && "space-y-3")}
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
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
                        <span>{wc.signOffHeading}</span>
                        <InfoButton
                          label={wc.signOffHeading}
                          title={wc.signOffHeading}
                          className="text-copper hover:text-[#92400E]"
                        >
                          {wc.signOffInfo}
                        </InfoButton>
                      </span>
                      {wc.signOffAction}
                    </span>
                  </p>
                  <DecisionButtons id="reorder" />
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-2" data-testid="prompt-chips">
                {cc.prompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    disabled={!hasIntakeData}
                    onClick={() => ask(p)}
                    className={cn(
                      "rounded-full border bg-background px-3 py-1 text-xs font-medium transition-colors hover:border-copper/50 hover:bg-copper-soft disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-background",
                      p === cc.followUpPrompt && "border-copper/40 text-copper",
                    )}
                  >
                    {p}
                  </button>
                ))}
                {(
                  [
                    { label: t("plan.chip30"), days: 30 },
                    { label: t("plan.chip60"), days: 60 },
                    { label: t("plan.chip90"), days: 90 },
                  ] as const
                ).map((chip) => (
                  <button
                    key={chip.days}
                    type="button"
                    disabled={!hasIntakeData}
                    onClick={() => requestPlanForDays(chip.days)}
                    data-testid={`plan-chip-${chip.days}`}
                    className="rounded-full border border-[#B45309]/40 bg-[#FDF8F2] px-3 py-1 text-xs font-semibold text-[#B45309] transition-colors hover:border-[#B45309] hover:bg-[#FEF3C7] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {hasIntakeData && (
                <div
                  className="flex flex-wrap items-center justify-center gap-2 text-xs"
                  data-testid="plan-horizon-bar"
                >
                  <span className="font-medium text-[#57534E]">{t("plan.horizonLabel")}</span>
                  {[30, 60, 90].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => requestPlanForDays(d)}
                      className="rounded-md border border-[#E5E2DC] bg-white px-2.5 py-1 font-semibold text-[#1C1917] transition-colors hover:border-[#B45309] hover:text-[#B45309]"
                    >
                      {d}d
                    </button>
                  ))}
                  <div className="inline-flex items-center gap-1.5">
                    <input
                      type="number"
                      min={MIN_PLAN_DAYS}
                      max={MAX_CUSTOM_PLAN_DAYS}
                      value={customDaysInput}
                      onChange={(e) => setCustomDaysInput(e.target.value)}
                      aria-label={t("plan.customDaysPlaceholder")}
                      placeholder={t("plan.customDaysPlaceholder")}
                      className="h-7 w-16 rounded-md border border-[#E5E2DC] bg-white px-2 text-center text-xs font-medium text-[#1C1917] tabular-nums focus:border-[#B45309] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => requestPlanForDays(Number(customDaysInput) || 30)}
                      className="rounded-md border border-[#1C1917] bg-[#1C1917] px-2.5 py-1 text-xs font-semibold text-[#F6F5F2] transition-colors hover:bg-[#292524]"
                    >
                      {t("plan.createPlan")}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 rounded-2xl border border-[#E5E2DC] bg-white p-2 shadow-[0_8px_24px_rgba(28,25,23,0.08)]"
          >
            <button
              type="button"
              aria-expanded={!isDockMinimized}
              aria-label={isDockMinimized ? wc.showControls : "Minimize bottom dock"}
              title={isDockMinimized ? wc.showControls : "Minimize dock"}
              onClick={() => setIsDockMinimized((prev) => !prev)}
              data-testid="dock-toggle"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[#E5E2DC] bg-[#FAF9F6] text-[#57534E] transition-colors hover:border-[#B45309]/50 hover:text-[#B45309] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none"
            >
              {isDockMinimized ? (
                <ChevronUp className="size-4" aria-hidden="true" />
              ) : (
                <Plus className="size-4" aria-hidden="true" />
              )}
            </button>
            <Input
              value={draft}
              maxLength={500}
              disabled={!hasIntakeData}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={hasIntakeData ? wc.composerPlaceholder : wc.composerEmptyPlaceholder}
              aria-label="Message"
              className="h-10 flex-1 border-0 bg-transparent px-2 shadow-none focus-visible:ring-0"
            />
            <Button
              type="submit"
              variant="cta"
              className="h-10 shrink-0 rounded-lg"
              disabled={!hasIntakeData || !draft.trim()}
            >
              <Send className="size-4" /> {wc.send}
            </Button>

            {isDockMinimized && hasIntakeData && reorderDecision !== "pending" && (
              <Pill
                tone={reorderDecision === "approved" ? "positive" : "neutral"}
                className="hidden sm:inline-flex"
              >
                {reorderDecision === "approved" ? wc.approvedByYou : wc.deferred}
              </Pill>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
