"use client";

import { CLASSES, classLabel, getClass, usesUnits } from "@/lib/classes";
import { EXCHANGE_RATE_USD_INR, money } from "@/lib/format";
import { ICON_PICKER, Icon } from "@/lib/icons";
import { formValueUSD } from "@/lib/holdingForm";
import { I18N } from "@/lib/i18n";
import { usePennywise } from "@/lib/store";
import { HoldingFormState } from "@/lib/types";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  border: "1px solid rgba(20,19,16,.14)",
  borderRadius: 9,
  fontSize: 14,
  fontFamily: "inherit",
  color: "#161310",
  background: "#fff",
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 600,
  color: "#6B6256",
  marginBottom: 6,
  display: "block",
};

export default function HoldingModal() {
  const { state, dispatch } = usePennywise();
  if (!state.addOpen) return null;

  const t = I18N[state.lang];
  const f = state.form;
  const sym = state.currency === "INR" ? "₹" : "$";
  const useUnits = usesUnits(f.cls);
  const fc = getClass(f.cls);
  const isEditing = !!state.editingId;
  const addUSD = formValueUSD(f, state.currency, EXCHANGE_RATE_USD_INR);
  const submitEnabled = !!f.name.trim() && addUSD > 0;

  const namePlaceholder =
    fc.key === "realestate" ? "e.g. Bandra Apartment" : fc.key === "gold" || fc.key === "silver" ? "e.g. Sovereign bars" : "e.g. Apple";
  const priceLabel = (state.lang === "HI" ? "भाव" : "Price / unit") + " (" + sym + ")";
  const totalLabel = t.value + " (" + sym + ")";
  const modalTitle = isEditing ? (state.lang === "HI" ? "होल्डिंग संपादित करें" : "Edit holding") : t.addHolding;
  const addImpactLabel = state.lang === "HI" ? "नेट वर्थ में जुड़ेगा" : "Adds to net worth";

  function setField(field: keyof HoldingFormState, value: string) {
    dispatch({ type: "SET_FIELD", field, value });
  }

  return (
    <div
      onClick={() => dispatch({ type: "CLOSE_ADD" })}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        background: "rgba(20,19,16,.42)",
        backdropFilter: "blur(3px)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "48px 20px",
        overflowY: "auto",
        animation: "pwFade .16s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 560,
          maxWidth: "100%",
          background: "#fff",
          borderRadius: 18,
          boxShadow: "0 30px 80px rgba(0,0,0,.3)",
          animation: "pwPop .2s cubic-bezier(.2,.8,.3,1)",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid rgba(20,19,16,.07)" }}>
          <div style={{ fontSize: 17, fontWeight: 700 }}>{modalTitle}</div>
          <div
            onClick={() => dispatch({ type: "CLOSE_ADD" })}
            style={{ width: 30, height: 30, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#8A8175", fontSize: 18 }}
          >
            ✕
          </div>
        </div>

        <div style={{ padding: "22px 24px", maxHeight: "64vh", overflowY: "auto" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#6B6256", marginBottom: 9 }}>{t.assetClass}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 20 }}>
            {CLASSES.map((c) => {
              const on = f.cls === c.key;
              return (
                <div
                  key={c.key}
                  onClick={() => dispatch({ type: "PICK_CLASS", key: c.key })}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    padding: "7px 12px 7px 9px",
                    borderRadius: 9,
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 600,
                    border: `1.5px solid ${on ? c.color : "rgba(20,19,16,.12)"}`,
                    background: on ? c.tint : "#fff",
                    color: on ? "#161310" : "#6B6256",
                  }}
                >
                  <span style={{ display: "flex" }}>
                    <Icon name={c.icon} size={15} color={on ? c.color : "#8A8175"} />
                  </span>
                  {classLabel(c, state.lang)}
                </div>
              );
            })}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 14, marginBottom: 18 }}>
            <div>
              <label style={labelStyle}>{t.name}</label>
              <input
                className="pw-input"
                value={f.name}
                onChange={(e) => setField("name", e.target.value)}
                placeholder={namePlaceholder}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>{t.ticker}</label>
              <input
                className="pw-input"
                value={f.ticker}
                onChange={(e) => setField("ticker", e.target.value)}
                placeholder="—"
                style={{ ...inputStyle, fontFamily: "var(--font-mono), monospace", textTransform: "uppercase" }}
              />
            </div>
          </div>

          <div style={{ fontSize: 12, fontWeight: 600, color: "#6B6256", marginBottom: 9 }}>{t.chooseIcon}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(9, 1fr)", gap: 7, marginBottom: 20 }}>
            {ICON_PICKER.map((name) => {
              const on = f.icon === name;
              return (
                <div
                  key={name}
                  onClick={() => dispatch({ type: "PICK_ICON", name })}
                  style={{
                    aspectRatio: "1",
                    borderRadius: 9,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    border: `1.5px solid ${on ? "#1B6B4C" : "rgba(20,19,16,.1)"}`,
                    background: on ? "#1B6B4C" : "#fff",
                    color: on ? "#fff" : "#6B6256",
                  }}
                >
                  <Icon name={name} size={17} color={on ? "#fff" : "#6B6256"} />
                </div>
              );
            })}
          </div>

          {useUnits ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
              <div>
                <label style={labelStyle}>{t.quantity}</label>
                <input
                  className="pw-input"
                  type="number"
                  value={f.units}
                  onChange={(e) => setField("units", e.target.value)}
                  placeholder="0"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>{priceLabel}</label>
                <input
                  className="pw-input"
                  type="number"
                  value={f.price}
                  onChange={(e) => setField("price", e.target.value)}
                  placeholder="0"
                  style={inputStyle}
                />
              </div>
            </div>
          ) : (
            <div style={{ marginBottom: 18 }}>
              <label style={labelStyle}>{totalLabel}</label>
              <input
                className="pw-input"
                type="number"
                value={f.value}
                onChange={(e) => setField("value", e.target.value)}
                placeholder="0"
                style={inputStyle}
              />
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <label style={labelStyle}>{t.costBasis}</label>
              <input
                className="pw-input"
                type="number"
                value={f.cost}
                onChange={(e) => setField("cost", e.target.value)}
                placeholder={t.optional}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>{t.dayChange} %</label>
              <input
                className="pw-input"
                type="number"
                value={f.day}
                onChange={(e) => setField("day", e.target.value)}
                placeholder="0.0"
                style={inputStyle}
              />
            </div>
          </div>
        </div>

        <div style={{ padding: "16px 24px", borderTop: "1px solid rgba(20,19,16,.07)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, background: "#FBFAF7" }}>
          <div style={{ fontSize: 13, color: "#6B6256" }}>
            {addImpactLabel} <span className="num" style={{ fontWeight: 700, color: "#161310" }}>{money(addUSD, state.currency)}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            {isEditing && (
              <div onClick={() => dispatch({ type: "REMOVE_HOLDING" })} style={{ padding: "10px 14px", borderRadius: 9, fontSize: 13, fontWeight: 600, color: "#A14E22", cursor: "pointer" }}>
                {t.delete}
              </div>
            )}
            <div
              onClick={() => dispatch({ type: "CLOSE_ADD" })}
              style={{ padding: "10px 16px", borderRadius: 9, fontSize: 13, fontWeight: 600, color: "#3a352d", cursor: "pointer", border: "1px solid rgba(20,19,16,.14)" }}
            >
              {t.cancel}
            </div>
            <div
              onClick={() => submitEnabled && dispatch({ type: "SUBMIT" })}
              style={{
                padding: "10px 20px",
                borderRadius: 9,
                fontSize: 13,
                fontWeight: 700,
                color: "#fff",
                cursor: "pointer",
                background: submitEnabled ? "#1B6B4C" : "#B7B0A4",
                boxShadow: "0 2px 8px rgba(27,107,76,.25)",
              }}
            >
              {isEditing ? t.save : t.add}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
