"use client";

import { useEffect, useRef } from "react";
import { usePennywise } from "@/lib/store";
import { Strings } from "@/lib/i18n";
import { Currency, Lang } from "@/lib/types";

const CCY_OPTIONS: { code: Currency; label: string; symbol: string }[] = [
  { code: "USD", label: "US Dollar", symbol: "$" },
  { code: "INR", label: "Indian Rupee", symbol: "₹" },
];

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: "EN", label: "English" },
  { code: "HI", label: "हिन्दी · Hindi" },
];

export default function TopBar({ t }: { t: Strings }) {
  const { state, dispatch } = usePennywise();
  const ccyRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (state.ccyOpen && ccyRef.current && !ccyRef.current.contains(e.target as Node)) {
        dispatch({ type: "TOGGLE_CCY" });
      }
      if (state.langOpen && langRef.current && !langRef.current.contains(e.target as Node)) {
        dispatch({ type: "TOGGLE_LANG" });
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [state.ccyOpen, state.langOpen, dispatch]);

  const langShort = state.lang;

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        background: "rgba(242,240,234,.86)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(20,19,16,.07)",
      }}
    >
      <div
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          padding: "14px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          onClick={() => dispatch({ type: "GO_DASHBOARD" })}
          style={{ display: "flex", alignItems: "center", gap: 11, cursor: "pointer" }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: "#1B6B4C",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 15,
              boxShadow: "0 2px 6px rgba(27,107,76,.28)",
            }}
          >
            P
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>Pennywise</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          {/* currency */}
          <div style={{ position: "relative" }} ref={ccyRef}>
            <div
              onClick={() => dispatch({ type: "TOGGLE_CCY" })}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "7px 11px",
                border: "1px solid rgba(20,19,16,.12)",
                borderRadius: 9,
                fontSize: 13,
                fontWeight: 600,
                color: "#3a352d",
                cursor: "pointer",
                background: "#fff",
              }}
            >
              <span style={{ color: "#1B6B4C", fontWeight: 700 }}>
                {CCY_OPTIONS.find((o) => o.code === state.currency)?.symbol}
              </span>{" "}
              {state.currency} <span style={{ color: "#ABA395", fontSize: 10 }}>▾</span>
            </div>
            {state.ccyOpen && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 42,
                  background: "#fff",
                  border: "1px solid rgba(20,19,16,.1)",
                  borderRadius: 11,
                  boxShadow: "0 10px 30px rgba(0,0,0,.12)",
                  padding: 6,
                  minWidth: 180,
                  animation: "pwPop .14s ease",
                }}
              >
                {CCY_OPTIONS.map((o) => {
                  const active = state.currency === o.code;
                  return (
                    <div
                      key={o.code}
                      onClick={() => dispatch({ type: "SET_CCY", currency: o.code })}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        padding: "9px 11px",
                        borderRadius: 8,
                        cursor: "pointer",
                        background: active ? "rgba(27,107,76,.07)" : "transparent",
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13, fontWeight: 600, color: "#161310" }}>
                        <span className="num" style={{ width: 18, color: "#1B6B4C" }}>
                          {o.symbol}
                        </span>
                        {o.label}
                      </span>
                      <span style={{ color: "#1B6B4C", fontSize: 13, opacity: active ? 1 : 0 }}>✓</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* language */}
          <div style={{ position: "relative" }} ref={langRef}>
            <div
              onClick={() => dispatch({ type: "TOGGLE_LANG" })}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "7px 11px",
                border: "1px solid rgba(20,19,16,.12)",
                borderRadius: 9,
                fontSize: 13,
                fontWeight: 600,
                color: "#3a352d",
                cursor: "pointer",
                background: "#fff",
              }}
            >
              {langShort} <span style={{ color: "#ABA395", fontSize: 10 }}>▾</span>
            </div>
            {state.langOpen && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 42,
                  background: "#fff",
                  border: "1px solid rgba(20,19,16,.1)",
                  borderRadius: 11,
                  boxShadow: "0 10px 30px rgba(0,0,0,.12)",
                  padding: 6,
                  minWidth: 180,
                  animation: "pwPop .14s ease",
                }}
              >
                {LANG_OPTIONS.map((o) => {
                  const active = state.lang === o.code;
                  return (
                    <div
                      key={o.code}
                      onClick={() => dispatch({ type: "SET_LANG", lang: o.code })}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        padding: "9px 11px",
                        borderRadius: 8,
                        cursor: "pointer",
                        background: active ? "rgba(27,107,76,.07)" : "transparent",
                      }}
                    >
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#161310" }}>{o.label}</span>
                      <span style={{ color: "#1B6B4C", fontSize: 13, opacity: active ? 1 : 0 }}>✓</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div
            onClick={() => dispatch({ type: "OPEN_ADD" })}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 14px",
              background: "#C2602C",
              color: "#fff",
              borderRadius: 9,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(194,96,44,.28)",
            }}
          >
            <span style={{ fontSize: 16, lineHeight: 1, marginTop: -1 }}>+</span> {t.addHolding}
          </div>

          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#1B6B4C,#2E9E6B)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 700,
              marginLeft: 2,
            }}
          >
            AR
          </div>
        </div>
      </div>
    </div>
  );
}
