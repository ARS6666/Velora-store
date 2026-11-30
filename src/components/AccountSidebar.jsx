import {
  LayoutDashboard,
  Package,
  UserRound,
  MapPin,
  LogOut,
  Heart,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

function AccountSidebar({ user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("velora-auth");
    navigate("/login");
  };

  const links = [
    { to: "/account", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/account/orders", label: "My Orders", icon: Package },
    { to: "/account/profile", label: "Personal Details", icon: UserRound },
    { to: "/account/addresses", label: "My Addresses", icon: MapPin },
    { to: "/account/wishlist", label: "Wishlist", icon: Heart },
  ];

  return (
    <aside className="vl-account-sidebar">
      <div className="vl-account-user">
        <div className="vl-account-avatar">
          {user?.firstName?.charAt(0)?.toUpperCase() || "V"}
        </div>

        <div>
          <strong>
            {user?.firstName || "VELORA"} {user?.lastName || "Customer"}
          </strong>
          <span>{user?.email || "Welcome to VELORA"}</span>
        </div>
      </div>

      <div className="vl-account-nav-label">YOUR ACCOUNT</div>

      <nav className="vl-account-nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `vl-account-nav-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={18} strokeWidth={1.7} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="vl-account-logout" onClick={handleLogout}>
        <LogOut size={18} />
        <span>Sign Out</span>
      </button>
    </aside>
  );
}

export default AccountSidebar;