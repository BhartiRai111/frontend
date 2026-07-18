import { useState } from "react";
import { Icon } from "../common/Icon";

export interface StatCardData {
  label: string;
  value: string;
  sub: string;
  bg: string;
  icon: string;
}

export function StatisticsCard({ stat }: { stat: StatCardData }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: stat.bg,
        borderRadius: 14,
        padding: "20px 18px",
        boxShadow: hov
          ? "0 10px 28px rgba(0,0,0,0.18)"
          : "0 3px 14px rgba(0,0,0,0.1)",
        transition: "transform 0.16s, box-shadow 0.16s",
        transform: hov ? "translateY(-3px)" : "none",
        cursor: "default",
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: "rgba(255,255,255,0.2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 14,
        }}
      >
        <Icon d={stat.icon} size={18} color="white" />
      </div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: "white",
          letterSpacing: "-0.5px",
          marginBottom: 3,
        }}
      >
        {stat.value}
      </div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>
        {stat.label}
      </div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", marginTop: 6 }}>
        {stat.sub}
      </div>
    </div>
  );
}

// Alias export, matches the "DashboardCard" name requested in the spec.
export const DashboardCard = StatisticsCard;

export default StatisticsCard;
