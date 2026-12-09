import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#11162a] px-5 py-16 sm:px-8 sm:py-20">
      <div className="tb-orb pointer-events-none absolute -right-20 -top-40 h-[420px] w-[420px] rounded-full bg-[#244fd4]/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-1/3 h-[360px] w-[360px] rounded-full bg-[#3988df]/20 blur-3xl" />
      <div className="tb-scroll-reveal relative mx-auto flex max-w-[1280px] flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#c4d5ff]">
            <Sparkles size={13} /> Your next step
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-white sm:text-4xl lg:text-5xl">
            Make your next opportunity something you build.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#b4bad0] sm:text-base">
            Explore the challenges, share what you can do and take the next step with a team that values practical skills.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link to="/tasks" className="tb-button inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#171b32]">
            Explore challenges <ArrowRight size={16} />
          </Link>
          <Link to="/register?role=poster" className="tb-button inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-extrabold text-white hover:bg-white/10">
            Join as a company <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
