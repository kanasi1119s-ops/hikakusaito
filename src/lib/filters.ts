import type { BillingCycle } from "./calc";

/** 「必要な機能」で選べる項目のキー。保存データの検査にも使う。 */
export const FEATURE_KEYS: readonly string[] = [
  "webSearch",
  "deepResearch",
  "imageGeneration",
  "videoGeneration",
  "agentFeature",
  "hasFreeTier",
];

export interface FilterState {
  requiredFeatures: string[];
  maxPriceUsd: number | null;
  billingCycle: BillingCycle;
  months: number;
  keyword: string;
  category: string;
}

export const DEFAULT_FILTERS: FilterState = {
  requiredFeatures: [],
  maxPriceUsd: null,
  billingCycle: "monthly",
  months: 12,
  keyword: "",
  category: "all",
};

export function applyFilters<T extends Record<string, unknown>>(
  plans: T[],
  filters: FilterState,
): T[] {
  return plans.filter((plan) => {
    if (filters.keyword.trim()) {
      // 全角・半角の違いがあっても一致するように、入力と掲載名の両方を正規化する
      const normalize = (v: unknown) => String(v ?? "").normalize("NFKC").toLowerCase();
      const kw = normalize(filters.keyword.trim());
      const company = normalize(plan.company);
      const service = normalize(plan.service);
      const planName = normalize(plan.planName);
      if (!company.includes(kw) && !service.includes(kw) && !planName.includes(kw)) {
        return false;
      }
    }

    if (filters.category !== "all" && plan.category !== filters.category) {
      return false;
    }

    for (const feature of filters.requiredFeatures) {
      if (plan[feature] !== true) return false;
    }

    if (filters.maxPriceUsd !== null) {
      // 年払いを選んだときは、年払いの月あたり額があればそれで判定する（試算と同じ考え方）
      const annual = filters.billingCycle === "annual" ? plan.priceAnnualMonthlyUsd : null;
      const price = Number(annual ?? plan.priceMonthlyUsd ?? Infinity);
      if (price > filters.maxPriceUsd) return false;
    }

    return true;
  });
}
