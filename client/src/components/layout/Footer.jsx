import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Github,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#101b33] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 border-b border-white/10 py-12 sm:py-14 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#101b33]">
                <BriefcaseBusiness size={19} />
              </span>
              <span className="text-xl font-extrabold tracking-tight">
                Task<span className="text-teal-300">Bridge</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-7 text-slate-400">
              Connecting engineering talent with real-world challenges. Build
              skills, demonstrate your potential and discover meaningful
              opportunities.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-300">
              Explore
            </h3>
            <ul className="mt-5 space-y-3.5">
              <li>
                <Link to="/tasks" className="text-sm text-slate-400 transition hover:text-white">
                  Challenges
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-sm text-slate-400 transition hover:text-white">
                  Create an account
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-sm text-slate-400 transition hover:text-white">
                  Log in
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-300">
              Project
            </h3>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a
                  href="https://github.com/AbhishekR49/Task-Bridge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                >
                  <Github size={15} /> GitHub <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                  <Code2 size={15} /> Built around practical work
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} TaskBridge. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Built with purpose. Driven by talent.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
