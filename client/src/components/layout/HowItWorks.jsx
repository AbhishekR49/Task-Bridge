import { Building2, CheckCircle2, Code2, FileText, Search, Bell } from "../../lib/icons";

const developerSteps = [
  {
    number: "01",
    title: "Discover a challenge",
    description: "Browse open engineering challenges and filter by category, difficulty, skills, and reward.",
    Icon: Search,
  },
  {
    number: "02",
    title: "Apply with your work",
    description: "Choose a challenge that fits your skills and submit your application with your resume.",
    Icon: FileText,
  },
  {
    number: "03",
    title: "Track every update",
    description: "Follow your applications, see decisions, and keep up with notifications from the team.",
    Icon: Bell,
  },
];

const companySteps = [
  {
    number: "01",
    title: "Publish a clear brief",
    description: "Create an engineering challenge with the requirements, skills, difficulty, reward, and deadline.",
    Icon: FileText,
  },
  {
    number: "02",
    title: "Review applicants",
    description: "See incoming applications and securely review candidate details and submitted resumes.",
    Icon: Search,
  },
  {
    number: "03",
    title: "Make the next move",
    description: "Update application decisions and manage your challenges from the company workspace.",
    Icon: CheckCircle2,
  },
];

function StepList({ title, subtitle, steps, tone = "blue" }) {
  const accent = tone === "green"
    ? "bg-[#e8f8f1] text-[#0d946b]"
    : "bg-[#eff4ff] text-[#315fea]";

  return (
    <div className="rounded-[26px] border border-[#e8e9f2] bg-white p-6 shadow-[0_8px_32px_rgba(33,34,70,0.035)] sm:p-8">
      <div className="flex items-start gap-4 border-b border-[#eff0f6] pb-6">
        <span className={"flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl " + accent}>
          {tone === "green" ? <Building2 size={22} /> : <Code2 size={22} />}
        </span>
        <div>
          <h3 className="text-xl font-extrabold tracking-[-0.04em] text-[#171c34]">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-[#788099]">{subtitle}</p>
        </div>
      </div>

      <ol className="mt-6 space-y-6">
        {steps.map(({ number, title: stepTitle, description, Icon }) => (
          <li key={number} className="flex gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f5f6fa] text-[11px] font-extrabold text-[#68718a]">
              {number}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Icon size={16} className={tone === "green" ? "text-[#0d946b]" : "text-[#315fea]"} />
                <h4 className="text-sm font-extrabold text-[#252a43]">{stepTitle}</h4>
              </div>
              <p className="mt-1.5 text-sm leading-6 text-[#788099]">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-[#f8f8fd] px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="tb-scroll-reveal mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dce7ff] bg-white px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#315fea]">
            <CheckCircle2 size={13} /> A simple, transparent workflow
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-[#11162a] sm:text-[42px]">
            From a real challenge to meaningful work.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#717991] sm:text-base">
            Developers and companies each get a clear path, with applications and decisions managed in one place.
          </p>
        </div>

        <div className="tb-stagger tb-scroll-reveal mt-12 grid gap-5 lg:grid-cols-2">
          <StepList
            title="For developers"
            subtitle="Find work that lets your skills speak."
            steps={developerSteps}
          />
          <StepList
            title="For companies"
            subtitle="Meet talent through practical engineering work."
            steps={companySteps}
            tone="green"
          />
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
