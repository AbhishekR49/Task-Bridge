
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  BriefcaseBusiness,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Code2,
  Layers3,
  RefreshCw,
  Search,
} from "../lib/icons";

import {
  getTasks,
  getSavedTasks,
  saveTask,
  removeSavedTask,
} from "../services/authService";
import { useAuth } from "../context/authContext";
import { TASK_CATEGORIES, TASK_DIFFICULTIES } from "../constants/taskOptions";

const FILTERS = [
  { label: "Open challenges", value: "open" },
  { label: "In progress", value: "in_progress" },
  { label: "Completed", value: "completed" },
  { label: "All challenges", value: "all" },
];

const SORT_OPTIONS = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
  { label: "Reward: low to high", value: "reward_low" },
  { label: "Reward: high to low", value: "reward_high" },
];

const formatAmount = (task) => {
  if (task.sourceType === "open_source") return "No cash reward listed";
  const formatted = Number(task.paymentAmount).toLocaleString("en-IN");

  return task.currency === "INR"
    ? `₹${formatted}`
    : `${task.currency} ${formatted}`;
};

const formatDate = (date) => {
  if (!date) return "Recently posted";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const statusStyles = {
  open: "bg-emerald-50 text-emerald-700 border-emerald-100",
  in_progress: "bg-blue-50 text-blue-700 border-blue-100",
  completed: "bg-blue-50 text-blue-700 border-blue-100",
  closed: "bg-slate-100 text-slate-600 border-slate-200",
  expired: "bg-amber-50 text-amber-700 border-amber-100",
};

const formatStatus = (status) =>
  status?.replace("_", " ") || "Unknown";

function ExploreTasks() {
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [savedTaskIds, setSavedTaskIds] = useState(() => new Set());
  const [savingTaskId, setSavingTaskId] = useState(null);
  const [saveError, setSaveError] = useState("");
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 6,
    total: 0,
    totalPages: 1,
  });

  const [activeFilter, setActiveFilter] = useState("open");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortOption, setSortOption] = useState("newest");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      const params = {
        page: pagination.page,
        limit: pagination.limit,
        q: debouncedSearch || undefined,
        sort: sortOption,
        category: categoryFilter || undefined,
        difficulty: difficultyFilter || undefined,
      };

      if (activeFilter !== "all") {
        params.status = activeFilter;
      }

      const response = await getTasks(params);

      setTasks(response.tasks || []);

      if (response.pagination) {
        setPagination((previous) => ({
          ...previous,
          ...response.pagination,
        }));
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "We couldn't load the challenges. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, [
    activeFilter,
    categoryFilter,
    debouncedSearch,
    difficultyFilter,
    pagination.page,
    pagination.limit,
    sortOption,
  ]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
      setPagination((previous) => ({ ...previous, page: 1 }));
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      fetchTasks();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [fetchTasks]);

  useEffect(() => {
    let isMounted = true;

    if (isAuthLoading) {
      return () => {
        isMounted = false;
      };
    }

    if (!isAuthenticated || user?.role !== "applicant") {
      return () => {
        isMounted = false;
      };
    }

    getSavedTasks()
      .then((response) => {
        if (isMounted) {
          setSavedTaskIds(
            new Set((response.savedTasks || []).map((task) => task._id))
          );
        }
      })
      .catch(() => {
        if (isMounted) {
          setSaveError("Saved tasks could not be loaded. Refresh the page to try again.");
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isAuthLoading, isAuthenticated, user?.role]);

  const handleToggleSaved = async (taskId) => {
    const isSaved = savedTaskIds.has(taskId);

    try {
      setSavingTaskId(taskId);
      setSaveError("");

      if (isSaved) {
        await removeSavedTask(taskId);
        setSavedTaskIds((current) => {
          const next = new Set(current);
          next.delete(taskId);
          return next;
        });
      } else {
        await saveTask(taskId);
        setSavedTaskIds((current) => new Set(current).add(taskId));
      }
    } catch (requestError) {
      setSaveError(
        requestError.response?.data?.message ||
          "We couldn't update your saved tasks. Please try again."
      );
    } finally {
      setSavingTaskId(null);
    }
  };

  const filteredTasks = tasks;

  const handleFilterChange = (value) => {
    setActiveFilter(value);
    setPagination((previous) => ({ ...previous, page: 1 }));
    setSearchTerm("");
  };

  const changePage = (nextPage) => {
    if (
      nextPage < 1 ||
      nextPage > pagination.totalPages ||
      nextPage === pagination.page
    ) {
      return;
    }

    setPagination((previous) => ({
      ...previous,
      page: nextPage,
    }));

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="tb-marketplace-page min-h-screen bg-[#f7f8fd] text-[#151a30]">
      <div className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-[232px_minmax(0,1fr)] xl:gap-8">
          <aside className="tb-marketplace-sidebar rounded-[22px] border border-[#e8e9f2] bg-white p-5 shadow-[0_8px_28px_rgba(35,35,78,0.035)] lg:sticky lg:top-24">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#9298aa]">
              Marketplace
            </p>
            <nav className="mt-4 space-y-1.5" aria-label="Challenge navigation">
              <Link to="/tasks" className="flex items-center gap-3 rounded-xl bg-[#eff4ff] px-3 py-2.5 text-[13px] font-extrabold text-[#315fea]">
                <BriefcaseBusiness size={16} /> All Challenges
              </Link>
              {isAuthenticated && user?.role === "applicant" && (
                <>
                  <Link to="/saved-tasks" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-[#69718a] transition hover:bg-[#f5f8ff] hover:text-[#5535d6]">
                    <Bookmark size={16} /> Saved
                  </Link>
                  <Link to="/applicant/dashboard#applications" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-[#69718a] transition hover:bg-[#f5f8ff] hover:text-[#5535d6]">
                    <Layers3 size={16} /> My Applications
                  </Link>
                </>
              )}
              {isAuthenticated && user?.role === "poster" && (
                <Link to="/my-tasks" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-[#69718a] transition hover:bg-[#f5f8ff] hover:text-[#5535d6]">
                  <Layers3 size={16} /> My Challenges
                </Link>
              )}
            </nav>

            <div className="my-5 border-t border-[#eeeef5]" />

            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#202640]">Filters</h2>
              {(categoryFilter || difficultyFilter) && (
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter("");
                    setDifficultyFilter("");
                    setPagination((previous) => ({ ...previous, page: 1 }));
                  }}
                  className="text-[11px] font-bold text-[#315fea] hover:text-[#4e32c9]"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-extrabold text-[#343a52]">Category</h3>
              <div className="mt-3 space-y-3">
                {TASK_CATEGORIES.map((category) => (
                  <label key={category} className="flex cursor-pointer items-center gap-2.5 text-[12px] font-medium text-[#606983]">
                    <input
                      type="checkbox"
                      checked={categoryFilter === category}
                      onChange={() => {
                        setCategoryFilter(categoryFilter === category ? "" : category);
                        setPagination((previous) => ({ ...previous, page: 1 }));
                      }}
                      className="h-4 w-4 rounded border-[#d9d8e8] accent-[#315fea]"
                    />
                    {category}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-[#eeeef5] pt-5">
              <label htmlFor="sidebar-difficulty" className="text-xs font-extrabold text-[#343a52]">
                Difficulty
              </label>
              <select
                id="sidebar-difficulty"
                value={difficultyFilter}
                onChange={(event) => {
                  setDifficultyFilter(event.target.value);
                  setPagination((previous) => ({ ...previous, page: 1 }));
                }}
                className="tb-control mt-3 w-full rounded-xl border border-[#e5e5ef] bg-white px-3 py-2.5 text-xs font-semibold text-[#555d77] outline-none transition focus:border-[#315fea] focus:ring-4 focus:ring-[#eff4ff]"
              >
                <option value="">All levels</option>
                {TASK_DIFFICULTIES.map((difficulty) => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#eff4ff] to-[#fafcff] p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#315fea] shadow-sm">
                <Code2 size={16} />
              </div>
              <p className="mt-3 text-xs font-extrabold text-[#292e49]">Show what you can build.</p>
              <p className="mt-1 text-[11px] leading-5 text-[#788099]">Your next opportunity starts with a real challenge.</p>
            </div>
          </aside>

          <section className="tb-marketplace-content min-w-0">
            <div className="tb-marketplace-heading flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#315fea]">
                  The TaskBridge board
                </p>
                <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.055em] text-[#11162a] sm:text-[36px]">
                  Explore Challenges
                </h1>
                <p className="mt-2 text-sm text-[#747c94]">
                  Discover engineering tasks from companies and project teams.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#858ba1]">
                <Layers3 size={15} /> {pagination.total} challenges found
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">Search challenges</span>
                <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9096aa]" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search challenges, companies or skills..."
                  maxLength={80}
                  className="tb-control h-[48px] w-full rounded-xl border border-[#e2e3ed] bg-white pl-11 pr-4 text-sm font-medium text-[#343a52] shadow-sm shadow-slate-900/[0.02] outline-none transition placeholder:font-normal placeholder:text-[#a0a5b6] focus:border-[#315fea] focus:ring-4 focus:ring-[#eff4ff]"
                />
              </label>
              <label className="sm:w-[190px]">
                <span className="sr-only">Sort challenges</span>
                <select
                  value={sortOption}
                  onChange={(event) => {
                    setSortOption(event.target.value);
                    setPagination((previous) => ({ ...previous, page: 1 }));
                  }}
                  className="tb-control h-[48px] w-full rounded-xl border border-[#e2e3ed] bg-white px-4 text-sm font-semibold text-[#4b526b] shadow-sm shadow-slate-900/[0.02] outline-none transition focus:border-[#315fea] focus:ring-4 focus:ring-[#eff4ff]"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>Sort by: {option.label}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-b border-[#e9eaf2] pb-4">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleFilterChange(filter.value)}
                    className={[
                      "tb-marketplace-filter rounded-full px-3.5 py-2 text-xs font-bold transition",
                      isActive
                        ? "bg-[#eff4ff] text-[#315fea]"
                        : "bg-white text-[#778099] hover:bg-[#eff4ff] hover:text-[#315fea]",
                    ].join(" ")}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            {saveError && (
              <div role="alert" className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                {saveError}
              </div>
            )}

            <div className="tb-marketplace-results mt-5 space-y-3.5">
              {isLoading ? (
                [1, 2, 3].map((item) => (
                  <div key={item} className="animate-pulse rounded-2xl border border-[#e9eaf2] bg-white p-5 sm:p-6">
                    <div className="flex gap-4">
                      <div className="h-12 w-12 rounded-xl bg-[#efedfa]" />
                      <div className="flex-1">
                        <div className="h-3 w-28 rounded bg-[#eeedf5]" />
                        <div className="mt-3 h-5 w-2/3 rounded bg-[#e8e6f2]" />
                        <div className="mt-3 h-3 w-full rounded bg-[#f2f1f8]" />
                      </div>
                    </div>
                  </div>
                ))
              ) : error ? (
                <div className="rounded-2xl border border-red-100 bg-white px-6 py-14 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
                    <RefreshCw size={22} />
                  </div>
                  <h2 className="mt-4 text-lg font-extrabold text-[#202640]">Couldn't load challenges</h2>
                  <p className="mt-2 text-sm text-[#788099]">{error}</p>
                  <button type="button" onClick={fetchTasks} className="tb-button mt-5 rounded-xl bg-[#315fea] px-5 py-2.5 text-sm font-extrabold text-white">
                    Try again
                  </button>
                </div>
              ) : filteredTasks.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#dcd9ed] bg-white px-6 py-14 text-center">
                  <BriefcaseBusiness size={27} className="mx-auto text-[#315fea]" />
                  <h2 className="mt-4 text-lg font-extrabold text-[#202640]">
                    {searchTerm ? "No matching challenges" : "No challenges here yet"}
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#788099]">
                    {searchTerm
                      ? "Try another keyword or clear your search."
                      : "There aren't any challenges in this category right now. Check another category."}
                  </p>
                  {searchTerm && (
                    <button type="button" onClick={() => setSearchTerm("")} className="mt-4 text-sm font-extrabold text-[#315fea] hover:text-[#4e32c9]">
                      Clear search
                    </button>
                  )}
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <article
                    key={task._id}
                    className="tb-marketplace-card tb-card-hover group relative rounded-2xl border border-[#e8e9f2] bg-white p-5 shadow-[0_5px_22px_rgba(36,38,79,0.025)] transition hover:border-[#cbd8fa] hover:shadow-[0_10px_30px_rgba(36,38,79,0.07)] sm:p-6"
                  >
                    <Link
                      to={`/tasks/${task._id}`}
                      aria-label={`Open challenge: ${task.title}`}
                      className="absolute inset-0 z-0 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#315fea]"
                    />
                    <div className="pointer-events-none relative z-10 grid gap-4 sm:grid-cols-[minmax(0,1fr)_150px] sm:items-center">
                      <div className="flex min-w-0 gap-4">
                        <div className="tb-icon-hover flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#eff4ff] to-[#e4edff] text-[#315fea]">
                          <Code2 size={21} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#9197aa]">
                            <span>{task.sourceOrganization || task.posterId?.name || "Task poster"}</span>
                            <span className="h-1 w-1 rounded-full bg-[#c8cad7]" />
                            <span>{task.category || "Engineering"}</span>
                            {task.sourceType === "open_source" && (
                              <>
                                <span className="h-1 w-1 rounded-full bg-[#c8cad7]" />
                                <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[9px] font-extrabold tracking-[0.08em] text-violet-700">
                                  OPEN SOURCE
                                </span>
                                {task.sourceLabel && (
                                  <span className="text-[9px] font-semibold normal-case tracking-normal text-[#858ba1]">
                                    {task.sourceLabel}
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                          <h2 className="mt-1.5 break-words text-[16px] font-extrabold leading-6 tracking-[-0.025em] text-[#171c34] transition-colors group-hover:text-[#244fd4] sm:text-[18px]">
                            {task.title}
                          </h2>
                          <p className="mt-1.5 line-clamp-2 text-[12px] leading-5 text-[#778099] sm:text-[13px]">
                            {task.description}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full bg-[#eff4ff] px-2.5 py-1 text-[10px] font-bold text-[#315fea]">
                              {task.difficulty || "Intermediate"}
                            </span>
                            {(task.requiredSkills || []).slice(0, 4).map((skill) => (
                              <span key={skill} className="rounded-full bg-[#f5f6fa] px-2.5 py-1 text-[10px] font-semibold text-[#69718a]">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 border-t border-[#f0f0f6] pt-4 sm:block sm:border-0 sm:pt-0 sm:text-right">
                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#969caf]">Reward</p>
                          <p className="mt-1 text-[21px] font-extrabold tracking-[-0.035em] text-[#087a58]">
                            {formatAmount(task)}
                          </p>
                          <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-[10px] font-extrabold capitalize ${
                            statusStyles[task.isDeadlinePassed ? "expired" : task.status] || "bg-slate-100 text-slate-600"
                          }`}>
                            {task.isDeadlinePassed ? "Deadline passed" : formatStatus(task.status)}
                          </span>
                          <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#969caf] sm:justify-end">
                            <CalendarDays size={12} /> {formatDate(task.deadline)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 sm:mt-3 sm:justify-end">
                          {isAuthenticated && user?.role === "applicant" && (
                            <button
                              type="button"
                              onClick={() => handleToggleSaved(task._id)}
                              disabled={savingTaskId === task._id}
                              aria-label={savedTaskIds.has(task._id) ? "Remove saved challenge" : "Save challenge"}
                              title={savedTaskIds.has(task._id) ? "Remove saved challenge" : "Save challenge"}
                              className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#e6e5f0] bg-white text-[#777f98] transition hover:border-[#bfd1ff] hover:bg-[#eff4ff] hover:text-[#315fea] disabled:opacity-50"
                            >
                              {savedTaskIds.has(task._id) ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                            </button>
                          )}
                          <span className="inline-flex items-center gap-2 rounded-xl bg-[#11162a] px-3.5 py-2.5 text-[11px] font-extrabold text-white">
                            View <ArrowUpRight size={14} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>

            {!isLoading && !error && pagination.totalPages > 1 && (
              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#e9eaf2] pt-6 sm:flex-row">
                <p className="text-xs font-semibold text-[#8188a0]">
                  Page <span className="font-extrabold text-[#242a43]">{pagination.page}</span> of <span className="font-extrabold text-[#242a43]">{pagination.totalPages}</span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => changePage(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    aria-label="Previous page"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e4e5ee] bg-white text-[#68718a] transition hover:border-[#cfc7f5] hover:text-[#315fea] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span className="flex h-10 min-w-10 items-center justify-center rounded-xl bg-[#eff4ff] px-3 text-sm font-extrabold text-[#315fea]">
                    {pagination.page}
                  </span>
                  <button
                    type="button"
                    onClick={() => changePage(pagination.page + 1)}
                    disabled={pagination.page >= pagination.totalPages}
                    aria-label="Next page"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e4e5ee] bg-white text-[#68718a] transition hover:border-[#cfc7f5] hover:text-[#315fea] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default ExploreTasks;
