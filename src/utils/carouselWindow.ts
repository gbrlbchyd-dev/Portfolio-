export const MAX_VISIBLE_DOTS = 5;

export interface DotWindow {
  start: number;
  end: number;
  hasMoreLeft: boolean;
  hasMoreRight: boolean;
}

export function getDotWindow(activeIdx: number, total: number): DotWindow {
  if (total <= 0) {
    return {
      start: 0,
      end: 0,
      hasMoreLeft: false,
      hasMoreRight: false,
    };
  }
  const safeActive = Math.min(Math.max(activeIdx, 0), total - 1);
  if (total <= MAX_VISIBLE_DOTS) {
    return {
      start: 0,
      end: total - 1,
      hasMoreLeft: false,
      hasMoreRight: false,
    };
  }
  const half = Math.floor(MAX_VISIBLE_DOTS / 2);
  const start = Math.max(
    0,
    Math.min(safeActive - half, total - MAX_VISIBLE_DOTS),
  );
  const end = start + MAX_VISIBLE_DOTS - 1;
  return {
    start,
    end,
    hasMoreLeft: start > 0,
    hasMoreRight: end < total - 1,
  };
}
