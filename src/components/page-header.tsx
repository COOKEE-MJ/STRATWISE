import type { ReactNode } from "react";

import { SidebarTrigger } from "@/components/ui/sidebar";

export function PageHeader({
  crumbs,
  title,
  badge,
  subtitle,
  children,
}: {
  crumbs: string[];
  title: string;
  badge?: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <header
      data-workspace-header="true"
      className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-[#2E2924] bg-[#181512] px-4 py-3 text-[#F6F5F2] sm:px-6 print:hidden"
    >
      <SidebarTrigger className="shrink-0 text-[#C7C1B8] hover:bg-[#241F1B] hover:text-[#F6F5F2] focus-visible:ring-[#B45309]/60 focus-visible:ring-offset-[#181512]" />
      <div className="min-w-0 flex-1 basis-64">
        <nav aria-label="Breadcrumb" className="truncate text-xs text-[#C7C1B8]">
          {crumbs.map((c, i) => (
            <span key={c}>
              {i > 0 && <span className="mx-1.5 text-[#78716C]">/</span>}
              <span className={i === crumbs.length - 1 ? "text-[#E5E2DC]" : undefined}>{c}</span>
            </span>
          ))}
        </nav>
        <div className="mt-0.5 flex flex-wrap items-center gap-2">
          <h1 className="font-heading text-lg font-bold tracking-tight text-[#F6F5F2]">{title}</h1>
          {badge}
        </div>
        {subtitle ? <p className="mt-0.5 text-sm text-[#C7C1B8]">{subtitle}</p> : null}
      </div>
      {children ? <div className="flex flex-wrap items-center gap-2">{children}</div> : null}
    </header>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-xl border bg-card p-5 shadow-card ${className ?? ""}`}>
      {title ? (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{title}</h2>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}
