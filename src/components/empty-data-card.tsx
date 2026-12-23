import { Link } from "@tanstack/react-router";
import { ArrowRight, Lock, UploadCloud } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EmptyDataCard({
  title,
  description,
  ctaLabel = "Go to Data Upload",
  testId = "empty-data-card",
}: {
  title: string;
  description: string;
  ctaLabel?: string;
  testId?: string;
}) {
  return (
    <div
      data-testid={testId}
      className="mx-auto max-w-xl rounded-xl border bg-card p-6 text-center shadow-card sm:p-8"
    >
      <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-copper-soft text-copper">
        <UploadCloud className="size-6" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-lg font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      <Button asChild variant="cta" className="mt-5">
        <Link to="/upload">
          {ctaLabel} <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}

export function RegistrationGateCard() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div
        data-testid="registration-gate-card"
        className="w-full max-w-md rounded-xl border bg-card p-6 text-center shadow-card sm:p-8"
      >
        <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
          <Lock className="size-5" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-lg font-semibold tracking-tight">Register your business first</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Complete Step 1 (Business Registration) to unlock Data Upload, Consultation Chat, Agents,
          Strategy Dashboard, and Scenarios.
        </p>
        <Button asChild variant="cta" className="mt-5">
          <Link to="/register">
            Go to Business Registration <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
}
