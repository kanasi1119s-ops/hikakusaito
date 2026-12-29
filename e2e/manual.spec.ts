import { test, expect, type Page } from "@playwright/test";

// docs/MANUAL.md の手順を、説明書に書いた文言どおりに上から順にたどる。
// MANUAL_SHOTS=1 を付けて実行すると説明書の画像も撮り直す。
const shots = !!process.env.MANUAL_SHOTS;

async function shot(page: Page, name: string, anchor?: string) {
  if (!shots) return;
  if (anchor) await page.getByText(anchor, { exact: false }).first().evaluate((el) => {
    el.scrollIntoView();
    // 画面上部に固定されるヘッダーに隠れないように少し戻す
    window.scrollBy(0, -(document.querySelector("header")?.getBoundingClientRect().height ?? 0) - 12);
  });
  else await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `docs/images/${name}.png` });
}

for (const [device, viewport] of [
  ["desktop", { width: 1280, height: 800 }],
  ["mobile", { width: 375, height: 740 }],
] as const) {
  test(`説明書の手順1〜6を順にたどれる（${device}）`, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.setViewportSize(viewport);
    await page.goto("/");

    // 手順1
    await expect(page.getByRole("button", { name: "比較表" })).toBeVisible();
    await expect(page.locator("table.plan-table")).toBeVisible();
    await shot(page, `manual-step1-list-${device}`);

    // 手順2
    await expect(page.getByText("条件で絞り込む")).toBeVisible();
    await expect(page.getByText("必要な機能")).toBeVisible();
    const rows = page.locator("table.plan-table tbody tr");
    const all = await rows.count();
    await page.getByLabel("上限予算（1か月あたり・米ドル）").fill("20");
    await page.getByLabel("支払い方法").first().selectOption("annual");
    expect(await rows.count()).toBeLessThan(all);
    for (const h of ["会社", "サービス / プラン", "月額（月払い・USD）"]) {
      await expect(page.locator("table.plan-table th", { hasText: h }).first()).toBeVisible();
    }
    await page.locator("table.plan-table th", { hasText: "月額（月払い・USD）" }).first().click();
    await shot(page, `manual-step2-filter-${device}`, "条件で絞り込む");

    // 手順3
    const boxes = page.locator("table.plan-table tbody tr td input[type=checkbox]");
    await boxes.nth(0).check();
    await boxes.nth(1).check();
    await page.getByRole("button", { name: /横並び比較/ }).click();
    await expect(page.locator(".compare-card")).toHaveCount(2);
    await shot(page, `manual-step3-compare-${device}`);
    await page.getByRole("button", { name: "比較表" }).click();

    // 手順4
    await expect(page.getByText("自分の条件で試算する")).toBeVisible();
    await page.getByLabel("利用予定の月数").fill("6");
    await expect(page.locator("table.plan-table th", { hasText: "6か月試算（USD）" })).toBeVisible();
    const column = page.locator("table.plan-table th", { hasText: "6か月試算（USD）" });
    await column.evaluate((el) => el.scrollIntoView({ block: "center", inline: "center" }));
    if (shots) await page.screenshot({ path: `docs/images/manual-step4-estimate-${device}.png` });

    // 手順5
    for (const name of ["比較結果をCSVでダウンロード", "保存データをJSONでバックアップ"]) {
      const download = page.waitForEvent("download");
      await page.getByRole("button", { name }).click();
      expect((await download).suggestedFilename()).toMatch(/^[A-Za-z0-9._-]+$/);
    }
    await expect(page.getByText("バックアップから読み込む")).toBeVisible();
    await shot(page, `manual-step5-save-${device}`, "比較結果をCSVでダウンロード");

    // 手順6
    await page.getByRole("button", { name: "比較状態のURLをコピー" }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("selected=");
    await shot(page, `manual-step6-share-${device}`, "比較状態のURLをコピー");
  });
}
