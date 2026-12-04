import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

function FinalCTA() {
  return (
    <section className="bg-[#f7f6f2] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-[#dedcd5] pt-10 sm:pt-14 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.19em] text-[#4058d6]">
            Your next step
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#191d27] sm:text-4xl lg:text-5xl">
            Make your next opportunity something you build.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#6d717a] sm:text-base">
            Explore the challenges, share what you can do and take the next
            step with a team that values practical skills.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <Link
            to="/tasks"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#4058d6] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3047bd]"
          >
            Explore challenges <ArrowRight size={16} />
          </Link>
          <Link
            to="/register"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#d8d7d1] px-5 py-3 text-sm font-semibold text-[#343945] transition-colors hover:border-[#a9adb8] hover:bg-white/70"
          >
            Join as a company <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
