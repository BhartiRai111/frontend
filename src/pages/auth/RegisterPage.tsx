import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { C, card } from "../../assets/theme";
import { PATHS } from "../../assets/icons";
import { Icon } from "../../components/common/Icon";
import { LogoBrand } from "../../components/common/LogoBrand";
import { StoreIllustration } from "../../components/common/StoreIllustration";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import authService from "../../services/authService";
import type { RegisterPayload } from "../../types/auth";

const initialForm: RegisterPayload = {
  name: "",
  mobile: "",
  email: "",
  username: "",
  password: "",
  confirm: "",
};

export function RegisterPage() {
  const navigate = useNavigate();
  const [f, setF] = useState<RegisterPayload>(initialForm);
  const upd = (k: keyof RegisterPayload) => (v: string) =>
    setF((prev) => ({ ...prev, [k]: v }));
  const [showPw, setShowPw] = useState(false);
  const [showCf, setShowCf] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async () => {
    if (f.password !== f.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await authService.register(f);
      navigate("/login");
    } catch (err) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "Unable to create your account right now. Please try again.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.greenFaint,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "36px 24px",
        fontFamily: "Poppins, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Bg shapes */}
      <div
        style={{
          position: "fixed",
          top: -160,
          right: -160,
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(76,175,80,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: -120,
          left: -120,
          width: 380,
          height: 380,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(46,125,50,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "flex",
          width: "100%",
          maxWidth: 980,
          gap: 28,
          alignItems: "stretch",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Left card */}
        <div
          style={{
            width: 340,
            flexShrink: 0,
            background:
              "linear-gradient(155deg, #1B5E20 0%, #2E7D32 40%, #4CAF50 80%, #81C784 100%)",
            borderRadius: 18,
            padding: "44px 36px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: -40,
              left: -40,
              width: 160,
              height: 160,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
            }}
          />
          <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
            <StoreIllustration variant="compact" />
            <h2 style={{ color: "white", fontSize: 20, fontWeight: 700, margin: "16px 0 8px" }}>
              Join StoreMS
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.78)",
                fontSize: 13,
                lineHeight: 1.7,
                margin: "0 0 24px",
              }}
            >
              Manage your entire store from one powerful platform.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, textAlign: "left" }}>
              {[
                "Free 30-day trial",
                "No credit card required",
                "Setup in 5 minutes",
                "Full inventory control",
              ].map((t) => (
                <div
                  key={t}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    color: "rgba(255,255,255,0.9)",
                    fontSize: 12.5,
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.22)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon d={PATHS.check} size={11} color="white" />
                  </div>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right form */}
        <div style={{ flex: 1, ...card, borderRadius: 18, padding: "40px 40px 36px" }}>
          <div style={{ marginBottom: 24 }}>
            <LogoBrand />
          </div>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: C.text,
              margin: "0 0 4px",
              letterSpacing: "-0.4px",
            }}
          >
            Create your account
          </h2>
          <p style={{ fontSize: 13, color: C.textMute, margin: "0 0 26px" }}>
            Fill in your details to get started for free.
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

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 18px" }}>
            <Input
              label="Full Name"
              placeholder="John Smith"
              value={f.name}
              onChange={upd("name")}
              iconPath={PATHS.user}
            />
            <Input
              label="Mobile Number"
              type="tel"
              placeholder="+91 98765 43210"
              value={f.mobile}
              onChange={upd("mobile")}
              iconPath={PATHS.phone}
            />
          </div>
          <Input
            label="Email Address"
            type="email"
            placeholder="john@store.com"
            value={f.email}
            onChange={upd("email")}
            iconPath={PATHS.mail}
          />
          <Input
            label="Username"
            placeholder="johnsmith_store"
            value={f.username}
            onChange={upd("username")}
            iconPath={PATHS.idCard}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 18px" }}>
            <Input
              label="Password"
              type={showPw ? "text" : "password"}
              placeholder="Min. 8 characters"
              value={f.password}
              onChange={upd("password")}
              iconPath={PATHS.lock}
              right={
                <span onClick={() => setShowPw(!showPw)}>
                  <Icon d={showPw ? PATHS.eyeOff : PATHS.eye} size={15} color={C.textMute} />
                </span>
              }
            />
            <Input
              label="Confirm Password"
              type={showCf ? "text" : "password"}
              placeholder="Re-enter password"
              value={f.confirm}
              onChange={upd("confirm")}
              iconPath={PATHS.lock}
              right={
                <span onClick={() => setShowCf(!showCf)}>
                  <Icon d={showCf ? PATHS.eyeOff : PATHS.eye} size={15} color={C.textMute} />
                </span>
              }
            />
          </div>

          <Button
            label={submitting ? "Creating Account..." : "Create Account"}
            onClick={handleRegister}
            fullWidth
            variant="primary"
          />
          <p style={{ textAlign: "center", fontSize: 13, color: C.textMute, marginTop: 18 }}>
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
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
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
