import { Area, CartesianGrid, ComposedChart, Line, Tooltip, XAxis, YAxis } from "recharts";

import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { inr, lakh, SCENARIO_IDS, type ScenarioId, type SimPoint } from "@/lib/simulator";
import { useLanguage } from "@/i18n/LanguageContext";
import { ADVISORY_COPY } from "@/i18n/advisory-data";

export const SCENARIO_META: Record<ScenarioId, { label: string; color: string }> = {
  best: { label: "Best Case", color: "var(--positive)" },
  expected: { label: "Expected Strategy", color: "var(--copper)" },
  downside: { label: "Downside Risk", color: "var(--risk)" },
};

const config = {
  best: { label: SCENARIO_META.best.label, color: SCENARIO_META.best.color },
  expected: { label: SCENARIO_META.expected.label, color: SCENARIO_META.expected.color },
  downside: { label: SCENARIO_META.downside.label, color: SCENARIO_META.downside.color },
} satisfies ChartConfig;

function ScenarioTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload?: SimPoint }[];
}) {
  const { lang } = useLanguage();
  const ac = ADVISORY_COPY[lang];
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;
  return (
    <div className="rounded-md border bg-card px-3 py-2 text-xs shadow-lift">
      <div className="mb-1 font-semibold">
        {ac.scenario.day} {point.day}
      </div>
      {SCENARIO_IDS.map((id) => (
        <div key={id} className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <span className="size-2 rounded-full" style={{ background: SCENARIO_META[id].color }} />
            {id === "best"
              ? ac.scenario.best
              : id === "expected"
                ? ac.scenario.expected
                : ac.scenario.downside}
          </span>
          <span className="font-medium">{inr(point[id])}</span>
        </div>
      ))}
    </div>
  );
}

export function ScenarioChart({
  series,
  selected = "expected",
}: {
  series: SimPoint[];
  selected?: ScenarioId;
}) {
  const { lang } = useLanguage();
  const ac = ADVISORY_COPY[lang];
  return (
    <div>
      <ChartContainer config={config} className="aspect-auto h-[260px] w-full">
        <ComposedChart data={series} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="day"
            type="number"
            domain={[0, 90]}
            ticks={[15, 30, 45, 60, 75, 90]}
            tickFormatter={(d: number) => `${ac.scenario.day} ${d}`}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            width={48}
            tickFormatter={lakh}
            tickLine={false}
            axisLine={false}
            domain={[0, "auto"]}
          />
          <Tooltip content={<ScenarioTooltip />} />
          <Area
            dataKey="band"
            stroke="none"
            fill="var(--copper)"
            fillOpacity={0.14}
            isAnimationActive={false}
            activeDot={false}
          />
          {SCENARIO_IDS.map((id) => (
            <Line
              key={id}
              dataKey={id}
              type="linear"
              stroke={SCENARIO_META[id].color}
              strokeWidth={id === selected ? 3 : 1.75}
              strokeOpacity={id === selected ? 1 : 0.75}
              dot={false}
              isAnimationActive={false}
            />
          ))}
        </ComposedChart>
      </ChartContainer>
      <ul className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-muted-foreground">
        {SCENARIO_IDS.map((id) => (
          <li key={id} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: SCENARIO_META[id].color }} />
            {id === "best"
              ? ac.scenario.best
              : id === "expected"
                ? ac.scenario.expected
                : ac.scenario.downside}
          </li>
        ))}
        <li className="flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-sm bg-copper/20" />
          {ac.scenario.expectedRange}
        </li>
      </ul>
    </div>
  );
}
