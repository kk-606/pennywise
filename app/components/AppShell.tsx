"use client";

import { useMemo } from "react";
import { computeView } from "@/lib/derived";
import { usePennywise } from "@/lib/store";
import ClassDetailView from "./ClassDetailView";
import Dashboard from "./Dashboard";
import HoldingModal from "./HoldingModal";
import TopBar from "./TopBar";

export default function AppShell() {
  const { state } = usePennywise();
  const view = useMemo(
    () => computeView(state.holdings, state.currency, state.lang, state.range, state.activeClass),
    [state.holdings, state.currency, state.lang, state.range, state.activeClass]
  );

  return (
    <div style={{ minHeight: "100vh", background: "#F2F0EA" }}>
      <TopBar t={view.t} />
      {state.view === "dashboard" && <Dashboard view={view} />}
      {state.view === "class" && <ClassDetailView view={view} holdings={state.holdings} />}
      <HoldingModal />
    </div>
  );
}
