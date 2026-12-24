import type { ReactNode } from "react";

import type { TrustLevel } from "@/lib/workspace-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageContext";
import { ADVISORY_COPY } from "@/i18n/advisory-data";

export type Tone = "positive" | "warning" | "risk" | "neutral" | "copper";

const TONES: Record<Tone, string> = {
  positive: "border-positive/20 bg-positive-soft text-positive",
  warning: "border-warning/25 bg-warning-soft text-warning-foreground",
  risk: "border-risk/20 bg-risk-soft text-risk",
  neutral: "border-border bg-secondary text-muted-foreground",
  copper: "border-copper/25 bg-copper-soft text-copper",
};

export function Pill({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      data-pill-tone={tone}
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const TRUST: Record<TrustLevel, { label: string; tone: Tone }> = {
  verified: { label: "Verified", tone: "positive" },
  estimate: { label: "Estimate", tone: "warning" },
  assumption: { label: "Assumption", tone: "warning" },
};

export function TrustTag({ level, className }: { level: TrustLevel; className?: string }) {
  const { lang } = useLanguage();
  const ac = ADVISORY_COPY[lang];
  const { tone } = TRUST[level];
  const label = ac.badges[level];
  return (
    <Pill tone={tone} {...(className ? { className } : {})}>
      {label}
    </Pill>
  );
}

export function SampleDataPill() {
  const { lang } = useLanguage();
  return <Pill tone="warning">{ADVISORY_COPY[lang].badges.sample}</Pill>;
}
