import { CheckCircle2, MessageSquare, Send } from "lucide-react";
import { useState } from "react";

import { InfoButton } from "@/components/InfoButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ManualIntakeValues } from "@/lib/manual-intake";

const PRIORITY_OPTIONS = [
  "Falling footfall & slow inventory turnover",
  "Thin gross margins & rising operating costs",
  "Working capital crunch from supplier terms",
  "Seasonal demand swings & ad ROI uncertainty",
];

const PAYMENT_MODE_OPTIONS = [
  "UPI / Cash (75%)",
  "Mostly UPI & Cards (80%)",
  "Cash-heavy (60%+)",
  "Mixed Online & Storefront",
];

const GOAL_OPTIONS = [
  "Improve Profit Margin & Clear Stock",
  "Recover Weekday Footfall & Sales",
  "Stabilize 90-Day Cash Flow",
  "Prepare for Seasonal Expansion",
];

function MetricRow({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  info,
  prefix,
  suffix,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  hint?: string;
  info?: string;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <tr className="border-t border-[#E5E2DC]">
      <td className="w-[38%] px-4 py-2.5 align-middle">
        <div className="flex items-center gap-1.5">
          <Label htmlFor={id} className="text-sm font-normal text-[#1C1917]">
            {label}
          </Label>
          {info ? (
            <InfoButton label={`About ${label}`} title={label}>
              {info}
            </InfoButton>
          ) : null}
        </div>
      </td>
      <td className="w-[32%] px-3 py-2 align-middle">
        <div className="relative flex items-center">
          {prefix ? (
            <span className="pointer-events-none absolute left-3 text-sm text-[#78716C]">
              {prefix}
            </span>
          ) : null}
          <Input
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={`h-9 border-[#E5E2DC] bg-white text-sm text-[#1C1917] tabular-nums placeholder:text-[#A8A29E] focus-visible:border-[#B45309] focus-visible:ring-[#B45309]/25 ${prefix ? "pl-7" : ""} ${suffix ? "pr-8" : ""}`}
          />
          {suffix ? (
            <span className="pointer-events-none absolute right-3 text-sm text-[#78716C]">
              {suffix}
            </span>
          ) : null}
        </div>
      </td>
      <td className="w-[30%] px-4 py-2.5 align-middle text-xs text-[#78716C]">{hint ?? ""}</td>
    </tr>
  );
}

export function QuickManualEntry({
  values,
  onChange,
}: {
  values: ManualIntakeValues;
  onChange: (patch: Partial<ManualIntakeValues>) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
      {/* Left Card: Form Table */}
      <section className="rounded-xl border border-[#E5E2DC] bg-white p-5 shadow-card">
        <h2 className="font-heading text-lg font-bold tracking-tight text-[#1C1917]">
          Enter Key Business Numbers
        </h2>

        <div className="mt-4 overflow-x-auto rounded-lg border border-[#E5E2DC]">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <tbody>
              {/* Section: Revenue & Sales */}
              <tr className="bg-[#FAF5EE]">
                <th
                  colSpan={3}
                  className="px-4 py-2 text-xs font-semibold tracking-wide text-[#1C1917]"
                >
                  Revenue &amp; Sales
                </th>
              </tr>
              <MetricRow
                id="intake-monthly-sales"
                label="Monthly Sales / Revenue (₹)"
                value={values.monthlySales}
                onChange={(monthlySales) => onChange({ monthlySales })}
                placeholder="e.g., 2,85,000"
                prefix="₹"
                hint="Average monthly turnover"
              />
              <MetricRow
                id="intake-gross-margin"
                label="Gross Margin (%)"
                value={values.grossMargin}
                onChange={(grossMargin) => onChange({ grossMargin })}
                placeholder="e.g., 32"
                suffix="%"
                hint="Selling price minus cost of goods"
                info="Profit after product cost. E.g., if you sell an item for ₹100 and it costs you ₹60 to buy, your margin is 40%."
              />

              {/* Section: Key Costs & Expenses */}
              <tr className="border-t border-[#E5E2DC] bg-[#FAF5EE]">
                <th
                  colSpan={3}
                  className="px-4 py-2 text-xs font-semibold tracking-wide text-[#1C1917]"
                >
                  Key Costs &amp; Expenses
                </th>
              </tr>
              <MetricRow
                id="intake-rent"
                label="Rent & Utilities (₹)"
                value={values.rentUtilities}
                onChange={(rentUtilities) => onChange({ rentUtilities })}
                placeholder="e.g., 45,000"
                prefix="₹"
              />
              <MetricRow
                id="intake-staff"
                label="Staff / Salaries (₹)"
                value={values.staffSalaries}
                onChange={(staffSalaries) => onChange({ staffSalaries })}
                placeholder="e.g., 65,000"
                prefix="₹"
              />
              <MetricRow
                id="intake-marketing"
                label="Marketing & Advertising (₹)"
                value={values.marketingAds}
                onChange={(marketingAds) => onChange({ marketingAds })}
                placeholder="e.g., 35,000"
                prefix="₹"
                info="Include all promotional costs: social media ads, local flyers, signs, promotions, and discounts."
              />
              <MetricRow
                id="intake-inventory-cost"
                label="Inventory / Purchase Cost (₹)"
                value={values.inventoryPurchase}
                onChange={(inventoryPurchase) => onChange({ inventoryPurchase })}
                placeholder="e.g., 96,000"
                prefix="₹"
                info="Money spent purchasing new inventory this month, distinct from stock already on shelves."
              />

              {/* Section: Current Stock & Inventory */}
              <tr className="border-t border-[#E5E2DC] bg-[#FAF5EE]">
                <th
                  colSpan={3}
                  className="px-4 py-2 text-xs font-semibold tracking-wide text-[#1C1917]"
                >
                  Current Stock &amp; Inventory
                </th>
              </tr>
              <MetricRow
                id="intake-stock-value"
                label="Estimated Stock Value (₹)"
                value={values.estimatedStock}
                onChange={(estimatedStock) => onChange({ estimatedStock })}
                placeholder="e.g., 1,40,000"
                prefix="₹"
              />
              <MetricRow
                id="intake-slow-stock"
                label="Slow-Moving Inventory (₹)"
                value={values.slowMovingStock}
                onChange={(slowMovingStock) => onChange({ slowMovingStock })}
                placeholder="e.g., 35,000"
                prefix="₹"
                hint="Items sitting for >60 days (e.g., winter stock)"
                info="Value of items sitting on shelves for >60 days without selling. Important for finding dead cash."
              />
              <tr className="border-t border-[#E5E2DC]">
                <td className="px-4 py-2.5 align-middle">
                  <div className="flex items-center gap-1.5">
                    <Label htmlFor="intake-priority" className="text-sm font-normal text-[#1C1917]">
                      Top Priority / Concern
                    </Label>
                    <InfoButton label="About Top Priority / Concern" title="Top Priority / Concern">
                      The primary urgent issue you want AI to help you solve right now.
                    </InfoButton>
                  </div>
                </td>
                <td colSpan={2} className="px-3 py-2 align-middle">
                  <Select
                    value={values.topPriority}
                    onValueChange={(topPriority) => onChange({ topPriority })}
                  >
                    <SelectTrigger
                      id="intake-priority"
                      className="h-9 w-full border-[#E5E2DC] bg-white text-sm text-[#1C1917]"
                    >
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      {PRIORITY_OPTIONS.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Right Card: Quick Business Context */}
      <aside className="h-fit rounded-xl border border-[#E5E2DC] bg-white p-5 shadow-card">
        <h2 className="font-heading text-lg font-bold tracking-tight text-[#1C1917]">
          Quick Business Context
        </h2>

        <div className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="ctx-business-type" className="text-sm font-medium text-[#1C1917]">
              Business Type
            </Label>
            <Input
              id="ctx-business-type"
              value={values.businessType}
              onChange={(e) => onChange({ businessType: e.target.value })}
              placeholder="e.g., Retail / Clothing Store"
              className="h-9 border-[#E5E2DC] bg-white text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus-visible:border-[#B45309] focus-visible:ring-[#B45309]/25"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <Label htmlFor="ctx-avg-spend" className="text-sm font-medium text-[#1C1917]">
                Average Customer Spend
              </Label>
              <InfoButton label="About Average Customer Spend" title="Average Customer Spend">
                Average bill/ticket size per customer visit.
              </InfoButton>
            </div>
            <div className="relative flex items-center">
              <span className="pointer-events-none absolute left-3 text-sm text-[#78716C]">₹</span>
              <Input
                id="ctx-avg-spend"
                value={values.avgSpend}
                onChange={(e) => onChange({ avgSpend: e.target.value })}
                placeholder="e.g., 1,200"
                className="h-9 border-[#E5E2DC] bg-white pl-7 text-sm text-[#1C1917] tabular-nums placeholder:text-[#A8A29E] focus-visible:border-[#B45309] focus-visible:ring-[#B45309]/25"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ctx-payment-mode" className="text-sm font-medium text-[#1C1917]">
              Primary Payment Mode
            </Label>
            <Select
              value={values.paymentMode}
              onValueChange={(paymentMode) => onChange({ paymentMode })}
            >
              <SelectTrigger
                id="ctx-payment-mode"
                className="h-9 w-full border-[#E5E2DC] bg-white text-sm text-[#1C1917]"
              >
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                {PAYMENT_MODE_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <Label htmlFor="ctx-goal" className="text-sm font-medium text-[#1C1917]">
                Current Goal
              </Label>
              <InfoButton label="About Current Goal" title="Current Goal">
                Your primary 30-90 day milestone for the business.
              </InfoButton>
            </div>
            <Select
              value={values.currentGoal}
              onValueChange={(currentGoal) => onChange({ currentGoal })}
            >
              <SelectTrigger
                id="ctx-goal"
                className="h-9 w-full border-[#E5E2DC] bg-white text-sm text-[#1C1917]"
              >
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                {GOAL_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </aside>
    </div>
  );
}

const CONVERSATIONAL_QUESTIONS: {
  id: keyof ManualIntakeValues;
  question: string;
  placeholder: string;
  info: string;
}[] = [
  {
    id: "monthlySales",
    question: "Roughly how much does your business sell in an average month (in ₹)?",
    placeholder: "e.g., 2,85,000",
    info: "Total revenue from customer purchases before deducting expenses, rent, or taxes.",
  },
  {
    id: "grossMargin",
    question: "What is your typical gross margin percentage after product cost?",
    placeholder: "e.g., 32",
    info: "Profit after product cost. E.g., if you sell an item for ₹100 and it costs you ₹60 to buy, your margin is 40%.",
  },
  {
    id: "rentUtilities",
    question: "What do rent and utilities cost you each month (in ₹)?",
    placeholder: "e.g., 45,000",
    info: "Include monthly shop/warehouse rent, electricity, internet, and maintenance fees.",
  },
  {
    id: "slowMovingStock",
    question: "About how much money is currently tied up in slow-moving stock (>60 days)?",
    placeholder: "e.g., 35,000",
    info: "Value of items sitting on shelves for >60 days without selling. Important for finding dead cash.",
  },
  {
    id: "topPriority",
    question: "What feels like the single biggest challenge you want to solve first?",
    placeholder: "e.g., Falling footfall & slow inventory turnover",
    info: "The primary urgent issue you want AI to help you solve right now.",
  },
];

export function ConversationalIntake({
  values,
  onChange,
  onQuestionAnswered,
  onRestart,
}: {
  values: ManualIntakeValues;
  onChange: (patch: Partial<ManualIntakeValues>) => void;
  onQuestionAnswered?: (answeredCount: number) => void;
  onRestart?: () => void;
}) {
  const firstQuestion = CONVERSATIONAL_QUESTIONS[0]!;
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(values[firstQuestion.id]);
  const completedAll = step >= CONVERSATIONAL_QUESTIONS.length;
  const current =
    CONVERSATIONAL_QUESTIONS[Math.min(step, CONVERSATIONAL_QUESTIONS.length - 1)] ?? firstQuestion;

  const handleSave = () => {
    if (!draft.trim()) return;
    onChange({ [current.id]: draft.trim() } as Partial<ManualIntakeValues>);
    const next = step + 1;
    setStep(next);
    onQuestionAnswered?.(next);
    const nextQuestion = CONVERSATIONAL_QUESTIONS[next];
    if (nextQuestion) {
      setDraft(values[nextQuestion.id]);
    }
  };

  return (
    <section className="rounded-xl border border-[#E5E2DC] bg-white p-6 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#B45309]">
            <MessageSquare className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-bold tracking-tight text-[#1C1917]">
              Conversational Intake
            </h2>
            <p className="text-xs text-[#57534E]">
              Answer 5 quick questions - answers sync directly with Quick Manual Entry.
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[#E5E2DC] bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#57534E]">
          {completedAll
            ? "5 of 5 answered"
            : `Question ${step + 1} of ${CONVERSATIONAL_QUESTIONS.length}`}
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {CONVERSATIONAL_QUESTIONS.slice(0, step).map((q) => (
          <div key={q.id} className="space-y-2">
            <div className="flex w-fit max-w-xl items-start gap-2 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1C1917]">
              <span>{q.question}</span>
              <InfoButton label="About this question" className="mt-0.5">
                {q.info}
              </InfoButton>
            </div>
            <div className="flex w-full justify-end">
              <div className="ml-auto inline-flex w-fit max-w-full items-center justify-end rounded-lg bg-[#181512] px-5 py-2.5 text-sm font-medium break-words text-[#F6F5F2] tabular-nums">
                <span className={values[q.id].length <= 24 ? "whitespace-nowrap" : undefined}>
                  {values[q.id]}
                </span>
              </div>
            </div>
          </div>
        ))}

        {completedAll ? (
          <div className="flex items-start gap-3 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-sm text-[#065F46]">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">All 5 intake questions captured.</p>
              <p className="mt-0.5 text-xs">
                Review the Step 03 Data Quality &amp; Validation Check below or switch to Option 1
                to fine-tune any figure.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStep(0);
                  setDraft(values[firstQuestion.id]);
                  onRestart?.();
                }}
                className="mt-2 cursor-pointer text-xs font-semibold text-[#065F46] underline"
              >
                Restart questions
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4">
            <div className="flex items-start gap-2">
              <p className="text-sm font-medium text-[#1C1917]">{current.question}</p>
              <InfoButton label="About this question" className="mt-0.5">
                {current.info}
              </InfoButton>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={current.placeholder}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleSave();
                  }
                }}
                className="h-9 flex-1 border-[#E5E2DC] bg-white text-sm text-[#1C1917]"
              />
              <Button
                type="button"
                onClick={handleSave}
                className="bg-[#B45309] text-white hover:bg-[#92400E]"
              >
                <Send className="size-4" aria-hidden="true" />
                Save &amp; Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
