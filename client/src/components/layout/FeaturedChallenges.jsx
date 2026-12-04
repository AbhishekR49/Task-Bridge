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

      const response = await getTasks({
        page: 1,
        limit: 3,
        status: "open",
      });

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
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-[#e8e6e0] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.19em] text-[#4058d6]">
              The challenge board
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-[#191d27] sm:text-4xl">
              Work worth putting your name on.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#6d717a] sm:text-base">
              A selection of currently open opportunities from the TaskBridge
              marketplace.
            </p>
          </div>

          <Link
            to="/tasks"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#4058d6] transition-colors hover:text-[#3047bd]"
          >
            View all challenges <ArrowUpRight size={16} />
          </Link>
        </div>

        {isLoading && (
          <div className="mt-8 divide-y divide-[#e8e6e0] border-y border-[#e8e6e0]">
            {[1, 2, 3].map((item) => (
              <div key={item} className="grid gap-5 py-7 sm:grid-cols-[1fr_180px] sm:items-center">
                <div className="animate-pulse">
                  <div className="h-3 w-32 rounded bg-[#eeede8]" />
                  <div className="mt-4 h-5 w-3/4 rounded bg-[#e7e6e0]" />
                  <div className="mt-3 h-3 w-full max-w-lg rounded bg-[#f0efeb]" />
                </div>
                <div className="h-12 animate-pulse rounded-lg bg-[#f0efeb]" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="mt-8 border-y border-[#e8e6e0] py-10">
            <p className="text-sm text-[#a33e3e]">{error}</p>
            <button
              type="button"
              onClick={fetchTasks}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#4058d6] hover:text-[#3047bd]"
            >
              <RefreshCw size={14} /> Try again
            </button>
          </div>
        )}

        {!isLoading && !error && tasks.length === 0 && (
          <div className="mt-8 flex flex-col items-start gap-4 border-y border-[#e8e6e0] py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[#20242e]">
                No open challenges to feature yet.
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#747882]">
                Visit the challenge board to see the latest marketplace activity.
              </p>
            </div>
            <Link
              to="/tasks"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4058d6] hover:text-[#3047bd]"
            >
              Open challenge board <ArrowRight size={15} />
            </Link>
          </div>
        )}

        {!isLoading && !error && tasks.length > 0 && (
          <div className="mt-2 divide-y divide-[#e8e6e0] border-b border-[#e8e6e0]">
            {tasks.map((task, index) => (
              <article
                key={task._id}
                className="grid gap-5 py-7 transition-colors hover:bg-[#fbfaf7] sm:grid-cols-[minmax(0,1fr)_190px] sm:items-center sm:px-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#858992]">
                    <span className="font-mono text-[#a0a2a7]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{task.category || "Engineering challenge"}</span>
                    <span className="h-1 w-1 rounded-full bg-[#c9c7c0]" />
                    <span className="capitalize text-[#248269]">
                      {task.status?.replace("_", " ") || "Open"}
                    </span>
                  </div>

                  <h3 className="mt-3 break-words text-lg font-semibold tracking-[-0.025em] text-[#20242e] sm:text-xl">
                    {task.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 max-w-3xl break-words text-sm leading-6 text-[#747882]">
                    {task.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#f2f1ed] px-2.5 py-1 text-[11px] font-semibold text-[#555b66]">
                      {task.difficulty || "Intermediate"}
                    </span>
                    {(task.requiredSkills || []).slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#e8e6e0] px-2.5 py-1 text-[11px] font-medium text-[#6d717a]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-5 border-t border-[#eeede8] pt-4 sm:block sm:border-0 sm:pt-0 sm:text-right">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#92959b]">
                      Reward
                    </p>
                    <p className="mt-1 text-lg font-semibold tracking-[-0.025em] text-[#20242e]">
                      {formatReward(task.paymentAmount, task.currency)}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#858992] sm:justify-end">
                      <CalendarDays size={13} />
                      {formatDate(task.deadline)}
                    </p>
                  </div>

                  <Link
                    to={`/tasks/${task._id}`}
                    className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#4058d6] transition-colors hover:text-[#3047bd] sm:mt-4"
                  >
                    View challenge <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#858992]">
          <span className="inline-flex items-center gap-1.5">
            <Code2 size={13} /> Real marketplace listings
          </span>
          <span>Updated from TaskBridge</span>
        </div>
      </div>
    </section>
  );
}

export default FeaturedChallenges;
