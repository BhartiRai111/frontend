import { useState } from "react";
import type { ReactNode } from "react";
import { C } from "../../assets/theme";
import { Icon } from "../common/Icon";

interface InputProps {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  iconPath?: string;
  right?: ReactNode;
}

export function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  iconPath,
  right,
}: InputProps) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 16 }}>
      <label
        style={{
          display: "block",
          fontSize: 11,
          fontWeight: 600,
          color: C.greenDark,
          marginBottom: 6,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </label>
      <div style={{ position: "relative" }}>
        {iconPath && (
          <span
            style={{
              position: "absolute",
              left: 13,
              top: "50%",
              transform: "translateY(-50%)",
              opacity: 0.45,
              pointerEvents: "none",
            }}
          >
            <Icon d={iconPath} size={15} color={C.greenDark} />
          </span>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            padding: iconPath ? "11px 40px 11px 40px" : "11px 40px 11px 14px",
            paddingLeft: iconPath ? 40 : 14,
            paddingRight: right ? 40 : 14,
            border: `1.5px solid ${focused ? C.green : C.border}`,
            borderRadius: 10,
            fontSize: 13,
            color: C.text,
            background: focused ? C.white : C.greenFaint,
            fontFamily: "Poppins, sans-serif",
            transition: "border-color 0.18s, background 0.18s",
            outline: "none",
            boxShadow: focused ? `0 0 0 3px rgba(76,175,80,0.1)` : "none",
          }}
        />
        {right && (
          <span
            style={{
              position: "absolute",
              right: 13,
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
            }}
          >
            {right}
          </span>
        )}
      </div>
    </div>
  );
}

export default Input;
