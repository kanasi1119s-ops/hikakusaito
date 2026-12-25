// 確認日が90日を超えたプランを一覧にする（CIと毎日の自動チェックで共用）。
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function findStale(plans, now = new Date(), days = 90) {
  const today = Date.parse(`${now.toISOString().slice(0, 10)}T00:00:00Z`);
  return plans.filter((p) => (today - Date.parse(`${p.checkedAt}T00:00:00Z`)) / 86_400_000 > days);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const data = JSON.parse(readFileSync(new URL("../src/data/plans.json", import.meta.url), "utf8"));
  for (const p of findStale(data.plans)) {
    console.log(`- ${p.service} ${p.planName} (id: ${p.id}, checkedAt: ${p.checkedAt})`);
  }
}
