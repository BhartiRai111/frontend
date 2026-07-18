export function StoreIllustration({
  variant = "full",
}: {
  variant?: "full" | "compact";
}) {
  return (
    <svg
      viewBox="0 0 480 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: "100%",
        maxWidth: variant === "compact" ? 320 : 440,
        height: "auto",
      }}
    >
      {/* Ground */}
      <ellipse cx="240" cy="390" rx="190" ry="18" fill="rgba(46,125,50,0.08)" />
      {/* Building */}
      <rect
        x="80"
        y="180"
        width="320"
        height="200"
        rx="6"
        fill="white"
        fillOpacity="0.18"
      />
      {/* Roof / Sign bar */}
      <rect
        x="60"
        y="140"
        width="360"
        height="50"
        rx="8"
        fill="white"
        fillOpacity="0.3"
      />
      {/* Sign text box */}
      <rect
        x="130"
        y="149"
        width="220"
        height="32"
        rx="8"
        fill="white"
        fillOpacity="0.5"
      />
      <text
        x="240"
        y="169"
        textAnchor="middle"
        fontFamily="Poppins,sans-serif"
        fontWeight="700"
        fontSize="15"
        fill="#2E7D32"
      >
        GENERAL STORE
      </text>
      {/* Left window */}
      <rect
        x="94"
        y="200"
        width="90"
        height="70"
        rx="6"
        fill="white"
        fillOpacity="0.35"
      />
      <line
        x1="139"
        y1="200"
        x2="139"
        y2="270"
        stroke="white"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
      <line
        x1="94"
        y1="235"
        x2="184"
        y2="235"
        stroke="white"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
      {/* Shelves in left window */}
      {[210, 228, 246].map((y, i) => (
        <rect
          key={i}
          x="104"
          y={y}
          width="70"
          height="4"
          rx="2"
          fill="#4CAF50"
          fillOpacity="0.5"
        />
      ))}
      {/* Items on shelves */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={107 + col * 17}
            y={204 + row * 18}
            width="12"
            height="10"
            rx="2"
            fill={col % 2 === 0 ? "white" : "#a5d6a7"}
            fillOpacity="0.85"
          />
        )),
      )}
      {/* Right window */}
      <rect
        x="296"
        y="200"
        width="90"
        height="70"
        rx="6"
        fill="white"
        fillOpacity="0.35"
      />
      <line
        x1="341"
        y1="200"
        x2="341"
        y2="270"
        stroke="white"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
      <line
        x1="296"
        y1="235"
        x2="386"
        y2="235"
        stroke="white"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
      {[210, 228, 246].map((y, i) => (
        <rect
          key={i}
          x="306"
          y={y}
          width="70"
          height="4"
          rx="2"
          fill="#4CAF50"
          fillOpacity="0.5"
        />
      ))}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={309 + col * 17}
            y={204 + row * 18}
            width="12"
            height="10"
            rx="2"
            fill={col % 2 !== 0 ? "white" : "#a5d6a7"}
            fillOpacity="0.85"
          />
        )),
      )}
      {/* Door */}
      <rect
        x="198"
        y="288"
        width="84"
        height="92"
        rx="5"
        fill="white"
        fillOpacity="0.28"
      />
      <rect
        x="208"
        y="296"
        width="28"
        height="76"
        rx="3"
        fill="white"
        fillOpacity="0.2"
      />
      <rect
        x="244"
        y="296"
        width="28"
        height="76"
        rx="3"
        fill="white"
        fillOpacity="0.2"
      />
      <circle cx="238" cy="334" r="4" fill="#4CAF50" fillOpacity="0.9" />
      <circle cx="243" cy="334" r="4" fill="#4CAF50" fillOpacity="0.9" />
      {/* Shopping cart */}
      <g transform="translate(190,320)">
        <path
          d="M0 0h5l4 18a2.5 2.5 0 002.4 1.8H24a2.5 2.5 0 002.4-1.8L29 8H5"
          stroke="white"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="13" cy="24" r="2.5" fill="white" />
        <circle cx="23" cy="24" r="2.5" fill="white" />
      </g>
      {/* Floating elements */}
      <circle cx="400" cy="100" r="22" fill="white" fillOpacity="0.2" />
      <text x="400" y="107" textAnchor="middle" fontSize="20" fill="white">
        $
      </text>
      <circle cx="78" cy="115" r="16" fill="white" fillOpacity="0.18" />
      <text x="78" y="121" textAnchor="middle" fontSize="15" fill="white">
        ₹
      </text>
      {/* Stars / sparkles */}
      {[
        [350, 60],
        [110, 200],
        [420, 260],
        [70, 310],
      ].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx},${cy})`}>
          <line
            x1="-6"
            y1="0"
            x2="6"
            y2="0"
            stroke="white"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          />
          <line
            x1="0"
            y1="-6"
            x2="0"
            y2="6"
            stroke="white"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          />
        </g>
      ))}
      {/* Big decorative circles */}
      <circle cx="60" cy="90" r="55" fill="white" fillOpacity="0.05" />
      <circle cx="430" cy="320" r="70" fill="white" fillOpacity="0.04" />
    </svg>
  );
}

export default StoreIllustration;
