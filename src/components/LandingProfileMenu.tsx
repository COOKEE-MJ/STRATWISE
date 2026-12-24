import { Link } from "@tanstack/react-router";
import { LogOut, MapPin, Settings } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { useLanguage } from "@/i18n/LanguageContext";
import { useAppState } from "@/lib/app-state";

export function LandingProfileMenu() {
  const { t } = useLanguage();
  const { hydrated, isAuthenticated, demoSession, businessProfile, signOutBusiness } =
    useAppState();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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

  if (!hydrated || !isAuthenticated) {
    return null;
  }

  const displayName = businessProfile?.name?.trim() || t("landing.businessSetupPending");
  const initialSource = businessProfile?.name?.trim() || demoSession?.email?.trim() || "S";
  const initial = initialSource.charAt(0).toUpperCase();
  const location = businessProfile?.location?.trim() || "";
  const priority = businessProfile?.priority;
  const email = demoSession?.email || "";

  const handleSignOut = () => {
    signOutBusiness();
    setOpen(false);
    toast("Signed out. Sign in to continue.");
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t("landing.profileMenuAria")}
        aria-expanded={open}
        aria-haspopup="menu"
        data-testid="landing-profile-button"
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#B45309] bg-[#B45309]/20 text-sm font-semibold text-[#F6F5F2] transition-all hover:bg-[#B45309]/30 hover:ring-2 hover:ring-[#B45309]/50 focus-visible:ring-2 focus-visible:ring-[#D97706] focus-visible:outline-none"
      >
        {initial}
      </button>

      {open && (
        <div
          role="menu"
          data-testid="landing-profile-popover"
          className="absolute right-0 z-50 mt-2 w-64 rounded-xl border border-stone-200 bg-white p-4 text-[#1C1917] shadow-lg"
        >
          <div className="space-y-1.5">
            <p className="truncate text-sm font-semibold text-[#1C1917]">{displayName}</p>
            {location && (
              <p className="flex items-center gap-1.5 text-xs text-stone-500">
                <MapPin className="size-3.5 shrink-0 text-stone-400" aria-hidden="true" />
                <span className="truncate">{location}</span>
              </p>
            )}
            {priority && (
              <span className="mt-1 inline-flex items-center rounded-full border border-[#F5D0A9] bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-medium text-[#92400E]">
                {t("landing.priorityPrefix")} {priority}
              </span>
            )}
            {email && <p className="truncate pt-0.5 text-xs text-stone-500">{email}</p>}
          </div>

          <div className="my-3 border-t border-stone-200" />

          <div className="space-y-1">
            <Link
              to="/register"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F6F5F2]"
            >
              <Settings className="size-4 shrink-0 text-stone-500" aria-hidden="true" />
              {t("landing.editBusinessSetup")}
            </Link>
            <button
              type="button"
              role="menuitem"
              onClick={handleSignOut}
              data-testid="landing-profile-signout"
              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-[#B45309] transition-colors hover:bg-[#FEF3C7]/60"
            >
              <LogOut className="size-4 shrink-0 text-[#B45309]" aria-hidden="true" />
              {t("nav.signOut")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
