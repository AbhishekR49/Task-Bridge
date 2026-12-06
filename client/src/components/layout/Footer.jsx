import { Link } from "react-router-dom";
import { ArrowUpRight, Bridge, Code2 } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-[#e9e9f2] bg-white text-[#343a52]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="tb-scroll-reveal grid gap-10 py-10 sm:py-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#315fea] to-[#244fd4] text-white shadow-sm">
                <Bridge size={18} weight="regular" />
              </span>
              <span className="text-lg font-extrabold tracking-[-0.05em] text-[#11162a]">TaskBridge</span>
            </Link>
            <p className="mt-4 text-sm leading-7 text-[#737b93]">
              A skills-first marketplace connecting developers with companies through practical engineering challenges.
            </p>
          </div>

          <div>
            <h3 className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#9298aa]">Explore</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/tasks" className="text-sm font-semibold text-[#59617b] transition-colors hover:text-[#315fea]">Challenges</Link></li>
              <li><Link to="/register" className="text-sm font-semibold text-[#59617b] transition-colors hover:text-[#315fea]">Create an account</Link></li>
              <li><Link to="/login" className="text-sm font-semibold text-[#59617b] transition-colors hover:text-[#315fea]">Log in</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#9298aa]">Project</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="https://github.com/AbhishekR49/Task-Bridge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#59617b] transition-colors hover:text-[#315fea]"
                >
                  <Code2 size={15} /> GitHub <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="tb-scroll-reveal tb-scroll-reveal-delay-1 flex flex-col gap-2 border-t border-[#ececf4] py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#9298aa]">© {new Date().getFullYear()} TaskBridge. All rights reserved.</p>
          <p className="text-xs font-medium text-[#9298aa]">Built with purpose. Driven by talent.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
