const SELECTED_PARAM = "selected";

export const MAX_SELECTED = 4;

/** URLの指定から、実在するIDだけを重複なしで最大4件取り出す。 */
export function readSelectedFromUrl(validIds?: ReadonlySet<string>): string[] {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get(SELECTED_PARAM);
  if (!raw) return [];
  const ids = raw.split(",").map((s) => s.trim()).filter((s) => s && (!validIds || validIds.has(s)));
  return [...new Set(ids)].slice(0, MAX_SELECTED);
}

export function buildShareUrl(selectedIds: string[]): string {
  const url = new URL(window.location.href);
  if (selectedIds.length > 0) {
    url.searchParams.set(SELECTED_PARAM, selectedIds.join(","));
  } else {
    url.searchParams.delete(SELECTED_PARAM);
  }
  return url.toString();
}

export function writeSelectedToUrl(selectedIds: string[]): void {
  const url = buildShareUrl(selectedIds);
  window.history.replaceState(null, "", url);
}
