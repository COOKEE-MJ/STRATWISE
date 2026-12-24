import { Info } from "lucide-react";
import type { ReactNode } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export function InfoButton({
  label,
  title,
  children,
  align = "start",
  className,
}: {
  label: string;
  title?: string;
  children: ReactNode;
  align?: "start" | "center" | "end";
  className?: string;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={label}
          className={cn(
            "inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#78716C] transition-colors hover:text-[#B45309] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-1 focus-visible:outline-none",
            className,
          )}
        >
          <Info className="size-3.5" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align={align}
        sideOffset={6}
        collisionPadding={12}
        className="z-50 w-80 max-w-[calc(100vw-24px)] max-h-[min(70vh,28rem)] overflow-y-auto break-words whitespace-normal rounded-xl border border-[#E5E2DC] bg-white p-3.5 text-sm leading-relaxed text-[#1C1917] shadow-lg"
      >
        {title ? <p className="mb-1.5 text-xs font-semibold text-[#1C1917]">{title}</p> : null}
        <div className="text-xs leading-relaxed text-[#44403C]">{children}</div>
      </PopoverContent>
    </Popover>
  );
}
