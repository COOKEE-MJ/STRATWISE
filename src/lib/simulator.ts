// Illustrative 90-day scenario model for the sample clothing store. Demo maths, not real analysis.

export type SimInputs = {
  /** Share of the ₹1L weekday ad budget moved to retention offers, 0–100. */
  adRealloc: number;
  /** Winter markdown discount rate in %, 5–35. */
  markdown: number;
  /** Inventory hold duration in days, 15–90. */
  holdDays: number;
  /** Pause reorders for categories B & C. */
  reorderFreeze: boolean;
};

export const BASELINE_INPUTS: SimInputs = {
  adRealloc: 30,
  markdown: 18,
  holdDays: 45,
  reorderFreeze: true,
};

export type ScenarioId = "best" | "expected" | "downside";
export const SCENARIO_IDS: ScenarioId[] = ["best", "expected", "downside"];
export type RiskLabel = "Low" | "Medium" | "High";

export type ScenarioResult = {
  /** Projected net cash flow at day 90, in ₹. */
  cash: number;
  /** Projected revenue change vs. today, in %. */
  revenuePct: number;
  /** Gross margin in %. */
  margin: number;
  /** Risk score, 5–95. */
  risk: number;
  riskLabel: RiskLabel;
};

export type SimPoint = {
  day: number;
  best: number;
  expected: number;
  downside: number;
  band: [number, number];
};
export type Simulation = { scenarios: Record<ScenarioId, ScenarioResult>; series: SimPoint[] };

export const SIM_DAYS = [0, 15, 30, 45, 60, 75, 90];
const START_CASH = 52000;
// How far each scenario has travelled from the start to its day-90 value.
const SHAPE: Record<ScenarioId, number[]> = {
  best: [0, 0.25, 0.26, 0.52, 0.74, 0.73, 1],
  expected: [0, 0.33, 0.28, 0.6, 0.8, 0.65, 1],
  downside: [0, 1.5, 0.8, 1.7, 1.7, 0.1, 1],
};

const round1 = (n: number) => Math.round(n * 10) / 10;
const toThousand = (n: number) => Math.round(n / 1000) * 1000;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function riskLabel(score: number): RiskLabel {
  if (score < 25) return "Low";
  if (score < 50) return "Medium";
  return "High";
}

export function simulate(inputs: SimInputs): Simulation {
  const ad = inputs.adRealloc - BASELINE_INPUTS.adRealloc;
  const md = inputs.markdown - BASELINE_INPUTS.markdown;
  const hold = inputs.holdDays - BASELINE_INPUTS.holdDays;
  const unfrozen = inputs.reorderFreeze ? 0 : 1;

  // A deeper markdown clears more stock, with diminishing returns; holding stock longer ties up cash.
  const expectedCash = Math.max(
    0,
    142000 + 600 * ad + 3000 * md - 160 * md * md - 500 * hold - 24000 * unfrozen,
  );
  const margin = 31.2 - 0.18 * md + 0.01 * ad;
  const revenuePct = 8.2 + 0.08 * ad + 0.25 * md - 0.05 * hold + 1.5 * unfrozen;
  const risk = 34 + 0.9 * Math.max(0, md) + 0.3 * hold + 12 * unfrozen + 0.1 * Math.abs(ad);

  const build = (
    cashFactor: number,
    marginDelta: number,
    revDelta: number,
    riskDelta: number,
  ): ScenarioResult => {
    const score = Math.round(clamp(risk + riskDelta, 5, 95));
    return {
      cash: toThousand(expectedCash * cashFactor),
      revenuePct: round1(revenuePct + revDelta),
      margin: round1(margin + marginDelta),
      risk: score,
      riskLabel: riskLabel(score),
    };
  };
  const scenarios: Record<ScenarioId, ScenarioResult> = {
    best: build(1.507, 1.6, 10.2, -19),
    expected: build(1, 0, 0, 0),
    downside: build(0.479, -3.1, -12.3, 34),
  };

  const at = (id: ScenarioId, i: number) =>
    Math.round(START_CASH + (scenarios[id].cash - START_CASH) * (SHAPE[id][i] ?? 1));
  const series = SIM_DAYS.map((day, i): SimPoint => {
    const expected = at("expected", i);
    const spread = i === 0 ? 0 : 0.12;
    return {
      day,
      best: at("best", i),
      expected,
      downside: at("downside", i),
      band: [Math.round(expected * (1 - spread)), Math.round(expected * (1 + spread))],
    };
  });

  return { scenarios, series };
}

export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
export const lakh = (n: number) => `₹${round1(n / 100000)}L`;
export const signedPct = (n: number) => `${n >= 0 ? "+" : "−"}${Math.abs(n).toFixed(1)}%`;
