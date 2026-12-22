export const STALE_DAYS = 90;

/** 確認日から90日を超えていれば true（日付はYYYY-MM-DD）。 */
export function isStale(checkedAt: string, now: Date = new Date()): boolean {
  const checked = Date.parse(`${checkedAt}T00:00:00Z`);
  const today = Date.parse(`${now.toISOString().slice(0, 10)}T00:00:00Z`);
  return (today - checked) / 86_400_000 > STALE_DAYS;
}
