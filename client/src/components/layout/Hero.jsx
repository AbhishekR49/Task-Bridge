import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Layers3,
  Users,
} from "lucide-react";

function Hero() {
  return (
    <section className="tb-home-hero relative isolate overflow-hidden bg-[#f3f7ff]">
      <div className="tb-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="tb-orb pointer-events-none absolute -right-28 -top-32 h-[430px] w-[430px] rounded-full bg-[#e2ebff]/80 blur-3xl" />
      <div className="tb-orb pointer-events-none absolute -bottom-48 left-[28%] h-[360px] w-[360px] rounded-full bg-[#e2ebff]/80 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-24 lg:pt-24">
        <div className="relative z-10 max-w-2xl">
          <div className="tb-rise inline-flex items-center gap-2 rounded-full border border-[#dce7ff] bg-white/85 px-4 py-2 text-[12px] font-bold text-[#244fd4] shadow-sm shadow-blue-900/[0.03]">
            <span className="tb-hero-badge-icon flex h-5 w-5 items-center justify-center rounded-full bg-[#e8efff]">
              <BriefcaseBusiness size={12} />
            </span>
            Engineering Challenge Marketplace
          </div>

          <h1 className="tb-rise tb-delay-1 mt-7 max-w-[660px] text-[2.8rem] font-extrabold leading-[1.04] tracking-[-0.065em] text-[#10152b] sm:text-6xl lg:text-[4.45rem]">
            Real engineering challenges, real
            <span className="tb-hero-gradient block bg-gradient-to-r from-[#315fea] via-[#4875f0] to-[#76a0ff] bg-clip-text text-transparent">
              opportunities.
            </span>
          </h1>

          <p className="tb-rise tb-delay-2 mt-6 max-w-[560px] text-[15px] leading-7 text-[#59617b] sm:text-[17px] sm:leading-8">
            Companies post real-world engineering tasks. Developers solve them,
            get noticed, and build a verifiable track record.
          </p>

          <div className="tb-rise tb-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/tasks"
              className="tb-button inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#11162a] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-slate-950/10"
            >
              Explore Challenges
              <ArrowRight size={17} />
            </Link>
            <Link
              to="/register?role=poster"
              className="tb-button inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-[#d9d7e8] bg-white/90 px-6 py-3 text-sm font-extrabold text-[#20253d] hover:border-[#bfd1ff]"
            >
              Post a Challenge
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="tb-rise tb-delay-4 mt-10 grid max-w-[570px] grid-cols-3 gap-4 border-t border-[#e5eaf2] pt-6">
            <div>
              <div className="flex items-center gap-2 text-[#315fea]">
                <Code2 size={16} />
                <span className="text-[12px] font-extrabold uppercase tracking-wide">Build</span>
              </div>
              <p className="mt-1.5 text-xs leading-5 text-[#737a91]">Solve real problems</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[#0d946b]">
                <Users size={16} />
                <span className="text-[12px] font-extrabold uppercase tracking-wide">Connect</span>
              </div>
              <p className="mt-1.5 text-xs leading-5 text-[#737a91]">Meet great teams</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[#3d70db]">
                <BadgeCheck size={16} />
                <span className="text-[12px] font-extrabold uppercase tracking-wide">Grow</span>
              </div>
              <p className="mt-1.5 text-xs leading-5 text-[#737a91]">Show your skills</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[590px] py-8 sm:py-10 lg:py-2">
          <div className="tb-hero-orbit pointer-events-none absolute right-[3%] top-[15%] z-0 hidden h-[330px] w-[330px] rounded-full border border-[#b6c9ff]/50 lg:block" aria-hidden="true" />
          <div className="tb-orb pointer-events-none absolute -right-5 top-1/2 h-[390px] w-[390px] -translate-y-1/2 rounded-full bg-gradient-to-br from-[#e2ebff] via-[#e8efff] to-[#f4f7fd] blur-[1px] sm:h-[470px] sm:w-[470px]" />
          <div className="tb-float-slow absolute right-2 top-1 z-0 hidden w-[78%] rotate-[3deg] rounded-[22px] border border-white/90 bg-white/80 p-5 shadow-xl shadow-blue-900/[0.07] sm:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff4ff] text-[#315fea]">
                <Layers3 size={19} />
              </div>
              <div className="min-w-0">
                <div className="h-2.5 w-32 rounded-full bg-[#e8e5f4]" />
                <div className="mt-2 h-2 w-20 rounded-full bg-[#eff4ff]" />
              </div>
            </div>
            <div className="mt-5 h-2 w-full rounded-full bg-[#eff4ff]" />
            <div className="mt-2 h-2 w-4/5 rounded-full bg-[#eff4ff]" />
          </div>

          <div className="tb-float tb-home-preview relative z-10 mx-auto w-[94%] rounded-[26px] border border-white/95 bg-white p-5 shadow-[0_28px_80px_rgba(68,48,158,0.17)] sm:w-[82%] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#8a8fa4]">
                Opportunity preview
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f8f1] px-3 py-1.5 text-[11px] font-bold text-[#087a58]">
                <span className="tb-hero-live-dot h-1.5 w-1.5 rounded-full bg-[#0e946b]" />
                Open
              </span>
            </div>

            <div className="mt-6 flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#eff5ff] to-[#e4edff] text-[#315fea]">
                <Code2 size={27} />
              </div>
              <div className="min-w-0">
                <p className="text-[17px] font-extrabold leading-6 tracking-[-0.035em] text-[#141a31] sm:text-[19px]">
                  Build something that matters.
                </p>
                <p className="mt-1 text-sm text-[#737b94]">
                  A skills-first way to stand out.
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-6 text-[#737b94]">
              Turn practical engineering work into proof of what you can do.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#eff4ff] px-3 py-1.5 text-[11px] font-bold text-[#315fea]">Full Stack</span>
              <span className="rounded-full bg-[#f2f4fa] px-3 py-1.5 text-[11px] font-bold text-[#59617b]">Real-world work</span>
              <span className="rounded-full bg-[#e8f8f1] px-3 py-1.5 text-[11px] font-bold text-[#087a58]">Skills first</span>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#eff0f6] pt-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#66708a]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e2ebff] text-[#315fea]">
                  <Users size={13} />
                </span>
                Built for developers and teams
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eff4ff] text-[#315fea]">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </div>

          <div className="tb-float-slow relative z-20 -mt-2 ml-auto mr-2 flex w-[70%] items-center gap-3 rounded-2xl border border-white bg-white/95 p-4 shadow-xl shadow-blue-900/[0.09] sm:-mt-5 sm:mr-0 sm:w-[66%]">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eff9f5] text-[#0d946b]">
              <BadgeCheck size={20} />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#242a43]">Progress you can show</p>
              <p className="mt-1 text-[11px] text-[#838aa0]">Applications, decisions and updates</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
