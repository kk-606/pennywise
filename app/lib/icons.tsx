type SvgTag = "path" | "rect" | "circle";
type SvgSpec = [SvgTag, Record<string, string | number>];

export const ICONS: Record<string, SvgSpec[]> = {
  house: [
    ["path", { d: "M4 11.5 12 5l8 6.5" }],
    ["path", { d: "M6 10v9h12v-9" }],
  ],
  building: [
    ["path", { d: "M5 21V4h14v17" }],
    ["path", { d: "M9 8h2M13 8h2M9 12h2M13 12h2M9 16h2M13 16h2" }],
    ["path", { d: "M3 21h18" }],
  ],
  bars: [["path", { d: "M5 20v-7M10 20V8M15 20v-5M20 20V6" }]],
  growth: [
    ["path", { d: "M4 17l5-5 4 3 7-8" }],
    ["path", { d: "M17 7h4v4" }],
  ],
  pie: [
    ["path", { d: "M12 12V3a9 9 0 1 0 9 9z" }],
    ["path", { d: "M13 3.5A9 9 0 0 1 20.5 11H13z" }],
  ],
  layers: [
    ["path", { d: "M12 4 3 9l9 5 9-5-9-5Z" }],
    ["path", { d: "M3 14l9 5 9-5" }],
  ],
  hexagon: [
    ["path", { d: "M12 3l7 4v8l-7 4-7-4V7z" }],
    ["path", { d: "M9 12h6" }],
  ],
  goldbars: [
    ["rect", { x: 4, y: 13, width: 7, height: 6, rx: 1 }],
    ["rect", { x: 13, y: 13, width: 7, height: 6, rx: 1 }],
    ["rect", { x: 8.5, y: 6, width: 7, height: 6, rx: 1 }],
  ],
  banknote: [
    ["rect", { x: 3, y: 7, width: 18, height: 10, rx: 1.5 }],
    ["circle", { cx: 12, cy: 12, r: 2.4 }],
  ],
  coins: [
    ["circle", { cx: 9, cy: 9, r: 5 }],
    ["path", { d: "M14.5 6.2A5 5 0 1 1 15 17.8" }],
  ],
  gem: [
    ["path", { d: "M6 4h12l3 5-9 11L3 9z" }],
    ["path", { d: "M3 9h18M9 4l-3 5 6 11 6-11-3-5" }],
  ],
  bitcoin: [
    ["circle", { cx: 12, cy: 12, r: 9 }],
    [
      "path",
      {
        d: "M9.5 8h4a2 2 0 0 1 0 4h-4m0 0h4.3a2 2 0 0 1 0 4H9.5m1-12v2m0 8v2m2-10v2m0 6v2",
      },
    ],
  ],
  ethereum: [
    ["path", { d: "M12 3l6 9-6 4-6-4z" }],
    ["path", { d: "M6 13l6 8 6-8-6 4z" }],
  ],
  car: [
    [
      "path",
      { d: "M5 13l1.6-4.6A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.4L19 13" },
    ],
    ["path", { d: "M3.5 13h17v4h-17z" }],
    ["circle", { cx: 7.5, cy: 17.5, r: 1.4 }],
    ["circle", { cx: 16.5, cy: 17.5, r: 1.4 }],
  ],
  briefcase: [
    ["rect", { x: 3, y: 7, width: 18, height: 13, rx: 2 }],
    ["path", { d: "M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }],
    ["path", { d: "M3 12h18" }],
  ],
  bank: [
    ["path", { d: "M3 9l9-5 9 5" }],
    ["path", { d: "M5 9v8M9.5 9v8M14.5 9v8M19 9v8" }],
    ["path", { d: "M3 20h18" }],
  ],
  wallet: [
    ["rect", { x: 3, y: 6, width: 18, height: 13, rx: 2 }],
    ["path", { d: "M3 10h18" }],
    ["circle", { cx: 17, cy: 14, r: 1.2 }],
  ],
  watch: [
    ["circle", { cx: 12, cy: 12, r: 5 }],
    ["path", { d: "M12 10v2l1.5 1" }],
    ["path", { d: "M9 7l.5-3h5l.5 3M9 17l.5 3h5l.5-3" }],
  ],
  art: [
    ["rect", { x: 3, y: 4, width: 18, height: 16, rx: 2 }],
    ["circle", { cx: 8.5, cy: 9, r: 1.5 }],
    ["path", { d: "M21 16l-5-5L5 20" }],
  ],
  globe: [
    ["circle", { cx: 12, cy: 12, r: 9 }],
    ["path", { d: "M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" }],
  ],
  leaf: [
    ["path", { d: "M5 19c0-8 6-13 14-13 0 8-5 14-13 13" }],
    ["path", { d: "M5 19c3-4 6-6 9-7" }],
  ],
  rocket: [
    ["path", { d: "M12 3c3 1.2 5 4.2 5 8l-2 4H9l-2-4c0-3.8 2-6.8 5-8z" }],
    ["circle", { cx: 12, cy: 9, r: 1.5 }],
    ["path", { d: "M9 16l-2 4M15 16l2 4" }],
  ],
  shield: [["path", { d: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" }]],
  key: [
    ["circle", { cx: 8, cy: 8, r: 4 }],
    ["path", { d: "M11 11l8 8M16 16l2-2M18 18l2-2" }],
  ],
};

// 24-icon picker grid, in prototype order (dedup of the original repeated list)
export const ICON_PICKER: string[] = [
  "house",
  "building",
  "bars",
  "growth",
  "pie",
  "layers",
  "hexagon",
  "goldbars",
  "banknote",
  "coins",
  "gem",
  "bitcoin",
  "ethereum",
  "car",
  "briefcase",
  "bank",
  "wallet",
  "watch",
  "art",
  "globe",
  "leaf",
  "rocket",
  "shield",
  "key",
];

export function Icon({
  name,
  size = 17,
  color = "currentColor",
}: {
  name: string;
  size?: number;
  color?: string;
}) {
  const spec = ICONS[name] ?? ICONS.coins;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {spec.map(([tag, props], i) => {
        if (tag === "path") return <path key={i} {...(props as React.SVGProps<SVGPathElement>)} />;
        if (tag === "rect") return <rect key={i} {...(props as React.SVGProps<SVGRectElement>)} />;
        return <circle key={i} {...(props as React.SVGProps<SVGCircleElement>)} />;
      })}
    </svg>
  );
}
