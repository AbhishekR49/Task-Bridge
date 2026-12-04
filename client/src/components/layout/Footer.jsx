import { Link } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, Code2 } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-[#e8e6e0] bg-[#f7f6f2] text-[#343945]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 py-10 sm:py-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#191d27] text-white">
                <BriefcaseBusiness size={16} />
              </span>
              <span className="text-lg font-bold tracking-[-0.035em] text-[#191d27]">
                TaskBridge
              </span>
            </Link>
            <p className="mt-4 text-sm leading-7 text-[#747882]">
              A skills-first marketplace connecting developers with companies
              through practical engineering challenges.
            </p>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#858992]">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link to="/tasks" className="text-sm text-[#555b66] transition-colors hover:text-[#4058d6]">
                  Challenges
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-sm text-[#555b66] transition-colors hover:text-[#4058d6]">
                  Create an account
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-sm text-[#555b66] transition-colors hover:text-[#4058d6]">
                  Log in
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#858992]">
              Project
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="https://github.com/AbhishekR49/Task-Bridge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#555b66] transition-colors hover:text-[#4058d6]"
                >
                  <Code2 size={15} /> GitHub <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[#e8e6e0] py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#90939a]">
            © {new Date().getFullYear()} TaskBridge. All rights reserved.
          </p>
          <p className="text-xs text-[#90939a]">
            Built with purpose. Driven by talent.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
