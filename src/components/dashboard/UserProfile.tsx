import { C } from "../../assets/theme";

export function UserProfile({
  initials = "A",
  name = "Admin",
  role = "Manager",
}: {
  initials?: string;
  name?: string;
  role?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        padding: "6px 12px",
        background: C.greenFaint,
        border: `1.5px solid ${C.border}`,
        borderRadius: 10,
      }}
    >
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#4CAF50,#2E7D32)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ color: "white", fontSize: 11, fontWeight: 700 }}>
          {initials}
        </span>
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.text, lineHeight: 1.2 }}>
          {name}
        </div>
        <div style={{ fontSize: 10, color: C.textMute }}>{role}</div>
      </div>
    </div>
  );
}

export default UserProfile;
