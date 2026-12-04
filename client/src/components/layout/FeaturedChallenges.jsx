import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  RefreshCw,
} from "lucide-react";
import { getTasks } from "../../services/authService";

const formatReward = (amount, currency) => {
  const value = Number(amount);

  if (!Number.isFinite(value)) return "Not specified";

  const formatted = value.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  });

  return currency === "INR"
    ? `₹${formatted}`
    : currency
      ? `${currency} ${formatted}`
      : formatted;
};

const formatDate = (value) => {
  if (!value) return "Recently posted";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Recently posted";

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

      const response = await getTasks({
        page: 1,
        limit: 3,
        status: "open",
      });

      setTasks(response.tasks || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load challenges. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      fetchTasks();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [fetchTasks]);

  return (
    <section className="bg-[#f6f8fc] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#315cf5]">
              A place to put your skills to work
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-[#172033] sm:text-4xl">
              Challenges worth solving.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              Explore practical engineering work, understand the brief and
              find an opportunity that fits the way you want to grow.
            </p>
          </div>

          <Link
            to="/tasks"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-[#315cf5]/30 hover:text-[#315cf5]"
          >
            Browse all challenges
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {isLoading && (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="min-h-[320px] animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="h-9 w-9 rounded-xl bg-slate-100" />
                <div className="mt-6 h-3 w-1/3 rounded bg-slate-100" />
                <div className="mt-4 h-5 w-4/5 rounded bg-slate-200" />
                <div className="mt-3 h-3 w-full rounded bg-slate-100" />
                <div className="mt-2 h-3 w-3/4 rounded bg-slate-100" />
                <div className="mt-10 h-14 rounded-xl bg-slate-100" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="mt-10 rounded-2xl border border-rose-200 bg-white px-6 py-12 text-center shadow-sm">
            <p className="text-sm font-semibold text-rose-700">{error}</p>
            <button
              type="button"
              onClick={fetchTasks}
              className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#315cf5] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#2449d8]"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        )}

        {!isLoading && !error && tasks.length === 0 && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#315cf5]">
              <Code2 size={22} />
            </span>
            <h3 className="mt-5 text-lg font-bold text-[#172033]">
              New challenges are on the way
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              There are no open challenges to feature right now. Check the
              challenge board again soon.
            </p>
            <Link
              to="/tasks"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#315cf5] hover:text-[#2449d8]"
            >
              Visit challenge board <ArrowRight size={15} />
            </Link>
          </div>
        )}

        {!isLoading && !error && tasks.length > 0 && (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <article
                key={task._id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_5px_22px_rgba(16,27,51,.035)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_42px_rgba(16,27,51,.09)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#315cf5]">
                    <BriefcaseBusiness size={19} />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-100 bg-teal-50 px-2.5 py-1 text-[10px] font-bold capitalize text-teal-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                    {task.status?.replaceAll("_", " ") || "Open"}
                  </span>
                </div>

                <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
                  {task.category || "Engineering challenge"}
                </p>
                <h3 className="mt-2 min-w-0 break-words [overflow-wrap:anywhere] text-lg font-extrabold leading-6 tracking-[-0.02em] text-[#172033] line-clamp-2">
                  {task.title}
                </h3>
                <p className="mt-3 min-w-0 flex-1 break-words [overflow-wrap:anywhere] text-sm leading-6 text-slate-500 line-clamp-3">
                  {task.description}
                </p>

                <div className="mt-6 rounded-xl border border-slate-100 bg-[#f8faff] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Reward
                  </p>
                  <p className="mt-1 text-xl font-extrabold tracking-tight text-[#172033]">
                    {formatReward(task.paymentAmount, task.currency)}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="min-w-0 truncate">
                    By{" "}
                    <span className="font-semibold text-slate-700">
                      {task.posterId?.name || "Task poster"}
                    </span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5">
                    <CalendarDays size={13} />
                    {formatDate(task.createdAt)}
                  </span>
                </div>

                <Link
                  to={`/tasks/${task._id}`}
                  className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition group-hover:border-[#315cf5] group-hover:bg-[#315cf5] group-hover:text-white"
                >
                  View challenge
                  <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedChallenges;
