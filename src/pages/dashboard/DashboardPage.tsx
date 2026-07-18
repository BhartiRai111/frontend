import { C } from "../../assets/theme";
import { MODULES, STAT_CARDS, ACTIVITIES } from "../../assets/dashboardData";
import { ModuleCard } from "../../components/dashboard/ModuleCard";
import { StatisticsCard } from "../../components/dashboard/StatisticsCard";
import { ActivityTable } from "../../components/dashboard/ActivityTable";
import { QuickActions } from "../../components/dashboard/QuickActions";

export function DashboardPage() {
  return (
    <>
      {/* Page Header */}
      <div style={{ marginBottom: 26 }}>
        <h1
          style={{
            fontSize: 21,
            fontWeight: 700,
            color: C.text,
            margin: "0 0 4px",
            letterSpacing: "-0.4px",
          }}
        >
          Dashboard
        </h1>
        <p style={{ fontSize: 13, color: C.textMute, margin: 0 }}>
          Friday, 18 July 2026 &mdash; Good morning, Admin!
        </p>
      </div>

      {/* Module Cards */}
      <section style={{ marginBottom: 28 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <h2 style={{ fontSize: 15, fontWeight: 700, color: C.text, margin: 0 }}>
            Modules
          </h2>
          <span style={{ fontSize: 12, color: C.textMute }}>5 active modules</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
          {MODULES.map((m, i) => (
            <ModuleCard key={i} module={m} />
          ))}
        </div>
      </section>

      {/* Stats Cards */}
      <section style={{ marginBottom: 28 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <h2 style={{ fontSize: 15, fontWeight: 700, color: C.text, margin: 0 }}>
            Dashboard Statistics
          </h2>
          <span style={{ fontSize: 12, color: C.textMute }}>Updated just now</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
          {STAT_CARDS.map((s, i) => (
            <StatisticsCard key={i} stat={s} />
          ))}
        </div>
      </section>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 290px", gap: 20 }}>
        <ActivityTable activities={ACTIVITIES} />
        <QuickActions />
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: 28,
          paddingTop: 20,
          borderTop: `1px solid ${C.border}`,
          textAlign: "center",
        }}
      >
        <p style={{ fontSize: 12, color: C.textMute, margin: 0 }}>
          © 2026 General Store Management System &mdash; Designed with clean modern
          UI.
        </p>
      </div>
    </>
  );
}

export default DashboardPage;
