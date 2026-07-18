import type { CSSProperties } from "react";

// ─── Color Palette ────────────────────────────────────────────────────────────
export const C = {
  green: "#4CAF50",
  greenDark: "#2E7D32",
  greenMid: "#388E3C",
  greenLight: "#81C784",
  greenPale: "#E8F5E9",
  greenFaint: "#F5FFF5",
  white: "#FFFFFF",
  text: "#1B2B1B",
  textMid: "#4A5E4A",
  textMute: "#7A917A",
  border: "#DFF0DF",
  shadow: "rgba(46,125,50,0.08)",
};

// ─── Shared Styles ────────────────────────────────────────────────────────────
export const card: CSSProperties = {
  background: C.white,
  borderRadius: 14,
  border: `1px solid ${C.border}`,
  boxShadow: `0 2px 16px ${C.shadow}`,
};
