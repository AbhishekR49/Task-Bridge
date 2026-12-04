import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Code2,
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
    href: "/register",
    Icon: Building2,
  },
];

function WhoItsFor() {
  return (
    <section id="audiences" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.19em] text-[#4058d6]">
            One platform, two perspectives
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#191d27] sm:text-4xl">
            Built for the people who build — and the people who need them.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#6d717a]">
            Good work creates a better way to connect. TaskBridge gives each
            side the tools to take the next step with clarity.
          </p>
        </div>

        <div className="mt-14 grid border-y border-[#e8e6e0] md:grid-cols-2">
          {audiences.map(({ index, label, title, description, benefits, action, href, Icon }, position) => (
            <article
              key={index}
              className={`py-9 sm:py-11 ${position === 0 ? "md:pr-12 md:border-r md:border-[#e8e6e0]" : "md:pl-12"} ${position === 1 ? "border-t border-[#e8e6e0] md:border-t-0" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#96999f]">{index}</span>
                <span className="text-[10px] font-bold tracking-[0.18em] text-[#858992]">
                  {label}
                </span>
              </div>

              <div className="mt-8 flex h-10 w-10 items-center justify-center rounded-lg bg-[#f1f2f8] text-[#4058d6]">
                <Icon size={19} />
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.035em] text-[#20242e] sm:text-[1.8rem]">
                {title}
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#6d717a]">
                {description}
              </p>

              <ul className="mt-7 space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-[#444954]">
                    <Check size={15} className="mt-0.5 shrink-0 text-[#248269]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={href}
                className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-[#4058d6] transition-colors hover:text-[#3047bd]"
              >
                {action}
                <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 text-xs text-[#858992]">
          <span>Real tasks. Transparent decisions. Meaningful connections.</span>
          <Link to="/tasks" className="inline-flex items-center gap-1.5 font-semibold text-[#535a68] hover:text-[#4058d6]">
            See available challenges <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WhoItsFor;
