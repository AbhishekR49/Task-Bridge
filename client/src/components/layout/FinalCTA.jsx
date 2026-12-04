import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Code2,
  Sparkles,
} from "lucide-react";

function FinalCTA() {
  return (
    <section className="bg-[#f6f8fc] px-5 py-16 sm:px-8 sm:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] bg-[#101b33] px-6 py-12 text-center shadow-[0_24px_70px_rgba(16,27,51,.16)] sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-40 h-80 w-80 rounded-full bg-blue-500/20 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 left-1/4 h-80 w-80 rounded-full bg-teal-400/10 blur-[90px]"
        />
        <div className="relative mx-auto max-w-3xl">
          <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-teal-300">
            <Sparkles size={20} />
          </span>
          <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.2em] text-teal-300">
            Your next step starts here
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            Make your next opportunity
            <span className="block text-teal-300">something you build.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Take on a real challenge, show how you think and build a connection
            that goes further than a list of skills on a resume.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/tasks"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#315cf5] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#2449d8]"
            >
              Explore challenges <ArrowRight size={16} />
            </Link>
            <Link
              to="/register"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Join as a company <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-medium text-slate-400">
            <span className="inline-flex items-center gap-2">
              <Code2 size={14} className="text-teal-300" /> For developers
            </span>
            <span className="inline-flex items-center gap-2">
              <Building2 size={14} className="text-teal-300" /> For companies
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
