import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, type CSSProperties } from "react";

import { AppSidebar } from "@/components/app-sidebar";
import { RegistrationGateCard } from "@/components/empty-data-card";
import { EvidenceDrawer } from "@/components/evidence-drawer";
import { LunaGuide } from "@/components/LunaGuide";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useAppState } from "@/lib/app-state";
import { isRouteLocked } from "@/lib/workflow-gates";

export const Route = createFileRoute("/_shell")({
  component: ShellLayout,
});

function ShellLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const { hydrated, isRegistered, hasIntakeData } = useAppState();
  const blocked = isRouteLocked(pathname, isRegistered);
  const hasEvidence =
    (pathname === "/chat" || pathname === "/dashboard") && isRegistered && hasIntakeData;

  useEffect(() => {
    if (hydrated && blocked) {
      navigate({ to: "/register", replace: true });
    }
  }, [hydrated, blocked, navigate]);

  return (
    <SidebarProvider style={{ "--sidebar-width": "240px" } as CSSProperties}>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <main className="min-w-0 flex-1">
          {blocked ? hydrated ? <RegistrationGateCard /> : null : <Outlet />}
        </main>
        <EvidenceDrawer inline={hasEvidence} />
      </div>
      <LunaGuide />
    </SidebarProvider>
  );
}
