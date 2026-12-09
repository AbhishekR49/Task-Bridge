
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Code2,
  FileText,
  Layers3,
  LoaderCircle,
  LockKeyhole,
  RefreshCw,
  Send,
  ShieldCheck,
  Upload,
} from "../lib/icons";

import { getTaskById, applyToTask, getMyApplications } from "../services/authService";
import { useAuth } from "../context/authContext";

const MAX_RESUME_SIZE = 5 * 1024 * 1024;
const ACCEPTED_RESUME_TYPES = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

const formatAmount = (task) => {
  if (task.sourceType === "open_source") return "No cash reward listed";
  const value = Number(task.paymentAmount).toLocaleString("en-IN");

  return task.currency === "INR"
    ? `₹${value}`
    : `${task.currency} ${value}`;
};

const formatDate = (date) => {
  if (!date) return "Recently posted";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

function TaskDetails() {
  const { id } = useParams();
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [task, setTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const [message, setMessage] = useState("");
  const [resume, setResume] = useState(null);
  const [applicationError, setApplicationError] = useState("");
  const [applicationSuccess, setApplicationSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [existingApplication, setExistingApplication] = useState(null);
  const [isCheckingApplication, setIsCheckingApplication] = useState(false);
  const [applicationStatusError, setApplicationStatusError] = useState("");
  const [applicationCheckVersion, setApplicationCheckVersion] = useState(0);
  const fileInputRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    const fetchTask = async () => {
      try {
        setIsLoading(true);
        setPageError("");

        const response = await getTaskById(id);

        if (isMounted) {
          setTask({
            ...response.task,
            isDeadlinePassed: response.isDeadlinePassed,
          });
        }
      } catch (error) {
        if (isMounted) {
          setPageError(
            error.response?.data?.message ||
              "Unable to load this challenge."
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchTask();

    return () => {
      isMounted = false;
    };
  }, [id]);

  useEffect(() => {
    if (isAuthLoading) return undefined;

    if (!isAuthenticated || user?.role !== "applicant") {
      return undefined;
    }

    let isMounted = true;
    const timeoutId = window.setTimeout(async () => {
      try {
        setIsCheckingApplication(true);
        setApplicationStatusError("");
        const response = await getMyApplications();
        const application = (response.applications || []).find((item) => {
          const appliedTaskId = item.taskId?._id || item.taskId;
          return String(appliedTaskId) === String(id);
        });
        if (isMounted) setExistingApplication(application || null);
      } catch (requestError) {
        if (isMounted) {
          setApplicationStatusError(
            requestError.response?.data?.message ||
              "Unable to verify whether you have already applied."
          );
        }
      } finally {
        if (isMounted) setIsCheckingApplication(false);
      }
    }, 0);

    return () => {
      isMounted = false;
      window.clearTimeout(timeoutId);
    };
  }, [id, isAuthLoading, isAuthenticated, user?.role, applicationCheckVersion]);
  const handleApplicationSubmit = async (event) => {
    event.preventDefault();

    setApplicationError("");
    setApplicationSuccess("");

    if (message.trim().length < 20 || message.trim().length > 2000) {
      setApplicationError(
        "Your application message must contain 20–2,000 characters."
      );
      return;
    }

    if (!resume) {
      setApplicationError("Please upload your resume.");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await applyToTask(id, {
        message: message.trim(),
        resume,
      });

      setApplicationSuccess(
        response.message || "Your application was submitted successfully."
      );

      setMessage("");
      setResume(null);

      removeResume();
    } catch (error) {
      setApplicationError(
        error.response?.data?.message ||
          "Application submission failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResumeChange = (event) => {
    const selectedFile = event.target.files?.[0] || null;
    if (!selectedFile) return;

    const extension = selectedFile.name.split(".").pop()?.toLowerCase();
    const expectedMimeType = ACCEPTED_RESUME_TYPES[extension];
    const hasValidType =
      Boolean(expectedMimeType) &&
      (!selectedFile.type || selectedFile.type === expectedMimeType);

    if (!hasValidType) {
      setResume(null);
      setApplicationError("Please choose a PDF or DOCX resume.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > MAX_RESUME_SIZE) {
      setResume(null);
      setApplicationError("Your resume must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setApplicationError("");
    setResume(selectedFile);
  };

  const removeResume = () => {
    setResume(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f5f8fc]">
        <div className="text-center">
          <LoaderCircle
            size={34}
            className="mx-auto animate-spin text-blue-600"
          />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading challenge details...
          </p>
        </div>
      </div>
    );
  }

  if (pageError || !task) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f5f8fc] px-5">
        <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-9 text-center shadow-sm">
          <Code2 size={35} className="mx-auto text-slate-400" />

          <h2 className="mt-5 text-2xl font-bold text-[#121a2d]">
            Challenge not found
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {pageError || "This challenge may have been removed."}
          </p>

          <Link
            to="/tasks"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#121a2d] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900"
          >
            <ArrowLeft size={16} />
            Back to challenges
          </Link>
        </div>
      </div>
    );
  }

  const deadlinePassed = Boolean(task.isDeadlinePassed);
  const isExternalOpportunity = task.sourceType === "open_source";
  const isOpen = task.status === "open" && !deadlinePassed && !isExternalOpportunity;
  const isApplicant = user?.role === "applicant";
  const applicationMessageLength = message.trim().length;

  return (
    <main className="min-h-screen bg-[#f5f8fc]">

      {/* Header */}
      <section className="relative overflow-hidden bg-[#121a2d]">
        <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="tb-rise relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <Link
            to="/tasks"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to challenges
          </Link>

          <div className="mt-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-1.5 text-xs font-semibold text-blue-200">
                <Code2 size={14} />
                {isExternalOpportunity ? "Verified public project issue" : "Engineering challenge"}
              </span>

              <span
                className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                  isOpen
                    ? "bg-emerald-300/15 text-emerald-300"
                    : "bg-white/10 text-slate-300"
                }`}
              >
                {deadlinePassed ? "deadline passed" : task.status?.replace("_", " ")}
              </span>
            </div>

            <h1 className="mt-6 min-w-0 break-words [overflow-wrap:anywhere] text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              {task.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
              {isExternalOpportunity
                ? "Explore this publicly listed engineering issue and continue to the original project repository for contribution instructions."
                : "Review the challenge requirements, understand the reward, and submit your application to get started."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <BriefcaseBusiness size={16} />
                {task.sourceOrganization || task.posterId?.name || "Task poster"}
              </span>

              <span className="flex items-center gap-2">
                <CalendarDays size={16} />
                {isExternalOpportunity ? "Source checked" : "Posted"} {formatDate(isExternalOpportunity ? task.sourceVerifiedAt : task.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_370px]">

        {/* Left: Challenge information */}
        <div className="space-y-7">

          {/* Reward */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#315fea] to-[#121a2d] p-7 text-white shadow-lg shadow-blue-950/10 sm:p-9">
            <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full border-[25px] border-white/5" />

            <div className="relative flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-blue-200">
                  {isExternalOpportunity ? "Reward disclosure" : "Challenge reward"}
                </p>

                <p className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {formatAmount(task)}
                </p>

                <p className="mt-3 text-sm text-blue-200">
                  {isExternalOpportunity
                    ? "No cash reward is listed in the upstream issue"
                    : "Reward offered by the task poster"}
                </p>
              </div>

              <div className="hidden h-16 w-16 items-center justify-center rounded-2xl bg-white/10 sm:flex">
                <CircleDollarSign size={34} className="text-emerald-300" />
              </div>
            </div>
          </div>

          {/* Challenge metadata */}
          <article className="tb-card-hover rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm sm:p-9">
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Category
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-slate-800">
                  <Layers3 size={16} className="text-blue-600" />
                  {task.category || "Web Development"}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Difficulty
                </p>
                <p className="mt-2 text-sm font-bold text-slate-800">
                  {task.difficulty || "Intermediate"}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Application deadline
                </p>
                <p className="mt-2 text-sm font-bold text-slate-800">
                  {task.deadline ? formatDate(task.deadline) : "No fixed deadline"}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Required skills
              </p>
              {task.requiredSkills?.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {task.requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-slate-500">
                  The poster has not listed specific required skills.
                </p>
              )}
            </div>
          </article>

          {/* Description */}
          <article className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <FileText size={21} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  The challenge
                </p>

                <h2 className="mt-1 text-xl font-bold text-[#121a2d]">
                  What you'll be working on
                </h2>
              </div>
            </div>

            <div className="mt-7 min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-sm leading-8 text-slate-600 sm:text-base">
              {task.description}
            </div>
          </article>

          {/* Poster information */}
          <article className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <BriefcaseBusiness size={21} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  {isExternalOpportunity ? "Original project" : "Opportunity posted by"}
                </p>

                <h2 className="mt-1 text-xl font-bold text-[#121a2d]">
                  {task.sourceOrganization || task.posterId?.name || "Task poster"}
                </h2>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              {isExternalOpportunity
                ? "This opportunity is sourced from a public issue in the project's official repository. TaskBridge is an independent discovery platform and is not affiliated with or endorsed by the organization."
                : <>This challenge was published on {formatDate(task.createdAt)}. Review the requirements carefully before submitting your application.</>}
            </p>
            {isExternalOpportunity && task.sourceUrl && (
              <a
                href={task.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-700 transition hover:bg-blue-100"
              >
                View original issue <ArrowUpRight size={15} />
              </a>
            )}
          </article>
        </div>

        {/* Right: Application panel */}
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-lg shadow-blue-950/5">

            <div className="bg-[#121a2d] p-6 text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                  {isExternalOpportunity ? "External contribution" : "Take the next step"}
                </span>

                <ArrowUpRight size={20} className="text-emerald-300" />
              </div>

              <h2 className="mt-4 text-2xl font-bold">
                {isExternalOpportunity ? "Continue to the project" : "Ready to take on this challenge?"}
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                {isExternalOpportunity
                  ? "Contribution instructions, review, and acceptance are managed by the original maintainers."
                  : "Introduce yourself and explain why you're a good fit."}
              </p>
            </div>

            <div className="p-6">

              {isExternalOpportunity ? (
                <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-violet-700">
                    External open-source contribution
                  </p>
                  <h3 className="mt-2 font-bold text-[#121a2d]">
                    Contribute to {task.sourceOrganization}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {task.rewardNote || "No cash reward is listed on the original issue. Contribution review and acceptance are handled by the upstream maintainers."}
                  </p>
                  {task.sourceRepository && (
                    <p className="mt-3 text-xs font-semibold text-slate-500">
                      Repository: {task.sourceRepository}
                    </p>
                  )}
                  {task.sourceUrl && (
                    <a
                      href={task.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tb-button mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#121a2d] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-900"
                    >
                      Continue to official issue <ArrowUpRight size={16} />
                    </a>
                  )}
                  {task.sourceVerifiedAt && (
                    <p className="mt-3 text-[10px] leading-5 text-slate-500">
                      Source last verified {formatDate(task.sourceVerifiedAt)}. Check the original issue for current status and contribution rules.
                    </p>
                  )}
                </div>
              ) : !isOpen ? (
                <div className="rounded-2xl bg-slate-50 p-5 text-center">
                  <LockKeyhole
                    size={25}
                    className="mx-auto text-slate-400"
                  />

                  <h3 className="mt-3 font-bold text-[#121a2d]">
                    Applications unavailable
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {deadlinePassed ? "The application deadline has passed." : "This challenge is no longer accepting applications."}
                  </p>
                </div>
              ) : !isAuthenticated ? (
                <div className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <LockKeyhole size={25} />
                  </div>

                  <h3 className="mt-4 font-bold text-[#121a2d]">
                    Login to apply
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Sign in with your applicant account to submit your
                    application.
                  </p>

                  <Link
                    to="/login"
                    state={{ from: { pathname: "/tasks/" + id } }}
                    className="tb-button mt-6 flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-bold text-white transition hover:bg-brand-hover"
                  >
                    Login to continue
                    <ChevronRight size={17} />
                  </Link>
                </div>
              ) : !isApplicant ? (
                <div className="rounded-2xl bg-amber-50 p-5 text-center">
                  <BriefcaseBusiness
                    size={26}
                    className="mx-auto text-amber-600"
                  />

                  <h3 className="mt-3 font-bold text-[#121a2d]">
                    Applicant accounts only
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    You are signed in as a poster. Switch to an applicant
                    account to apply for challenges.
                  </p>
                </div>
              ) : isCheckingApplication ? (
                <div className="rounded-2xl bg-slate-50 p-6 text-center">
                  <LoaderCircle size={24} className="mx-auto animate-spin text-blue-600" />
                  <p className="mt-3 text-sm font-semibold text-slate-700">Checking your application...</p>
                </div>
              ) : applicationStatusError ? (
                <div role="alert" className="rounded-2xl border border-red-100 bg-red-50 p-5 text-center">
                  <p className="text-sm leading-6 text-red-700">{applicationStatusError}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setApplicationStatusError("");
                      setIsCheckingApplication(true);
                      setApplicationCheckVersion((version) => version + 1);
                    }}
                    className="tb-button mt-4 inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-bold text-red-700 hover:bg-red-50"
                  >
                    <RefreshCw size={15} />
                    Check again
                  </button>
                </div>
              ) : existingApplication ? (
                <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                  <div className="flex items-center gap-2 text-blue-800">
                    <CheckCircle2 size={20} />
                    <h3 className="font-bold">You have already applied</h3>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Your application is on record. You can follow its progress from your applicant dashboard.</p>
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Application status</span>
                    <span className={existingApplication.status === "accepted" ? "rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold capitalize text-emerald-700" : existingApplication.status === "rejected" ? "rounded-full bg-red-50 px-3 py-1 text-xs font-bold capitalize text-red-700" : "rounded-full bg-amber-50 px-3 py-1 text-xs font-bold capitalize text-amber-700"}>{existingApplication.status || "pending"}</span>
                  </div>
                  <Link to="/applicant/dashboard" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#121a2d] px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900">Open applicant dashboard <ArrowUpRight size={16} /></Link>
                </div>
              ) : applicationSuccess ? (
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5 text-center">
                  <CheckCircle2
                    size={34}
                    className="mx-auto text-emerald-600"
                  />

                  <h3 className="mt-3 font-bold text-emerald-800">
                    Application submitted!
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-emerald-700">
                    {applicationSuccess}
                  </p>

                  <Link
                    to="/applicant/dashboard"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:text-emerald-900"
                  >
                    Go to dashboard
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              ) : (
                <form
                  onSubmit={handleApplicationSubmit}
                  className="tb-stagger space-y-6"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <label
                        htmlFor="application-message"
                        className="text-sm font-bold text-heading"
                      >
                        Why are you a good fit?
                      </label>
                      <span className="rounded-full bg-soft-blue px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-brand">
                        Required
                      </span>
                    </div>

                    <p className="mb-3 text-xs leading-5 text-muted">
                      Share relevant skills, experience, and how you would approach the challenge.
                    </p>

                    <textarea
                      id="application-message"
                      value={message}
                      onChange={(event) => {
                        setMessage(event.target.value);
                        setApplicationError("");
                      }}
                      rows={6}
                      minLength={20}
                      maxLength={2000}
                      required
                      aria-describedby="application-message-help"
                      placeholder="Hi, I'm interested in this challenge because..."
                      className="tb-control w-full resize-y rounded-2xl border border-[#e2e9f5] bg-[#f9fbff] px-4 py-3.5 text-sm leading-7 text-heading outline-none transition placeholder:text-[#a0a9ba] focus:bg-white"
                    />

                    <div className="mt-2 flex items-center justify-between gap-3">
                      <p id="application-message-help" className="text-[11px] leading-5 text-muted">
                        Minimum 20 characters
                      </p>
                      <span className={applicationMessageLength >= 20 ? "text-xs font-bold text-emerald-600" : "text-xs font-semibold text-muted"}>
                        {applicationMessageLength.toLocaleString("en-IN")} / 2,000
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <label
                        htmlFor="resume-upload"
                        className="text-sm font-bold text-heading"
                      >
                        Your resume
                      </label>
                      <span className="text-[10px] font-extrabold uppercase tracking-wide text-muted">
                        Required
                      </span>
                    </div>

                    <label
                      htmlFor="resume-upload"
                      className="tb-application-upload group flex cursor-pointer flex-col items-center rounded-2xl border border-dashed border-blue-200 bg-[#f7f9ff] px-4 py-6 text-center transition hover:border-brand hover:bg-soft-blue/70"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand shadow-sm transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                        <Upload size={22} />
                      </span>
                      <span className="mt-3 text-sm font-bold text-heading">
                        {resume ? "Replace selected resume" : "Choose a resume"}
                      </span>
                      <span className="mt-1 text-xs text-muted">
                        PDF or DOCX · Maximum file size 5 MB
                      </span>
                      <span className="mt-3 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-brand shadow-sm">
                        Browse files
                      </span>
                    </label>

                    <input
                      ref={fileInputRef}
                      id="resume-upload"
                      type="file"
                      accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      required
                      disabled={isSubmitting}
                      onChange={handleResumeChange}
                      aria-describedby="resume-upload-help"
                      className="sr-only"
                    />

                    <p id="resume-upload-help" className="mt-2 text-[11px] leading-5 text-muted">
                      Upload the latest version of your resume so the poster can review your background.
                    </p>

                    {resume && (
                      <div className="tb-application-file-enter mt-3 flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
                          <FileText size={19} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-bold text-heading">
                            {resume.name}
                          </p>
                          <p className="mt-1 text-[11px] font-medium text-muted">
                            {(resume.size / 1024).toFixed(0)} KB · Ready to upload
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={removeResume}
                          disabled={isSubmitting}
                          className="tb-icon-action rounded-lg px-2.5 py-2 text-xs font-bold text-[#68738a] hover:bg-white hover:text-red-600 disabled:opacity-50"
                          aria-label="Remove selected resume"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>

                  {applicationError && (
                    <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700">
                      <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                      <span>{applicationError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="tb-button flex w-full items-center justify-center gap-2.5 rounded-2xl bg-brand px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-600/15 transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <LoaderCircle size={18} className="animate-spin" />
                        Submitting your application...
                      </>
                    ) : (
                      <>
                        Submit application
                        <Send size={17} />
                      </>
                    )}
                  </button>

                  <div className="flex items-start gap-2.5 rounded-xl bg-[#f7f9fd] px-3.5 py-3 text-[11px] leading-5 text-muted">
                    <ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                    Your application and resume are shared securely with the task poster.
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/80 p-4">
            <Clock3 size={18} className="mt-0.5 shrink-0 text-blue-700" />

            <p className="text-xs leading-6 text-blue-900">
              Take time to understand the requirements before applying.
              A thoughtful application is better than a generic one.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default TaskDetails;
