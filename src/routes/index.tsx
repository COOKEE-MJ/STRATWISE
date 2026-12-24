import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { AgentDeck } from "@/components/AgentDeck";
import { BrandLogo } from "@/components/brand";
import { ConsultationJourney } from "@/components/consultation-journey";
import { LandingProfileMenu } from "@/components/LandingProfileMenu";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MethodologyBlueprint } from "@/components/MethodologyBlueprint";
import { LANDING_COPY } from "@/i18n/landing-data";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/lib/app-state";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Stratwise - Expert business advice for every business" },
      {
        name: "description",
        content:
          "We turn your sales, expenses, and inventory into cited market benchmarks, a clear SWOT check, cash-flow forecasts, and a step-by-step 30/60/90-day plan.",
      },
      { property: "og:title", content: "Stratwise - Expert business advice for every business" },
      {
        property: "og:description",
        content:
          "We turn your sales, expenses, and inventory into cited market benchmarks, a clear SWOT check, cash-flow forecasts, and a step-by-step 30/60/90-day plan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const NAV = [
  { labelKey: "nav.howItWorks", hash: "journey" },
  { labelKey: "nav.features", hash: "solutions" },
  { labelKey: "nav.aiAgents", hash: "agents" },
] as const;

const FAQ = [
  {
    q: "What is Stratwise and who is it built for?",
    a: "Stratwise is a strategy and scenario-planning workspace built for small and medium businesses that want practical guidance without hiring a traditional consultant.",
  },
  {
    q: "What does Stratwise actually do for my business?",
    a: "It turns your sales, expense, and inventory numbers into data quality checks, cited market benchmarks, a SWOT diagnosis, outcome forecasts, and a 30/60/90-day execution plan.",
  },
  {
    q: "What kind of business data can I upload?",
    a: "Sales reports, expenses and financials, and stock or inventory files in CSV or Excel format, plus supporting extra files like PDF or ZIP in the upload grid.",
  },
  {
    q: "How do the 6 AI agents collaborate?",
    a: "The Central AI Orchestrator coordinates your request across all 6 specialist agents (Data & Validation, Market Research, Business Analysis, Prediction, Strategy, and Risk Review), then a Quality Check Before Advice layer verifies evidence, calculations, source dates, assumptions, and overconfidence before you see the answer.",
  },
  {
    q: "Is my business data secure?",
    a: "Your data stays private to your workspace, and any financial or operational change needs your approval before it goes ahead.",
  },
  {
    q: "Can I customize the 30/60/90-day strategy plan?",
    a: "Yes. You can approve or defer each recommendation, adjust assumptions in the simulator, and tick off roadmap items as you go.",
  },
  {
    q: "Do I need to upload all 3 files before seeing insights?",
    a: "You can start with your core files and add more anytime using the + Add File / Upload slot as your records grow.",
  },
  {
    q: "How do scenario forecasts and owner sign-offs work?",
    a: "You can compare baseline, actual, and target projections across scenarios, then review or undo high-impact actions before execution.",
  },
  {
    q: "Can I re-run analysis after adding new files or logging results?",
    a: "Yes. Uploading updated files or logging post-action results lets you refresh your diagnosis, KPIs, and next-step priorities.",
  },
];

function Landing() {
  const { lang, t } = useLanguage();
  const copy = LANDING_COPY[lang];
  const { hydrated, isAuthenticated, isRegistered } = useAppState();
  const isSignedIn = hydrated && isAuthenticated;
  const ctaTarget: "/auth" | "/register" | "/dashboard" = isSignedIn
    ? isRegistered
      ? "/dashboard"
      : "/register"
    : "/auth";
  const headerCtaLabel = isSignedIn
    ? isRegistered
      ? t("landing.openDashboard")
      : t("landing.continueSetup")
    : t("landing.launchWorkspace");

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-[#292524] bg-[#1C1917]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" aria-label="Stratwise home">
            <BrandLogo tone="dark" iconStyle="amber" size="md" />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.hash}
                to="/"
                hash={n.hash}
                className="text-[#D6D3CD] transition-colors hover:text-white"
              >
                {t(n.labelKey)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitcher variant="dark" />
            <Button
              asChild
              className="rounded-lg bg-[#B45309] font-semibold text-white transition-all hover:bg-[#92400E] hover:shadow-[0_0_20px_rgba(217,119,6,0.35)]"
            >
              <Link to={ctaTarget}>{headerCtaLabel}</Link>
            </Button>
            <LandingProfileMenu />
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-6 pt-12 pb-16 text-center lg:px-10 lg:pt-16 lg:pb-20">
          <p className="mb-4 text-sm font-semibold tracking-wide text-[#B45309]">
            {t("landing.eyebrow")}
          </p>
          <h1 className="font-heading mb-5 text-4xl leading-[1.06] font-semibold tracking-[-0.025em] text-[#1C1917] sm:text-5xl lg:text-[3.75rem]">
            {t("landing.heroTitleLine1")} {t("landing.heroTitleLine2")}
            <br />
            {t("landing.heroTitleLine3")}
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-[#57534E] sm:text-lg">
            {t("landing.heroSubtitle")}
          </p>
          <div className="mb-5 flex flex-wrap items-center justify-center gap-4">
            {!isSignedIn && (
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 rounded-lg bg-[#B45309] px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#92400E]"
              >
                {t("landing.registerBusiness")}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              to="/"
              hash="solutions"
              className={cn(
                "inline-flex items-center rounded-lg px-6 py-3 text-sm font-medium transition-colors",
                isSignedIn
                  ? "bg-[#B45309] text-white shadow-sm hover:bg-[#92400E]"
                  : "border border-[#E5E2DC] bg-white text-[#1C1917] hover:bg-[#FAF9F6]",
              )}
            >
              {t("landing.exploreFeatures")}
            </Link>
          </div>
          <p className="text-sm text-[#57534E]">{t("landing.trustLine")}</p>
        </section>

        <MethodologyBlueprint />

        <ConsultationJourney />

        <section id="solutions" className="scroll-mt-16 bg-card">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <h2 className="font-heading text-center text-2xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-3xl">
              {t("landing.featuresTitle")}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.features.map((f) => (
                <div key={f.title} className="rounded-xl border bg-card p-4 shadow-card">
                  <h3 className="font-heading text-[15px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#1C1917]">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44403C]">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AgentDeck />

        <section className="border-t bg-card">
          <div className="mx-auto max-w-2xl px-4 py-14">
            <h2 className="font-heading text-center text-2xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-3xl">
              {t("landing.faqTitle")}
            </h2>
            <p className="mt-2 text-center text-base text-[#57534E]">{t("landing.faqSubtitle")}</p>
            <Accordion type="multiple" defaultValue={["faq-0"]} className="mt-6">
              {FAQ.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-base font-medium text-[#1C1917]">
                    {t(`faq.${i}.q` as `faq.${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}.q`)}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] leading-relaxed text-[#44403C]">
                    {t(`faq.${i}.a` as `faq.${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}.a`)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#292524] bg-[#1C1917] px-4 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm leading-relaxed text-[#D6D3CD] sm:flex-row sm:text-left">
          <Link to="/" aria-label="Stratwise home">
            <BrandLogo tone="dark" iconStyle="amber" size="sm" />
          </Link>
          <span className="max-w-2xl">{t("landing.footerNote")}</span>
        </div>
      </footer>
    </div>
  );
}
