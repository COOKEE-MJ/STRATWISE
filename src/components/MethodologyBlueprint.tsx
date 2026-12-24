import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Compass } from "lucide-react";

import { useLanguage } from "@/i18n/LanguageContext";
import { METHODOLOGY_COPY } from "@/i18n/methodology-data";

function PillarGraphicOne({ labels }: { labels: [string, string, string] }) {
  return (
    <svg viewBox="0 0 210 68" className="h-auto w-full max-w-[210px] shrink-0" aria-hidden="true">
      {/* Connector hairlines */}
      <line x1="48" y1="24" x2="88" y2="24" stroke="#D6D3CD" strokeWidth="1.5" />
      <line x1="122" y1="24" x2="162" y2="24" stroke="#D6D3CD" strokeWidth="1.5" />

      {/* Node 1: Ledgers */}
      <circle cx="32" cy="24" r="14" fill="#FAF9F6" stroke="#1C1917" strokeWidth="1.3" />
      <rect
        x="25"
        y="17"
        width="14"
        height="14"
        rx="1.5"
        fill="none"
        stroke="#1C1917"
        strokeWidth="1.2"
      />
      <line x1="28" y1="21" x2="36" y2="21" stroke="#B45309" strokeWidth="1.2" />
      <line x1="28" y1="25" x2="35" y2="25" stroke="#57534E" strokeWidth="1.1" />
      <line x1="28" y1="28" x2="33" y2="28" stroke="#57534E" strokeWidth="1.1" />
      <text x="32" y="54" textAnchor="middle" fontSize="10.5" fill="#57534E" fontFamily="inherit">
        {labels[0]}
      </text>

      {/* Node 2: Inputs */}
      <circle cx="105" cy="24" r="14" fill="#FAF9F6" stroke="#1C1917" strokeWidth="1.3" />
      <path d="M99 18 H108 L111 21 V30 H99 Z" fill="none" stroke="#1C1917" strokeWidth="1.2" />
      <line x1="102" y1="23" x2="108" y2="23" stroke="#57534E" strokeWidth="1.1" />
      <line x1="102" y1="26.5" x2="107" y2="26.5" stroke="#57534E" strokeWidth="1.1" />
      <text x="105" y="54" textAnchor="middle" fontSize="10.5" fill="#57534E" fontFamily="inherit">
        {labels[1]}
      </text>

      {/* Node 3: Verified */}
      <circle cx="178" cy="24" r="14" fill="#FDF8F2" stroke="#B45309" strokeWidth="1.4" />
      <path
        d="M172 24.5 L176 28.5 L184 20"
        fill="none"
        stroke="#B45309"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="178"
        y="54"
        textAnchor="middle"
        fontSize="10.5"
        fill="#1C1917"
        fontWeight="600"
        fontFamily="inherit"
      >
        {labels[2]}
      </text>
    </svg>
  );
}

function PillarGraphicTwo({ labels }: { labels: [string, string, string] }) {
  return (
    <svg
      viewBox="0 0 240 76"
      className="h-auto w-full max-w-[240px] shrink-0 overflow-visible"
      aria-hidden="true"
    >
      {/* Axes */}
      <line x1="10" y1="10" x2="10" y2="62" stroke="#D6D3CD" strokeWidth="1.2" />
      <line x1="10" y1="62" x2="112" y2="62" stroke="#D6D3CD" strokeWidth="1.2" />

      {/* Opportunity band */}
      <path
        d="M14 48 Q38 36 62 38 T106 22 L106 36 Q80 48 56 50 T14 58 Z"
        fill="#FDF8F2"
        stroke="#B45309"
        strokeWidth="0.9"
        strokeDasharray="3 2"
      />

      {/* Seasonal demand wave */}
      <path
        d="M14 50 C25 24 40 24 52 38 C64 52 82 22 104 18"
        fill="none"
        stroke="#1C1917"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="104" cy="18" r="2.8" fill="#B45309" />

      {/* Side annotations with ample right breathing room */}
      <text x="122" y="22" fontSize="10" fill="#1C1917" fontWeight="600" fontFamily="inherit">
        {labels[0]}
      </text>
      <text x="122" y="39" fontSize="10" fill="#57534E" fontFamily="inherit">
        {labels[1]}
      </text>
      <text x="122" y="56" fontSize="10" fill="#B45309" fontWeight="500" fontFamily="inherit">
        {labels[2]}
      </text>
    </svg>
  );
}

function PillarGraphicThree({ labels }: { labels: [string, string, string] }) {
  return (
    <svg viewBox="0 0 210 78" className="h-auto w-full max-w-[210px] shrink-0" aria-hidden="true">
      {/* Root dot */}
      <circle cx="28" cy="39" r="5" fill="#1C1917" />
      <line x1="33" y1="39" x2="64" y2="39" stroke="#D6D3CD" strokeWidth="1.4" />

      {/* Branching rails */}
      <path d="M64 39 C78 39 78 16 94 16" fill="none" stroke="#1C1917" strokeWidth="1.2" />
      <line x1="64" y1="39" x2="94" y2="39" stroke="#B45309" strokeWidth="1.4" />
      <path d="M64 39 C78 39 78 62 94 62" fill="none" stroke="#57534E" strokeWidth="1.2" />

      {/* Node 1: 30 days */}
      <circle cx="102" cy="16" r="7" fill="#FAF9F6" stroke="#1C1917" strokeWidth="1.3" />
      <circle cx="102" cy="16" r="2.2" fill="#1C1917" />
      <text x="118" y="20" fontSize="11" fill="#1C1917" fontWeight="600" fontFamily="inherit">
        {labels[0]}
      </text>

      {/* Node 2: 60 days */}
      <circle cx="102" cy="39" r="7" fill="#FDF8F2" stroke="#B45309" strokeWidth="1.4" />
      <circle cx="102" cy="39" r="2.4" fill="#B45309" />
      <text x="118" y="43" fontSize="11" fill="#B45309" fontWeight="600" fontFamily="inherit">
        {labels[1]}
      </text>

      {/* Node 3: Safety */}
      <circle cx="102" cy="62" r="7" fill="#FAF9F6" stroke="#57534E" strokeWidth="1.3" />
      <path
        d="M99 62 L101 64 L105.5 59.5"
        fill="none"
        stroke="#57534E"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="118" y="66" fontSize="11" fill="#57534E" fontWeight="500" fontFamily="inherit">
        {labels[2]}
      </text>
    </svg>
  );
}

export function MethodologyBlueprint() {
  const { lang } = useLanguage();
  const copy = METHODOLOGY_COPY[lang];

  return (
    <section
      id="methodology"
      className="scroll-mt-16 border-t border-[#E5E2DC] bg-[#F6F5F2]"
      data-testid="landing-methodology-card"
    >
      <div className="mx-auto max-w-5xl px-6 py-12 lg:px-8 lg:py-14">
        {/* Header Row above card */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#B45309] uppercase">
            <Compass className="size-4" aria-hidden="true" />
            <span>{copy.kicker}</span>
          </div>
          <span className="rounded-full border border-[#B45309]/50 bg-[#FDF8F2] px-3 py-0.5 text-xs font-semibold tracking-[0.08em] text-[#B45309] uppercase">
            {copy.badge}
          </span>
        </div>

        <h2 className="font-heading mt-3 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[#1C1917] md:text-4xl">
          {copy.heading}
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#57534E]">{copy.subtitle}</p>

        {/* Main Editorial Card */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#1C1917]/80 bg-white shadow-sm">
          <div className="divide-y divide-[#E5E2DC]">
            {copy.pillars.map((pillar, idx) => (
              <div
                key={pillar.tag}
                className="grid grid-cols-1 items-center gap-4 px-5 py-5 sm:px-7 lg:grid-cols-[200px_minmax(0,1fr)_240px] lg:gap-6 lg:py-6"
              >
                {/* Left pillar tag */}
                <div>
                  <span className="inline-block rounded-md border border-[#E5E2DC] bg-[#FDF8F2] px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#B45309] uppercase">
                    {pillar.tag}
                  </span>
                </div>

                {/* Middle copy */}
                <div className="min-w-0">
                  <h3 className="font-heading text-lg leading-snug font-semibold tracking-[-0.01em] text-[#1C1917]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57534E] md:text-base">
                    {pillar.body}
                  </p>
                </div>

                {/* Right monoline graphic */}
                <div className="flex justify-start lg:justify-end">
                  {idx === 0 && <PillarGraphicOne labels={pillar.graphicLabels} />}
                  {idx === 1 && <PillarGraphicTwo labels={pillar.graphicLabels} />}
                  {idx === 2 && <PillarGraphicThree labels={pillar.graphicLabels} />}
                </div>
              </div>
            ))}
          </div>

          {/* Card Footer Bar */}
          <div className="flex flex-col justify-between gap-4 border-t border-[#E5E2DC] bg-[#FAF9F6]/60 px-5 py-4 sm:px-7 md:flex-row md:items-center">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.08em] text-[#57534E] uppercase">
                {copy.kpiHeading}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {copy.kpis.map((kpi) => (
                  <li
                    key={kpi}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D6D3CD] bg-white px-3 py-1 text-xs font-medium text-[#1C1917] sm:text-sm"
                  >
                    <Check className="size-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>{kpi}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/"
              hash="journey"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#B45309] transition-colors hover:text-[#92400E] focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none"
            >
              <span>{copy.detailsLink}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
