
import { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import { ArrowLeft, IndianRupee, LoaderCircle, BriefcaseBusiness, CheckCircle2 } from "lucide-react";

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
      <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="h-8 w-56 animate-pulse rounded bg-slate-200" />
        <div className="mt-8 h-96 animate-pulse rounded-2xl bg-slate-100" />
      </main>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout variant="poster" activeItem="My Challenges">
    <main className="min-h-[calc(100vh-64px)] bg-page px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Back navigation */}
        <Link
          to={isEditing ? "/my-tasks" : "/poster/dashboard"}
          className="inline-flex items-center gap-2 text-sm font-medium text-body transition hover:text-brand"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="tb-rise mt-7">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand">
            {isEditing ? "UPDATE A CHALLENGE" : "CREATE A CHALLENGE"}
          </p>

          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.045em] text-heading sm:text-4xl">
            {isEditing ? "Edit Task" : "Post a New Task"}
          </h1>

          <p className="mt-3 text-body">
            {isEditing
              ? "Update the challenge brief, requirements, reward, and deadline."
              : "Describe your challenge clearly so the right applicants can find it."}
          </p>
        </div>

        {/* Challenge builder */}
        <Reveal className="mt-8">
          <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <form
          onSubmit={handleSubmit}
          className="tb-stagger space-y-6 rounded-[24px] border border-border bg-surface p-6 shadow-[0_12px_40px_rgba(18,26,45,0.045)] sm:p-8"
        >
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-semibold text-heading"
            >
              Task Title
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
              placeholder="e.g. Build a responsive dashboard using React"
              className="tb-control w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-heading outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/10"
            />

            <p className="mt-1.5 text-xs text-muted">
              {formData.title.trim().length}/120 characters (minimum 5)
            </p>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-semibold text-heading"
            >
              Task Description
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
              placeholder="Explain the problem, expected deliverables, requirements, and how success will be evaluated..."
              className="tb-control w-full resize-y rounded-xl border border-border bg-white px-4 py-3 text-sm leading-6 text-heading outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/10"
            />

            <div className="mt-1.5 flex justify-between text-xs">
              <span
                className={
                  descriptionLength < 200
                    ? "text-amber-600"
                    : "text-emerald-600"
                }
              >
                {descriptionLength < 200
                  ? `${200 - descriptionLength} more characters required`
                  : "Minimum length reached"}
              </span>

              <span className="text-muted">
                {descriptionLength}/5000
              </span>
            </div>
          </div>

          {/* Challenge classification */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="category" className="mb-2 block text-sm font-semibold text-heading">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-heading outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
              >
                {TASK_CATEGORIES.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="difficulty" className="mb-2 block text-sm font-semibold text-heading">
                Difficulty level
              </label>
              <select
                id="difficulty"
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-heading outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
              >
                {TASK_DIFFICULTIES.map((difficulty) => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Required skills */}
          <div>
            <label htmlFor="requiredSkills" className="mb-2 block text-sm font-semibold text-heading">
              Required skills <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="requiredSkills"
              name="requiredSkills"
              type="text"
              value={formData.requiredSkills}
              onChange={handleChange}
              maxLength={MAX_TASK_SKILLS * 31}
              placeholder="React, Node.js, MongoDB, REST APIs"
              className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-heading outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/10"
            />
            <p className="mt-1.5 text-xs text-muted">
              Separate skills with commas. Add up to {MAX_TASK_SKILLS} skills; each can be up to 30 characters.
            </p>
          </div>

          {/* Optional deadline */}
          <div>
            <label htmlFor="deadline" className="mb-2 block text-sm font-semibold text-heading">
              Application deadline <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="deadline"
              name="deadline"
              type="date"
              min={minimumDeadlineValue}
              value={formData.deadline}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-heading outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10 sm:max-w-xs"
            />
            <p className="mt-1.5 text-xs text-muted">
              Leave blank if the challenge has no fixed deadline.
            </p>
          </div>

          {/* Payment */}
          <div>
            <label
              htmlFor="paymentAmount"
              className="mb-2 block text-sm font-semibold text-heading"
            >
              Reward / Payment
            </label>

            <div className="relative">
              <IndianRupee
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                id="paymentAmount"
                name="paymentAmount"
                type="number"
                value={formData.paymentAmount}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
                placeholder="500"
                className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-heading outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/10"
              />
            </div>

            <p className="mt-1.5 text-xs text-muted">
              Payment is in Indian Rupees (INR).
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Submit */}
          <div className="border-t border-border pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="tb-button inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  {isEditing ? "Saving Changes..." : "Creating Task..."}
                </>
              ) : (
                isEditing ? "Save Changes" : "Publish Task"
              )}
            </button>

            <p className="mt-3 text-xs text-muted">
              {isEditing
                ? "Only open challenges can be edited. Existing applications are preserved."
                : "Your task will be published with an open status."}
            </p>
          </div>
        </form>
        <aside className="tb-card-hover rounded-[24px] border border-[#e5eaf2] bg-white p-5 shadow-[0_12px_40px_rgba(18,26,45,0.04)] xl:sticky xl:top-8">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#315fea]">Live preview</p>
            <span className="rounded-full bg-[#eff4ff] px-2.5 py-1 text-[10px] font-bold text-[#315fea]">Draft</span>
          </div>
          <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#eff4ff] text-[#315fea]"><BriefcaseBusiness size={20} /></div>
          <h2 className="mt-4 break-words text-lg font-extrabold leading-6 text-[#121a2d]">{formData.title.trim() || "Your challenge title"}</h2>
          <p className="mt-2 line-clamp-4 text-xs leading-5 text-[#69758d]">{formData.description.trim() || "Your challenge description will appear here as applicants explore the marketplace."}</p>
          <div className="mt-5 flex flex-wrap gap-2"><span className="rounded-full bg-[#eff4ff] px-2.5 py-1 text-[10px] font-bold text-[#315fea]">{formData.category}</span><span className="rounded-full bg-[#f2f5f9] px-2.5 py-1 text-[10px] font-bold text-[#66728a]">{formData.difficulty}</span></div>
          <div className="mt-5 rounded-2xl bg-[#f5f8fc] p-4"><p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#818ba1]">Reward</p><p className="mt-1 text-2xl font-extrabold tracking-tight text-[#0e9870]">{formData.paymentAmount && Number(formData.paymentAmount) > 0 ? `₹${Number(formData.paymentAmount).toLocaleString("en-IN")}` : "Not set"}</p></div>
          <div className="mt-5"><p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#818ba1]">Required skills</p><div className="mt-2 flex flex-wrap gap-1.5">{formData.requiredSkills.split(",").map((skill) => skill.trim()).filter(Boolean).slice(0, 6).map((skill) => <span key={skill} className="rounded-lg border border-[#e5eaf2] px-2.5 py-1 text-[10px] font-semibold text-[#566178]">{skill}</span>)}{!formData.requiredSkills.trim() && <span className="text-xs text-[#9aa3b4]">Add skills to preview them</span>}</div></div>
          <div className="mt-6 border-t border-[#edf0f5] pt-4"><p className="text-xs font-extrabold text-[#344057]">Before publishing</p><ul className="mt-3 space-y-2.5 text-xs text-[#69758d]"><li className="flex items-center gap-2"><CheckCircle2 size={14} className={formData.title.trim().length >= 5 ? "text-[#0e9870]" : "text-[#aab3c2]"} />Clear challenge title</li><li className="flex items-center gap-2"><CheckCircle2 size={14} className={descriptionLength >= 200 ? "text-[#0e9870]" : "text-[#aab3c2]"} />Detailed brief (200+ characters)</li><li className="flex items-center gap-2"><CheckCircle2 size={14} className={Number(formData.paymentAmount) > 0 ? "text-[#0e9870]" : "text-[#aab3c2]"} />Reward amount defined</li></ul></div>
        </aside>
          </div>
        </Reveal>
      </div>
    </main>
    </DashboardLayout>
  );
}

export default CreateTask;
