import { describe, expect, it } from "vitest";

import { BASELINE_INPUTS, simulate } from "@/lib/simulator";
import { qualityBreakdown, SAMPLE_QUALITY } from "@/lib/workspace-data";

describe("scenario simulator", () => {
  it("matches the design's figures at the baseline settings", () => {
    const { scenarios } = simulate(BASELINE_INPUTS);
    expect(scenarios.best).toMatchObject({
      cash: 214000,
      revenuePct: 18.4,
      margin: 32.8,
      risk: 15,
      riskLabel: "Low",
    });
    expect(scenarios.expected).toMatchObject({
      cash: 142000,
      revenuePct: 8.2,
      margin: 31.2,
      risk: 34,
      riskLabel: "Medium",
    });
    expect(scenarios.downside).toMatchObject({
      cash: 68000,
      revenuePct: -4.1,
      margin: 28.1,
      risk: 68,
      riskLabel: "High",
    });
  });

  it("covers 90 days and ends each line on its scenario's cash flow", () => {
    const { scenarios, series } = simulate({
      adRealloc: 60,
      markdown: 25,
      holdDays: 30,
      reorderFreeze: false,
    });
    expect(series[0]?.day).toBe(0);
    const last = series.at(-1)!;
    expect(last.day).toBe(90);
    expect(last.best).toBe(scenarios.best.cash);
    expect(last.expected).toBe(scenarios.expected.cash);
    expect(last.downside).toBe(scenarios.downside.cash);
    expect(scenarios.best.cash).toBeGreaterThan(scenarios.expected.cash);
    expect(scenarios.expected.cash).toBeGreaterThan(scenarios.downside.cash);
  });

  it("lifting the reorder freeze lowers cash flow and raises risk", () => {
    const frozen = simulate(BASELINE_INPUTS).scenarios.expected;
    const unfrozen = simulate({ ...BASELINE_INPUTS, reorderFreeze: false }).scenarios.expected;
    expect(unfrozen.cash).toBeLessThan(frozen.cash);
    expect(unfrozen.risk).toBeGreaterThan(frozen.risk);
  });

  it("a deeper markdown lowers gross margin", () => {
    const deep = simulate({ ...BASELINE_INPUTS, markdown: 30 }).scenarios.expected;
    expect(deep.margin).toBeLessThan(31.2);
  });
});

describe("data quality breakdown", () => {
  it("valid rows are total minus missing and duplicate rows", () => {
    const q = qualityBreakdown(SAMPLE_QUALITY);
    expect(q.missing).toBe(12);
    expect(q.duplicate).toBe(3);
    expect(q.valid).toBe(1405);
    expect(q.valid + q.missing + q.duplicate).toBe(q.total);
  });
});
