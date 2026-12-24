import { describe, expect, it } from "vitest";

import { getConfidenceSnapshot } from "@/lib/confidence";
import { EMPTY_MANUAL_INTAKE, SAMPLE_MANUAL_INTAKE } from "@/lib/manual-intake";

describe("confidence snapshot", () => {
  it("keeps sample figures in the medium tier and tracks their completeness", () => {
    expect(
      getConfidenceSnapshot({
        hasIntakeData: true,
        intakeSource: "sample",
        manualIntake: SAMPLE_MANUAL_INTAKE,
      }),
    ).toMatchObject({ score: 70, tier: "Medium", source: "sample", filled: 8, total: 8 });
  });

  it("reflects partial owner-entered figures in a lower tier", () => {
    const manualIntake = {
      ...EMPTY_MANUAL_INTAKE,
      monthlySales: "100000",
      grossMargin: "32",
      rentUtilities: "15000",
      staffSalaries: "20000",
    };

    expect(
      getConfidenceSnapshot({
        hasIntakeData: true,
        intakeSource: "manual",
        manualIntake,
      }),
    ).toMatchObject({ score: 38, tier: "Low", source: "owner", filled: 4, total: 8 });
  });

  it("does not treat attached files as checked records", () => {
    expect(
      getConfidenceSnapshot({
        hasIntakeData: true,
        intakeSource: "file",
        manualIntake: SAMPLE_MANUAL_INTAKE,
      }),
    ).toMatchObject({ score: 75, tier: "Medium", source: "uploaded" });
  });
});
