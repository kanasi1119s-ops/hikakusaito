import { describe, it, expect } from "vitest";
import { sanitizeConditions } from "../storage";
import { localDateString } from "../localDate";

describe("保存データの検査と日付", () => {
  it("存在しない機能キーと分野は採用しない", () => {
    const result = sanitizeConditions({ requiredFeatures: ["webSearch", "unknown"], category: "nothing" });
    expect(result?.requiredFeatures).toEqual(["webSearch"]);
    expect(result?.category).toBeUndefined();
  });

  it("正しい分野はそのまま採用する", () => {
    expect(sanitizeConditions({ category: "coding_assistant" })?.category).toBe("coding_assistant");
  });

  it("ファイル名の日付は端末の日付になる", () => {
    expect(localDateString(new Date(2026, 0, 5, 1, 0))).toBe("2026-01-05");
  });
});
