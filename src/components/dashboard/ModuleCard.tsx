import { useState } from "react";
import { C, card } from "../../assets/theme";

export interface ModuleCardData {
  emoji: string;
  name: string;
  desc: string;
  color: string;
  accent: string;
}

export function ModuleCard({ module }: { module: ModuleCardData }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        ...card,
        borderRadius: 14,
        padding: "22px 18px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 11,
        cursor: "pointer",
        transition: "transform 0.16s, box-shadow 0.16s, border-color 0.16s",
        transform: hov ? "translateY(-3px)" : "none",
        boxShadow: hov ? `0 10px 28px rgba(0,0,0,0.1)` : `0 2px 12px ${C.shadow}`,
        borderColor: hov ? C.greenLight : C.border,
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 13,
          background: module.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
        }}
      >
        {module.emoji}
      </div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 5 }}>
          {module.name}
        </div>
        <div style={{ fontSize: 11.5, color: C.textMute, lineHeight: 1.65 }}>
          {module.desc}
        </div>
      </div>
      <button
        style={{
          marginTop: "auto",
          padding: "9px 0",
          background: hov
            ? `linear-gradient(135deg,${module.accent},${C.greenDark})`
            : C.greenPale,
          border: "none",
          borderRadius: 9,
          color: hov ? "white" : C.greenDark,
          fontSize: 12,
          fontWeight: 600,
          fontFamily: "Poppins, sans-serif",
          cursor: "pointer",
          transition: "background 0.2s, color 0.2s",
        }}
      >
        Open Module →
      </button>
    </div>
  );
}

export default ModuleCard;
