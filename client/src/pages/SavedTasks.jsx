import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Bookmark,
  BookmarkX,
  BriefcaseBusiness,
  CalendarDays,
  CircleDollarSign,
  LoaderCircle,
  RefreshCw,
} from "../lib/icons";

import { getSavedTasks, removeSavedTask } from "../services/authService";
import DashboardLayout from "../components/layout/DashboardLayout";
import Reveal from "../components/ui/Reveal";

const statusStyles = {
  open: "bg-emerald-50 text-emerald-700",
  in_progress: "bg-[#eff4ff] text-[#315fea]",
  completed: "bg-[#eff4ff] text-[#315fea]",
  closed: "bg-slate-100 text-[#566178]",
  expired: "bg-amber-50 text-amber-700",
};

const formatStatus = (status = "unknown") =>
  status.replace("_", " ").replace(/\b\w/g, (character) => character.toUpperCase());

function SavedTasks() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingTaskId, setRemovingTaskId] = useState(null);

  const fetchSavedTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      const response = await getSavedTasks();
      setTasks(response.savedTasks || []);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "We couldn't load your saved tasks. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      fetchSavedTasks();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [fetchSavedTasks]);

  const handleRemove = async (taskId) => {
    try {
      setRemovingTaskId(taskId);
      setError("");
      await removeSavedTask(taskId);
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task._id !== taskId)
      );
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to remove this saved task."
      );
    } finally {
      setRemovingTaskId(null);
    }
  };

  return (
    <DashboardLayout variant="applicant" activeItem="Saved Challenges">
    <main className="tb-saved-page min-h-[calc(100vh-72px)] bg-[#f5f8fc]">
      <section className="tb-saved-heading border-b border-[#e5eaf2] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#eff4ff] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#315fea]">
                <Bookmark size={14} />
                Your shortlist
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#121a2d] sm:text-4xl">
                Saved challenges
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#566178] sm:text-base">
                Keep promising opportunities in one place and come back when
                you're ready to apply.
              </p>
            </div>
            <Link
              to="/tasks"
              className="tb-button inline-flex items-center justify-center gap-2 rounded-xl bg-[#121a2d] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#244fd4]"
            >
              Discover challenges
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <Reveal className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
      <section>
        {error && (
          <div
            role="alert"
            className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center"
          >
            <p>{error}</p>
            <button
              type="button"
              onClick={fetchSavedTasks}
              className="inline-flex shrink-0 items-center gap-2 font-bold hover:text-red-900"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        )}

        {isLoading ? (
          <div className="tb-stagger grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-72 animate-pulse rounded-2xl border border-[#e5eaf2] bg-white"
              />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="tb-saved-empty-icon mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eff4ff] text-[#315fea]">
              <Bookmark size={28} />
            </div>
            <h2 className="mt-5 text-xl font-bold text-[#121a2d]">
              Your shortlist is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#566178]">
              Save challenges that match your interests. They'll be waiting
              here when you're ready to apply.
            </p>
            <Link
              to="/tasks"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-[#244fd4]"
            >
              Explore challenges
              <ArrowUpRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            <div className="tb-saved-count mb-6 flex items-center justify-between">
              <p className="text-sm font-semibold text-[#344057]">
                {tasks.length} saved {tasks.length === 1 ? "challenge" : "challenges"}
              </p>
              <span className="text-xs font-medium text-[#69758d]">
                Most recently saved first
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {tasks.map((task) => (
                <article
                  key={task._id}
                  className="tb-saved-card tb-card-hover flex flex-col rounded-[22px] border border-[#e5eaf2] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#69758d]">
                      <BriefcaseBusiness size={15} />
                      Engineering challenge
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[task.isDeadlinePassed ? "expired" : task.status] || "bg-slate-100 text-[#566178]"}`}
                    >
                      {task.isDeadlinePassed ? "Deadline passed" : formatStatus(task.status)}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#eff4ff] px-2.5 py-1 text-xs font-semibold text-[#315fea]">
                      {task.category || "Web Development"}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#566178]">
                      {task.difficulty || "Intermediate"}
                    </span>
                    {task.sourceType === "open_source" && (
                      <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700">
                        Open source
                      </span>
                    )}
                    {task.deadline && (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                        Due {new Date(task.deadline).toLocaleDateString("en-IN")}
                      </span>
                    )}
                  </div>

                  {task.requiredSkills?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {task.requiredSkills.slice(0, 4).map((skill) => (
                        <span key={skill} className="rounded-md border border-[#e5eaf2] px-2 py-1 text-[11px] font-medium text-[#69758d]">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  <h2 className="mt-5 text-lg font-bold leading-7 text-[#121a2d]">
                    {task.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-[#566178]">
                    {task.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between rounded-xl bg-[#f5f8fc] px-4 py-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-[#69758d]">
                        Reward
                      </p>
                      <p className="mt-1 text-xl font-extrabold text-[#121a2d]">
                        {task.sourceType === "open_source"
                          ? "No cash reward listed"
                          : `${task.currency === "INR" ? "₹" : ""}${Number(task.paymentAmount).toLocaleString("en-IN")}`}
                      </p>
                    </div>
                    <CircleDollarSign size={22} className="text-emerald-600" />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-[#69758d]">
                    <span className="truncate font-semibold text-[#344057]">
                      {task.sourceOrganization || task.posterId?.name || "Task poster"}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1">
                      <CalendarDays size={13} />
                      {new Date(task.createdAt).toLocaleDateString("en-IN")}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
                    <Link
                      to={`/tasks/${task._id}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#121a2d] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#244fd4]"
                    >
                      View challenge
                      <ArrowUpRight size={16} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleRemove(task._id)}
                      disabled={removingTaskId === task._id}
                      aria-label={`Remove ${task.title} from saved tasks`}
                      title="Remove from saved tasks"
                      className="tb-icon-action inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#e5eaf2] text-[#69758d] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {removingTaskId === task._id ? (
                        <LoaderCircle size={17} className="animate-spin" />
                      ) : (
                        <BookmarkX size={17} />
                      )}
                    </button>
                  </div>
                  {task.savedAt && (
                    <p className="mt-3 text-[11px] text-[#818ba1]">
                      Saved {new Date(task.savedAt).toLocaleDateString("en-IN")}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </>
        )}
      </section>
      </Reveal>
    </main>
    </DashboardLayout>
  );
}

export default SavedTasks;
