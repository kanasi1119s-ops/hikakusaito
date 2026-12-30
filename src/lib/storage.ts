import { CATEGORY_ORDER } from "../data/axes";
import { FEATURE_KEYS } from "./filters";

const FAVORITES_KEY = "hikakusaito.favorites.v1";
const CONDITIONS_KEY = "hikakusaito.conditions.v1";

export function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function saveFavorites(ids: string[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // ブラウザのストレージが使えない環境では保存をあきらめる（表示は継続）
  }
}

export interface SavedConditions {
  requiredFeatures: string[];
  maxPriceUsd: number | null;
  billingCycle: "monthly" | "annual";
  months?: number;
  keyword?: string;
  category?: string;
}

/**
 * 保存データやバックアップファイルは壊れている可能性があるため、型が合う項目だけを採用する。
 * （不正な値がそのまま使われると画面が真っ白になり、再読み込みでも直らなくなる）
 */
export function sanitizeConditions(value: unknown): SavedConditions | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const v = value as Record<string, unknown>;
  const result: SavedConditions = {
    requiredFeatures: Array.isArray(v.requiredFeatures)
      ? v.requiredFeatures.filter((f): f is string => typeof f === "string" && FEATURE_KEYS.includes(f))
      : [],
    maxPriceUsd:
      typeof v.maxPriceUsd === "number" && Number.isFinite(v.maxPriceUsd) && v.maxPriceUsd >= 0
        ? v.maxPriceUsd
        : null,
    billingCycle: v.billingCycle === "annual" ? "annual" : "monthly",
  };
  if (typeof v.months === "number" && Number.isFinite(v.months)) result.months = clampMonths(v.months);
  if (typeof v.keyword === "string") result.keyword = v.keyword;
  // 存在しない分野が残ると表が空のままになるため、選択肢にある値だけを採用する
  if (typeof v.category === "string" && (v.category === "all" || CATEGORY_ORDER.includes(v.category))) {
    result.category = v.category;
  }
  return result;
}

export function clampMonths(months: number): number {
  return Math.min(60, Math.max(1, Math.round(months) || 1));
}

export function loadConditions(): SavedConditions | null {
  try {
    const raw = localStorage.getItem(CONDITIONS_KEY);
    if (!raw) return null;
    return sanitizeConditions(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveConditions(conditions: SavedConditions): void {
  try {
    localStorage.setItem(CONDITIONS_KEY, JSON.stringify(conditions));
  } catch {
    // 保存できない場合は無視する
  }
}

export interface BackupData {
  favorites: string[];
  conditions: SavedConditions | null;
  exportedAt: string;
}

export function buildBackup(): BackupData {
  return {
    favorites: loadFavorites(),
    conditions: loadConditions(),
    exportedAt: new Date().toISOString(),
  };
}

export function restoreBackup(data: unknown): BackupData {
  if (
    typeof data !== "object" ||
    data === null ||
    !("favorites" in data) ||
    !Array.isArray((data as { favorites: unknown }).favorites)
  ) {
    throw new Error("バックアップファイルの形式が正しくありません。");
  }
  const raw = data as BackupData;
  const backup: BackupData = {
    ...raw,
    favorites: raw.favorites.filter((v) => typeof v === "string"),
    conditions: sanitizeConditions(raw.conditions),
  };
  saveFavorites(backup.favorites);
  if (backup.conditions) saveConditions(backup.conditions);
  return backup;
}
