import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Code2,
  RefreshCw,
} from "lucide-react";
import { getTasks } from "../../services/authService";

const formatReward = (task) => {
  if (task.sourceType === "open_source") return "Open-source contribution";
  const value = Number(task.paymentAmount);
  if (!Number.isFinite(value)) return "Not specified";

  const formatted = value.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  return task.currency === "INR"
    ? `₹${formatted}`
    : task.currency
      ? `${task.currency} ${formatted}`
      : formatted;
};

const formatDate = (value) => {
  if (!value) return "No deadline";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "No deadline";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function FeaturedChallenges() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      const response = await getTasks({ page: 1, limit: 3, status: "open" });
      setTasks(response.tasks || []);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "We couldn't load the latest challenges. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(fetchTasks, 0);
    return () => window.clearTimeout(timeoutId);
  }, [fetchTasks]);

  return (
    <section id="challenges" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="tb-scroll-reveal flex flex-col gap-5 border-b border-[#ececf4] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#315fea]">
              The challenge board
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] text-[#11162a] sm:text-[40px]">
              Work worth putting your name on.
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#717991] sm:text-base">
              Explore verified public engineering issues and challenges linked to their original project sources.
            </p>
          </div>
          <Link
            to="/tasks"
            className="inline-flex w-fit items-center gap-2 text-sm font-extrabold text-[#315fea] transition hover:gap-3 hover:text-[#4e32c9]"
          >
            View all challenges <ArrowUpRight size={16} />
          </Link>
        </div>

        {isLoading && (
          <div className="mt-7 divide-y divide-[#ececf4] rounded-2xl border border-[#ececf4] bg-white px-5">
            {[1, 2, 3].map((item) => (
              <div key={item} className="grid gap-5 py-6 sm:grid-cols-[1fr_170px] sm:items-center">
                <div className="animate-pulse">
                  <div className="h-3 w-32 rounded bg-[#eeedf5]" />
                  <div className="mt-4 h-5 w-3/4 rounded bg-[#e8e6f2]" />
                  <div className="mt-3 h-3 w-full max-w-lg rounded bg-[#f2f1f8]" />
                </div>
                <div className="h-12 animate-pulse rounded-xl bg-[#eff4ff]" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="mt-8 rounded-2xl border border-red-100 bg-red-50/70 px-6 py-8">
            <p className="text-sm font-semibold text-red-700">{error}</p>
            <button
              type="button"
              onClick={fetchTasks}
              className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#315fea] hover:text-[#4e32c9]"
            >
              <RefreshCw size={14} /> Try again
            </button>
          </div>
        )}

        {!isLoading && !error && tasks.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-[#dcd9ed] bg-[#fbfcff] px-6 py-10 text-center">
            <Code2 size={26} className="mx-auto text-[#315fea]" />
            <h3 className="mt-3 text-lg font-extrabold text-[#202640]">
              New challenges are on the way.
            </h3>
            <p className="mt-2 text-sm text-[#788099]">
              Visit the challenge board to see the latest marketplace activity.
            </p>
            <Link to="/tasks" className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#315fea]">
              Open challenge board <ArrowRight size={15} />
            </Link>
          </div>
        )}

        {!isLoading && !error && tasks.length > 0 && (
          <div className="tb-stagger mt-7 divide-y divide-[#ececf4] overflow-hidden rounded-2xl border border-[#e8e9f2] bg-white shadow-[0_8px_32px_rgba(33,34,70,0.035)]">
            {tasks.map((task) => (
              <Link
                key={task._id}
                to={`/tasks/${task._id}`}
                aria-label={`Open challenge: ${task.title}`}
                className="group tb-card-hover cursor-pointer rounded-sm outline-none transition-colors hover:bg-[#fcfdff] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#315fea] grid gap-5 px-5 py-6 sm:grid-cols-[minmax(0,1fr)_180px] sm:items-center sm:px-7"
              >
                <div className="flex min-w-0 gap-4">
                  <div className="tb-icon-hover flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#eff4ff] to-[#e4edff] text-[#315fea]">
                    <Code2 size={21} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#9298aa]">
                      <span>{task.sourceOrganization || task.category || "Engineering challenge"}</span>
                      {task.sourceOrganization && (
                        <>
                          <span className="h-1 w-1 rounded-full bg-[#c8c9d5]" />
                          <span>{task.category}</span>
                        </>
                      )}
                      <span className="h-1 w-1 rounded-full bg-[#c8c9d5]" />
                      <span className="text-[#0d946b]">{task.status?.replace("_", " ") || "Open"}</span>
                      {task.sourceType === "open_source" && (
                        <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[9px] font-extrabold tracking-[0.08em] text-violet-700">
                          OPEN SOURCE
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 break-words text-lg font-extrabold tracking-[-0.035em] text-[#171c34] transition-colors group-hover:text-[#244fd4] sm:text-xl">
                      {task.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 max-w-3xl text-sm leading-6 text-[#747c94]">
                      {task.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#eff4ff] px-3 py-1 text-[11px] font-bold text-[#5b4e9d]">
                        {task.difficulty || "Intermediate"}
                      </span>
                      {(task.requiredSkills || []).slice(0, 3).map((skill) => (
                        <span key={skill} className="rounded-full border border-[#e9e8f1] px-3 py-1 text-[11px] font-semibold text-[#6f7790]">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[#f0eff5] pt-4 sm:block sm:border-0 sm:pt-0 sm:text-right">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#9298aa]">
                      Reward
                    </p>
                    <p className="mt-1 text-xl font-extrabold tracking-[-0.03em] text-[#087a58]">
                      {formatReward(task)}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#858ba1] sm:justify-end">
                      <CalendarDays size={13} /> {formatDate(task.deadline)}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 text-sm font-extrabold text-[#315fea] transition group-hover:gap-3 group-hover:text-[#4e32c9] sm:mt-3">
                    View challenge <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#9298aa]">
          <span className="inline-flex items-center gap-1.5"><Code2 size={13} /> Live marketplace listings</span>
          <span>Opportunity details are provided by each poster</span>
        </div>
      </div>
    </section>
  );
}

export default FeaturedChallenges;
