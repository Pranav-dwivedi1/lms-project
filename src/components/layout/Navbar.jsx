import { Menu, Search, UserRound } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { APP_NAME, roleDashboard } from "../../utils/constants";
import Button from "../ui/Button";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Courses", to: "/courses" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" }
];

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold text-slate-950">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-600 text-white">CN</span>
          <span>{APP_NAME}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button className="grid h-10 w-10 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100" aria-label="Search">
            <Search size={18} />
          </button>
          {user ? (
            <>
              <Link to={roleDashboard[user.role] || "/"}>
                <Button variant="outline">
                  <UserRound size={16} />
                  Dashboard
                </Button>
              </Link>
              <Button variant="ghost" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link to="/register">
                <Button>Start free</Button>
              </Link>
            </>
          )}
        </div>

        <Link to="/login" className="grid h-10 w-10 place-items-center rounded-lg text-slate-700 md:hidden" aria-label="Menu">
          <Menu size={22} />
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
