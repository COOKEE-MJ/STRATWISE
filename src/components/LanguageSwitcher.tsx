import { Check, ChevronDown, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useLanguage } from "@/i18n/LanguageContext";
import { LANGUAGES } from "@/i18n/translations";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  variant?: "dark" | "sidebar";
  compact?: boolean;
  align?: "start" | "end";
};

export function LanguageSwitcher({
  variant = "dark",
  compact = false,
  align = "end",
}: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const active = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]!;

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const isSidebar = variant === "sidebar";

  return (
    <div ref={containerRef} className={cn("relative", isSidebar && !compact && "w-full")}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`${t("nav.language")}: ${active.label}`}
        aria-expanded={open}
        aria-haspopup="listbox"
        data-testid={`lang-switcher-${variant}`}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#D97706] focus-visible:outline-none",
          isSidebar
            ? compact
              ? "size-8 justify-center border-sidebar-border bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar hover:text-sidebar-accent-foreground"
              : "h-8 w-full justify-between border-sidebar-border bg-sidebar-accent px-2.5 text-sidebar-foreground hover:bg-sidebar hover:text-sidebar-accent-foreground"
            : "h-9 border-[#3D3630] bg-[#241F1B] px-2.5 text-[#F6F5F2] hover:bg-[#2F2924] hover:text-white",
        )}
      >
        <span className="inline-flex items-center gap-1.5">
          <Globe className="size-3.5 shrink-0 text-[#D97706]" aria-hidden="true" />
          {!compact && (
            <>
              <span>{active.shortCode}</span>
              {isSidebar && (
                <span className="font-normal text-sidebar-foreground/80">{active.label}</span>
              )}
            </>
          )}
        </span>
        {!compact && <ChevronDown className="size-3.5 shrink-0 opacity-70" aria-hidden="true" />}
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t("nav.language")}
          data-testid="lang-switcher-menu"
          className={cn(
            "absolute z-50 w-48 rounded-xl border border-stone-200 bg-white p-1.5 text-[#1C1917] shadow-lg",
            isSidebar ? "bottom-full mb-2" : "top-full mt-2",
            align === "end" ? "right-0" : "left-0",
          )}
        >
          {LANGUAGES.map((item) => {
            const selected = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={selected}
                data-testid={`lang-option-${item.code}`}
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors",
                  selected
                    ? "bg-[#FEF3C7] font-semibold text-[#92400E]"
                    : "text-[#1C1917] hover:bg-[#F6F5F2]",
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="w-6 shrink-0 font-semibold text-[#B45309]">
                    {item.shortCode}
                  </span>
                  <span className="truncate font-medium">{item.label}</span>
                  {item.code !== "en" && (
                    <span className="truncate text-stone-500">{item.englishName}</span>
                  )}
                </span>
                {selected && (
                  <Check className="size-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
