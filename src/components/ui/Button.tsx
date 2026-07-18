import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { C } from "../../assets/theme";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost" | "danger";
  fullWidth?: boolean;
  icon?: ReactNode;
  small?: boolean;
  type?: "button" | "submit";
}

export function Button({
  label,
  onClick,
  variant = "primary",
  fullWidth = false,
  icon,
  small = false,
  type = "button",
}: ButtonProps) {
  const [hov, setHov] = useState(false);
  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    width: fullWidth ? "100%" : "auto",
    padding: small ? "8px 14px" : "12px 22px",
    borderRadius: 10,
    fontSize: small ? 12 : 13,
    fontWeight: 600,
    fontFamily: "Poppins, sans-serif",
    cursor: "pointer",
    transition: "transform 0.15s, box-shadow 0.15s, opacity 0.15s",
    border: "none",
    letterSpacing: "0.01em",
    transform: hov ? "translateY(-1px)" : "none",
  };
  const variants: Record<string, CSSProperties> = {
    primary: {
      background: "linear-gradient(135deg,#4CAF50,#2E7D32)",
      color: "white",
      boxShadow: hov
        ? "0 6px 24px rgba(76,175,80,0.4)"
        : "0 3px 14px rgba(76,175,80,0.28)",
    },
    outline: {
      background: "transparent",
      color: C.green,
      border: `1.5px solid ${C.green}`,
      boxShadow: "none",
    },
    ghost: { background: C.greenPale, color: C.greenDark, boxShadow: "none" },
    danger: {
      background: "#FFF5F5",
      color: "#d32f2f",
      border: "1.5px solid #FFCDD2",
      boxShadow: "none",
    },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      style={{ ...base, ...variants[variant] }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {icon}
      {label}
    </button>
  );
}

export default Button;
