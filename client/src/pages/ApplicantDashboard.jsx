import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  XCircle,
} from "../lib/icons";

import { getApplicantDashboard, getMyApplications } from "../services/authService";
import DashboardLayout from "../components/layout/DashboardLayout";

const getStatusStyle = (status) => {
  const styles = {
    pending: "border-[#e9dcb7] bg-[#fff8e8] text-[#9a6a12]",
    accepted: "border-[#ccebdd] bg-[#e9f8f1] text-[#087a58]",
    rejected: "border-[#f2d7dc] bg-[#fff0f2] text-[#c34d5b]",
  };
  return styles[status] || "border-[#e5e6ef] bg-[#f5f6fa] text-[#737b93]";
};

const statCards = (stats) => [
  {
    label: "Applications",
    value: stats?.total ?? 0,
    icon: BriefcaseBusiness,
    iconClass: "bg-[#eff4ff] text-[#315fea]",
    valueClass: "text-[#222744]",
  },
  {
    label: "Pending",
    value: stats?.pending ?? 0,
    icon: Clock3,
    iconClass: "bg-[#fff6e8] text-[#ce8b21]",
    valueClass: "text-[#222744]",
  },
  {
    label: "Accepted",
    value: stats?.accepted ?? 0,
    icon: CheckCircle2,
    iconClass: "bg-[#e8f8f1] text-[#0d946b]",
    valueClass: "text-[#087a58]",
  },
  {
    label: "Rejected",
    value: stats?.rejected ?? 0,
    icon: XCircle,
    iconClass: "bg-[#fff0f2] text-[#d45c69]",
    valueClass: "text-[#222744]",
  },
];

function ApplicantDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [applications, setApplications] = useState([]);
  const [isApplicationsLoading, setIsApplicationsLoading] = useState(true);
  const [applicationsError, setApplicationsError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getApplicantDashboard();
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
    const fetchApplications = async () => {
      try {
        const response = await getMyApplications();
        setApplications(response.applications || []);
      } catch (requestError) {
        setApplicationsError(
          requestError.response?.data?.message || "Failed to load your applications."
        );
      } finally {
        setIsApplicationsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const stats = dashboard?.application;

  return (
    <DashboardLayout variant="applicant" activeItem="Dashboard">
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
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statCards(stats).map((stat, index) => {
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
                  <p className={`tb-dashboard-stat-value mt-3 text-[27px] font-extrabold tracking-[-0.05em] tabular-nums ${stat.valueClass}`}>
                    {stat.value}
                  </p>
                </article>
              );
            })}
          </section>

          <section id="applications" className="tb-dashboard-panel mt-8 overflow-hidden rounded-[22px] border border-[#e8e9f2] bg-white shadow-[0_8px_28px_rgba(35,35,78,0.03)]">
            <div className="tb-dashboard-panel-heading flex flex-col justify-between gap-2 border-b border-[#ececf4] px-5 py-5 sm:flex-row sm:items-center sm:px-6">
              <div>
                <h2 className="text-[17px] font-extrabold tracking-[-0.03em] text-[#171c34]">Recent Applications</h2>
                <p className="mt-1 text-xs text-[#838aa0]">Follow the progress of your submitted challenges.</p>
              </div>
              <span className="tb-dashboard-count-chip text-xs font-semibold text-[#858ba1]">{applications.length} application(s)</span>
            </div>

            {isApplicationsLoading ? (
              <div className="space-y-3 p-5">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="h-16 animate-pulse rounded-xl bg-[#f4f3fa]" />
                ))}
              </div>
            ) : applicationsError ? (
              <div className="p-6">
                <p className="text-sm font-semibold text-red-700">{applicationsError}</p>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-3 text-sm font-bold text-[#315fea] hover:text-[#4e32c9]"
                >
                  Reload dashboard
                </button>
              </div>
            ) : applications.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <span className="tb-dashboard-empty-icon mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eff4ff] text-[#315fea]">
                  <FileText size={21} />
                </span>
                <h3 className="mt-4 text-sm font-extrabold text-[#202640]">No applications yet</h3>
                <p className="mt-1.5 text-xs text-[#838aa0]">Your submitted applications will appear here.</p>
                <Link to="/tasks" className="tb-button mt-5 inline-flex items-center gap-2 rounded-xl bg-[#11162a] px-4 py-2.5 text-xs font-extrabold text-white">
                  Explore Challenges <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-[#eff0f6]">
                {applications.map((application) => {
                  const task = application.taskId;
                  const appliedDate = application.createdAt
                    ? new Date(application.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })
                    : "Recently";

                  return (
                    <article key={application._id} className="tb-dashboard-list-row group flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="tb-dashboard-row-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#eff4ff] to-[#e4edff] text-[#315fea]">
                          <BriefcaseBusiness size={17} />
                        </span>
                        <div className="min-w-0">
                          <h3 className="break-words text-sm font-extrabold text-[#202640] transition-colors group-hover:text-[#244fd4]">
                            {task?.title || "Task no longer available"}
                          </h3>
                          <p className="mt-1 text-[11px] text-[#838aa0]">
                            {task?.posterId?.name || "Unknown poster"} <span className="mx-1.5 text-[#c4c7d3]">•</span> Applied {appliedDate}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            {task?.category && <span className="rounded-full bg-[#eff4ff] px-2.5 py-1 text-[10px] font-bold text-[#5b4aab]">{task.category}</span>}
                            {task?.difficulty && <span className="rounded-full bg-[#f5f6fa] px-2.5 py-1 text-[10px] font-semibold text-[#727b95]">{task.difficulty}</span>}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                        <span className={`tb-dashboard-status rounded-full border px-3 py-1.5 text-[10px] font-extrabold capitalize ${getStatusStyle(application.status)}`}>
                          {application.status || "pending"}
                        </span>
                        {task?._id && (
                          <Link
                            to={`/tasks/${task._id}`}
                            aria-label={`View ${task.title || "challenge"}`}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[#9096aa] transition hover:bg-[#eff4ff] hover:text-[#315fea]"
                          >
                            <ExternalLink size={15} />
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </DashboardLayout>
  );
}

export default ApplicantDashboard;
