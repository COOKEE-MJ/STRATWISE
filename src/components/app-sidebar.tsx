import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Briefcase,
  ChartColumn,
  ClipboardCheck,
  House,
  Lock,
  LogOut,
  MessageSquare,
  TrendingUp,
  Upload,
} from "lucide-react";
import { toast } from "sonner";

import { BrandLogo } from "@/components/brand";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";
import { useAppState } from "@/lib/app-state";
import { LOCKED_TAB_MESSAGE } from "@/lib/workflow-gates";
import { cn } from "@/lib/utils";

export const NAV_ITEMS: readonly {
  title: string;
  labelKey: TranslationKey;
  to: "/" | "/register" | "/upload" | "/chat" | "/agents" | "/dashboard" | "/scenarios";
  icon: typeof House;
}[] = [
  { title: "Overview", labelKey: "nav.overview", to: "/", icon: House },
  { title: "Business Setup", labelKey: "nav.businessSetup", to: "/register", icon: Briefcase },
  { title: "Data Upload", labelKey: "nav.dataUpload", to: "/upload", icon: Upload },
  {
    title: "Consultation Workspace",
    labelKey: "nav.consultationWorkspace",
    to: "/chat",
    icon: MessageSquare,
  },
  { title: "Input Audit", labelKey: "nav.inputAudit", to: "/agents", icon: ClipboardCheck },
  {
    title: "Strategy Dashboard",
    labelKey: "nav.strategyDashboard",
    to: "/dashboard",
    icon: ChartColumn,
  },
  {
    title: "Decision & Risk Simulator",
    labelKey: "nav.decisionSimulator",
    to: "/scenarios",
    icon: TrendingUp,
  },
];

export function AppSidebar() {
  const { state, isMobile } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { isRegistered, hasUploadedData, businessLabel, sampleLoaded, signOutBusiness } =
    useAppState();

  const handleSignOut = () => {
    signOutBusiness();
    toast("Signed out. Sign in to continue.");
    navigate({ to: "/auth" });
  };

  const handleLockedClick = () => {
    toast.info(LOCKED_TAB_MESSAGE);
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16 justify-center border-b border-sidebar-border">
        <Link
          to="/"
          aria-label="Stratwise home"
          className={collapsed ? "flex items-center justify-center" : "flex items-center px-1"}
        >
          <BrandLogo tone="dark" size={collapsed ? "sm" : "md"} showText={!collapsed} />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.to;
                const locked = !isRegistered && item.to !== "/register";
                const label = t(item.labelKey);

                if (locked) {
                  return (
                    <SidebarMenuItem key={item.to}>
                      <SidebarMenuButton
                        type="button"
                        aria-disabled="true"
                        tooltip={`${label} - ${LOCKED_TAB_MESSAGE}`}
                        title={LOCKED_TAB_MESSAGE}
                        onClick={handleLockedClick}
                        data-locked="true"
                        className="h-9 cursor-not-allowed text-sidebar-foreground/45 hover:bg-transparent hover:text-sidebar-foreground/45 active:bg-transparent active:text-sidebar-foreground/45"
                      >
                        <item.icon className="opacity-60" />
                        <span className="flex-1 truncate">{label}</span>
                        {!collapsed && (
                          <Lock className="size-3.5 shrink-0 opacity-60" aria-hidden="true" />
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                }

                return (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={label}
                      className="h-9 data-[active=true]:bg-copper/25 data-[active=true]:text-copper-light"
                    >
                      <Link to={item.to}>
                        <item.icon />
                        <span className="flex-1 truncate">{label}</span>
                        {active && !collapsed && (
                          <span
                            className="size-1.5 shrink-0 rounded-full bg-copper-light"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="space-y-2 border-t border-sidebar-border">
        <div className={collapsed ? "flex justify-center" : ""}>
          <LanguageSwitcher variant="sidebar" compact={collapsed} align="start" />
        </div>
        {!collapsed ? (
          isRegistered ? (
            <div
              className="space-y-2.5 rounded-lg border border-sidebar-border bg-sidebar-accent px-3 py-2.5"
              data-testid="active-business"
            >
              <div>
                <div className="truncate text-sm font-medium text-sidebar-accent-foreground">
                  {businessLabel}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-xs">
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      hasUploadedData ? "bg-copper-light" : "bg-sidebar-foreground/50",
                    )}
                  />
                  {sampleLoaded
                    ? t("nav.sampleDataActive")
                    : hasUploadedData
                      ? t("nav.uploadedDataActive")
                      : t("nav.registeredUploadNext")}
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleSignOut}
                data-testid="sign-out-button"
                className="h-8 w-full border-sidebar-border bg-transparent text-xs text-sidebar-foreground hover:bg-sidebar hover:text-sidebar-accent-foreground"
              >
                <LogOut className="size-3.5" aria-hidden="true" />
                {t("nav.signOutSwitch")}
              </Button>
            </div>
          ) : (
            <div
              className="rounded-lg border border-sidebar-border bg-sidebar-accent/70 px-3 py-2.5"
              data-testid="unregistered-business"
            >
              <div className="flex items-center gap-1.5 truncate text-xs font-medium text-sidebar-accent-foreground">
                <Lock className="size-3 shrink-0 text-copper-light" aria-hidden="true" />
                {t("nav.noBusinessRegistered")}
              </div>
              <div className="mt-0.5 text-xs text-sidebar-foreground/75">
                {t("nav.completeSetupToUnlock")}
              </div>
            </div>
          )
        ) : (
          isRegistered && (
            <SidebarMenuButton
              type="button"
              tooltip={t("nav.signOutSwitch")}
              aria-label={t("nav.signOutSwitch")}
              onClick={handleSignOut}
              data-testid="sign-out-button"
              className="justify-center text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <LogOut className="size-4" aria-hidden="true" />
            </SidebarMenuButton>
          )
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
