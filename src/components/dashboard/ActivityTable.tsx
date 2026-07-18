import { C, card } from "../../assets/theme";
import { StatusBadge } from "../common/StatusBadge";

export interface ActivityRow {
  date: string;
  activity: string;
  user: string;
  status: string;
}

export function ActivityTable({ activities }: { activities: ActivityRow[] }) {
  return (
    <div style={{ ...card, borderRadius: 14, overflow: "hidden" }}>
      <div
        style={{
          padding: "16px 22px",
          borderBottom: `1px solid ${C.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: C.text }}>
          Recent Activities
        </h3>
        <button
          style={{
            background: "none",
            border: "none",
            color: C.green,
            fontSize: 12,
            fontWeight: 600,
            fontFamily: "Poppins, sans-serif",
            cursor: "pointer",
          }}
        >
          View All →
        </button>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: C.greenFaint }}>
              {["Date", "Activity", "User", "Status"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "10px 20px",
                    textAlign: "left",
                    fontSize: 11,
                    fontWeight: 600,
                    color: C.textMute,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    borderBottom: `1px solid ${C.border}`,
                    whiteSpace: "nowrap",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activities.map((a, i) => (
              <tr
                key={i}
                style={{
                  borderBottom:
                    i < activities.length - 1 ? `1px solid ${C.greenFaint}` : "none",
                  transition: "background 0.12s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLTableRowElement).style.background =
                    C.greenFaint;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLTableRowElement).style.background =
                    "transparent";
                }}
              >
                <td
                  style={{
                    padding: "12px 20px",
                    fontSize: 12,
                    color: C.textMute,
                    whiteSpace: "nowrap",
                  }}
                >
                  {a.date}
                </td>
                <td
                  style={{
                    padding: "12px 20px",
                    fontSize: 12.5,
                    color: C.text,
                    maxWidth: 280,
                  }}
                >
                  {a.activity}
                </td>
                <td
                  style={{
                    padding: "12px 20px",
                    fontSize: 12,
                    color: C.textMid,
                    whiteSpace: "nowrap",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg,#4CAF50,#2E7D32)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <span style={{ color: "white", fontSize: 9, fontWeight: 700 }}>
                        {a.user[0]}
                      </span>
                    </div>
                    {a.user}
                  </div>
                </td>
                <td style={{ padding: "12px 20px", whiteSpace: "nowrap" }}>
                  <StatusBadge s={a.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ActivityTable;
