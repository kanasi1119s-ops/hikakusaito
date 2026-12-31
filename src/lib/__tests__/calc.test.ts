import { describe, expect, it } from "vitest";
import { estimateTotalCostUsd, usdToJpy } from "../calc";
import type { Plan } from "../schema";

const basePlan: Plan = {
  id: "test",
  company: "Test",
  service: "Test",
  planName: "Test",
  category: "general_chat",
  descriptionJa: "テスト用の説明文です。",
  popularityTier: 1,
  mainModel: "test",
  priceMonthlyUsd: 20,
  priceAnnualMonthlyUsd: 17,
  priceAnnualTotalUsd: 204,
  hasFreeTier: true,
  webSearch: true,
  deepResearch: true,
  imageGeneration: true,
  videoGeneration: true,
  agentFeature: true,
  apiIncluded: false,
  teamPlanAvailable: true,
  usageNote: "test",
  sourceUrl: "https://example.com",
  checkedAt: "2026-09-23",
  note: "test",
};

describe("estimateTotalCostUsd", () => {
  it("月払いで12か月分を計算する", () => {
    expect(estimateTotalCostUsd(basePlan, "monthly", 12)).toBe(240);
  });

  it("年払いで12か月分を計算する（年払い単価を使う）", () => {
    expect(estimateTotalCostUsd(basePlan, "annual", 12)).toBe(204);
  });

  it("年払いは利用が1年未満でも1年分を計上し、超えたら次の1年分を足す", () => {
    expect(estimateTotalCostUsd(basePlan, "annual", 1)).toBe(204);
    expect(estimateTotalCostUsd(basePlan, "annual", 6)).toBe(204);
    expect(estimateTotalCostUsd(basePlan, "annual", 13)).toBe(408);
    expect(estimateTotalCostUsd(basePlan, "annual", 60)).toBe(1020);
  });

  it("年払いは月換算の丸め値ではなく年額の合計を優先する", () => {
    const plan: Plan = { ...basePlan, priceAnnualTotalUsd: 200 };
    expect(estimateTotalCostUsd(plan, "annual", 12)).toBe(200);
    expect(estimateTotalCostUsd({ ...plan, priceAnnualTotalUsd: null }, "annual", 12)).toBe(204);
  });

  it("年払いが提供されていないプランは月払い単価で計算する", () => {
    const plan: Plan = { ...basePlan, priceAnnualMonthlyUsd: null };
    expect(estimateTotalCostUsd(plan, "annual", 12)).toBe(240);
  });

  it("0か月以下は0を返す", () => {
    expect(estimateTotalCostUsd(basePlan, "monthly", 0)).toBe(0);
    expect(estimateTotalCostUsd(basePlan, "monthly", -3)).toBe(0);
  });

  it("小数を含む金額を正しく丸める", () => {
    const plan: Plan = { ...basePlan, priceMonthlyUsd: 16.67, priceAnnualMonthlyUsd: null };
    expect(estimateTotalCostUsd(plan, "monthly", 3)).toBe(50.01);
  });

  it("月額料金が未確認（null）のプランはnullを返す", () => {
    const plan: Plan = { ...basePlan, priceMonthlyUsd: null, priceAnnualMonthlyUsd: null };
    expect(estimateTotalCostUsd(plan, "monthly", 12)).toBeNull();
  });
});

describe("usdToJpy", () => {
  it("米ドルを為替レートで円に換算する", () => {
    expect(usdToJpy(20, 150)).toBe(3000);
  });

  it("小数を四捨五入する", () => {
    expect(usdToJpy(19.99, 158.28)).toBe(Math.round(19.99 * 158.28));
  });
});
