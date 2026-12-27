import { describe, expect, it } from "vitest";
import { applyFilters, DEFAULT_FILTERS } from "../filters";

describe("キーワード検索の全角・半角", () => {
  const plans = [{ company: "A社", service: "Magnific（旧Freepik）", planName: "Ｐｒｏ" }];

  it.each(["（旧Freepik）", "(旧freepik)", "pro", "Ｐｒｏ"])("%s で一致する", (keyword) => {
    expect(applyFilters(plans, { ...DEFAULT_FILTERS, keyword })).toHaveLength(1);
  });
});
