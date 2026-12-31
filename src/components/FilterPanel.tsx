import { useState } from "react";
import type { FilterState } from "../lib/filters";
import { clampMonths } from "../lib/storage";
import { CATEGORY_LABELS, CATEGORY_ORDER } from "../data/axes";

interface FilterPanelProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
}

const FEATURE_OPTIONS: { key: string; label: string }[] = [
  { key: "webSearch", label: "Web検索・ブラウジングができる" },
  { key: "deepResearch", label: "高度な調査機能（Deep Research）がある" },
  { key: "imageGeneration", label: "画像生成ができる" },
  { key: "videoGeneration", label: "動画生成ができる" },
  { key: "agentFeature", label: "自動操作エージェント機能がある" },
  { key: "hasFreeTier", label: "無料プランがある" },
];

export function FilterPanel({ filters, onChange }: FilterPanelProps) {
  // 入力の途中（空欄など）を保てるように、編集中の文字だけを別に持つ
  const [monthsDraft, setMonthsDraft] = useState<string | null>(null);

  function toggleFeature(key: string) {
    const has = filters.requiredFeatures.includes(key);
    const next = has
      ? filters.requiredFeatures.filter((f) => f !== key)
      : [...filters.requiredFeatures, key];
    onChange({ ...filters, requiredFeatures: next });
  }

  return (
    <section className="filter-panel" aria-label="絞り込み条件">
      <h2 className="filter-panel__title">条件で絞り込む</h2>

      <div className="filter-panel__row">
        <label htmlFor="category-filter">分野で絞り込む</label>
        <select
          id="category-filter"
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value })}
        >
          <option value="all">すべての分野</option>
          {CATEGORY_ORDER.map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_LABELS[cat] ?? cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-panel__row">
        <label htmlFor="keyword-filter">サービス名・会社名で検索</label>
        <input
          id="keyword-filter"
          type="text"
          value={filters.keyword}
          onChange={(e) => onChange({ ...filters, keyword: e.target.value })}
          placeholder="例: Claude"
        />
      </div>

      <fieldset className="filter-panel__row">
        <legend>必要な機能</legend>
        {FEATURE_OPTIONS.map((opt) => (
          <label key={opt.key} className="filter-panel__checkbox">
            <input
              type="checkbox"
              checked={filters.requiredFeatures.includes(opt.key)}
              onChange={() => toggleFeature(opt.key)}
            />
            {opt.label}
          </label>
        ))}
      </fieldset>

      <div className="filter-panel__row">
        <label htmlFor="max-price">上限予算（1か月あたり・米ドル）</label>
        <input
          id="max-price"
          type="number"
          min={0}
          step={1}
          value={filters.maxPriceUsd ?? ""}
          onChange={(e) =>
            onChange({
              ...filters,
              maxPriceUsd: e.target.value === "" ? null : Math.max(0, Number(e.target.value)),
            })
          }
          placeholder="指定しない場合は空欄"
        />
      </div>

      <div className="filter-panel__row filter-panel__row--calc">
        <span className="filter-panel__legend">自分の条件で試算する</span>
        <label>
          支払い方法
          <select
            value={filters.billingCycle}
            onChange={(e) =>
              onChange({ ...filters, billingCycle: e.target.value as "monthly" | "annual" })
            }
          >
            <option value="monthly">月払い</option>
            <option value="annual">年払い（対応プランのみ）</option>
          </select>
        </label>
        <label>
          利用予定の月数
          <input
            type="number"
            min={1}
            max={60}
            value={monthsDraft ?? filters.months}
            onChange={(e) => {
              setMonthsDraft(e.target.value);
              if (e.target.value !== "") {
                onChange({ ...filters, months: clampMonths(Number(e.target.value)) });
              }
            }}
            onBlur={() => setMonthsDraft(null)}
          />
        </label>
        <p className="filter-panel__calc-note">
          月払いは「月額×月数」です。年払いは1年分ずつ支払う前提で計算します（例: 6か月の利用でも1年分）。税は含みません。利用月数は1〜60です。
        </p>
      </div>
    </section>
  );
}
