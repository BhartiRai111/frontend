import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { C } from "../../assets/theme";
import { PATHS } from "../../assets/icons";
import { Icon } from "../../components/common/Icon";
import { LogoBrand } from "../../components/common/LogoBrand";
import { StoreIllustration } from "../../components/common/StoreIllustration";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";
import authService from "../../services/authService";

export function LoginPage() {
  const navigate = useNavigate();
  const { setSession } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    setSubmitting(true);
    try {
      const response = await authService.login({
        usernameOrEmail: email,
        password,
      });
      setSession(response.data.data.accessToken, response.data.data.user ?? null);
      navigate("/dashboard");
    } catch (err) {
      // Backend isn't implemented yet — surface a friendly message rather
      // than crashing when the network call fails.
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "Unable to sign in right now. Please try again.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Poppins, sans-serif",
        background: C.greenFaint,
      }}
    >
      {/* ── Left: Form ── */}
      <div
        style={{
          width: "45%",
          minWidth: 420,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px 52px",
          background: C.white,
          boxShadow: "4px 0 32px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ width: "100%", maxWidth: 380 }}>
          <div style={{ marginBottom: 36 }}>
            <LogoBrand />
          </div>

          <h1
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: C.text,
              margin: "0 0 6px",
              letterSpacing: "-0.6px",
            }}
          >
            Welcome Back 👋
          </h1>
          <p style={{ fontSize: 13.5, color: C.textMute, margin: "0 0 32px", lineHeight: 1.6 }}>
            Sign in to your StoreMS account to continue managing your business.
          </p>

          {error && (
            <div
              style={{
                marginBottom: 16,
                padding: "10px 14px",
                background: "#FFF5F5",
                border: "1.5px solid #FFCDD2",
                borderRadius: 10,
                color: "#d32f2f",
                fontSize: 12.5,
              }}
            >
              {error}
            </div>
          )}

          <Input
            label="Email / Username"
            type="email"
            placeholder="admin@storems.com"
            value={email}
            onChange={setEmail}
            iconPath={PATHS.mail}
          />
          <Input
            label="Password"
            type={showPw ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={setPassword}
            iconPath={PATHS.lock}
            right={
              <span onClick={() => setShowPw(!showPw)}>
                <Icon d={showPw ? PATHS.eyeOff : PATHS.eye} size={15} color={C.textMute} />
              </span>
            }
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 26,
              marginTop: -4,
            }}
          >
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
                fontSize: 13,
                color: C.textMid,
              }}
            >
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                style={{ accentColor: C.green, width: 15, height: 15 }}
              />
              Remember me
            </label>
            <button
              style={{
                background: "none",
                border: "none",
                color: C.green,
                fontSize: 13,
                fontWeight: 600,
                fontFamily: "Poppins, sans-serif",
                cursor: "pointer",
                padding: 0,
              }}
            >
              Forgot password?
            </button>
          </div>

          <Button
            label={submitting ? "Signing In..." : "Sign In to Dashboard"}
            onClick={handleLogin}
            fullWidth
            variant="primary"
          />

          <p style={{ textAlign: "center", fontSize: 13, color: C.textMute, marginTop: 22 }}>
            {"Don't have an account? "}
            <button
              onClick={() => navigate("/register")}
              style={{
                background: "none",
                border: "none",
                color: C.green,
                fontWeight: 700,
                fontSize: 13,
                fontFamily: "Poppins, sans-serif",
                cursor: "pointer",
                padding: 0,
              }}
            >
              Register now
            </button>
          </p>

          {/* Demo hint */}
          <div
            style={{
              marginTop: 36,
              padding: "13px 16px",
              background: C.greenFaint,
              borderRadius: 10,
              border: `1px solid ${C.border}`,
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: C.textMute,
                letterSpacing: "0.06em",
                marginBottom: 4,
              }}
            >
              DEMO CREDENTIALS
            </div>
            <div style={{ fontSize: 12, color: C.greenDark, fontWeight: 500 }}>
              admin@storems.com &nbsp;/&nbsp; password123
            </div>
          </div>
        </div>
      </div>

      {/* ── Right: Illustration ── */}
      <div
        style={{
          flex: 1,
          background:
            "linear-gradient(145deg, #1B5E20 0%, #2E7D32 30%, #4CAF50 65%, #81C784 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 48px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative rings */}
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 380,
            height: 380,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 260,
            height: 260,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
          }}
        />

        <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 460 }}>
          <StoreIllustration />
          <h2
            style={{
              color: "white",
              fontSize: 26,
              fontWeight: 700,
              margin: "24px 0 12px",
              letterSpacing: "-0.5px",
            }}
          >
            Complete Store Control
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.78)",
              fontSize: 14.5,
              lineHeight: 1.75,
              margin: "0 0 36px",
            }}
          >
            Purchase, sales, inventory, accounts — everything your store needs in one
            unified, modern platform.
          </p>
          {/* Stat pills */}
          <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
            {[
              ["500+", "Stores"],
              ["₹2Cr+", "Processed"],
              ["99.9%", "Uptime"],
            ].map(([v, l]) => (
              <div
                key={l}
                style={{
                  background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(8px)",
                  borderRadius: 12,
                  padding: "12px 18px",
                  textAlign: "center",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <div style={{ color: "white", fontSize: 20, fontWeight: 700 }}>{v}</div>
                <div style={{ color: "rgba(255,255,255,0.72)", fontSize: 11, marginTop: 2 }}>
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
