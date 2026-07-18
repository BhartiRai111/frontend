import { C } from "../../assets/theme";

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="10" fill="url(#lg)" />
      <defs>
        <linearGradient
          id="lg"
          x1="0"
          y1="0"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#66BB6A" />
          <stop offset="100%" stopColor="#2E7D32" />
        </linearGradient>
      </defs>
      <rect
        x="8"
        y="16"
        width="24"
        height="14"
        rx="2"
        fill="white"
        fillOpacity="0.92"
      />
      <rect
        x="8"
        y="13"
        width="24"
        height="5"
        rx="1.5"
        fill="white"
        fillOpacity="0.6"
      />
      <rect x="16" y="22" width="8" height="8" rx="1" fill="#4CAF50" />
      <circle cx="18" cy="28.5" r="1" fill="#2E7D32" />
      <circle cx="22" cy="28.5" r="1" fill="#2E7D32" />
      <path
        d="M15 10l1-3h8l1 3"
        stroke="white"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
    </svg>
  );
}

export function LogoBrand({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Logo size={36} />
      {!collapsed && (
        <div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: C.text,
              letterSpacing: "-0.3px",
              lineHeight: 1.2,
            }}
          >
            StoreMS
          </div>
          <div
            style={{
              fontSize: 9,
              fontWeight: 600,
              color: C.textMute,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Management System
          </div>
        </div>
      )}
    </div>
  );
}

export default LogoBrand;
