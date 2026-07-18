import { C } from "../../assets/theme";

interface IconProps {
  d: string;
  size?: number;
  color?: string;
  fill?: string;
  strokeWidth?: number;
}

export function Icon({
  d,
  size = 18,
  color = C.green,
  fill = "none",
  strokeWidth = 1.8,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

export default Icon;
