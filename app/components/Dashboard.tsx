"use client";

import { Icon } from "@/lib/icons";
import { usePennywise } from "@/lib/store";
import { DerivedView } from "@/lib/derived";
import { Range } from "@/lib/types";

const RANGES: Range[] = ["1M", "1Y", "ALL"];

export default function Dashboard({ view }: { view: DerivedView }) {
  const { state, dispatch } = usePennywise();
  const { t } = view;

  return (
    <div style={{ maxWidth: 1140, margin: "0 auto", padding: "26px 28px 90px" }}>
      {/* hero */}
      <div
        style={{
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 1px 2px rgba(0,0,0,.04), 0 12px 40px rgba(0,0,0,.04)",
          display: "grid",
          gridTemplateColumns: "360px 1fr",
        }}
      >
        <div style={{ padding: "28px 30px", borderRight: "1px solid rgba(20,19,16,.06)" }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "#8A8175" }}>
            {t.netWorth}
          </div>
          <div className="num" style={{ fontSize: 46, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.04, marginTop: 9 }}>
            {view.nwStr}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
            <div
              className="num"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "4px 9px",
                borderRadius: 7,
                fontSize: 14,
                fontWeight: 600,
                background: "rgba(27,107,76,.1)",
                color: "#1B6B4C",
              }}
            >
              ▲ {view.deltaStr}
            </div>
            <div className="num" style={{ fontSize: 14, fontWeight: 600, color: "#1B6B4C" }}>
              {view.deltaPctStr}
            </div>
            <div style={{ fontSize: 13, color: "#8A8175" }}>{t.thisMonth}</div>
          </div>
          <div style={{ fontSize: 12, color: "#ABA395", marginTop: 10, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2E9E6B" }} />
            {view.updatedStr}
          </div>

          <div style={{ height: 1, background: "rgba(20,19,16,.07)", margin: "22px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 11 }}>
            <span style={{ color: "#6B6256" }}>{t.invested}</span>
            <span className="num" style={{ fontWeight: 600 }}>
              {view.investedStr}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ color: "#6B6256" }}>{t.totalGain}</span>
            <span className="num" style={{ fontWeight: 600, color: view.gainColor }}>
              {view.gainStr} · {view.gainPctStr}
            </span>
          </div>

          <div style={{ marginTop: 20 }}>
            <div style={{ display: "flex", height: 9, borderRadius: 5, overflow: "hidden" }}>
              {view.allocSegs.map((s, i) => (
                <div key={i} style={{ width: s.w, background: s.color }} />
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: "24px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{t.trend}</div>
            <div style={{ display: "flex", gap: 3, background: "#F2F0EA", padding: 3, borderRadius: 9 }}>
              {RANGES.map((r) => (
                <div
                  key={r}
                  onClick={() => dispatch({ type: "SET_RANGE", range: r })}
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    padding: "5px 12px",
                    borderRadius: 7,
                    cursor: "pointer",
                    color: state.range === r ? "#161310" : "#8A8175",
                    background: state.range === r ? "#fff" : "transparent",
                  }}
                >
                  {r}
                </div>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 620 168" preserveAspectRatio="none" width="100%" height={168} style={{ display: "block", overflow: "visible" }}>
            <defs>
              <linearGradient id="hgrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1B6B4C" stopOpacity="0.15" />
                <stop offset="1" stopColor="#1B6B4C" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="56" x2="620" y2="56" stroke="rgba(20,19,16,.05)" strokeWidth="1" />
            <line x1="0" y1="112" x2="620" y2="112" stroke="rgba(20,19,16,.05)" strokeWidth="1" />
            <path d={view.heroArea} fill="url(#hgrad)" />
            <path d={view.heroLine} fill="none" stroke="#1B6B4C" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={view.heroEndX} cy={view.heroEndY} r="4" fill="#1B6B4C" stroke="#fff" strokeWidth="2" />
          </svg>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#ABA395", marginTop: 6 }}>
            {view.axisLabels.map((l, i) => (
              <span key={i}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* asset class grid */}
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", margin: "30px 2px 14px" }}>
        <div style={{ fontSize: 15, fontWeight: 700 }}>{t.byAssetClass}</div>
        <div style={{ fontSize: 12.5, color: "#8A8175" }}>{view.classCountStr}</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {view.cards.map((c) => (
          <div
            key={c.key}
            className="pw-card"
            onClick={() => dispatch({ type: "SELECT_CLASS", key: c.key })}
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: "17px 18px",
              boxShadow: "0 1px 2px rgba(0,0,0,.05)",
              cursor: "pointer",
              border: "1px solid rgba(20,19,16,.04)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 9,
                  background: c.tint,
                  color: c.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name={c.icon} size={17} color={c.color} />
              </div>
              <span className="num" style={{ fontSize: 12, fontWeight: 600, color: c.dayColor }}>
                {c.dayStr}
              </span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#6B6256", marginTop: 13 }}>{c.label}</div>
            <div className="num" style={{ fontSize: 21, fontWeight: 700, marginTop: 2, letterSpacing: "-0.01em" }}>
              {c.valueStr}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 9 }}>
              <span style={{ fontSize: 11, color: "#ABA395" }}>{c.countStr}</span>
              <span className="num" style={{ fontSize: 11, color: "#ABA395" }}>
                {c.pctStr}
              </span>
            </div>
            <svg viewBox="0 0 120 30" width="100%" height={26} preserveAspectRatio="none" style={{ marginTop: 8 }}>
              <path d={c.spark} fill="none" stroke={c.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        ))}
        <div
          className="pw-add-tile"
          onClick={() => dispatch({ type: "OPEN_ADD" })}
          style={{
            border: "1.5px dashed rgba(20,19,16,.18)",
            borderRadius: 14,
            padding: 17,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 9,
            color: "#8A8175",
            cursor: "pointer",
            minHeight: 150,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "rgba(27,107,76,.1)",
              color: "#1B6B4C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
            }}
          >
            +
          </div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{t.addHolding}</div>
        </div>
      </div>
    </div>
  );
}
