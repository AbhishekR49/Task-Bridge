import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  Bridge,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Menu,
  Plus,
  X,
} from "../../lib/icons";

import { useAuth } from "../../context/authContext";
import NotificationBell from "../notifications/NotificationBell";

const navLinkClass = ({ isActive }) =>
  [
    "rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors",
    isActive
      ? "bg-[#eff4ff] text-[#315fea]"
      : "text-[#4f566e] hover:bg-[#f5f8ff] hover:text-[#171b32]",
  ].join(" ");

function Brand() {
  return (
    <Link to="/" className="group inline-flex shrink-0 items-center gap-2.5" aria-label="TaskBridge home">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#315fea] to-[#244fd4] text-white shadow-md shadow-blue-500/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <Bridge size={19} weight="regular" />
      </span>
      <span className="text-[19px] font-extrabold tracking-[-0.055em] text-[#11162a]">
        TaskBridge
      </span>
    </Link>
  );
}

function Navbar() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const dashboardPath =
    user?.role === "poster" ? "/poster/dashboard" : "/applicant/dashboard";

  const closeMobileMenu = () => setMobileOpen(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    closeMobileMenu();
    setIsLoggingOut(true);

    try {
      await logout();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9e9f2] bg-white/90 text-[#11162a] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8">
        <Brand />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <NavLink to="/tasks" className={navLinkClass}>
            Explore Challenges
          </NavLink>
          <Link to="/#how-it-works" className="rounded-full px-3.5 py-2 text-[13px] font-semibold text-[#4f566e] transition-colors hover:bg-[#f5f8ff] hover:text-[#171b32]">
            How it Works
          </Link>
          <Link to="/#for-companies" className="rounded-full px-3.5 py-2 text-[13px] font-semibold text-[#4f566e] transition-colors hover:bg-[#f5f8ff] hover:text-[#171b32]">
            For Companies
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {isLoading ? (
            <div className="h-10 w-36 animate-pulse rounded-full bg-[#f0eff7]" />
          ) : isAuthenticated ? (
            <>
              {user?.role === "poster" && (
                <Link
                  to="/tasks/create"
                  className="tb-button inline-flex items-center gap-2 rounded-xl bg-[#315fea] px-4 py-2.5 text-sm font-bold text-white"
                >
                  <Plus size={16} />
                  Post a Challenge
                </Link>
              )}
              <NotificationBell />
              <Link to={dashboardPath} className="flex items-center gap-2.5 rounded-full border border-[#ececf4] bg-white py-1.5 pl-1.5 pr-3 transition hover:border-[#dce7ff] hover:bg-[#fbfcff]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e2ebff] text-sm font-extrabold text-[#315fea]">
                  {user?.name?.trim()?.charAt(0)?.toUpperCase() || "U"}
                </span>
                <span className="max-w-24 truncate text-sm font-bold text-[#252a40]">
                  {user?.name?.split(" ")[0] || "Account"}
                </span>
                <LayoutDashboard size={15} className="text-[#777d92]" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="tb-icon-action flex h-10 w-10 items-center justify-center rounded-full text-[#82879a] transition hover:bg-red-50 hover:text-red-600 disabled:cursor-wait disabled:opacity-60"
                aria-label={isLoggingOut ? "Signing out" : "Log out"}
                title={isLoggingOut ? "Signing out..." : "Log out"}
                aria-busy={isLoggingOut}
              >
                {isLoggingOut ? <LoaderCircle size={17} className="animate-spin" /> : <LogOut size={17} />}
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full px-4 py-2.5 text-sm font-bold text-[#242940] transition hover:bg-[#f5f8ff]">
                Log in
              </Link>
              <Link to="/register" className="tb-button inline-flex items-center gap-2 rounded-xl bg-[#11162a] px-5 py-2.5 text-sm font-bold text-white shadow-sm">
                Get Started
                <ArrowUpRight size={15} />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e6e5ef] text-[#424961] transition hover:bg-[#eff4ff] lg:hidden"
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
          className="tb-popover-enter border-t border-[#ecebf4] bg-white px-5 py-4 shadow-xl lg:hidden sm:px-8"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <NavLink to="/tasks" onClick={closeMobileMenu} className={navLinkClass}>
              Explore Challenges
            </NavLink>
            <Link to="/#how-it-works" onClick={closeMobileMenu} className="rounded-full px-3.5 py-2.5 text-sm font-semibold text-[#4f566e] hover:bg-[#f5f8ff]">
              How it Works
            </Link>
            <Link to="/#for-companies" onClick={closeMobileMenu} className="rounded-full px-3.5 py-2.5 text-sm font-semibold text-[#4f566e] hover:bg-[#f5f8ff]">
              For Companies
            </Link>

            {isAuthenticated ? (
              <>
                <Link to={dashboardPath} onClick={closeMobileMenu} className="mt-2 rounded-xl bg-[#eff4ff] px-4 py-3 text-sm font-bold text-[#315fea]">
                  <span className="inline-flex items-center gap-2"><LayoutDashboard size={16} /> Dashboard</span>
                </Link>
                {user?.role === "poster" && (
                  <Link to="/tasks/create" onClick={closeMobileMenu} className="mt-2 rounded-xl bg-[#315fea] px-4 py-3 text-sm font-bold text-white">
                    <span className="inline-flex items-center gap-2"><Plus size={16} /> Post a Challenge</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="mt-2 inline-flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-bold text-red-600 hover:bg-red-50 disabled:cursor-wait disabled:opacity-60"
                  aria-busy={isLoggingOut}
                >
                  {isLoggingOut ? <LoaderCircle size={16} className="animate-spin" /> : <LogOut size={16} />}
                  {isLoggingOut ? "Signing out..." : "Log out"}
                </button>
              </>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#ecebf4] pt-4">
                <Link to="/login" onClick={closeMobileMenu} className="rounded-xl border border-[#e4e3ee] px-4 py-3 text-center text-sm font-bold text-[#272c43]">
                  Log in
                </Link>
                <Link to="/register" onClick={closeMobileMenu} className="rounded-xl bg-[#11162a] px-4 py-3 text-center text-sm font-bold text-white">
                  Get Started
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
