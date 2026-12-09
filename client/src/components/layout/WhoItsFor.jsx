import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Code2,
  Sparkles,
} from "lucide-react";

const audiences = [
  {
    index: "01",
    label: "FOR DEVELOPERS",
    title: "Make your abilities visible.",
    description:
      "Find practical challenges, apply with confidence and build a track record that shows more than a list of technologies.",
    benefits: [
      "Explore challenges by category and difficulty",
      "Save opportunities and track applications",
      "See decisions and updates in one place",
    ],
    action: "Find a challenge",
    href: "/tasks",
    Icon: Code2,
    tint: "from-[#f3f7ff] to-[#fbfcff]",
  },
  {
    index: "02",
    label: "FOR COMPANIES",
    title: "Discover people through their work.",
    description:
      "Publish a focused engineering task, review interested applicants and make informed decisions from one workspace.",
    benefits: [
      "Create structured challenges with clear requirements",
      "Review applicant details and submitted resumes",
      "Manage application decisions and notifications",
    ],
    action: "Create a company account",
    href: "/register?role=poster",
    Icon: Building2,
    tint: "from-[#effaf6] to-[#fbfefd]",
  },
];

function WhoItsFor() {
  return (
    <section id="how-it-works" className="bg-[#f8f8fd] py-20 sm:py-24">
      <div id="audiences" className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="tb-scroll-reveal mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dce7ff] bg-white px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#315fea]">
            <Sparkles size={13} /> One platform, two perspectives
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-[#11162a] sm:text-[42px]">
            Built for the people who build — and the people who need them.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#717991] sm:text-base">
            Good work creates a better way to connect. TaskBridge gives each side the tools to take the next step with clarity.
          </p>
        </div>

        <div className="tb-stagger tb-scroll-reveal tb-scroll-reveal-delay-1 mt-12 grid gap-5 md:grid-cols-2">
          {audiences.map(({ index, label, title, description, benefits, action, href, Icon, tint }, position) => (
            <article
              key={index}
              id={position === 1 ? "for-companies" : undefined}
              className={`tb-card-hover scroll-mt-24 rounded-[26px] border border-[#e8e8f2] bg-gradient-to-br ${tint} p-6 sm:p-9`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#9298aa]">{index}</span>
                <span className="text-[10px] font-extrabold tracking-[0.17em] text-[#858ba1]">{label}</span>
              </div>

              <div className={`tb-icon-hover mt-8 flex h-14 w-14 items-center justify-center rounded-2xl ${position === 0 ? "bg-white text-[#315fea]" : "bg-white text-[#0d946b]"} shadow-sm`}>
                <Icon size={23} />
              </div>

              <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.045em] text-[#171c34] sm:text-[29px]">
                {title}
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#717991]">
                {description}
              </p>

              <ul className="mt-7 space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm font-medium text-[#454d67]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#0d946b]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={href}
                className="tb-button mt-8 inline-flex items-center gap-2 rounded-xl bg-[#11162a] px-5 py-3 text-sm font-extrabold text-white"
              >
                {action} <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#8a90a4]">
          <span>Real tasks. Transparent decisions. Meaningful connections.</span>
          <Link to="/tasks" className="inline-flex items-center gap-1.5 text-[#315fea] transition hover:gap-2.5">
            See available challenges <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WhoItsFor;
