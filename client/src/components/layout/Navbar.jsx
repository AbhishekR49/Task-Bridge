import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  X,
} from "lucide-react";

import { useAuth } from "../../context/authContext";
import NotificationBell from "../notifications/NotificationBell";

const linkClass = ({ isActive }) =>
  [
    "relative px-3 py-2 text-[13px] font-medium transition-colors after:absolute after:bottom-0 after:left-3 after:right-3 after:h-px after:origin-center after:scale-x-0 after:bg-[#4058d6] after:transition-transform",
    isActive
      ? "text-[#191d27] after:scale-x-100"
      : "text-[#777b83] hover:text-[#191d27]",
  ].join(" ");

function Navbar() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const dashboardPath =
    user?.role === "poster" ? "/poster/dashboard" : "/applicant/dashboard";

  const closeMobileMenu = () => setMobileOpen(false);

  const handleLogout = async () => {
    closeMobileMenu();
    await logout();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4e2dc] bg-[#f7f6f2]/95 text-[#191d27] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="group flex shrink-0 items-center gap-3"
          aria-label="TaskBridge home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#191d27] text-white transition-transform group-hover:-translate-y-0.5">
            <BriefcaseBusiness size={19} strokeWidth={2.2} />
          </span>
          <span className="text-[20px] font-bold tracking-[-0.04em] text-[#191d27]">
            Task<span className="text-blue-600">Bridge</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <NavLink to="/tasks" className={linkClass}>
            Explore challenges
          </NavLink>

          {isAuthenticated && (
            <NavLink to={dashboardPath} className={linkClass}>
              Dashboard
            </NavLink>
          )}

          {isAuthenticated && user?.role === "applicant" && (
            <NavLink to="/saved-tasks" className={linkClass}>
              Saved tasks
            </NavLink>
          )}

          {isAuthenticated && user?.role === "poster" && (
            <NavLink to="/my-tasks" className={linkClass}>
              My tasks
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {isLoading ? (
            <div className="h-10 w-36 animate-pulse rounded-xl bg-slate-100" />
          ) : isAuthenticated ? (
            <>
              {user?.role === "poster" && (
                <Link
                  to="/tasks/create"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4058d6] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3047bd]"
                >
                  <Plus size={16} />
                  Post a challenge
                </Link>
              )}

              <NotificationBell />
              <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9eaf3] text-sm font-semibold text-[#4058d6]">
                  {user?.name?.trim()?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <div className="max-w-32">
                  <p className="truncate text-sm font-bold text-slate-900">
                    {user?.name?.split(" ")[0] || "Account"}
                  </p>
                  <p className="text-xs capitalize text-slate-500">
                    {user?.role || "member"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                  aria-label="Log out"
                  title="Log out"
                >
                  <LogOut size={17} />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:text-slate-950"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4058d6] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3047bd]"
              >
                Get started
                <ArrowUpRight size={16} />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dedcd5] text-[#555b66] transition hover:bg-white lg:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden sm:px-8"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <NavLink to="/tasks" onClick={closeMobileMenu} className={linkClass}>
              Explore challenges
            </NavLink>

            {isAuthenticated && (
              <>
                <NavLink to={dashboardPath} onClick={closeMobileMenu} className={linkClass}>
                  <span className="inline-flex items-center gap-2">
                    <LayoutDashboard size={16} />
                    Dashboard
                  </span>
                </NavLink>
                <NavLink to="/notifications" onClick={closeMobileMenu} className={linkClass}>
                  Notifications
                </NavLink>
              </>
            )}

            {isAuthenticated && user?.role === "applicant" && (
              <NavLink to="/saved-tasks" onClick={closeMobileMenu} className={linkClass}>
                Saved tasks
              </NavLink>
            )}

            {isAuthenticated && user?.role === "poster" && (
              <>
                <NavLink to="/my-tasks" onClick={closeMobileMenu} className={linkClass}>
                  My tasks
                </NavLink>
                <Link
                  to="/tasks/create"
                  onClick={closeMobileMenu}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Post a challenge
                </Link>
              </>
            )}

            {isLoading ? (
              <div className="mt-2 h-10 animate-pulse rounded-xl bg-slate-100" />
            ) : isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 inline-flex items-center gap-2 rounded-xl px-3 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                <LogOut size={16} />
                Log out
              </button>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-700"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="rounded-xl bg-slate-950 px-4 py-3 text-center text-sm font-bold text-white"
                >
                  Get started
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
