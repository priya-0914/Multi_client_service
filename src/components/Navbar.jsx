import { useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useToast } from "./toastContext";
import { logout } from "../utils/auth";

function Navbar() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [authState, setAuthState] = useState({
    token: localStorage.getItem("token"),
    user: JSON.parse(localStorage.getItem("user") || "{}"),
  });

  useEffect(() => {
    const syncAuthState = () => {
      setAuthState({
        token: localStorage.getItem("token"),
        user: JSON.parse(localStorage.getItem("user") || "{}"),
      });
    };

    window.addEventListener("storage", syncAuthState);
    window.addEventListener("auth-updated", syncAuthState);

    return () => {
      window.removeEventListener("storage", syncAuthState);
      window.removeEventListener("auth-updated", syncAuthState);
    };
  }, []);

  const token = authState.token;
  const user = authState.user;
  const isAuthenticated = Boolean(token);
  const isProvider = user?.role === "provider";

  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = () => setMobileOpen((s) => !s);

  const guestTabs = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "About", path: "/about" },
    { label: "Login", path: "/login" },
    { label: "Register", path: "/register" },
  ];

  const authTabs = useMemo(() => {
    const tabs = [
      { label: "Home", path: "/home" },
      { label: "Services", path: "/services" },
      { label: "Dashboard", path: "/dashboard" },
      { label: "My Bookings", path: "/bookings" },
      { label: "Profile", path: "/profile" },
    ];

    if (isProvider) {
      tabs.splice(2, 0, { label: "Add Service", path: "/add-service" });
      tabs.splice(3, 0, {
        label: "Manage Bookings",
        path: "/merchant-bookings",
      });
    }

    return tabs;
  }, [isProvider]);

  const tabs = isAuthenticated ? authTabs : guestTabs;

  const handleLogout = () => {
    logout();
    window.dispatchEvent(new Event("auth-updated"));
    showToast("Logged out successfully.", "success");
    navigate("/login");
  };

  return (
    <header className="navbar-wrap">
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="brand-dot" />
          <span>Multi-client Platform</span>
        </div>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={toggleMobile}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>

        <ul className={`nav-list ${mobileOpen ? "mobile-open" : ""}`}>
          {tabs.map((tab) => (
            <li key={tab.label}>
              <NavLink
                to={tab.path}
                className={({ isActive }) =>
                  isActive ? "nav-link nav-link-active" : "nav-link"
                }
                onClick={() => setMobileOpen(false)}
              >
                {tab.label}
              </NavLink>
            </li>
          ))}

          {isAuthenticated ? (
            <li>
              <button
                className="nav-btn"
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleLogout();
                }}
              >
                Logout
              </button>
            </li>
          ) : null}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
