import { describe, expect, it, beforeEach } from "vitest";
import { applyFilters, DEFAULT_FILTERS } from "../filters";
import { readSelectedFromUrl } from "../share";
import { loadConditions, restoreBackup, clampMonths } from "../storage";

describe("壊れた入力への耐性", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it("型が不正なバックアップを読み込んでも安全な値になる", () => {
    restoreBackup({ favorites: ["a", 1], conditions: { requiredFeatures: 5, months: -3, maxPriceUsd: "x" } });
    expect(loadConditions()).toEqual({ requiredFeatures: [], maxPriceUsd: null, billingCycle: "monthly", months: 1 });
  });

  it("共有URLの存在しないID・重複・5件目以降を除く", () => {
    window.history.replaceState(null, "", "/?selected=a,a,zzz,b,c,d,e");
    expect(readSelectedFromUrl(new Set(["a", "b", "c", "d", "e"]))).toEqual(["a", "b", "c", "d"]);
  });

  it("月数は1〜60に収める", () => {
    expect(clampMonths(0)).toBe(1);
    expect(clampMonths(999)).toBe(60);
    expect(clampMonths(Number.NaN)).toBe(1);
  });

  it("全角英字の検索語でも一致する", () => {
    const plans = [{ service: "Claude", company: "Anthropic", planName: "Pro" }];
    expect(applyFilters(plans, { ...DEFAULT_FILTERS, keyword: "Ｃｌａｕｄｅ" })).toHaveLength(1);
  });
});
