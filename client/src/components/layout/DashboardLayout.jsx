import { Link, NavLink } from "react-router-dom";
import {
  Bell,
  Bookmark,
  BriefcaseBusiness,
  Code2,
  LayoutDashboard,
  Plus,
  Search,
  Bridge,
} from "../../lib/icons";

import { useAuth } from "../../context/authContext";
import NotificationBell from "../notifications/NotificationBell";

const applicantLinks = [
  { label: "Dashboard", to: "/applicant/dashboard", icon: LayoutDashboard, key: "Dashboard" },
  { label: "Explore Challenges", to: "/tasks", icon: Search, key: "Explore Challenges" },
  { label: "Saved Challenges", to: "/saved-tasks", icon: Bookmark, key: "Saved Challenges" },
  { label: "My Applications", href: "#applications", icon: BriefcaseBusiness, key: "My Applications" },
  { label: "Notifications", to: "/notifications", icon: Bell, key: "Notifications" },
];

const posterLinks = [
  { label: "Dashboard", to: "/poster/dashboard", icon: LayoutDashboard, key: "Dashboard" },
  { label: "My Challenges", to: "/my-tasks", icon: BriefcaseBusiness, key: "My Challenges" },
  { label: "Notifications", to: "/notifications", icon: Bell, key: "Notifications" },
];

function Brand() {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="TaskBridge home">
      <span className="tb-dashboard-brand-mark flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#315fea] to-[#244fd4] text-white shadow-md shadow-blue-500/20">
        <Bridge size={19} weight="regular" />
      </span>
      <span className="text-[19px] font-extrabold tracking-[-0.055em] text-[#11162a]">TaskBridge</span>
    </Link>
  );
}

function DashboardLayout({ children, variant = "applicant", activeItem = "Dashboard" }) {
  const { user } = useAuth();
  const isPoster = variant === "poster" || user?.role === "poster";
  const firstName = user?.name?.trim()?.split(" ")[0] || (isPoster ? "there" : "builder");
  const title = isPoster ? `Welcome back, ${user?.name || "there"} 👋` : `Hey ${firstName} 👋`;
  const subtitle = isPoster
    ? "Manage your challenges and applications."
    : "Here's your progress on TaskBridge.";
  const links = isPoster ? posterLinks : applicantLinks;

  const renderLink = (item, compact = false) => {
    const className = [
      "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all",
      activeItem === item.key
        ? "bg-[#eff4ff] text-[#315fea] shadow-sm shadow-blue-950/[0.03]"
        : "text-[#69718a] hover:bg-[#f5f8ff] hover:text-[#272d45]",
      compact ? "shrink-0 whitespace-nowrap" : "",
    ].join(" ");
    const Icon = item.icon;

    if (item.href) {
      return (
        <a key={item.key} href={item.href} className={className}>
          <Icon size={17} className="shrink-0" />
          {item.label}
        </a>
      );
    }

    return (
      <NavLink key={item.key} to={item.to} className={className}>
        <Icon size={17} className="shrink-0" />
        {item.label}
      </NavLink>
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f8fd] text-[#151a30]">
      <div className="mx-auto min-h-screen max-w-[1600px] lg:grid lg:grid-cols-[224px_minmax(0,1fr)]">
        <aside className="tb-rise hidden border-r border-[#e9eaf3] bg-white px-4 py-6 lg:flex lg:flex-col">
          <div className="px-2"><Brand /></div>

          {isPoster && (
            <Link
              to="/tasks/create"
              className="tb-button mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#11162a] px-3 py-3 text-[13px] font-bold text-white shadow-sm"
            >
              <Plus size={16} /> Post a Challenge
            </Link>
          )}

          <nav className="tb-stagger mt-9 space-y-1.5" aria-label="Dashboard navigation">
            {links.map((item) => renderLink(item))}
          </nav>

          <div className="mt-auto rounded-2xl border border-[#e2ebff] bg-gradient-to-br from-[#f3f7ff] to-[#fafcff] p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#315fea] shadow-sm">
              {isPoster ? <BriefcaseBusiness size={17} /> : <Code2 size={17} />}
            </div>
            <p className="mt-3 text-sm font-extrabold text-[#20243d]">
              {isPoster ? "Keep great work moving" : "Keep building"}
            </p>
            <p className="mt-1 text-xs leading-5 text-[#747b95]">
              {isPoster
                ? "Create your next challenge and meet the right talent."
                : "Discover more challenges and make your skills visible."}
            </p>
            <Link
              to={isPoster ? "/tasks/create" : "/tasks"}
              className="mt-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#315fea] shadow-sm transition hover:translate-x-1"
              aria-label={isPoster ? "Post a challenge" : "Explore challenges"}
            >
              <Plus size={16} />
            </Link>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="border-b border-[#e9eaf3] bg-white px-5 py-4 lg:hidden">
            <div className="flex items-center justify-between gap-3">
              <Brand />
              <div className="flex items-center gap-2">
                <NotificationBell />
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e2ebff] text-sm font-extrabold text-[#315fea]">
                  {user?.name?.trim()?.charAt(0)?.toUpperCase() || "U"}
                </span>
              </div>
            </div>
            <nav className="tb-scrollbar mt-4 flex gap-1.5 overflow-x-auto pb-1" aria-label="Dashboard navigation">
              {links.map((item) => renderLink(item, true))}
            </nav>
          </div>

          <header className="tb-dashboard-header flex items-center justify-between gap-4 border-b border-[#eaebf3] bg-white/80 px-5 py-6 sm:px-8 lg:px-10 lg:py-7">
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#315fea]">
                {isPoster ? "COMPANY WORKSPACE" : "APPLICANT WORKSPACE"}
              </p>
              <h1 className="mt-2 truncate text-[25px] font-extrabold tracking-[-0.045em] text-[#11162a] sm:text-[29px]">
                {title}
              </h1>
              <p className="mt-1.5 text-sm text-[#737b93]">{subtitle}</p>
            </div>
            <div className="hidden shrink-0 items-center gap-3 sm:flex">
              <NotificationBell />
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#e8efff] to-[#dce7ff] text-sm font-extrabold text-[#315fea] ring-4 ring-[#f5f8ff]">
                {user?.name?.trim()?.charAt(0)?.toUpperCase() || "U"}
              </span>
            </div>
          </header>

          <main className="tb-dashboard-main px-5 pb-12 pt-7 sm:px-8 lg:px-10 lg:pt-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
