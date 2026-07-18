import { C } from "../../assets/theme";
import { PATHS } from "../../assets/icons";
import { Icon } from "../common/Icon";
import { Button } from "../ui/Button";
import { SearchBar } from "./SearchBar";
import { UserProfile } from "./UserProfile";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export function Navbar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header
      style={{
        background: C.white,
        borderBottom: `1px solid ${C.border}`,
        padding: "0 28px",
        height: 62,
        display: "flex",
        alignItems: "center",
        gap: 14,
        flexShrink: 0,
        boxShadow: `0 2px 10px ${C.shadow}`,
      }}
    >
      <SearchBar />

      {/* Notif */}
      <button
        style={{
          position: "relative",
          background: C.greenFaint,
          border: `1.5px solid ${C.border}`,
          borderRadius: 10,
          width: 40,
          height: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        <Icon d={PATHS.bell} size={18} color={C.green} />
        <span
          style={{
            position: "absolute",
            top: 7,
            right: 8,
            width: 8,
            height: 8,
            background: "#e53935",
            borderRadius: "50%",
            border: "1.5px solid white",
          }}
        />
      </button>

      <UserProfile
        initials={(user?.name ?? "Admin")[0]}
        name={user?.name ?? "Admin"}
        role={user?.role ?? "Manager"}
      />

      <Button
        label="Logout"
        onClick={handleLogout}
        variant="danger"
        small
        icon={<Icon d={PATHS.logout} size={14} color="#d32f2f" />}
      />
    </header>
  );
}

export default Navbar;
