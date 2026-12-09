import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";
import Reveal from "../components/ui/Reveal";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  Users,
  XCircle,
} from "../lib/icons";
import {
  getTaskApplications,
  updateApplicationStatus,
  getApplicationResume,
} from "../services/authService";

const statusStyles = {
  pending: "border-amber-100 bg-amber-50 text-amber-700",
  accepted: "border-emerald-100 bg-emerald-50 text-emerald-700",
  rejected: "border-red-100 bg-red-50 text-red-700",
};

const statusIcons = {
  pending: Clock3,
  accepted: CheckCircle2,
  rejected: XCircle,
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "Date unavailable";
  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (amount, currency) => {
  const value = Number(amount || 0).toLocaleString("en-IN");
  return currency === "INR" ? "₹" + value : (currency || "") + " " + value;
};

const TaskApplications = () => {
  const { taskId } = useParams();

  const [applications, setApplications] = useState([]);
  const [task, setTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [processingAction, setProcessingAction] = useState(null);
  const [resumeLoadingId, setResumeLoadingId] = useState(null);

  const fetchApplications = useCallback(async ({ refresh = false } = {}) => {
    if (refresh) setIsRefreshing(true);
    else setIsLoading(true);

    setError("");

    try {
      const response = await getTaskApplications(taskId);
      setTask(response.task || null);
      setApplications(response.applications || []);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "We couldn't load the applications. Please try again."
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [taskId]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => fetchApplications(), 0);
    return () => window.clearTimeout(timeoutId);
  }, [fetchApplications]);

  const handleStatusUpdate = async (applicationId, status) => {
    const confirmationMessage =
      status === "accepted"
        ? "Accept this applicant? The challenge will move to in progress and all other pending applications will be rejected."
        : "Reject this application? You can no longer accept this applicant unless the status is changed through a new application.";

    if (!window.confirm(confirmationMessage)) return;

    setProcessingAction({ id: applicationId, status });
    setError("");

    try {
      await updateApplicationStatus(applicationId, status);

      setApplications((current) =>
        current.map((application) => {
          if (application._id === applicationId) {
            return { ...application, status };
          }
          if (status === "accepted" && application.status === "pending") {
            return { ...application, status: "rejected" };
          }
          return application;
        })
      );
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "We couldn't update this application. Your list has been refreshed."
      );
      await fetchApplications({ refresh: true });
    } finally {
      setProcessingAction(null);
    }
  };

  const handleViewResume = async (applicationId) => {
    const resumeWindow = window.open("about:blank", "_blank");

    if (!resumeWindow) {
      setError("Your browser blocked the resume tab. Allow pop-ups for TaskBridge and try again.");
      return;
    }

    resumeWindow.opener = null;

    try {
      setResumeLoadingId(applicationId);
      setError("");

      const response = await getApplicationResume(applicationId);
      const resumeUrl = response.resume?.url;

      if (!resumeUrl) {
        throw new Error("The resume link was not returned by the server.");
      }

      resumeWindow.location.href = resumeUrl;
    } catch (requestError) {
      resumeWindow.close();
      setError(
        requestError.response?.data?.message ||
          requestError.message ||
          "Unable to open this resume."
      );
    } finally {
      setResumeLoadingId(null);
    }
  };

  const pendingCount = applications.filter((item) => item.status === "pending").length;
  const acceptedCount = applications.filter((item) => item.status === "accepted").length;
  const rejectedCount = applications.filter((item) => item.status === "rejected").length;

  if (isLoading) {
    return (
      <DashboardLayout variant="poster" activeItem="My Challenges">
        <div className="flex min-h-[52vh] items-center justify-center">
          <div className="text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-soft-blue text-brand">
              <LoaderCircle size={28} className="animate-spin" />
            </span>
            <p className="mt-4 text-sm font-semibold text-muted">Loading applications...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout variant="poster" activeItem="My Challenges">
      <section className="mx-auto max-w-6xl">
        <Reveal>
          <Link
            to="/my-tasks"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-brand"
          >
            <ArrowLeft size={17} />
            Back to My Challenges
          </Link>

          <div className="tb-rise relative mb-8 overflow-hidden rounded-[26px] bg-ink p-6 text-white shadow-xl shadow-blue-950/10 sm:p-8">
            <div className="pointer-events-none absolute -right-20 -top-36 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/15 bg-blue-200/10 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.16em] text-blue-200">
                  <BriefcaseBusiness size={14} />
                  COMPANY WORKSPACE
                </span>
                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">
                  Application review
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                  Review each candidate, read their message, and make a confident decision.
                </p>
                {task && (
                  <div className="mt-6 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
                    <p className="break-words text-base font-extrabold text-white">
                      {task.title}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
                        {task.category || "Web Development"}
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
                        {task.difficulty || "Intermediate"}
                      </span>
                      <span className="rounded-full bg-emerald-300/10 px-3 py-1.5 text-[11px] font-bold text-emerald-200">
                        {formatAmount(task.paymentAmount, task.currency)}
                      </span>
                      {task.deadline && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
                          <CalendarDays size={13} />
                          Deadline {formatDate(task.deadline)}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => fetchApplications({ refresh: true })}
                disabled={isRefreshing}
                className="tb-button inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/15 disabled:cursor-wait disabled:opacity-60"
              >
                <RefreshCw size={16} className={isRefreshing ? "animate-spin" : ""} />
                {isRefreshing ? "Refreshing..." : "Refresh list"}
              </button>
            </div>
          </div>
        </Reveal>

        {error && (
          <div role="alert" className="tb-auth-message mb-6 flex flex-col gap-3 rounded-2xl border border-red-100 bg-red-50 px-4 py-3.5 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
            <p className="leading-6">{error}</p>
            <button
              type="button"
              onClick={() => fetchApplications({ refresh: true })}
              disabled={isRefreshing}
              className="tb-button inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-50"
            >
              <RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} />
              Try again
            </button>
          </div>
        )}

        <div className="tb-stagger mb-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total applications", value: applications.length, tone: "blue", icon: Users },
            { label: "Awaiting review", value: pendingCount, tone: "amber", icon: Clock3 },
            { label: "Accepted", value: acceptedCount, tone: "green", icon: CheckCircle2 },
            { label: "Not selected", value: rejectedCount, tone: "slate", icon: XCircle },
          ].map((stat) => {
            const Icon = stat.icon;
            const tones = {
              blue: "bg-blue-50 text-brand",
              amber: "bg-amber-50 text-amber-700",
              green: "bg-emerald-50 text-emerald-700",
              slate: "bg-slate-100 text-slate-600",
            };
            return (
              <article key={stat.label} className="tb-card-hover rounded-2xl border border-border bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className={"flex h-10 w-10 items-center justify-center rounded-xl " + tones[stat.tone]}>
                    <Icon size={19} />
                  </span>
                  <span className="font-display text-2xl font-extrabold tabular-nums text-heading">
                    {stat.value}
                  </span>
                </div>
                <p className="mt-3 text-xs font-semibold text-muted">{stat.label}</p>
              </article>
            );
          })}
        </div>

        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-xl font-extrabold tracking-tight text-heading">
              Candidates
            </h2>
            <p className="mt-1 text-sm text-muted">
              {pendingCount > 0
                ? pendingCount + " application" + (pendingCount === 1 ? "" : "s") + " need your attention."
                : "You're up to date with all applications."}
            </p>
          </div>
          <span className="text-xs font-semibold text-muted">
            {applications.length} total
          </span>
        </div>

        {pendingCount > 0 && (
          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3.5">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-brand" />
            <p className="text-xs leading-5 text-blue-900">
              <span className="font-extrabold">Decision reminder:</span> accepting one applicant moves the challenge to in progress and automatically rejects the other pending applications.
            </p>
          </div>
        )}

        {applications.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-[#cfdcf5] bg-white px-6 py-14 text-center shadow-sm">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-soft-blue text-brand">
              <Users size={29} />
            </span>
            <h3 className="mt-5 font-display text-xl font-extrabold text-heading">
              No applications yet
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              When developers apply to this challenge, their messages and resumes will appear here for your review.
            </p>
            <Link
              to="/my-tasks"
              className="tb-button mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-hover"
            >
              Back to My Challenges
              <ArrowUpRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((application, index) => {
              const isPending = application.status === "pending";
              const isProcessing = processingAction?.id === application._id;
              const isResumeLoading = resumeLoadingId === application._id;
              const StatusIcon = statusIcons[application.status] || Clock3;
              const applicantName = application.applicantId?.name || "Unknown applicant";
              const initials = applicantName
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part.charAt(0).toUpperCase())
                .join("") || "U";

              return (
                <Reveal key={application._id} delay={Math.min(index * 55, 220)}>
                  <article className="tb-card-hover overflow-hidden rounded-[22px] border border-border bg-white shadow-sm">
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="flex min-w-0 items-center gap-3.5">
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e9efff] to-[#dce7ff] font-display text-base font-extrabold text-brand ring-1 ring-blue-100">
                            {initials}
                          </span>
                          <div className="min-w-0">
                            <h3 className="truncate font-display text-lg font-extrabold tracking-tight text-heading">
                              {applicantName}
                            </h3>
                            {application.applicantId?.email && (
                              <p className="mt-0.5 truncate text-xs text-muted">
                                {application.applicantId.email}
                              </p>
                            )}
                            <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium text-muted">
                              <CalendarDays size={13} />
                              Applied {formatDate(application.createdAt)}
                            </p>
                          </div>
                        </div>

                        <span className={"inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold capitalize " + (statusStyles[application.status] || "border-slate-100 bg-slate-100 text-slate-600")}>
                          <StatusIcon size={14} />
                          {application.status || "pending"}
                        </span>
                      </div>

                      <div className="mt-5 rounded-2xl border border-[#edf0f6] bg-[#f8faff] p-4 sm:p-5">
                        <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-brand">
                          Candidate introduction
                        </p>
                        <p className="whitespace-pre-wrap break-words text-sm leading-7 text-body">
                          {application.message || "No application message was provided."}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <button
                          type="button"
                          disabled={isResumeLoading}
                          onClick={() => handleViewResume(application._id)}
                          className="tb-button inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce5f5] bg-white px-4 py-2.5 text-sm font-bold text-brand hover:border-blue-200 hover:bg-soft-blue disabled:cursor-wait disabled:opacity-50"
                        >
                          {isResumeLoading ? (
                            <LoaderCircle size={16} className="animate-spin" />
                          ) : (
                            <FileText size={16} />
                          )}
                          {isResumeLoading ? "Opening resume..." : "View resume"}
                        </button>

                        {isPending ? (
                          <div className="flex flex-wrap justify-end gap-2.5">
                            <button
                              type="button"
                              disabled={Boolean(processingAction)}
                              onClick={() => handleStatusUpdate(application._id, "rejected")}
                              className="tb-button inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {isProcessing && processingAction?.status === "rejected" ? (
                                <LoaderCircle size={16} className="animate-spin" />
                              ) : (
                                <XCircle size={16} />
                              )}
                              {isProcessing && processingAction?.status === "rejected" ? "Rejecting..." : "Reject"}
                            </button>
                            <button
                              type="button"
                              disabled={Boolean(processingAction)}
                              onClick={() => handleStatusUpdate(application._id, "accepted")}
                              className="tb-button inline-flex items-center justify-center gap-2 rounded-xl bg-green px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-green-hover disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {isProcessing && processingAction?.status === "accepted" ? (
                                <LoaderCircle size={16} className="animate-spin" />
                              ) : (
                                <CheckCircle2 size={16} />
                              )}
                              {isProcessing && processingAction?.status === "accepted" ? "Accepting..." : "Accept applicant"}
                            </button>
                          </div>
                        ) : (
                          <p className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
                            <StatusIcon size={15} />
                            Decision recorded
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
};

export default TaskApplications;
