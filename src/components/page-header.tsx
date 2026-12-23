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
    <header className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b bg-card px-4 py-3 sm:px-6">
      <SidebarTrigger className="shrink-0" />
      <div className="min-w-0 flex-1 basis-64">
        <nav aria-label="Breadcrumb" className="truncate text-xs text-muted-foreground">
          {crumbs.map((c, i) => (
            <span key={c}>
              {i > 0 && <span className="mx-1.5">/</span>}
              <span className={i === crumbs.length - 1 ? "text-foreground" : undefined}>{c}</span>
            </span>
          ))}
        </nav>
        <div className="mt-0.5 flex flex-wrap items-center gap-2">
          <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
          {badge}
        </div>
        {subtitle ? <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p> : null}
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
