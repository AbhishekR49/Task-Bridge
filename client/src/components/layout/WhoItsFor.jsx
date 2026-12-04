import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Code2,
  Target,
} from "lucide-react";

const audiences = [
  {
    eyebrow: "FOR DEVELOPERS",
    title: "Let your work do the talking.",
    description:
      "Move beyond tutorials. Take on meaningful engineering challenges and give companies a practical view of what you can do.",
    icon: Code2,
    iconClass: "bg-blue-50 text-[#315cf5]",
    accent: "border-blue-100",
    points: [
      "Discover challenges matched to your skills",
      "Submit your work and track every application",
      "Build a portfolio of practical experience",
    ],
    link: "/tasks",
    linkLabel: "Explore challenges",
  },
  {
    eyebrow: "FOR COMPANIES",
    title: "Find talent through real work.",
    description:
      "Share a problem worth solving, review applications and discover people who can turn requirements into working solutions.",
    icon: Building2,
    iconClass: "bg-teal-50 text-teal-700",
    accent: "border-teal-100",
    points: [
      "Publish structured engineering challenges",
      "Review applicants and their submitted work",
      "Manage decisions from one workspace",
    ],
    link: "/register",
    linkLabel: "Post a challenge",
  },
];

function WhoItsFor() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#315cf5]">
              One platform, two sides
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-[#172033] sm:text-4xl">
              Better connections start with better work.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-500 sm:text-base">
            TaskBridge gives developers a place to demonstrate their abilities
            and gives companies a practical way to discover emerging talent.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {audiences.map((audience) => {
            const Icon = audience.icon;

            return (
              <article
                key={audience.eyebrow}
                className={`group relative overflow-hidden rounded-2xl border ${audience.accent} bg-white p-7 shadow-[0_8px_32px_rgba(16,27,51,.045)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(16,27,51,.09)] sm:p-9`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] font-extrabold tracking-[0.16em] text-slate-400">
                    {audience.eyebrow}
                  </span>
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${audience.iconClass}`}>
                    <Icon size={21} />
                  </span>
                </div>

                <h3 className="mt-7 max-w-md text-2xl font-bold tracking-[-0.03em] text-[#172033] sm:text-[1.75rem]">
                  {audience.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
                  {audience.description}
                </p>

                <ul className="mt-7 space-y-3.5">
                  {audience.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${audience.iconClass}`}>
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  to={audience.link}
                  className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-[#315cf5] transition-colors hover:text-[#2449d8]"
                >
                  {audience.linkLabel}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-[#f6f8fc] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
              <Target size={19} />
            </span>
            <div>
              <p className="text-sm font-bold text-[#172033]">
                Built around demonstrable skills
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                Discover, apply, build and make your work visible.
              </p>
            </div>
          </div>
          <Link
            to="/tasks"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#315cf5] hover:text-[#2449d8]"
          >
            See how it works <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WhoItsFor;
