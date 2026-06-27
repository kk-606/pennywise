import { getClass, usesUnits } from "./classes";
import { toUSD } from "./format";
import { AssetClassKey, Currency, Holding, HoldingFormState } from "./types";

export function blankForm(cls: AssetClassKey): HoldingFormState {
  const c = getClass(cls);
  return { cls, name: "", ticker: "", icon: c.icon, units: "", price: "", value: "", cost: "", day: "" };
}

export function formFromHolding(h: Holding, currency: Currency, rate: number): HoldingFormState {
  const display = currency === "INR" ? (v: number) => v * rate : (v: number) => v;
  return {
    cls: h.cls,
    name: h.name,
    ticker: h.ticker,
    icon: h.icon,
    units: String(h.units),
    price: "",
    value: String(Math.round(display(h.value))),
    cost: String(Math.round(display(h.cost))),
    day: String(h.day),
  };
}

export function formValueUSD(f: HoldingFormState, currency: Currency, rate: number): number {
  let v = parseFloat(f.value) || 0;
  const u = parseFloat(f.units) || 0;
  const p = parseFloat(f.price) || 0;
  if (usesUnits(f.cls) && u > 0 && p > 0) v = u * p;
  return toUSD(v, currency, rate);
}

export function buildHoldingRecord(
  f: HoldingFormState,
  currency: Currency,
  rate: number
): Omit<Holding, "id"> | null {
  const valUSD = formValueUSD(f, currency, rate);
  if (!f.name.trim() || valUSD <= 0) return null;
  const costInput = parseFloat(f.cost) || 0;
  const costUSD = costInput > 0 ? toUSD(costInput, currency, rate) : valUSD;
  const u = parseFloat(f.units) || 0;
  const day = parseFloat(f.day) || 0;
  const c = getClass(f.cls);
  return {
    cls: f.cls,
    name: f.name.trim(),
    ticker: (f.ticker || c.label.slice(0, 4)).toUpperCase(),
    units: u || 1,
    unitLabel: c.unit || "unit",
    value: valUSD,
    cost: costUSD,
    day,
    icon: f.icon,
  };
}
