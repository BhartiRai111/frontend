import { C, card } from "../../assets/theme";

/**
 * Placeholder page for the Account module. UI/backend not yet implemented —
 * this simply establishes the route + page structure so the module can be
 * built out incrementally without touching routing or layout again.
 */
export function AccountPage() {
  return (
    <>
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
          Account
        </h1>
        <p style={{ fontSize: 13, color: C.textMute, margin: 0 }}>
          Manage your account records here.
        </p>
      </div>
      <div style={{ ...card, borderRadius: 14, padding: "40px 24px", textAlign: "center" }}>
        <p style={{ fontSize: 13.5, color: C.textMute, margin: 0 }}>
          The Account module is coming soon.
        </p>
      </div>
    </>
  );
}

export default AccountPage;
