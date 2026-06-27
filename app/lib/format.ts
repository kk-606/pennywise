import { Currency } from "./types";

export const EXCHANGE_RATE_USD_INR = 86;

export function hashStr(s: string): number {
  s = String(s);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 1;
}

// Bounded pseudo-random walk, deterministic per seed, normalized to [0,1].
export function genSeries(seed: string, up: boolean, n = 9): number[] {
  let s = hashStr(seed);
  const pts: number[] = [];
  let v = 0.5;
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
    const r = s / 0x7fffffff - 0.5;
    v += r * 0.16 + (up ? 0.05 : -0.05);
    pts.push(v);
  }
  const mn = Math.min(...pts);
  const mx = Math.max(...pts);
  const rng = mx - mn || 1;
  return pts.map((p) => (p - mn) / rng);
}

// Upward-biased walk used for the hero / class trend charts.
export function ascSeries(seed: string, n = 14): number[] {
  let s = hashStr(seed);
  const pts: number[] = [];
  let v = 0.1;
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
    const r = s / 0x7fffffff - 0.5;
    v += 0.062 + r * 0.085;
    pts.push(v);
  }
  const mn = Math.min(...pts);
  const mx = Math.max(...pts);
  const rng = mx - mn || 1;
  return pts.map((p) => (p - mn) / rng);
}

export function linePath(series: number[], w: number, h: number, pad = 4): string {
  const n = series.length;
  return series
    .map((y, i) => {
      const x = pad + (w - 2 * pad) * (i / (n - 1));
      const yy = h - pad - (h - 2 * pad) * y;
      return (i ? "L" : "M") + x.toFixed(1) + "," + yy.toFixed(1);
    })
    .join(" ");
}

export function areaPath(series: number[], w: number, h: number, pad = 4): string {
  return linePath(series, w, h, pad) + " L" + (w - pad) + "," + h + " L" + pad + "," + h + " Z";
}

export function toUSD(n: number, currency: Currency, rate = EXCHANGE_RATE_USD_INR): number {
  return currency === "INR" ? n / rate : n;
}

export function money(
  usd: number,
  currency: Currency,
  opt: { signed?: boolean } = {},
  rate = EXCHANGE_RATE_USD_INR
): string {
  const neg = usd < 0;
  const a = Math.abs(usd);
  let core: string;
  if (currency === "INR") {
    const v = a * rate;
    if (v >= 1e7) core = "₹" + (v / 1e7).toFixed(2) + " Cr";
    else if (v >= 1e5) core = "₹" + (v / 1e5).toFixed(2) + " L";
    else core = "₹" + new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(v));
  } else {
    core = "$" + new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(a));
  }
  const sign = opt.signed ? (neg ? "−" : "+") : neg ? "−" : "";
  return sign + core;
}

export function pct(x: number): string {
  return (x >= 0 ? "+" : "−") + Math.abs(x).toFixed(1) + "%";
}

export function dayColors(d: number): { color: string; bg: string } {
  return d >= 0 ? { color: "#1B6B4C", bg: "rgba(27,107,76,.1)" } : { color: "#C2602C", bg: "rgba(194,96,44,.12)" };
}
