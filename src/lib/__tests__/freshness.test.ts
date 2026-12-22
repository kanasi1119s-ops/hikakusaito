import { describe, expect, it } from "vitest";
import { isStale } from "../freshness";

describe("isStale", () => {
  it("90日ちょうどは古いと扱わず、91日目から古いと扱う", () => {
    expect(isStale("2026-09-23", new Date("2026-12-22T23:00:00Z"))).toBe(false);
    expect(isStale("2026-09-23", new Date("2026-12-23T00:00:00Z"))).toBe(true);
  });
});
