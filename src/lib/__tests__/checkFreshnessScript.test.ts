import { describe, expect, it } from "vitest";
// @ts-expect-error 型定義のない .mjs スクリプトを読み込む
import { findStale } from "../../../scripts/check-freshness.mjs";

describe("check-freshness スクリプト", () => {
  it("確認日から90日ちょうどは対象外、91日目から対象", () => {
    const plans = [{ checkedAt: "2026-09-26" }, { checkedAt: "2026-09-25" }];
    expect(findStale(plans, new Date("2026-12-25T23:00:00Z"))).toEqual([plans[1]]);
  });
});
