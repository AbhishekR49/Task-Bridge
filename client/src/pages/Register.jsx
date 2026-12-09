import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Bridge,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "../lib/icons";
import { registerUser } from "../services/authService";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "applicant",
};

function Register() {
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get("role") === "poster" ? "poster" : "applicant";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState(() => ({ ...initialForm, role: defaultRole }));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setFormError("");
    setSuccessMessage("");
  };

  const handleRoleChange = (role) => {
    setFormData((current) => ({ ...current, role }));
    setFormError("");
  };

  const validateForm = () => {
    const nextErrors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();

    if (!name) nextErrors.name = "Enter your full name.";
    if (!email) {
      nextErrors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (formData.password.length < 8) {
      nextErrors.password = "Use at least 8 characters for your password.";
    }
    if (formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = "Your passwords do not match.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setSuccessMessage("");

    if (!validateForm()) return;

    try {
      setIsLoading(true);
      const response = await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: formData.role,
      });

      setSuccessMessage(
        response.message || "Your TaskBridge account has been created."
      );
      setFormData({ ...initialForm, role: defaultRole });
      setErrors({});
    } catch (error) {
      const response = error.response?.data;

      if (Array.isArray(response?.errors)) {
        const backendErrors = {};
        response.errors.forEach((item) => {
          if (item.field) backendErrors[item.field] = item.message;
        });
        setErrors(backendErrors);
      } else {
        setFormError(
          response?.message ||
            "We couldn't create your account. Please try again."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isApplicant = formData.role === "applicant";

  return (
    <main className="relative isolate flex min-h-[calc(100vh-72px)] items-center justify-center overflow-hidden bg-page px-4 py-8 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="tb-auth-orb tb-auth-orb-one absolute -left-28 top-10 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
        <div className="tb-auth-orb tb-auth-orb-two absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="tb-auth-grid absolute inset-0 opacity-40" />
      </div>

      <section className="tb-auth-card relative grid w-full max-w-6xl overflow-hidden rounded-[30px] border border-[#e1e9f8] bg-white shadow-[0_28px_90px_rgba(18,26,45,0.13)] lg:min-h-[720px] lg:grid-cols-[0.98fr_1.02fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-ink p-9 text-white lg:flex xl:p-12">
          <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-blue-300/10" />
          <div className="tb-auth-orb tb-auth-orb-one pointer-events-none absolute -right-16 top-20 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
          <div className="tb-auth-orb tb-auth-orb-two pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
          <div className="tb-auth-grid pointer-events-none absolute inset-0 opacity-20" />

          <Link to="/" className="relative z-10 inline-flex w-fit items-center gap-3" aria-label="TaskBridge home">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4775ff] to-[#244fd4] text-white shadow-lg shadow-blue-500/25">
              <Bridge size={25} />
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
              Build something
              <span className="mt-1 block bg-gradient-to-r from-[#8eafff] to-[#c3d3ff] bg-clip-text text-transparent">
                worth discovering.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-7 text-slate-300">
              Find real engineering challenges, connect with ambitious teams,
              and turn your skills into opportunities that move you forward.
            </p>

            <div className="mt-9 space-y-4">
              {[
                "Build a portfolio through practical challenges",
                "Connect with developers and hiring teams",
                "Make your skills visible through real work",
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
              Start building
            </span>
          </div>
        </aside>

        <div className="relative flex items-center px-6 py-8 sm:px-10 lg:px-12 xl:px-16">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-7 lg:hidden">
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
                JOIN TASKBRIDGE
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.045em] text-heading sm:text-[34px]">
                Create your account
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Choose how you want to use TaskBridge and get started.
              </p>
            </div>

            {successMessage ? (
              <div className="tb-auth-success mt-8 rounded-[24px] border border-emerald-100 bg-emerald-50/70 p-6 text-center sm:p-7">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm">
                  <CheckCircle2 size={30} weight="fill" />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold text-heading">
                  You're all set!
                </h3>
                <p className="mt-2 text-sm leading-6 text-emerald-800">
                  {successMessage}
                </p>
                <Link
                  to="/login"
                  className="tb-button mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/15 hover:bg-brand-hover"
                >
                  Continue to login
                  <ArrowRight size={17} />
                </Link>
                <button
                  type="button"
                  onClick={() => setSuccessMessage("")}
                  className="mt-4 text-xs font-bold text-muted transition-colors hover:text-brand"
                >
                  Create another account
                </button>
              </div>
            ) : (
              <>
                {formError && (
                  <div role="alert" className="tb-auth-message mt-6 rounded-2xl border border-red-100 bg-red-50 px-4 py-3.5 text-sm leading-6 text-red-700">
                    {formError}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="tb-stagger mt-7 space-y-4">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-bold text-heading">
                      Full name
                    </label>
                    <div className="tb-auth-input relative">
                      <UserRound size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        maxLength={80}
                        aria-invalid={Boolean(errors.name)}
                        className="tb-control w-full rounded-2xl border border-[#e2e9f5] bg-[#f9fbff] py-3 pl-11 pr-4 text-sm text-heading outline-none placeholder:text-[#a0a9ba] focus:bg-white"
                      />
                    </div>
                    {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
                  </div>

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
                        aria-invalid={Boolean(errors.email)}
                        className="tb-control w-full rounded-2xl border border-[#e2e9f5] bg-[#f9fbff] py-3 pl-11 pr-4 text-sm text-heading outline-none placeholder:text-[#a0a9ba] focus:bg-white"
                      />
                    </div>
                    {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
                  </div>

                  <fieldset>
                    <legend className="mb-2 block text-sm font-bold text-heading">
                      I want to join as
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleRoleChange("applicant")}
                        aria-pressed={isApplicant}
                        className={isApplicant
                          ? "tb-role-choice tb-role-choice-active rounded-2xl border border-brand bg-soft-blue p-3.5 text-left text-brand"
                          : "tb-role-choice rounded-2xl border border-[#e2e9f5] bg-white p-3.5 text-left text-body hover:border-blue-200 hover:bg-[#f9fbff]"}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <Code2 size={20} />
                          <span className={isApplicant ? "h-2.5 w-2.5 rounded-full bg-brand ring-4 ring-blue-100" : "h-2.5 w-2.5 rounded-full border border-[#cbd3e1]"} />
                        </span>
                        <span className="mt-3 block text-sm font-extrabold">Developer</span>
                        <span className="mt-1 block text-[11px] leading-4 opacity-75">Find and apply to challenges</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRoleChange("poster")}
                        aria-pressed={!isApplicant}
                        className={!isApplicant
                          ? "tb-role-choice tb-role-choice-active rounded-2xl border border-brand bg-soft-blue p-3.5 text-left text-brand"
                          : "tb-role-choice rounded-2xl border border-[#e2e9f5] bg-white p-3.5 text-left text-body hover:border-blue-200 hover:bg-[#f9fbff]"}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <BriefcaseBusiness size={20} />
                          <span className={!isApplicant ? "h-2.5 w-2.5 rounded-full bg-brand ring-4 ring-blue-100" : "h-2.5 w-2.5 rounded-full border border-[#cbd3e1]"} />
                        </span>
                        <span className="mt-3 block text-sm font-extrabold">Company</span>
                        <span className="mt-1 block text-[11px] leading-4 opacity-75">Post challenges and meet talent</span>
                      </button>
                    </div>
                  </fieldset>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="password" className="mb-2 block text-sm font-bold text-heading">
                        Password
                      </label>
                      <div className="tb-auth-input relative">
                        <LockKeyhole size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                        <input
                          id="password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="At least 8 characters"
                          value={formData.password}
                          onChange={handleChange}
                          required
                          minLength={8}
                          autoComplete="new-password"
                          aria-invalid={Boolean(errors.password)}
                          className="tb-control w-full rounded-2xl border border-[#e2e9f5] bg-[#f9fbff] py-3 pl-10 pr-11 text-sm text-heading outline-none placeholder:text-[#a0a9ba] focus:bg-white"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((visible) => !visible)}
                          className="tb-icon-action absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:bg-soft-blue hover:text-brand"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          aria-pressed={showPassword}
                        >
                          {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                      </div>
                      {errors.password && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.password}</p>}
                    </div>

                    <div>
                      <label htmlFor="confirmPassword" className="mb-2 block text-sm font-bold text-heading">
                        Confirm password
                      </label>
                      <div className="tb-auth-input relative">
                        <LockKeyhole size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Re-enter password"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          required
                          autoComplete="new-password"
                          aria-invalid={Boolean(errors.confirmPassword)}
                          className="tb-control w-full rounded-2xl border border-[#e2e9f5] bg-[#f9fbff] py-3 pl-10 pr-11 text-sm text-heading outline-none placeholder:text-[#a0a9ba] focus:bg-white"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword((visible) => !visible)}
                          className="tb-icon-action absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:bg-soft-blue hover:text-brand"
                          aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                          aria-pressed={showConfirmPassword}
                        >
                          {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                      </div>
                      {errors.confirmPassword && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.confirmPassword}</p>}
                    </div>
                  </div>

                  <p className="flex items-center gap-2 text-[11px] leading-5 text-muted">
                    <ShieldCheck size={14} className="shrink-0 text-emerald-600" />
                    Use at least 8 characters. You can change your password visibility at any time.
                  </p>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="tb-button group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-brand px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isLoading ? (
                      <>
                        <LoaderCircle size={19} className="animate-spin" />
                        Creating your account...
                      </>
                    ) : (
                      <>
                        Create your TaskBridge account
                        <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-7 border-t border-[#edf0f6] pt-5">
                  <p className="text-center text-sm text-muted">
                    Already have an account?{" "}
                    <Link to="/login" className="font-extrabold text-brand transition-colors hover:text-brand-hover">
                      Sign in
                    </Link>
                  </p>
                  <p className="mt-4 text-center text-[11px] leading-5 text-muted">
                    By creating an account, you agree to use TaskBridge responsibly and professionally.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Register;
