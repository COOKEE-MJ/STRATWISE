import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ChartLine,
  CircleCheck,
  Network,
  Percent,
  TrendingUp,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { InfoButton } from "@/components/InfoButton";
import { PageHeader } from "@/components/page-header";
import { Pill } from "@/components/pill";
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
import { Textarea } from "@/components/ui/textarea";
import { useAppState, type Priority } from "@/lib/app-state";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/register")({
  head: () => ({
    meta: [
      { title: "Business Setup - Stratwise" },
      {
        name: "description",
        content: "Step 1 of 4: tell Stratwise about your business and your main priority.",
      },
      { property: "og:title", content: "Business Setup - Stratwise" },
      {
        property: "og:description",
        content: "Step 1 of 4: tell Stratwise about your business and your main priority.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RegisterPage,
});

const INDUSTRIES = [
  "Retail & Apparel",
  "Food & Café",
  "E-commerce",
  "Services",
  "Manufacturing",
  "Other",
];
const STAGES = [
  "Idea stage",
  "Early (under 1 year)",
  "Growing (1–3 years)",
  "Established (3+ years)",
];
const PRIORITIES: { id: Priority; desc: string; Icon: typeof TrendingUp }[] = [
  { id: "Growth", desc: "Acquire customers & scale revenue", Icon: TrendingUp },
  { id: "Profit", desc: "Optimize margins & cut cost leakages", Icon: Percent },
  { id: "Sales", desc: "Reverse flat or declining sales volume", Icon: ChartLine },
  { id: "Expansion", desc: "Launch new products or locations", Icon: Network },
];
const STEPS = ["Registration", "Data Upload", "Agent Consultation", "Strategy Dashboard"];

function RegisterPage() {
  const { business, isRegistered, updateBusiness, registerBusiness } = useAppState();
  const navigate = useNavigate();
  const [nameError, setNameError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!business.name.trim()) {
      setNameError("Please enter your business name to unlock the workspace.");
      toast.error("Please enter your business name first");
      return;
    }
    setNameError("");
    const profile = registerBusiness();
    toast.success(`${profile.name} registered - all sidebar tabs unlocked`);
    navigate({ to: "/upload" });
  };

  return (
    <>
      <PageHeader
        title="Step 1 of 4 - Business Registration & Priority Setup"
        badge={
          isRegistered ? (
            <Pill tone="positive">Registered Profile · All Tabs Unlocked</Pill>
          ) : (
            <Pill>New Strategy Profile</Pill>
          )
        }
      />
      <div className="mx-auto max-w-3xl px-4 py-8">
        <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Onboarding progress">
          {STEPS.map((label, i) => (
            <li key={label} className="relative flex flex-col items-center text-center">
              {i > 0 && (
                <span
                  className="absolute top-3 right-1/2 -z-10 h-px w-full bg-border"
                  aria-hidden="true"
                />
              )}
              <span
                className={cn(
                  "rounded-full border bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground",
                  i === 0 && "border-copper bg-copper text-copper-foreground",
                )}
              >
                Step {i + 1}
              </span>
              <span
                className={cn(
                  "mt-2 text-xs text-muted-foreground",
                  i === 0 && "font-medium text-copper",
                )}
              >
                {label}
                {i === 0 && " · Active"}
              </span>
            </li>
          ))}
        </ol>

        <form className="rounded-xl border bg-card shadow-card" onSubmit={handleSubmit}>
          <div className="border-b p-5 sm:px-6">
            <h2 className="text-xl font-semibold tracking-tight">Tell us about your business</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Provide basic business details to help our AI agents contextualize your market and
              operational environment.
            </p>
          </div>
          <div className="space-y-6 p-5 sm:px-6">
            <div className="grid gap-4 sm:grid-cols-2" data-tour="setup-core-details">
              <div className="space-y-1.5">
                <Label htmlFor="biz-name">Business Name</Label>
                <Input
                  id="biz-name"
                  value={business.name}
                  maxLength={80}
                  aria-invalid={Boolean(nameError)}
                  placeholder="e.g., The Clothing Store, Mumbai"
                  onChange={(e) => {
                    updateBusiness({ name: e.target.value });
                    if (nameError && e.target.value.trim()) setNameError("");
                  }}
                />
                {nameError && (
                  <p className="text-xs text-risk" role="alert" data-testid="biz-name-error">
                    {nameError}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Label htmlFor="biz-industry">Industry / Category</Label>
                  <InfoButton label="About Industry / Category" title="Industry / Category">
                    Helps our AI compare your margins, costs, and trends against similar businesses
                    in your sector.
                  </InfoButton>
                </div>
                <Select
                  value={business.industry}
                  onValueChange={(v) => updateBusiness({ industry: v })}
                >
                  <SelectTrigger id="biz-industry" className="w-full">
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {INDUSTRIES.map((i) => (
                      <SelectItem key={i} value={i}>
                        {i}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Label htmlFor="biz-stage">Business Stage</Label>
                  <InfoButton label="About Business Stage" title="Business Stage">
                    <ul className="list-disc space-y-1 pl-4">
                      <li>
                        <strong className="text-[#1C1917]">Early (0-1 yr):</strong> Setting
                        foundations &amp; testing market
                      </li>
                      <li>
                        <strong className="text-[#1C1917]">Growing (1-3 yrs):</strong> Scaling sales
                        &amp; hiring staff
                      </li>
                      <li>
                        <strong className="text-[#1C1917]">Established (3+ yrs):</strong> Optimizing
                        margins &amp; expanding
                      </li>
                    </ul>
                  </InfoButton>
                </div>
                <Select value={business.stage} onValueChange={(v) => updateBusiness({ stage: v })}>
                  <SelectTrigger id="biz-stage" className="w-full">
                    <SelectValue placeholder="Select stage" />
                  </SelectTrigger>
                  <SelectContent>
                    {STAGES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="biz-city">City / Location</Label>
                <Input
                  id="biz-city"
                  value={business.city}
                  maxLength={80}
                  placeholder="e.g., Mumbai, Maharashtra"
                  onChange={(e) => updateBusiness({ city: e.target.value })}
                />
              </div>
            </div>

            <fieldset data-tour="setup-priority">
              <legend className="flex items-center gap-1.5 text-sm font-medium">
                <span>What is your primary strategic priority? (Select one)</span>
                <InfoButton
                  label="About Primary Strategic Priority"
                  title="Primary Strategic Priority"
                >
                  Choose the single outcome that matters most right now so recommendations are
                  ranked accordingly (Growth: more customers, Profit: better margins, Sales: moving
                  stock, Expansion: new products/locations).
                </InfoButton>
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-3 md:grid-cols-4">
                {PRIORITIES.map((p) => {
                  const selected = business.priority === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => updateBusiness({ priority: p.id })}
                      className={cn(
                        "relative rounded-lg border bg-card p-3 text-left transition-colors hover:border-copper/50",
                        selected && "border-copper bg-copper-soft ring-1 ring-copper",
                      )}
                    >
                      <p.Icon
                        className={cn("size-5 text-muted-foreground", selected && "text-copper")}
                        aria-hidden="true"
                      />
                      {selected && (
                        <CircleCheck
                          className="absolute top-3 right-3 size-4 text-copper"
                          aria-hidden="true"
                        />
                      )}
                      <div className="mt-2 text-sm font-semibold">{p.id}</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">{p.desc}</div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <Label htmlFor="biz-challenge">
                  What is your biggest business challenge or goal right now?
                </Label>
                <InfoButton
                  label="About Biggest Business Challenge or Goal"
                  title="What to write here"
                >
                  Describe 1-2 current problems. E.g., &apos;Declining weekend footfall, high
                  inventory storage costs, or need to clear dead stock.&apos; Be as specific as
                  possible!
                </InfoButton>
              </div>
              <Textarea
                id="biz-challenge"
                rows={4}
                maxLength={600}
                value={business.challenge}
                placeholder="e.g., We have declining sales on winter stock, weekday footfall is down 18%, and advertising spend has increased without conversion."
                onChange={(e) => updateBusiness({ challenge: e.target.value })}
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t p-5 sm:px-6">
            <Button asChild variant="outline">
              <Link to="/">
                <ArrowLeft /> Back to Home
              </Link>
            </Button>
            <Button
              type="submit"
              variant="cta"
              data-testid="register-submit"
              data-tour="setup-submit"
            >
              {isRegistered ? "Save Changes & Continue" : "Register & Continue to Data Upload"}{" "}
              <ArrowRight />
            </Button>
          </div>
        </form>
        <p className="mt-5 text-center text-xs text-muted-foreground">
          Data encrypted · 100% private · Human-in-the-loop strategy
        </p>
      </div>
    </>
  );
}
