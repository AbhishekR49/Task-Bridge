
import { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Code2,
  FileText,
  IndianRupee,
  Layers3,
  LoaderCircle,
  Sparkles,
  ShieldCheck,
} from "../lib/icons";

import { createTask, updateTask, getTaskById } from "../services/authService";
import { TASK_CATEGORIES, TASK_DIFFICULTIES, MAX_TASK_SKILLS } from "../constants/taskOptions";
import DashboardLayout from "../components/layout/DashboardLayout";
import Reveal from "../components/ui/Reveal";

const initialFormData = {
  title: "",
  description: "",
  paymentAmount: "",
  category: "Web Development",
  difficulty: "Intermediate",
  requiredSkills: "",
  deadline: "",
};

const toDateInputValue = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

function CreateTask() {
  const navigate = useNavigate();
  const { id: taskId } = useParams();
  const isEditing = Boolean(taskId);

  const [formData, setFormData] = useState(initialFormData);
  const [isLoadingTask, setIsLoadingTask] = useState(isEditing);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!taskId) return undefined;

    let isMounted = true;
    const timeoutId = window.setTimeout(async () => {
      try {
        const response = await getTaskById(taskId);
        if (!isMounted) return;

        const task = response.task;
        setFormData({
          title: task.title || "",
          description: task.description || "",
          paymentAmount: String(task.paymentAmount ?? ""),
          category: task.category || "Web Development",
          difficulty: task.difficulty || "Intermediate",
          requiredSkills: (task.requiredSkills || []).join(", "),
          deadline: task.deadline && !response.isDeadlinePassed
            ? toDateInputValue(new Date(task.deadline))
            : "",
        });
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError.response?.data?.message ||
              "Unable to load this task for editing."
          );
        }
      } finally {
        if (isMounted) setIsLoadingTask(false);
      }
    }, 0);

    return () => {
      isMounted = false;
      window.clearTimeout(timeoutId);
    };
  }, [taskId]);

  const descriptionLength = formData.description.trim().length;
  const minimumDeadline = new Date();
  minimumDeadline.setDate(minimumDeadline.getDate() + 1);
  const minimumDeadlineValue = toDateInputValue(minimumDeadline);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const title = formData.title.trim();
    const description = formData.description.trim();
    const paymentAmount = Number(formData.paymentAmount);
    const requiredSkills = [
      ...new Set(
        formData.requiredSkills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
          .map((skill) => skill.slice(0, 30))
      ),
    ];

    // Frontend validation matching the backend Zod schema
    if (title.length < 5 || title.length > 120) {
      setError("Title must contain between 5 and 120 characters.");
      return;
    }

    if (description.length < 200 || description.length > 5000) {
      setError("Description must contain between 200 and 5000 characters.");
      return;
    }

    if (!formData.paymentAmount || !Number.isFinite(paymentAmount) || paymentAmount <= 0) {
      setError("Please enter a valid positive payment amount.");
      return;
    }

    if (requiredSkills.length > MAX_TASK_SKILLS) {
      setError(`Add no more than ${MAX_TASK_SKILLS} required skills.`);
      return;
    }

    if (formData.requiredSkills.split(",").some((skill) => skill.trim().length > 30)) {
      setError("Each required skill must be 30 characters or fewer.");
      return;
    }

    let deadline;
    if (formData.deadline) {
      deadline = new Date(`${formData.deadline}T23:59:59`);
      if (Number.isNaN(deadline.getTime()) || formData.deadline < minimumDeadlineValue) {
        setError("Choose a deadline at least one day in the future.");
        return;
      }
    }

    try {
      setIsSubmitting(true);

      const taskData = {
        title,
        description,
        paymentAmount,
        currency: "INR",
        category: formData.category,
        difficulty: formData.difficulty,
        requiredSkills,
        ...(isEditing
          ? { deadline: deadline || null }
          : deadline
            ? { deadline }
            : {}),
      };

      if (isEditing) {
        await updateTask(taskId, taskData);
        navigate("/my-tasks", { replace: true });
      } else {
        await createTask(taskData);
        navigate("/poster/dashboard", { replace: true });
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to create the task. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingTask) {
    return (
      <DashboardLayout variant="poster" activeItem="My Challenges">
        <div className="mx-auto max-w-6xl py-6">
          <div className="animate-pulse rounded-[28px] border border-border bg-white p-7 shadow-sm">
            <div className="h-3 w-36 rounded-full bg-blue-100" />
            <div className="mt-4 h-9 w-64 rounded-xl bg-slate-100" />
            <div className="mt-3 h-4 w-80 max-w-full rounded-lg bg-slate-100" />
            <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
              <div className="h-[560px] rounded-2xl bg-slate-100" />
              <div className="h-[440px] rounded-2xl bg-slate-100" />
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const titleReady = formData.title.trim().length >= 5;
  const descriptionReady = descriptionLength >= 200;
  const rewardReady = Number(formData.paymentAmount) > 0;
  const skills = formData.requiredSkills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean)
    .slice(0, 6);

  return (
    <DashboardLayout variant="poster" activeItem="My Challenges">
      <div className="relative mx-auto max-w-6xl pb-10">
        <div className="pointer-events-none absolute -right-12 -top-12 hidden h-56 w-56 rounded-full bg-blue-200/30 blur-3xl lg:block" />

        <Reveal>
          <Link
            to={isEditing ? "/my-tasks" : "/poster/dashboard"}
            className="group inline-flex items-center gap-2 rounded-full border border-[#e5eaf2] bg-white px-4 py-2 text-xs font-bold text-[#68748b] shadow-sm transition-all hover:-translate-x-0.5 hover:border-blue-200 hover:text-brand"
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" />
            {isEditing ? "Back to My Challenges" : "Back to Dashboard"}
          </Link>

          <div className="tb-rise relative mt-7 overflow-hidden rounded-[28px] bg-ink px-6 py-7 text-white shadow-xl shadow-blue-950/10 sm:px-8 sm:py-9">
            <div className="pointer-events-none absolute -right-16 -top-32 h-80 w-80 rounded-full border border-blue-200/10" />
            <div className="pointer-events-none absolute -right-5 top-4 h-64 w-64 rounded-full bg-brand/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />

            <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/15 bg-blue-200/10 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.17em] text-blue-200">
                  <Sparkles size={14} />
                  {isEditing ? "CHALLENGE EDITOR" : "CHALLENGE BUILDER"}
                </span>

                <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-[-0.045em] text-white sm:text-4xl">
                  {isEditing ? "Refine your challenge" : "Bring your next challenge to life."}
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-[15px]">
                  {isEditing
                    ? "Make your brief clearer, update the reward, and keep the opportunity details accurate."
                    : "Create a clear brief, set the reward, and help the right developers discover your opportunity."}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 backdrop-blur-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-300/10 text-blue-200">
                  <BriefcaseBusiness size={20} />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-white">
                    {isEditing ? "Update challenge" : "New opportunity"}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    {isEditing ? "Changes save to your listing" : "Live preview as you type"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-7">
          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
            <form
              onSubmit={handleSubmit}
              className="overflow-hidden rounded-[26px] border border-[#e5eaf2] bg-white shadow-[0_16px_50px_rgba(18,26,45,0.055)]"
            >
              <div className="flex items-start gap-3.5 border-b border-[#edf0f6] px-5 py-5 sm:px-7">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-brand">
                  <FileText size={19} />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-base font-extrabold tracking-tight text-heading">
                    Challenge details
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Give applicants the context they need to decide whether this opportunity is right for them.
                  </p>
                </div>
              </div>

              <div className="space-y-7 p-5 sm:p-7">
                <section className="space-y-5">
                  <div>
                    <label htmlFor="title" className="mb-2 flex items-center justify-between gap-3 text-sm font-bold text-heading">
                      <span>Challenge title</span>
                      <span className="text-[10px] font-bold uppercase tracking-wide text-muted">Required</span>
                    </label>
                    <input
                      id="title"
                      name="title"
                      type="text"
                      value={formData.title}
                      onChange={handleChange}
                      minLength={5}
                      maxLength={120}
                      required
                      placeholder="e.g. Build a responsive analytics dashboard"
                      className="tb-control w-full rounded-2xl border border-border bg-[#fbfcff] px-4 py-3.5 text-sm text-heading outline-none transition placeholder:text-[#a0a9ba] focus:bg-white"
                    />
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <p className="text-[11px] text-muted">Use a clear title that explains the work.</p>
                      <span className={titleReady ? "text-[11px] font-bold text-emerald-600" : "text-[11px] font-semibold text-muted"}>
                        {formData.title.trim().length}/120
                      </span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="description" className="mb-2 flex items-center justify-between gap-3 text-sm font-bold text-heading">
                      <span>Challenge brief</span>
                      <span className="text-[10px] font-bold uppercase tracking-wide text-muted">Required</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      minLength={200}
                      maxLength={5000}
                      required
                      rows={8}
                      placeholder="Explain the problem, expected deliverables, technical requirements, and how success will be evaluated..."
                      className="tb-control w-full resize-y rounded-2xl border border-border bg-[#fbfcff] px-4 py-3.5 text-sm leading-7 text-heading outline-none transition placeholder:text-[#a0a9ba] focus:bg-white"
                    />
                    <div className="mt-2 flex flex-col justify-between gap-1.5 sm:flex-row sm:items-center">
                      <span className={descriptionReady ? "inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600" : "inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-600"}>
                        {descriptionReady && <CheckCircle2 size={13} />}
                        {descriptionReady ? "Minimum brief length reached" : (200 - descriptionLength) + " more characters to reach the minimum"}
                      </span>
                      <span className="text-[11px] font-semibold tabular-nums text-muted">
                        {descriptionLength.toLocaleString("en-IN")}/5,000
                      </span>
                    </div>
                  </div>
                </section>

                <section className="border-t border-[#edf0f6] pt-6">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f0f4ff] text-brand">
                      <Layers3 size={16} />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-heading">Classify your challenge</h3>
                      <p className="mt-0.5 text-[11px] text-muted">Help developers find work that matches their strengths.</p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="category" className="mb-2 block text-xs font-bold text-heading">
                        Category
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="tb-control w-full rounded-2xl border border-border bg-[#fbfcff] px-4 py-3.5 text-sm text-heading outline-none transition focus:bg-white"
                      >
                        {TASK_CATEGORIES.map((category) => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="difficulty" className="mb-2 block text-xs font-bold text-heading">
                        Difficulty level
                      </label>
                      <select
                        id="difficulty"
                        name="difficulty"
                        value={formData.difficulty}
                        onChange={handleChange}
                        className="tb-control w-full rounded-2xl border border-border bg-[#fbfcff] px-4 py-3.5 text-sm text-heading outline-none transition focus:bg-white"
                      >
                        {TASK_DIFFICULTIES.map((difficulty) => (
                          <option key={difficulty} value={difficulty}>{difficulty}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </section>

                <section className="border-t border-[#edf0f6] pt-6">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f0f4ff] text-brand">
                      <Code2 size={16} />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-heading">Skills and timing</h3>
                      <p className="mt-0.5 text-[11px] text-muted">Add useful skill signals and an optional application deadline.</p>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="requiredSkills" className="mb-2 block text-xs font-bold text-heading">
                      Required skills <span className="font-medium text-muted">(optional)</span>
                    </label>
                    <input
                      id="requiredSkills"
                      name="requiredSkills"
                      type="text"
                      value={formData.requiredSkills}
                      onChange={handleChange}
                      maxLength={MAX_TASK_SKILLS * 31}
                      placeholder="React, Node.js, MongoDB, REST APIs"
                      className="tb-control w-full rounded-2xl border border-border bg-[#fbfcff] px-4 py-3.5 text-sm text-heading outline-none transition placeholder:text-[#a0a9ba] focus:bg-white"
                    />
                    <p className="mt-2 text-[11px] leading-5 text-muted">
                      Separate skills with commas. Up to {MAX_TASK_SKILLS} skills, with 30 characters per skill.
                    </p>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="deadline" className="mb-2 block text-xs font-bold text-heading">
                      Application deadline <span className="font-medium text-muted">(optional)</span>
                    </label>
                    <div className="relative sm:max-w-xs">
                      <CalendarDays size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                      <input
                        id="deadline"
                        name="deadline"
                        type="date"
                        min={minimumDeadlineValue}
                        value={formData.deadline}
                        onChange={handleChange}
                        className="tb-control w-full rounded-2xl border border-border bg-[#fbfcff] py-3.5 pl-11 pr-4 text-sm text-heading outline-none transition focus:bg-white"
                      />
                    </div>
                    <p className="mt-2 text-[11px] leading-5 text-muted">
                      Leave blank if the challenge does not have a fixed deadline.
                    </p>
                  </div>
                </section>

                <section className="rounded-2xl border border-blue-100 bg-gradient-to-br from-[#f4f7ff] to-white p-4 sm:p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-emerald-600 shadow-sm">
                      <IndianRupee size={16} />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-heading">Reward and compensation</h3>
                      <p className="mt-0.5 text-[11px] text-muted">Set a clear reward for the work.</p>
                    </div>
                  </div>

                  <label htmlFor="paymentAmount" className="mb-2 block text-xs font-bold text-heading">
                    Reward amount <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600"><IndianRupee size={17} /></span>
                    <input
                      id="paymentAmount"
                      name="paymentAmount"
                      type="number"
                      value={formData.paymentAmount}
                      onChange={handleChange}
                      min="0.01"
                      step="0.01"
                      required
                      placeholder="5,000"
                      className="tb-control w-full rounded-2xl border border-blue-100 bg-white py-3.5 pl-10 pr-4 text-base font-bold tabular-nums text-heading outline-none transition placeholder:text-[#a0a9ba] focus:bg-white"
                    />
                  </div>
                  <p className="mt-2 text-[11px] leading-5 text-muted">
                    The reward is displayed in Indian Rupees (INR).
                  </p>
                </section>

                {error && (
                  <div role="alert" className="tb-auth-message flex items-start gap-2.5 rounded-2xl border border-red-100 bg-red-50 px-4 py-3.5 text-sm leading-6 text-red-700">
                    <ShieldCheck size={17} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="border-t border-[#edf0f6] pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="tb-button group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-brand px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-600/15 hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[220px]"
                  >
                    {isSubmitting ? (
                      <>
                        <LoaderCircle size={18} className="animate-spin" />
                        {isEditing ? "Saving changes..." : "Publishing challenge..."}
                      </>
                    ) : (
                      <>
                        {isEditing ? "Save challenge changes" : "Publish challenge"}
                        <ArrowLeft size={17} className="rotate-180 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-[11px] leading-5 text-muted">
                    {isEditing
                      ? "Your existing applications are preserved when you edit this challenge."
                      : "Your challenge will be published with an open status once submitted."}
                  </p>
                </div>
              </div>
            </form>

            <aside className="tb-card-hover overflow-hidden rounded-[26px] border border-[#e5eaf2] bg-white shadow-[0_14px_42px_rgba(18,26,45,0.05)] xl:sticky xl:top-8">
              <div className="relative overflow-hidden bg-ink p-5 text-white">
                <div className="pointer-events-none absolute -right-10 -top-20 h-44 w-44 rounded-full bg-brand/25 blur-2xl" />
                <div className="relative flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-blue-200">
                      Preview panel
                    </p>
                    <p className="mt-1 text-sm font-bold text-white">Applicant view</p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-slate-200">
                    LIVE DRAFT
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-blue text-brand shadow-sm">
                  <BriefcaseBusiness size={20} />
                </div>

                <h2 className="mt-4 break-words font-display text-lg font-extrabold leading-6 tracking-tight text-heading">
                  {formData.title.trim() || "Your challenge title"}
                </h2>

                <p className="mt-2 line-clamp-4 break-words text-xs leading-6 text-muted">
                  {formData.description.trim() || "Your challenge description will appear here as developers explore the marketplace."}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-soft-blue px-2.5 py-1 text-[10px] font-bold text-brand">
                    {formData.category}
                  </span>
                  <span className="rounded-full bg-[#f2f5f9] px-2.5 py-1 text-[10px] font-bold text-[#66728a]">
                    {formData.difficulty}
                  </span>
                </div>

                <div className="mt-5 rounded-2xl bg-[#f5f8fc] p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                    Reward offered
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-emerald-600">
                    {rewardReady ? "₹" + Number(formData.paymentAmount).toLocaleString("en-IN") : "Not set"}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                    Required skills
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {skills.length > 0 ? skills.map((skill) => (
                      <span key={skill} className="rounded-lg border border-[#e5eaf2] bg-white px-2.5 py-1.5 text-[10px] font-semibold text-body">
                        {skill}
                      </span>
                    )) : (
                      <span className="text-xs text-[#9aa3b4]">Skills will appear here</span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#edf0f6] bg-[#fbfcff] px-3 py-2.5">
                  <Clock3 size={15} className="text-brand" />
                  <span className="text-[11px] font-semibold text-body">
                    {formData.deadline ? "Deadline " + new Date(formData.deadline + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "No fixed deadline"}
                  </span>
                </div>

                <div className="mt-6 border-t border-[#edf0f5] pt-4">
                  <p className="text-xs font-extrabold text-heading">Publishing checklist</p>
                  <ul className="mt-3 space-y-3 text-[11px]">
                    {[
                      { label: "Clear challenge title", ready: titleReady },
                      { label: "Detailed brief (200+ characters)", ready: descriptionReady },
                      { label: "Reward amount defined", ready: rewardReady },
                    ].map((item) => (
                      <li key={item.label} className="flex items-center gap-2.5">
                        <span className={item.ready ? "flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600" : "flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-400"}>
                          <CheckCircle2 size={13} weight={item.ready ? "fill" : "regular"} />
                        </span>
                        <span className={item.ready ? "font-semibold text-heading" : "font-medium text-muted"}>
                          {item.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </DashboardLayout>
  );
}

export default CreateTask;
