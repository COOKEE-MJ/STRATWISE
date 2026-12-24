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
import { useAppState } from "@/lib/app-state";
import { LOCKED_TAB_MESSAGE } from "@/lib/workflow-gates";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { title: "Overview", to: "/", icon: House },
  { title: "Business Setup", to: "/register", icon: Briefcase },
  { title: "Data Upload", to: "/upload", icon: Upload },
  { title: "Consultation Workspace", to: "/chat", icon: MessageSquare },
  { title: "Input Audit", to: "/agents", icon: ClipboardCheck },
  { title: "Strategy Dashboard", to: "/dashboard", icon: ChartColumn },
  { title: "Decision & Risk Simulator", to: "/scenarios", icon: TrendingUp },
] as const;

export function AppSidebar() {
  const { state, isMobile } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const { isRegistered, hasUploadedData, businessLabel, sampleLoaded, signOutBusiness } =
    useAppState();

  const handleSignOut = () => {
    signOutBusiness();
    toast("Signed out. Register a business to continue.");
    navigate({ to: "/register" });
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

                if (locked) {
                  return (
                    <SidebarMenuItem key={item.to}>
                      <SidebarMenuButton
                        type="button"
                        aria-disabled="true"
                        tooltip={`${item.title} - ${LOCKED_TAB_MESSAGE}`}
                        title={LOCKED_TAB_MESSAGE}
                        onClick={handleLockedClick}
                        data-locked="true"
                        className="h-9 cursor-not-allowed text-sidebar-foreground/45 hover:bg-transparent hover:text-sidebar-foreground/45 active:bg-transparent active:text-sidebar-foreground/45"
                      >
                        <item.icon className="opacity-60" />
                        <span className="flex-1 truncate">{item.title}</span>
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
                      tooltip={item.title}
                      className="h-9 data-[active=true]:bg-copper/25 data-[active=true]:text-copper-light"
                    >
                      <Link to={item.to}>
                        <item.icon />
                        <span className="flex-1 truncate">{item.title}</span>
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
      <SidebarFooter className="border-t border-sidebar-border">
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
                    ? "Sample Data Mode: Active"
                    : hasUploadedData
                      ? "Uploaded Data: Active"
                      : "Registered · Upload data next"}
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
                Sign Out / Switch Business
              </Button>
            </div>
          ) : (
            <div
              className="rounded-lg border border-sidebar-border bg-sidebar-accent/70 px-3 py-2.5"
              data-testid="unregistered-business"
            >
              <div className="flex items-center gap-1.5 truncate text-xs font-medium text-sidebar-accent-foreground">
                <Lock className="size-3 shrink-0 text-copper-light" aria-hidden="true" />
                No Business Registered
              </div>
              <div className="mt-0.5 text-xs text-sidebar-foreground/75">
                Complete setup to unlock all tabs
              </div>
            </div>
          )
        ) : (
          isRegistered && (
            <SidebarMenuButton
              type="button"
              tooltip="Sign Out / Switch Business"
              aria-label="Sign Out / Switch Business"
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
