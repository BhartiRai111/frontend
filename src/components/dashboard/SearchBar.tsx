import { C } from "../../assets/theme";
import { PATHS } from "../../assets/icons";
import { Icon } from "../common/Icon";

export function SearchBar({
  placeholder = "Search products, orders, customers...",
}: {
  placeholder?: string;
}) {
  return (
    <div style={{ flex: 1 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          background: C.greenFaint,
          border: `1.5px solid ${C.border}`,
          borderRadius: 10,
          padding: "8px 14px",
          maxWidth: 340,
        }}
      >
        <Icon d={PATHS.search} size={15} color={C.textMute} />
        <input
          placeholder={placeholder}
          style={{
            border: "none",
            background: "transparent",
            fontSize: 13,
            color: C.text,
            fontFamily: "Poppins, sans-serif",
            flex: 1,
            outline: "none",
          }}
        />
      </div>
    </div>
  );
}

export default SearchBar;
