import { CLASSES } from "./classes";
import { AssetClassKey, Holding } from "./types";

export interface ClassTotal {
  value: number;
  cost: number;
  dayW: number;
  n: number;
  day: number;
}

export interface Totals {
  nw: number;
  cost: number;
  byClass: Record<AssetClassKey, ClassTotal>;
}

export function computeTotals(holdings: Holding[]): Totals {
  let nw = 0;
  let cost = 0;
  const byClass = {} as Record<AssetClassKey, ClassTotal>;
  CLASSES.forEach((c) => {
    byClass[c.key] = { value: 0, cost: 0, dayW: 0, n: 0, day: 0 };
  });
  holdings.forEach((h) => {
    nw += h.value;
    cost += h.cost;
    const b = byClass[h.cls];
    if (b) {
      b.value += h.value;
      b.cost += h.cost;
      b.dayW += h.value * (h.day || 0);
      b.n++;
    }
  });
  Object.values(byClass).forEach((b) => {
    b.day = b.value ? b.dayW / b.value : 0;
  });
  return { nw, cost, byClass };
}
