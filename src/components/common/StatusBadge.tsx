import { STATUS_STYLE } from "../../assets/dashboardData";

export function StatusBadge({ s }: { s: string }) {
  const st = STATUS_STYLE[s] || { bg: "#f5f5f5", color: "#666" };
  return (
    <span
      style={{
        ...st,
        fontSize: 11,
        fontWeight: 600,
        padding: "4px 10px",
        borderRadius: 20,
        letterSpacing: "0.02em",
      }}
    >
      {s}
    </span>
  );
}

export default StatusBadge;
