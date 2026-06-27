"use client";

import { Icon } from "@/lib/icons";
import { usePennywise } from "@/lib/store";
import { DerivedView } from "@/lib/derived";
import { Holding } from "@/lib/types";

export default function ClassDetailView({ view, holdings }: { view: DerivedView; holdings: Holding[] }) {
  const { dispatch } = usePennywise();
  const { t, cv, cvHoldings } = view;
  if (!cv) return null;

  function findHolding(id: string): Holding | undefined {
    return holdings.find((h) => h.id === id);
  }

  return (
    <div style={{ maxWidth: 1140, margin: "0 auto", padding: "22px 28px 90px" }}>
      <div
        onClick={() => dispatch({ type: "GO_DASHBOARD" })}
        style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: "#6B6256", cursor: "pointer", marginBottom: 18 }}
      >
        ← {t.dashboard}
      </div>

      <div
        style={{
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 1px 2px rgba(0,0,0,.04), 0 12px 40px rgba(0,0,0,.04)",
          padding: "26px 30px",
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: 30,
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 13,
                background: cv.tint,
                color: cv.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon name={cv.icon} size={24} color={cv.color} />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{cv.label}</div>
              <div style={{ fontSize: 12.5, color: "#8A8175" }}>
                {cv.countStr} · {cv.pctStr} {t.ofNetWorth}
              </div>
            </div>
          </div>
          <div className="num" style={{ fontSize: 42, fontWeight: 700, letterSpacing: "-0.02em", marginTop: 18, lineHeight: 1 }}>
            {cv.valueStr}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12 }}>
            <div
              className="num"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "4px 9px",
                borderRadius: 7,
                fontSize: 13,
                fontWeight: 600,
                background: cv.dayBg,
                color: cv.dayColor,
              }}
            >
              {cv.dayArrow} {cv.dayStr} {t.today}
            </div>
            <div className="num" style={{ fontSize: 13, color: "#6B6256" }}>
              {cv.gainStr} · {cv.gainPctStr} {t.allTime}
            </div>
          </div>
        </div>
        <div>
          <svg viewBox="0 0 360 130" preserveAspectRatio="none" width="100%" height={130} style={{ display: "block" }}>
            <defs>
              <linearGradient id="cvgrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={cv.color} stopOpacity="0.18" />
                <stop offset="1" stopColor={cv.color} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={cv.area} fill="url(#cvgrad)" />
            <path d={cv.line} fill="none" stroke={cv.color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "28px 2px 12px" }}>
        <div style={{ fontSize: 15, fontWeight: 700 }}>{t.holdingsTitle}</div>
        <div
          onClick={() => dispatch({ type: "OPEN_ADD", cls: cv.key })}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "7px 13px",
            background: "rgba(27,107,76,.08)",
            color: "#1B6B4C",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          <span style={{ fontSize: 15, marginTop: -1 }}>+</span> {t.addHolding}
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 1px 2px rgba(0,0,0,.05)", overflow: "hidden" }}>
        <div
          className="num"
          style={{
            display: "grid",
            gridTemplateColumns: "2.2fr 1fr 1.1fr 1.2fr 0.9fr 70px",
            gap: 14,
            padding: "13px 20px",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: "#ABA395",
            borderBottom: "1px solid rgba(20,19,16,.06)",
          }}
        >
          <div>{t.holdingCol}</div>
          <div style={{ textAlign: "right" }}>{t.units}</div>
          <div style={{ textAlign: "right" }}>{t.value}</div>
          <div style={{ textAlign: "right" }}>{t.gain}</div>
          <div style={{ textAlign: "right" }}>{t.today}</div>
          <div />
        </div>
        {cvHoldings.map((h) => (
          <div
            key={h.id}
            style={{
              display: "grid",
              gridTemplateColumns: "2.2fr 1fr 1.1fr 1.2fr 0.9fr 70px",
              gap: 14,
              alignItems: "center",
              padding: "15px 20px",
              borderBottom: "1px solid rgba(20,19,16,.05)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  background: h.tint,
                  color: h.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name={h.icon} size={17} color={h.color} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{h.name}</div>
                <div className="mono" style={{ fontSize: 11, color: "#8A8175" }}>
                  {h.ticker}
                </div>
              </div>
            </div>
            <div className="num" style={{ textAlign: "right", fontSize: 13, color: "#6B6256" }}>
              {h.unitsStr}
            </div>
            <div className="num" style={{ textAlign: "right", fontSize: 14, fontWeight: 600 }}>
              {h.valueStr}
            </div>
            <div className="num" style={{ textAlign: "right", fontSize: 13, fontWeight: 600, color: h.gainColor }}>
              {h.gainStr}
            </div>
            <div className="num" style={{ textAlign: "right", fontSize: 13, fontWeight: 600, color: h.dayColor }}>
              {h.dayStr}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 4 }}>
              <div
                onClick={() => {
                  const holding = findHolding(h.id);
                  if (holding) dispatch({ type: "OPEN_EDIT", holding });
                }}
                title="Edit"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  border: "1px solid rgba(20,19,16,.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "#6B6256",
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
