import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDot,
  Plus,
  Users,
} from "../lib/icons";

import { getPosterDashboard, getMyTasks } from "../services/authService";
import DashboardLayout from "../components/layout/DashboardLayout";

const statCards = (task, totalApplications) => [
  {
    label: "Total Challenges",
    value: task?.total ?? 0,
    icon: BriefcaseBusiness,
    iconClass: "bg-[#eff4ff] text-[#315fea]",
  },
  {
    label: "Open",
    value: task?.open ?? 0,
    icon: CircleDot,
    iconClass: "bg-[#e8f8f1] text-[#0d946b]",
  },
  {
    label: "Closed",
    value: task?.closed ?? 0,
    icon: CheckCircle2,
    iconClass: "bg-[#fff0f2] text-[#d45c69]",
  },
  {
    label: "Total Applications",
    value: totalApplications ?? 0,
    icon: Users,
    iconClass: "bg-[#eff4ff] text-[#3973d9]",
  },
];

function PosterDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [recentTasks, setRecentTasks] = useState([]);
  const [isTasksLoading, setIsTasksLoading] = useState(true);
  const [tasksError, setTasksError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getPosterDashboard();
        setDashboard(response.dashboard);
      } catch (requestError) {
        setError(
          requestError.response?.data?.message || "Failed to load your dashboard."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  useEffect(() => {
    const fetchRecentTasks = async () => {
      try {
        const response = await getMyTasks();
        setRecentTasks((response.tasks || []).slice(0, 4));
      } catch (requestError) {
        setTasksError(
          requestError.response?.data?.message || "Unable to load your challenges."
        );
      } finally {
        setIsTasksLoading(false);
      }
    };

    fetchRecentTasks();
  }, []);

  const task = dashboard?.task;

  return (
    <DashboardLayout variant="poster" activeItem="Dashboard">
      {isLoading ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-[112px] animate-pulse rounded-2xl border border-[#e9eaf2] bg-white" />
            ))}
          </div>
          <div className="mt-7 h-64 animate-pulse rounded-2xl border border-[#e9eaf2] bg-white" />
        </>
      ) : error ? (
        <div role="alert" className="rounded-2xl border border-red-100 bg-white p-6">
          <p className="font-semibold text-red-700">{error}</p>
        </div>
      ) : (
        <>
          <div className="tb-dashboard-toolbar mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-[#858ba1]">A live snapshot of your company workspace.</p>
            <Link to="/tasks/create" className="tb-button inline-flex items-center gap-2 rounded-xl bg-[#11162a] px-4 py-2.5 text-xs font-extrabold text-white">
              <Plus size={15} /> Post a Challenge
            </Link>
          </div>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statCards(task, dashboard?.totalApplications).map((stat, index) => {
              const Icon = stat.icon;
              return (
                <article
                  key={stat.label}
                  className={`tb-dashboard-stat-card tb-rise tb-delay-${index + 1} rounded-2xl border border-[#e9eaf2] bg-white p-5 shadow-[0_6px_24px_rgba(36,38,79,0.025)]`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] font-semibold text-[#7a8199]">{stat.label}</span>
                    <span className={`tb-dashboard-stat-icon flex h-9 w-9 items-center justify-center rounded-xl ${stat.iconClass}`}>
                      <Icon size={17} />
                    </span>
                  </div>
                  <p className="tb-dashboard-stat-value mt-3 text-[27px] font-extrabold tracking-[-0.05em] text-[#222744] tabular-nums">{stat.value}</p>
                </article>
              );
            })}
          </section>

          <section className="tb-dashboard-panel mt-8 overflow-hidden rounded-[22px] border border-[#e8e9f2] bg-white shadow-[0_8px_28px_rgba(35,35,78,0.03)]">
            <div className="tb-dashboard-panel-heading flex flex-col justify-between gap-2 border-b border-[#ececf4] px-5 py-5 sm:flex-row sm:items-center sm:px-6">
              <div>
                <h2 className="text-[17px] font-extrabold tracking-[-0.03em] text-[#171c34]">Recent Challenges</h2>
                <p className="mt-1 text-xs text-[#838aa0]">Keep track of the opportunities you've posted.</p>
              </div>
              <Link to="/my-tasks" className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#315fea] transition hover:gap-2.5">
                View all <ArrowRight size={14} />
              </Link>
            </div>

            {isTasksLoading ? (
              <div className="space-y-3 p-5">
                {[1, 2, 3].map((item) => <div key={item} className="h-16 animate-pulse rounded-xl bg-[#f4f3fa]" />)}
              </div>
            ) : tasksError ? (
              <p className="px-6 py-7 text-sm font-medium text-red-700">{tasksError}</p>
            ) : recentTasks.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <span className="tb-dashboard-empty-icon mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eff4ff] text-[#315fea]">
                  <BriefcaseBusiness size={21} />
                </span>
                <h3 className="mt-4 text-sm font-extrabold text-[#202640]">Your first challenge starts here</h3>
                <p className="mt-1.5 text-xs text-[#838aa0]">Create a challenge and invite talented applicants to work on it.</p>
                <Link to="/tasks/create" className="tb-button mt-5 inline-flex items-center gap-2 rounded-xl bg-[#11162a] px-4 py-2.5 text-xs font-extrabold text-white">
                  Create a Challenge <Plus size={14} />
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-[#eff0f6]">
                {recentTasks.map((item) => (
                  <article key={item._id} className="tb-dashboard-list-row group flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="tb-dashboard-row-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#eff4ff] to-[#e4edff] text-[#315fea]">
                        <BriefcaseBusiness size={17} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="break-words text-sm font-extrabold text-[#202640] transition-colors group-hover:text-[#244fd4]">{item.title}</h3>
                        <p className="mt-1 text-[11px] text-[#838aa0]">
                          {item.category || "Engineering"} <span className="mx-1.5 text-[#c4c7d3]">•</span>
                          {item.createdAt
                            ? `Posted ${new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`
                            : "Recently posted"}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                      <span className="tb-dashboard-status rounded-full bg-[#e8f8f1] px-3 py-1.5 text-[10px] font-extrabold capitalize text-[#087a58]">
                        {item.isDeadlinePassed ? "Expired" : (item.status || "open").replace("_", " ")}
                      </span>
                      <Link
                        to={`/poster/tasks/${item._id}/applications`}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#315fea] transition hover:gap-2.5 hover:text-[#4e32c9]"
                      >
                        Applicants <ArrowRight size={13} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </DashboardLayout>
  );
}

export default PosterDashboard;
