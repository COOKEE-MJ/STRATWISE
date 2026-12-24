import { ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";
import { useState } from "react";

import { InfoButton } from "@/components/InfoButton";
import { INTELLIGENCE_LAYERS, TRUST_PILLARS } from "@/lib/methodology";
import { cn } from "@/lib/utils";

export function MethodologyBlock({
  defaultOpen = false,
  className,
}: {
  defaultOpen?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section
      className={cn("border-b bg-[#FAF9F6] px-4 py-2 sm:px-6", className)}
      data-testid="methodology-block"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
              className="flex min-w-0 cursor-pointer items-center gap-2 rounded-md py-1 text-left transition-colors hover:text-[#1C1917] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <ShieldCheck className="size-4 shrink-0 text-[#B45309]" aria-hidden="true" />
              <span className="truncate text-xs font-semibold tracking-wide text-[#1C1917]">
                Methodology, Sources &amp; Guardrails · 5 Pillars · 4 Intelligence Layers
              </span>
            </button>
            <InfoButton
              label="About Methodology, Sources & Guardrails"
              title="Methodology, Sources & Guardrails"
            >
              Explains how our 6 AI agents check your numbers, apply market context, and flag risks
              before giving advice.
            </InfoButton>
          </div>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-1 py-1 text-xs font-medium text-[#57534E] hover:text-[#1C1917] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {open ? "Hide" : "View"}
            {open ? (
              <ChevronUp className="size-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {open && (
          <div className="mt-3 space-y-3 pb-2" data-testid="methodology-details">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {TRUST_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-[#E5E2DC] bg-white p-3 text-xs"
                >
                  <div className="font-semibold text-[#1C1917]">{pillar.title}</div>
                  <p className="mt-1 leading-relaxed text-[#44403C]">{pillar.detail}</p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-[#E5E2DC] bg-white p-3">
              <div className="mb-2 text-xs font-semibold text-[#1C1917]">
                4-Layer Intelligence Architecture
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {INTELLIGENCE_LAYERS.map((item, idx) => (
                  <div
                    key={item.layer}
                    className="rounded-md border border-[#E5E2DC] bg-[#F6F5F2] px-2.5 py-2 text-xs"
                  >
                    <div className="font-semibold text-[#B45309]">
                      {idx + 1}. {item.layer}
                    </div>
                    <div className="mt-0.5 text-[#44403C]">{item.scope}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
