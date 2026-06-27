"use client";

import { CLASSES, classLabel, getClass } from "./classes";
import { ascSeries, areaPath, dayColors, genSeries, linePath, money, pct } from "./format";
import { I18N, Strings } from "./i18n";
import { computeTotals } from "./totals";
import { AssetClassKey, Currency, Holding, Lang, Range } from "./types";

export interface CardData {
  key: AssetClassKey;
  label: string;
  color: string;
  tint: string;
  icon: string;
  valueStr: string;
  dayStr: string;
  dayColor: string;
  countStr: string;
  pctStr: string;
  spark: string;
}

export interface ClassViewData {
  key: AssetClassKey;
  label: string;
  color: string;
  tint: string;
  icon: string;
  valueStr: string;
  countStr: string;
  pctStr: string;
  dayStr: string;
  dayColor: string;
  dayBg: string;
  dayArrow: string;
  gainStr: string;
  gainPctStr: string;
  line: string;
  area: string;
}

export interface ClassHoldingRow {
  id: string;
  name: string;
  ticker: string;
  color: string;
  tint: string;
  icon: string;
  unitsStr: string;
  valueStr: string;
  gainStr: string;
  gainColor: string;
  dayStr: string;
  dayColor: string;
}

export interface DerivedView {
  t: Strings;
  sym: string;
  nwStr: string;
  deltaStr: string;
  deltaPctStr: string;
  investedStr: string;
  gainStr: string;
  gainPctStr: string;
  gainColor: string;
  updatedStr: string;
  heroLine: string;
  heroArea: string;
  heroEndX: number;
  heroEndY: number;
  axisLabels: string[];
  allocSegs: { w: string; color: string }[];
  cards: CardData[];
  classCountStr: string;
  cv: ClassViewData | null;
  cvHoldings: ClassHoldingRow[];
}

function axisLabelsFor(range: Range): string[] {
  const map: Record<Range, string[]> = {
    "1M": ["W1", "W2", "W3", "W4"],
    "1Y": ["JUL", "SEP", "NOV", "JAN", "MAR", "JUN"],
    ALL: ["2021", "2022", "2023", "2024", "2025", "2026"],
  };
  return map[range];
}

export function computeView(
  holdings: Holding[],
  currency: Currency,
  lang: Lang,
  range: Range,
  activeClass: AssetClassKey | null
): DerivedView {
  const t = I18N[lang];
  const sym = currency === "INR" ? "₹" : "$";
  const { nw, cost, byClass } = computeTotals(holdings);
  const gain = nw - cost;
  const gainPct = cost ? (gain / cost) * 100 : 0;
  const g = 0.038;
  const delta = nw - nw / (1 + g);

  const hs = ascSeries("hero-" + range, range === "1M" ? 10 : range === "ALL" ? 16 : 14);
  const heroLine = linePath(hs, 620, 168, 6);
  const heroArea = areaPath(hs, 620, 168, 6);
  const heroEndY = 168 - 6 - (168 - 12) * hs[hs.length - 1];

  const used = CLASSES.filter((c) => byClass[c.key].n > 0);

  const cards: CardData[] = used
    .slice()
    .sort((a, b) => byClass[b.key].value - byClass[a.key].value)
    .map((c) => {
      const b = byClass[c.key];
      const dc = dayColors(b.day);
      return {
        key: c.key,
        label: classLabel(c, lang),
        color: c.color,
        tint: c.tint,
        icon: c.icon,
        valueStr: money(b.value, currency),
        dayStr: pct(b.day),
        dayColor: dc.color,
        countStr: b.n + " " + (b.n === 1 ? t.holding : t.holdings),
        pctStr: ((b.value / nw) * 100).toFixed(0) + "%",
        spark: linePath(genSeries(c.key + holdings.length, b.day >= 0, 9), 120, 30, 3),
      };
    });

  const allocSegs = used
    .slice()
    .sort((a, b) => byClass[b.key].value - byClass[a.key].value)
    .map((c) => ({ w: ((byClass[c.key].value / nw) * 100).toFixed(2) + "%", color: c.color }));

  const classCountStr =
    lang === "HI"
      ? `${used.length} क्लास · ${holdings.length} होल्डिंग्स`
      : `${used.length} classes · ${holdings.length} holdings`;

  let cv: ClassViewData | null = null;
  let cvHoldings: ClassHoldingRow[] = [];
  if (activeClass) {
    const c = getClass(activeClass);
    const b = byClass[c.key];
    const dc = dayColors(b.day);
    const cseries = ascSeries("cv-" + c.key + holdings.length, 13);
    cv = {
      key: c.key,
      label: classLabel(c, lang),
      color: c.color,
      tint: c.tint,
      icon: c.icon,
      valueStr: money(b.value, currency),
      countStr: b.n + " " + (b.n === 1 ? t.holding : t.holdings),
      pctStr: ((b.value / nw) * 100).toFixed(0) + "%",
      dayStr: pct(b.day),
      dayColor: dc.color,
      dayBg: dc.bg,
      dayArrow: b.day >= 0 ? "▲" : "▼",
      gainStr: money(b.value - b.cost, currency, { signed: true }),
      gainPctStr: pct(b.cost ? ((b.value - b.cost) / b.cost) * 100 : 0),
      line: linePath(cseries, 360, 130, 5),
      area: areaPath(cseries, 360, 130, 5),
    };
    cvHoldings = holdings
      .filter((h) => h.cls === c.key)
      .sort((a, b2) => b2.value - a.value)
      .map((h) => {
        const hd = dayColors(h.day);
        const gn = h.value - h.cost;
        return {
          id: h.id,
          name: h.name,
          ticker: h.ticker,
          color: c.color,
          tint: c.tint,
          icon: h.icon,
          unitsStr: `${h.units} ${h.unitLabel}`,
          valueStr: money(h.value, currency),
          gainStr: money(gn, currency, { signed: true }),
          gainColor: dayColors(gn).color,
          dayStr: pct(h.day),
          dayColor: hd.color,
        };
      });
  }

  return {
    t,
    sym,
    nwStr: money(nw, currency),
    deltaStr: money(delta, currency),
    deltaPctStr: "+" + (g * 100).toFixed(1) + "%",
    investedStr: money(cost, currency),
    gainStr: money(gain, currency, { signed: true }),
    gainPctStr: pct(gainPct),
    gainColor: dayColors(gain).color,
    updatedStr: lang === "HI" ? "2 दिन पहले अपडेट किया" : "Updated 2 days ago",
    heroLine,
    heroArea,
    heroEndX: 614,
    heroEndY,
    axisLabels: axisLabelsFor(range),
    allocSegs,
    cards,
    classCountStr,
    cv,
    cvHoldings,
  };
}
