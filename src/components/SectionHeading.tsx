import type { ReactNode } from "react";

import { InfoButton } from "@/components/InfoButton";
import { cn } from "@/lib/utils";

type SectionHeadingInfo = {
  label: string;
  title: string;
  body: string;
  align?: "start" | "center" | "end";
};

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  info?: SectionHeadingInfo;
  action?: ReactNode;
  className?: string;
  borderless?: boolean;
};

/**
 * Shared editorial section heading for Stratwise workspace cards.
 * Uses a restrained eyebrow kicker, stronger serif heading scale,
 * optional muted info trigger, and a subtle 1px bottom hairline.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  info,
  action,
  className,
  borderless = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-3",
        !borderless && "mb-4 border-b border-[#E5E2DC] pb-3",
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        {eyebrow && (
          <p className="mb-1 text-[11px] font-semibold tracking-[0.12em] text-[#B45309] uppercase">
            {eyebrow}
          </p>
        )}
        <div className="flex items-center gap-1.5">
          <h2 className="font-serif text-[20px] leading-snug font-semibold tracking-[-0.015em] text-[#1C1917] sm:text-[22px]">
            {title}
          </h2>
          {info && (
            <InfoButton
              label={info.label}
              title={info.title}
              align={info.align ?? "start"}
              className="text-[#78716C]/70 hover:text-[#B45309]"
            >
              {info.body}
            </InfoButton>
          )}
        </div>
        {subtitle && <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
