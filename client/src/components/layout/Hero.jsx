import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    audience: "COMPANIES",
    title: "Publish a real challenge",
    description: "Share a problem, define the requirements and set the reward.",
  },
  {
    number: "02",
    audience: "DEVELOPERS",
    title: "Discover and apply",
    description: "Find work that fits your skills and put yourself forward.",
  },
  {
    number: "03",
    audience: "BOTH SIDES",
    title: "Make the right connection",
    description: "Review applications, make a decision and move forward.",
  },
];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f7f6f2]">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.19em] text-[#4058d6]">
              <span className="h-px w-7 bg-[#4058d6]" />
              Engineering talent, made visible
            </div>

            <h1 className="mt-7 max-w-[760px] text-[2.85rem] font-semibold leading-[1.04] tracking-[-0.055em] text-[#191d27] sm:text-6xl lg:text-[4.55rem]">
              Let your work speak
              <span className="block text-[#4058d6]">before your résumé does.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#666a73] sm:text-lg">
              TaskBridge brings developers and companies together through
              practical engineering challenges. Discover meaningful work,
              demonstrate your skills and connect through what you build.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/tasks"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#4058d6] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3047bd]"
              >
                Explore challenges
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/register"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#d8d7d1] bg-transparent px-5 py-3 text-sm font-semibold text-[#242832] transition-colors hover:border-[#a9adb8] hover:bg-white/70"
              >
                I'm hiring talent
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#e4e2dc] pt-6 text-xs font-medium text-[#6f737b]">
              <span className="inline-flex items-center gap-2">
                <Check size={14} className="text-[#248269]" />
                Real engineering work
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={14} className="text-[#248269]" />
                Skills-first discovery
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={14} className="text-[#248269]" />
                Clear application tracking
              </span>
            </div>
          </div>

          <aside className="relative">
            <div className="border-y border-[#dcdad3] py-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#737780]">
                  How TaskBridge works
                </p>
                <span className="text-[11px] font-semibold text-[#8a8d94]">
                  A clearer path to opportunity
                </span>
              </div>

              <div className="mt-3">
                {steps.map((step, index) => (
                  <div
                    key={step.number}
                    className={`grid grid-cols-[48px_1fr] gap-4 py-6 ${index !== steps.length - 1 ? "border-b border-[#e4e2dc]" : ""}`}
                  >
                    <span className="pt-0.5 font-mono text-sm text-[#92959a]">
                      {step.number}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10px] font-bold tracking-[0.16em] text-[#4058d6]">
                          {step.audience}
                        </span>
                        {index === 0 && <BriefcaseBusiness size={15} className="text-[#8b8e95]" />}
                        {index === 1 && <Code2 size={15} className="text-[#8b8e95]" />}
                        {index === 2 && <ArrowDownRight size={15} className="text-[#8b8e95]" />}
                      </div>
                      <h2 className="mt-2 text-lg font-semibold tracking-[-0.025em] text-[#222630] sm:text-xl">
                        {step.title}
                      </h2>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-[#737780]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="max-w-xs text-xs leading-5 text-[#858890]">
                A skills-first way to bring the people who build and the people
                who need great work closer together.
              </p>
              <Link
                to="/tasks"
                aria-label="Browse engineering challenges"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d8d7d1] text-[#343945] transition hover:border-[#4058d6] hover:bg-white hover:text-[#4058d6]"
              >
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Hero;
