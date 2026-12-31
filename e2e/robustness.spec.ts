import { test, expect } from "@playwright/test";

test("壊れた保存データがあっても画面が表示される", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("hikakusaito.conditions.v1", '{"requiredFeatures":5,"months":"x"}');
    localStorage.setItem("hikakusaito.favorites.v1", "{broken");
  });
  await page.goto("/");
  await expect(page.locator("table.plan-table")).toBeVisible();
});

test("降順で並べ替えても未確認の料金は末尾になる", async ({ page }) => {
  await page.goto("/");
  const header = page.getByRole("button", { name: /月額（月払い・USD）/ });
  await header.click();
  await header.click();
  const cells = page.locator("table.plan-table tbody tr td:nth-child(7)");
  await expect(cells.first()).toContainText("$500");
  await expect(cells.last()).toContainText("—");
});

test("90日を超えたデータがあると注意書きが出る", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-04-05T00:00:00Z"));
  await page.goto("/");
  await expect(page.locator(".stale-notice")).toContainText("確認日から90日を超えています");
  await expect(page.locator(".stale-badge").first()).toBeVisible();
});

test("共有URLに不正なIDがあっても比較件数がずれない", async ({ page }) => {
  await page.goto("/?selected=zzz,zzz,chatgpt-plus");
  await expect(page.getByRole("button", { name: /横並び比較.*1/ })).toBeVisible();
});

test("スマホ幅で4件を比較してもページ全体は横にはみ出さない", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/?selected=chatgpt-plus,claude-pro,pitch-plus,designsai-basic");
  await page.getByRole("button", { name: /横並び比較/ }).click();
  await expect(page.locator(".compare-card")).toHaveCount(4);
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(375);
});

test("利用予定の月数は消して打ち直せて、年払いは1年分が表示される", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("支払い方法").first().selectOption("annual");
  await page.getByLabel("サービス名・会社名で検索").fill("Claude");
  const months = page.getByLabel("利用予定の月数");
  await months.press("ControlOrMeta+a");
  await months.press("Backspace");
  await expect(months).toHaveValue("");
  await months.pressSequentially("6");
  await expect(months).toHaveValue("6");
  const row = page.locator("table.plan-table tbody tr").filter({ has: page.getByRole("checkbox", { name: "Claude Pro を横並び比較に追加" }) });
  await expect(row).toContainText("$200.00");
});
