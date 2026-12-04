import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Check,
  Code2,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

const previewTags = ["React", "Node.js", "API design"];

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#101b33] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to bottom, black, transparent 88%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full bg-blue-500/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 left-[28%] h-[30rem] w-[30rem] rounded-full bg-teal-400/10 blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-28">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold tracking-wide text-slate-200 shadow-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-400/15 text-teal-300">
              <Sparkles size={12} />
            </span>
            THE ENGINEERING CHALLENGE MARKETPLACE
          </div>

          <h1 className="mt-7 text-[2.65rem] font-bold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.85rem]">
            Show what you can build.
            <span className="mt-2 block text-teal-300">
              Not just what you know.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            TaskBridge connects developers ready to prove their skills with
            companies looking for practical talent through real engineering
            challenges.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/tasks"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#315cf5] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition duration-200 hover:-translate-y-0.5 hover:bg-[#2449d8] focus-visible:outline-white"
            >
              Explore challenges
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/register"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:border-white/35 hover:bg-white/10"
            >
              Post a challenge
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Check size={16} className="text-teal-300" />
              Practical engineering work
            </span>
            <span className="inline-flex items-center gap-2">
              <Check size={16} className="text-teal-300" />
              Skill-first discovery
            </span>
            <span className="inline-flex items-center gap-2">
              <Check size={16} className="text-teal-300" />
              Opportunities that matter
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2rem] border border-white/[0.08] bg-white/[0.025] rotate-[-2deg]"
          />
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#f8faff] text-[#172033] shadow-[0_32px_100px_-36px_rgba(0,0,0,.7)]">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#101b33] text-white">
                  <BriefcaseBusiness size={16} />
                </span>
                <div>
                  <p className="text-xs font-extrabold tracking-tight text-slate-900">
                    TaskBridge
                  </p>
                  <p className="text-[10px] text-slate-500">Challenge workspace</p>
                </div>
              </div>
              <span className="rounded-full border border-teal-100 bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-teal-700">
                Interface preview
              </span>
            </div>

            <div className="grid grid-cols-[46px_1fr] sm:grid-cols-[54px_1fr]">
              <aside className="flex flex-col items-center gap-4 border-r border-slate-200 bg-white py-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#315cf5]">
                  <Search size={16} />
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400">
                  <Code2 size={16} />
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400">
                  <Building2 size={16} />
                </span>
                <span className="mt-auto flex h-8 w-8 items-center justify-center rounded-lg text-slate-400">
                  <SlidersHorizontal size={16} />
                </span>
              </aside>

              <div className="min-w-0 p-4 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#315cf5]">
                      Discover opportunities
                    </p>
                    <h2 className="mt-1.5 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                      Find your next challenge
                    </h2>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Work that gives your skills a place to shine.
                    </p>
                  </div>
                  <span className="hidden items-center gap-1.5 rounded-lg bg-white px-2.5 py-2 text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200 sm:inline-flex">
                    <SlidersHorizontal size={12} />
                    Filters
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm">
                  <Search size={15} className="shrink-0 text-slate-400" />
                  <span className="text-xs text-slate-400">Search by skill, role or challenge...</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {["Open", "Frontend", "Backend"].map((label, index) => (
                    <span
                      key={label}
                      className={
                        index === 0
                          ? "rounded-full bg-[#315cf5] px-3 py-1.5 text-[10px] font-bold text-white"
                          : "rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-semibold text-slate-600"
                      }
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_4px_18px_rgba(16,27,51,.04)] sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      Challenge brief
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-teal-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                      Open
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold leading-5 text-slate-900 sm:text-base">
                    Put your engineering skills into practice
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Review the brief, understand the requirements and submit
                    your work for consideration.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {previewTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-[10px] font-medium text-slate-400">
                      Clear requirements · Real submissions
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#315cf5]">
                      View details <ArrowUpRight size={12} />
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    { icon: Search, label: "Discover" },
                    { icon: Code2, label: "Build" },
                    { icon: BadgeCheck, label: "Get noticed" },
                  ].map(({ icon: Icon, label }, index) => (
                    <div
                      key={label}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-1.5 py-2.5 text-[10px] font-semibold text-slate-600 sm:gap-2 sm:text-[11px]"
                    >
                      <Icon size={13} className={index === 2 ? "text-teal-600" : "text-[#315cf5]"} />
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="relative mt-4 text-center text-[11px] font-medium tracking-wide text-slate-400">
            A closer look at the TaskBridge experience
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
