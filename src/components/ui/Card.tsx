import type { CSSProperties, ReactNode } from "react";
import { card } from "../../assets/theme";

interface CardProps {
  children: ReactNode;
  style?: CSSProperties;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function Card({ children, style, onMouseEnter, onMouseLeave }: CardProps) {
  return (
    <div
      style={{ ...card, ...style }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>
  );
}

export default Card;
