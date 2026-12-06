import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";
import Reveal from "../components/ui/Reveal";
import {
  Bell,
  CheckCheck,
  CheckCircle2,
  Clock3,
  FileText,
  RefreshCw,
  Trophy,
  XCircle,
} from "../lib/icons";

import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "../services/authService";

const notificationIcons = {
  application_submitted: FileText,
  application_accepted: CheckCircle2,
  application_rejected: XCircle,
  task_completed: Trophy,
};

const formatDate = (value) =>
  new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isMarkingAll, setIsMarkingAll] = useState(false);
  const [markingId, setMarkingId] = useState(null);

  const loadNotifications = useCallback(async () => {
    try {
      setError("");
      const response = await getNotifications(50);
      setNotifications(response.notifications || []);
      setUnreadCount(response.unreadCount || 0);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "We couldn't load your notifications. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      loadNotifications();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadNotifications]);

  const handleMarkRead = async (notification) => {
    if (notification.readAt) return;

    try {
      setMarkingId(notification._id);
      await markNotificationRead(notification._id);
      const readAt = new Date().toISOString();

      setNotifications((current) =>
        current.map((item) =>
          item._id === notification._id ? { ...item, readAt } : item
        )
      );
      setUnreadCount((current) => Math.max(0, current - 1));
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to update this notification."
      );
    } finally {
      setMarkingId(null);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      setIsMarkingAll(true);
      await markAllNotificationsRead();
      const readAt = new Date().toISOString();

      setNotifications((current) =>
        current.map((item) => ({ ...item, readAt }))
      );
      setUnreadCount(0);
      setError("");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to mark notifications as read."
      );
    } finally {
      setIsMarkingAll(false);
    }
  };

  return (
    <DashboardLayout activeItem="Notifications">
    <main className="tb-notifications-page min-h-[calc(100vh-72px)] bg-[#f5f8fc]">
      <section className="tb-notifications-heading border-b border-[#e5eaf2] bg-white">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-5 px-5 py-10 sm:flex-row sm:items-end sm:px-8 sm:py-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#eff4ff] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#315fea]">
              <Bell size={14} />
              Activity center
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#121a2d] sm:text-4xl">
              Notifications
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#566178] sm:text-base">
              Stay up to date on applications and challenge progress.
            </p>
          </div>

          <button
            type="button"
            onClick={handleMarkAllRead}
            disabled={unreadCount === 0 || isMarkingAll}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e5eaf2] bg-white px-4 py-3 text-sm font-bold text-[#344057] transition hover:border-[#c7d8ff] hover:bg-[#eff4ff] hover:text-[#315fea] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={17} />
            {isMarkingAll ? "Updating..." : "Mark all as read"}
          </button>
        </div>
      </section>

      <Reveal className="mx-auto max-w-5xl px-5 py-9 sm:px-8 sm:py-12">
      <section>
        <div className="tb-notifications-count mb-5 flex items-center justify-between">
          <p className="text-sm font-semibold text-[#344057]">
            Recent activity
          </p>
          <span className="tb-notifications-unread rounded-full bg-[#eff4ff] px-3 py-1 text-xs font-bold text-[#315fea]">
            {unreadCount} unread
          </span>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:flex-row sm:items-center"
          >
            <p>{error}</p>
            <button
              type="button"
              onClick={loadNotifications}
              className="inline-flex shrink-0 items-center gap-2 font-bold hover:text-red-900"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        )}

        {isLoading ? (
          <div className="tb-stagger space-y-3">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-28 animate-pulse rounded-2xl border border-[#e5eaf2] bg-white"
              />
            ))}
          </div>
        ) : notifications.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#d8e0eb] bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eff4ff] text-[#315fea]">
              <Bell size={28} />
            </div>
            <h2 className="mt-5 text-xl font-bold text-[#121a2d]">
              You're all caught up
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#566178]">
              When someone applies to your challenge or your application
              changes, you'll see an update here.
            </p>
            <Link
              to="/tasks"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#121a2d] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#244fd4]"
            >
              Explore challenges
            </Link>
          </div>
        ) : (
          <div className="tb-notifications-list space-y-3">
            {notifications.map((notification) => {
              const Icon =
                notificationIcons[notification.type] || Bell;
              const isUnread = !notification.readAt;

              return (
                <Link
                  key={notification._id}
                  to={notification.href || "/notifications"}
                  onClick={() => handleMarkRead(notification)}
                  className={
                    isUnread
                      ? "tb-notification-row tb-card-hover flex gap-4 rounded-2xl border border-[#c7d8ff] bg-[#eff4ff] p-5 shadow-sm transition hover:border-[#91b0ff] hover:bg-[#eff4ff]"
                      : "tb-notification-row flex gap-4 rounded-2xl border border-[#e5eaf2] bg-white p-5 transition hover:border-[#d8e0eb] hover:shadow-sm"
                  }
                >
                  <div
                    className={
                      isUnread
                        ? "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#dce7ff] text-[#315fea]"
                        : "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f0f3f8] text-[#566178]"
                    }
                  >
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-bold text-[#121a2d]">
                        {notification.title}
                      </h2>
                      {isUnread && (
                        <span className="rounded-full bg-[#315fea] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">
                          New
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm leading-6 text-[#566178]">
                      {notification.message}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#818ba1]">
                      <Clock3 size={13} />
                      {formatDate(notification.createdAt)}
                    </span>
                  </div>

                  {markingId === notification._id && (
                    <span className="self-center text-xs font-semibold text-[#315fea]">
                      Updating
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </section>
      </Reveal>
    </main>
    </DashboardLayout>
  );
}

export default Notifications;
