import { AssetClassKey } from "./types";

export interface AssetClassDef {
  key: AssetClassKey;
  label: string;
  label_hi: string;
  color: string;
  tint: string;
  icon: string;
  unit: string;
}

export const CLASSES: AssetClassDef[] = [
  { key: "realestate", label: "Real Estate", label_hi: "रियल एस्टेट", color: "#C2602C", tint: "rgba(194,96,44,.12)", icon: "house", unit: "" },
  { key: "stocks", label: "Stocks", label_hi: "स्टॉक्स", color: "#1B6B4C", tint: "rgba(27,107,76,.10)", icon: "bars", unit: "shares" },
  { key: "funds", label: "Mutual Funds", label_hi: "म्यूचुअल फंड", color: "#2E9E6B", tint: "rgba(46,158,107,.12)", icon: "pie", unit: "units" },
  { key: "etfs", label: "ETFs", label_hi: "ईटीएफ", color: "#6FA463", tint: "rgba(111,164,99,.16)", icon: "layers", unit: "units" },
  { key: "crypto", label: "Crypto", label_hi: "क्रिप्टो", color: "#A14E22", tint: "rgba(161,78,34,.12)", icon: "hexagon", unit: "coins" },
  { key: "gold", label: "Gold", label_hi: "सोना", color: "#C28C32", tint: "rgba(194,140,50,.15)", icon: "goldbars", unit: "g" },
  { key: "silver", label: "Silver", label_hi: "चांदी", color: "#8E8A82", tint: "rgba(142,138,130,.16)", icon: "goldbars", unit: "g" },
  { key: "cash", label: "Cash", label_hi: "नकद", color: "#7A7164", tint: "rgba(120,113,100,.14)", icon: "banknote", unit: "" },
];

export function getClass(key: AssetClassKey): AssetClassDef {
  return CLASSES.find((c) => c.key === key) ?? CLASSES[1];
}

export function classLabel(c: AssetClassDef, lang: "EN" | "HI"): string {
  return lang === "HI" ? c.label_hi || c.label : c.label;
}

// Classes whose holdings are entered as quantity x price; the rest take a single total value.
export const UNIT_BASED_CLASSES: AssetClassKey[] = ["stocks", "funds", "etfs", "crypto", "gold", "silver"];

export function usesUnits(cls: AssetClassKey): boolean {
  return UNIT_BASED_CLASSES.includes(cls);
}
