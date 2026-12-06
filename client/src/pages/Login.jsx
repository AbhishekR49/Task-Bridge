import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bridge,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "../lib/icons";
import { useAuth } from "../context/authContext";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const logoutNotice = location.state?.logoutNotice;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    const email = formData.email.trim();
    if (!email || !formData.password) {
      setFormError("Enter both your email address and password to continue.");
      return;
    }

    try {
      setIsLoading(true);
      await login({ email, password: formData.password });

      const from = location.state?.from;
      const requestedPath =
        typeof from === "string"
          ? from
          : from?.pathname
            ? from.pathname + (from.search || "") + (from.hash || "")
            : "/tasks";

      const destination =
        requestedPath === "/login" || requestedPath === "/register"
          ? "/tasks"
          : requestedPath;

      navigate(destination, { replace: true });
    } catch (error) {
      setFormError(
        error.response?.data?.message ||
          "We couldn't sign you in. Check your details and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative isolate flex min-h-[calc(100vh-72px)] items-center justify-center overflow-hidden bg-page px-4 py-8 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="tb-auth-orb tb-auth-orb-one absolute -left-28 top-10 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
        <div className="tb-auth-orb tb-auth-orb-two absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="tb-auth-grid absolute inset-0 opacity-40" />
      </div>

      <section className="tb-auth-card relative grid w-full max-w-6xl overflow-hidden rounded-[30px] border border-[#e1e9f8] bg-white shadow-[0_28px_90px_rgba(18,26,45,0.13)] lg:min-h-[650px] lg:grid-cols-[0.98fr_1.02fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-ink p-9 text-white lg:flex xl:p-12">
          <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-blue-300/10" />
          <div className="tb-auth-orb tb-auth-orb-one pointer-events-none absolute -right-16 top-20 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
          <div className="tb-auth-orb tb-auth-orb-two pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
          <div className="tb-auth-grid pointer-events-none absolute inset-0 opacity-20" />

          <Link to="/" className="relative z-10 inline-flex w-fit items-center gap-3" aria-label="TaskBridge home">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4775ff] to-[#244fd4] text-white shadow-lg shadow-blue-500/25">
              <Bridge size={25} weight="regular" />
            </span>
            <span className="text-xl font-extrabold tracking-[-0.045em] text-white">
              TaskBridge
            </span>
          </Link>

          <div className="relative z-10 my-12 max-w-lg">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-blue-200">
              <Code2 size={15} />
              ENGINEERING TALENT MARKETPLACE
            </span>

            <h1 className="mt-7 font-display text-4xl font-extrabold leading-[1.13] tracking-[-0.045em] text-white xl:text-[46px]">
              Your next big
              <span className="mt-1 block bg-gradient-to-r from-[#8eafff] to-[#c3d3ff] bg-clip-text text-transparent">
                opportunity starts here.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-7 text-slate-300">
              Pick up where you left off. Keep building, solving real-world
              challenges, and turning your skills into meaningful work.
            </p>

            <div className="mt-9 space-y-4">
              {[
                "Discover challenges that build real experience",
                "Show companies what you can actually do",
                "Track applications and opportunities in one place",
              ].map((item) => (
                <div key={item} className="tb-auth-check flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-300/10 text-emerald-300">
                    <CheckCircle2 size={16} weight="fill" />
                  </span>
                  <span className="text-sm font-medium text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
            <p className="text-xs text-slate-400">
              Build with purpose. Grow through experience.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200">
              <Sparkles size={14} />
              Make your work count
            </span>
          </div>
        </aside>

        <div className="relative flex items-center px-6 py-9 sm:px-10 lg:px-12 xl:px-16">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <Link to="/" className="inline-flex items-center gap-2.5" aria-label="TaskBridge home">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4775ff] to-[#244fd4] text-white shadow-md shadow-blue-500/20">
                  <Bridge size={22} />
                </span>
                <span className="text-xl font-extrabold tracking-tight text-heading">TaskBridge</span>
              </Link>
            </div>

            <div className="tb-rise">
              <span className="inline-flex items-center gap-2 rounded-full bg-soft-blue px-3 py-1.5 text-[11px] font-extrabold tracking-[0.14em] text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                WELCOME BACK
              </span>

              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-[-0.045em] text-heading sm:text-[34px]">
                Sign in to your account
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Your next challenge is waiting. Enter your details to continue.
              </p>
            </div>

            {logoutNotice && (
              <div role="status" className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/80 px-4 py-3 text-sm leading-6 text-blue-800">
                {logoutNotice}
              </div>
            )}

            {formError && (
              <div role="alert" className="tb-auth-message mt-6 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 px-4 py-3.5 text-sm leading-6 text-red-700">
                <ShieldCheck size={18} className="mt-0.5 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="tb-stagger mt-8 space-y-5">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-bold text-heading">
                  Email address
                </label>
                <div className="tb-auth-input relative">
                  <Mail size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck="false"
                    className="tb-control w-full rounded-2xl border border-[#e2e9f5] bg-[#f9fbff] py-3.5 pl-11 pr-4 text-sm text-heading outline-none placeholder:text-[#a0a9ba] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-bold text-heading">
                  Password
                </label>
                <div className="tb-auth-input relative">
                  <LockKeyhole size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                    className="tb-control w-full rounded-2xl border border-[#e2e9f5] bg-[#f9fbff] py-3.5 pl-11 pr-12 text-sm text-heading outline-none placeholder:text-[#a0a9ba] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="tb-icon-action absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-muted hover:bg-soft-blue hover:text-brand"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="tb-button group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-brand px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <LoaderCircle size={19} className="animate-spin" />
                    Signing you in...
                  </>
                ) : (
                  <>
                    Continue to TaskBridge
                    <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 border-t border-[#edf0f6] pt-6">
              <p className="text-center text-sm text-muted">
                New to TaskBridge?{" "}
                <Link to="/register" className="font-extrabold text-brand transition-colors hover:text-brand-hover">
                  Create an account
                </Link>
              </p>
              <p className="mt-5 flex items-center justify-center gap-2 text-center text-[11px] leading-5 text-muted">
                <ShieldCheck size={14} className="shrink-0 text-emerald-600" />
                Your account is protected by secure authentication.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
