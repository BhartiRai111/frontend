import { useState } from "react";
import { C, card } from "../../assets/theme";
import { Icon } from "../common/Icon";
import { PATHS } from "../../assets/icons";
import { QUICK_ACTIONS, TODAY_GLANCE } from "../../assets/dashboardData";

function QuickActionButton({
  qa,
  isLast,
}: {
  qa: (typeof QUICK_ACTIONS)[number];
  isLast: boolean;
}) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "11px 14px",
        background: qa.bg,
        border: isLast ? `1.5px solid ${C.border}` : "none",
        borderRadius: 10,
        color: qa.color,
        fontSize: 13,
        fontWeight: 600,
        fontFamily: "Poppins, sans-serif",
        cursor: "pointer",
        transition: "transform 0.14s, opacity 0.14s",
        transform: hov ? "translateX(3px)" : "none",
        opacity: hov ? 0.9 : 1,
      }}
    >
      <Icon d={qa.icon} size={15} color={qa.color} />
      {qa.label}
    </button>
  );
}

export function QuickActions() {
  const actions = [
    ...QUICK_ACTIONS,
    {
      label: "Backup Data",
      icon: PATHS.db,
      bg: C.greenFaint,
      color: C.greenDark,
    },
  ];

  return (
    <div
      style={{
        ...card,
        borderRadius: 14,
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: C.text }}>
        Quick Actions
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 9, flex: 1 }}>
        {actions.map((qa, i) => (
          <QuickActionButton key={i} qa={qa} isLast={i === actions.length - 1} />
        ))}
      </div>

      {/* Mini stats */}
      <div
        style={{
          marginTop: 18,
          padding: "14px",
          background: C.greenFaint,
          borderRadius: 11,
          border: `1px solid ${C.border}`,
        }}
      >
        <div
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: C.textMute,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          Today at a Glance
        </div>
        {TODAY_GLANCE.map(([k, v, cl]) => (
          <div
            key={k}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 7,
            }}
          >
            <span style={{ fontSize: 12, color: C.textMid }}>{k}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: cl }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;
