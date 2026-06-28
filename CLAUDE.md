# Pennywise — Project Context

## What this repo is

This started as a design handoff exported from **Claude Design** (claude.ai/design): `README.md`, `chats/`, and `project/` are the original handoff bundle. `app/` is the real, production implementation built from that design, in Next.js + TypeScript. The handoff bundle's `README.md` is the original instructions (read chats first, read `project/Pennywise.dc.html`, ask before implementing) — it's historical context now that `app/` exists, not something to re-execute.

**Pennywise** is a personal net-worth tracking dashboard. Target user: high-income professionals who check in weekly-to-quarterly (not day traders), want a <10-second glance at total net worth and how it's allocated across asset classes, and want to add/edit holdings by hand (no brokerage account linking).

## Where things live

```
/                      repo root
├── README.md          original Claude Design handoff instructions (historical)
├── chats/              transcript of the original Claude Design session
│   └── chat1.md        captures user intent: target audience, asset types, "Frame B (Cards)"
│                        direction chosen over A/C, USD/INR + EN/HI requirement, icon picker, etc.
├── project/
│   ├── Pennywise.dc.html             the design source — full prototype (HTML + inline JS
│   │                                  "Component" class). This is what app/ was built FROM.
│   ├── Pennywise Dashboard Directions.dc.html   earlier direction exploration, NOT used
│   ├── support.js                    Claude Design runtime shim, NOT used (not applicable
│   │                                  outside the design tool)
│   └── screenshots/, *.thumbnail     design artifacts, NOT used
└── app/                THE REAL APP — this is what you run, test, and modify going forward
```

Everything below describes `app/`.

## Decisions already made (don't re-ask)

When this was built, the user was asked and explicitly answered:

1. **Tech stack**: Next.js (App Router) + React + TypeScript. Not Vite, not static HTML/JS.
2. **Scope**: Only what's in `Pennywise.dc.html` — Dashboard, Class Detail view, Add/Edit holding modal, USD⇄INR switching, EN⇄HI switching. Explicitly EXCLUDED (were proposed in the chat transcript but never built, and the user chose not to include them): an individual-holding detail page, goals/targets, a "what changed since last check-in" summary.
3. **Persistence**: Real implementation persists to `localStorage` (the original `.dc.html` prototype deliberately reset state on reload for clean demos — the real app does not).

If a future task wants to add the excluded features, that's a new decision, not an oversight.

## Tech stack

- **Next.js 16.2.9** (App Router), **React 19.2.4**, **TypeScript**.
- No Tailwind. Tailwind was scaffolded by `create-next-app` by default and deliberately removed (`npm uninstall tailwindcss @tailwindcss/postcss`, deleted `postcss.config.mjs`) — the design uses inline styles / a single `globals.css`, not utility classes. Don't reintroduce a CSS framework without reason.
- No external state library — global state is React **Context + `useReducer`** (`lib/store.tsx`).
- No charting library — sparklines/trend charts are hand-rolled SVG paths computed from pure functions (`lib/format.ts`).
- No i18n library — translations are a plain `Record<Lang, Strings>` dictionary (`lib/i18n.ts`).
- Fonts: `next/font/google` — Schibsted Grotesk (sans) + IBM Plex Mono (mono), wired as CSS vars in `app/layout.tsx` / `app/globals.css`.
- Path alias `@/*` → project root (no `src/` dir).
- `app/AGENTS.md` (imported by `app/CLAUDE.md` via `@AGENTS.md`) warns that this Next.js version may differ from training data — check `node_modules/next/dist/docs/` before assuming App Router APIs.

## File structure (`app/`)

```
app/
├── app/
│   ├── layout.tsx          root layout, font setup, metadata
│   ├── page.tsx            entry point: wraps <AppShell/> in <PennywiseProvider>
│   └── globals.css         all global styles (box-sizing reset, .num/.mono helpers,
│                            keyframes pwFade/pwPop, scrollbar, hover/focus states)
├── components/
│   ├── AppShell.tsx        top-level composition: computeView() + TopBar + Dashboard/
│   │                       ClassDetailView (by state.view) + always-rendered HoldingModal
│   ├── TopBar.tsx           sticky header: logo, currency dropdown, language dropdown,
│   │                        "+ Add holding", avatar. Dropdowns close on outside click.
│   ├── Dashboard.tsx        hero net-worth card + trend chart + asset-class card grid
│   ├── ClassDetailView.tsx  back link + class hero chart + holdings table + edit/add
│   └── HoldingModal.tsx     add/edit form: class chips, icon picker, unit/price or
│                            total-value fields (depends on class), live "adds to net
│                            worth" preview, delete/cancel/submit
├── lib/
│   ├── types.ts            Currency, Lang, View, Range, AssetClassKey, Holding,
│   │                       HoldingFormState
│   ├── classes.ts          CLASSES (8 asset classes: stocks, mutual funds, ETFs, gold,
│   │                       silver, real estate, crypto, cash), colors/icons/units
│   ├── icons.tsx            ICONS + ICON_PICKER (24 options) + <Icon/> component
│   ├── i18n.ts              Strings interface + I18N (EN/HI dictionaries)
│   ├── format.ts            EXCHANGE_RATE_USD_INR=86, money(), pct(), toUSD(),
│   │                        chart series generation (hashStr/genSeries/ascSeries),
│   │                        SVG path builders (linePath/areaPath)
│   ├── seedHoldings.ts      SEED_HOLDINGS — the 18 demo holdings shown on first run
│   ├── holdingForm.ts       blankForm/formFromHolding/formValueUSD/buildHoldingRecord
│   │                        — all the add/edit form's validation + currency-conversion
│   │                        logic
│   ├── totals.ts            computeTotals(holdings) — rolls holdings up into per-class
│   │                        and overall totals
│   ├── derived.ts            computeView(...) — the single pure function that turns
│   │                        (holdings, currency, lang, range, activeClass) into
│   │                        everything the components render (hero strings, chart
│   │                        paths, card data, class-detail rows). 'use client'.
│   └── store.tsx            'use client'. PennywiseProvider + usePennywise().
│                            Context + useReducer global store. Handles ALL user
│                            actions (select class, switch currency/lang, open/edit/
│                            submit/delete holding). Persists {holdings, currency,
│                            lang} to localStorage key "pennywise:state:v1", hydrating
│                            in a useEffect after mount (avoids SSR mismatch).
├── public/                 default create-next-app SVGs, unused by the design
├── package.json
└── tsconfig.json           "@/*" → "./*"
```

## How state flows

1. `lib/store.tsx` holds the single source of truth (`State`: view, activeClass, range, currency, lang, dropdown-open flags, modal/form state, `holdings: Holding[]`, `hydrated`).
2. `components/AppShell.tsx` calls `computeView(holdings, currency, lang, range, activeClass)` from `lib/derived.ts` — this is a pure function, memoized with `useMemo`, that produces every formatted string/chart path the UI needs.
3. Components dispatch actions (e.g. `SUBMIT`, `SET_CCY`, `SELECT_CLASS`) — they never compute formatting themselves.
4. Two effects in `store.tsx` handle persistence: hydrate-from-localStorage on mount, and write-to-localStorage whenever holdings/currency/lang change (gated on `hydrated` to avoid clobbering saved data with seed defaults before hydration completes).

If you need to add a new derived value (a new stat, a new chart), add it to `computeView`, not to a component.

## Running it

```bash
cd app
npm install
npm run dev
```
Open `http://localhost:3000`. No env vars, no database — everything is client-side + localStorage.

```bash
npx tsc --noEmit -p tsconfig.json   # typecheck
npm run lint                         # eslint
```

## Verification status

Manually verified end-to-end via headless Chromium (Playwright) on 2026-06-27/28:
- Dashboard renders (hero, trend chart, 8 asset-class cards) matching the design.
- Class-detail navigation works.
- Add-holding modal: class chips, icon picker, conditional fields, live preview all work.
- **Live recalculation confirmed**: adding a $50,000 stock holding moved net worth
  $1,310,000 → $1,360,000 and the Stocks card $280,000 → $330,000.
- USD → INR switch correctly reformats into Cr/L notation.
- EN → HI switch correctly translates all labels.
- Zero console/page errors.

No automated test suite exists yet — all verification so far has been manual/browser-driven.

## Repo / remote

Pushed to `https://github.com/kk-606/pennywise.git`, branch `main`. The remote was previously not configured in this environment; if you're starting a fresh session and `git remote -v` is empty, that's expected for a brand-new container — the code itself is committed locally and already pushed to GitHub from a prior session, so `git pull origin main` (after adding the remote) should get you up to date if local state ever diverges.
