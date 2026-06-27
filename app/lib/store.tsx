"use client";

import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { getClass } from "./classes";
import { EXCHANGE_RATE_USD_INR } from "./format";
import { blankForm, buildHoldingRecord, formFromHolding } from "./holdingForm";
import { SEED_HOLDINGS } from "./seedHoldings";
import { AssetClassKey, Currency, Holding, HoldingFormState, Lang, Range, View } from "./types";

const STORAGE_KEY = "pennywise:state:v1";

interface State {
  view: View;
  activeClass: AssetClassKey | null;
  range: Range;
  currency: Currency;
  lang: Lang;
  ccyOpen: boolean;
  langOpen: boolean;
  addOpen: boolean;
  editingId: string | null;
  form: HoldingFormState;
  holdings: Holding[];
  hydrated: boolean;
}

const initialState: State = {
  view: "dashboard",
  activeClass: null,
  range: "1Y",
  currency: "USD",
  lang: "EN",
  ccyOpen: false,
  langOpen: false,
  addOpen: false,
  editingId: null,
  form: blankForm("stocks"),
  holdings: SEED_HOLDINGS,
  hydrated: false,
};

type Action =
  | { type: "HYDRATE"; holdings?: Holding[]; currency?: Currency; lang?: Lang }
  | { type: "GO_DASHBOARD" }
  | { type: "SELECT_CLASS"; key: AssetClassKey }
  | { type: "SET_RANGE"; range: Range }
  | { type: "TOGGLE_CCY" }
  | { type: "TOGGLE_LANG" }
  | { type: "SET_CCY"; currency: Currency }
  | { type: "SET_LANG"; lang: Lang }
  | { type: "OPEN_ADD"; cls?: AssetClassKey }
  | { type: "OPEN_EDIT"; holding: Holding }
  | { type: "CLOSE_ADD" }
  | { type: "PICK_CLASS"; key: AssetClassKey }
  | { type: "PICK_ICON"; name: string }
  | { type: "SET_FIELD"; field: keyof HoldingFormState; value: string }
  | { type: "SUBMIT" }
  | { type: "REMOVE_HOLDING" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE":
      return {
        ...state,
        holdings: action.holdings ?? state.holdings,
        currency: action.currency ?? state.currency,
        lang: action.lang ?? state.lang,
        hydrated: true,
      };
    case "GO_DASHBOARD":
      return { ...state, view: "dashboard", activeClass: null, ccyOpen: false, langOpen: false };
    case "SELECT_CLASS":
      return { ...state, view: "class", activeClass: action.key };
    case "SET_RANGE":
      return { ...state, range: action.range };
    case "TOGGLE_CCY":
      return { ...state, ccyOpen: !state.ccyOpen, langOpen: false };
    case "TOGGLE_LANG":
      return { ...state, langOpen: !state.langOpen, ccyOpen: false };
    case "SET_CCY":
      return { ...state, currency: action.currency, ccyOpen: false };
    case "SET_LANG":
      return { ...state, lang: action.lang, langOpen: false };
    case "OPEN_ADD": {
      const k = action.cls || (state.view === "class" && state.activeClass ? state.activeClass : "stocks");
      return { ...state, addOpen: true, editingId: null, form: blankForm(k) };
    }
    case "OPEN_EDIT":
      return {
        ...state,
        addOpen: true,
        editingId: action.holding.id,
        form: formFromHolding(action.holding, state.currency, EXCHANGE_RATE_USD_INR),
      };
    case "CLOSE_ADD":
      return { ...state, addOpen: false, editingId: null };
    case "PICK_CLASS": {
      const c = getClass(action.key);
      return { ...state, form: { ...state.form, cls: action.key, icon: c.icon } };
    }
    case "PICK_ICON":
      return { ...state, form: { ...state.form, icon: action.name } };
    case "SET_FIELD":
      return { ...state, form: { ...state.form, [action.field]: action.value } };
    case "SUBMIT": {
      const rec = buildHoldingRecord(state.form, state.currency, EXCHANGE_RATE_USD_INR);
      if (!rec) return state;
      let holdings: Holding[];
      if (state.editingId) {
        holdings = state.holdings.map((h) => (h.id === state.editingId ? { ...h, ...rec } : h));
      } else {
        holdings = [...state.holdings, { ...rec, id: "h" + Date.now() }];
      }
      return { ...state, holdings, addOpen: false, editingId: null, view: "class", activeClass: state.form.cls };
    }
    case "REMOVE_HOLDING": {
      const id = state.editingId;
      if (!id) return state;
      return { ...state, holdings: state.holdings.filter((h) => h.id !== id), addOpen: false, editingId: null };
    }
    default:
      return state;
  }
}

interface Ctx {
  state: State;
  dispatch: React.Dispatch<Action>;
}

const PennywiseContext = createContext<Ctx | null>(null);

export function PennywiseProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Rehydrate persisted holdings / preferences after mount (avoids SSR/client mismatch).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { holdings?: Holding[]; currency?: Currency; lang?: Lang };
        dispatch({ type: "HYDRATE", holdings: saved.holdings, currency: saved.currency, lang: saved.lang });
        return;
      }
    } catch {
      // ignore malformed storage
    }
    dispatch({ type: "HYDRATE" });
  }, []);

  // Persist holdings / preferences whenever they change, once hydrated.
  useEffect(() => {
    if (!state.hydrated) return;
    const payload = JSON.stringify({ holdings: state.holdings, currency: state.currency, lang: state.lang });
    localStorage.setItem(STORAGE_KEY, payload);
  }, [state.hydrated, state.holdings, state.currency, state.lang]);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <PennywiseContext.Provider value={value}>{children}</PennywiseContext.Provider>;
}

export function usePennywise(): Ctx {
  const ctx = useContext(PennywiseContext);
  if (!ctx) throw new Error("usePennywise must be used within PennywiseProvider");
  return ctx;
}
