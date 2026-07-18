import { useLocation, useNavigate } from "react-router-dom";
import { C } from "../../assets/theme";
import { NAV } from "../../assets/dashboardData";
import { Icon } from "../common/Icon";
import { LogoBrand } from "../common/LogoBrand";
import { useAuth } from "../../hooks/useAuth";

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <aside
      style={{
        width: 236,
        flexShrink: 0,
        background: C.white,
        borderRight: `1px solid ${C.border}`,
        display: "flex",
        flexDirection: "column",
        boxShadow: `2px 0 16px ${C.shadow}`,
      }}
    >
      {/* Logo area */}
      <div
        style={{
          padding: "22px 20px 18px",
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        <LogoBrand />
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "14px 10px", overflowY: "auto" }}>
        <div
          style={{
            fontSize: 9.5,
            fontWeight: 700,
            color: C.textMute,
            letterSpacing: "0.1em",
            padding: "4px 12px 10px",
            textTransform: "uppercase",
          }}
        >
          Main Menu
        </div>
        {NAV.map((n) => {
          const isActive = location.pathname.startsWith(n.route);
          return (
            <button
              key={n.id}
              onClick={() => navigate(n.route)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 11,
                width: "100%",
                padding: "10px 14px",
                borderRadius: 10,
                border: "none",
                marginBottom: 3,
                background: isActive ? C.greenPale : "transparent",
                color: isActive ? C.greenDark : C.textMute,
                fontSize: 13,
                fontWeight: isActive ? 600 : 500,
                fontFamily: "Poppins, sans-serif",
                cursor: "pointer",
                transition: "background 0.14s, color 0.14s",
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = "#F0FBF0";
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = "transparent";
              }}
            >
              <Icon d={n.path} size={16} color={isActive ? C.greenDark : C.textMute} />
              {n.label}
              {isActive && (
                <div
                  style={{
                    marginLeft: "auto",
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: C.green,
                  }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* User block */}
      <div style={{ padding: "14px 16px", borderTop: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#4CAF50,#2E7D32)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span style={{ color: "white", fontSize: 14, fontWeight: 700 }}>
              {(user?.name ?? "Admin User")[0]}
            </span>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                color: C.text,
                lineHeight: 1.2,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user?.name ?? "Admin User"}
            </div>
            <div style={{ fontSize: 10.5, color: C.textMute }}>
              {user?.role ?? "Store Manager"}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
