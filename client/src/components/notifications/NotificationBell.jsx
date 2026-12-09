import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  CheckCheck,
  CheckCircle2,
  FileText,
  Trophy,
  XCircle,
} from "../../lib/icons";

import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "../../services/authService";
import { useAuth } from "../../context/authContext";

const notificationIcons = {
  application_submitted: FileText,
  application_accepted: CheckCircle2,
  application_rejected: XCircle,
  task_completed: Trophy,
};

function NotificationBell() {
  const { isAuthenticated, isLoading } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isMarkingAll, setIsMarkingAll] = useState(false);
  const rootRef = useRef(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [error, setError] = useState("");

  const loadNotifications = useCallback(async () => {
    try {
      const response = await getNotifications(6);
      setNotifications(response.notifications || []);
      setUnreadCount(response.unreadCount || 0);
      setError("");
    } catch {
      setError("Notifications are temporarily unavailable.");
    }
  }, []);

  useEffect(() => {
    if (isLoading || !isAuthenticated) return undefined;

    const initialTimeout = window.setTimeout(loadNotifications, 0);
    const pollInterval = window.setInterval(loadNotifications, 60000);

    return () => {
      window.clearTimeout(initialTimeout);
      window.clearInterval(pollInterval);
    };
  }, [isLoading, isAuthenticated, loadNotifications]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleMarkRead = async (notification) => {
    setIsOpen(false);
    if (notification.readAt) return;

    try {
      await markNotificationRead(notification._id);
      setNotifications((current) =>
        current.map((item) =>
          item._id === notification._id
            ? { ...item, readAt: new Date().toISOString() }
            : item
        )
      );
      setUnreadCount((current) => Math.max(0, current - 1));
    } catch {
      setError("Unable to update this notification.");
    }
  };

  const handleMarkAllRead = async () => {
    if (unreadCount === 0 || isMarkingAll) return;

    try {
      setIsMarkingAll(true);
      await markAllNotificationsRead();
      const readAt = new Date().toISOString();
      setNotifications((current) =>
        current.map((item) => ({ ...item, readAt }))
      );
      setUnreadCount(0);
      setError("");
    } catch {
      setError("Unable to mark notifications as read.");
    } finally {
      setIsMarkingAll(false);
    }
  };

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="tb-button tb-notification-trigger relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5eaf2] text-[#69718a] transition hover:border-[#bfd1ff] hover:bg-[#eff4ff] hover:text-[#315fea]"
        aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-extrabold text-white ring-2 ring-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="tb-popover-enter tb-notification-popover absolute right-0 top-full z-50 mt-3 w-[min(92vw,390px)] overflow-hidden rounded-2xl border border-[#e5eaf2] bg-white shadow-2xl shadow-slate-950/15">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-sm font-extrabold text-slate-950">Notifications</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {unreadCount} unread updates
              </p>
            </div>
            <button
              type="button"
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0 || isMarkingAll}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 transition hover:text-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckCheck size={14} />
              {isMarkingAll ? "Updating..." : "Mark all read"}
            </button>
          </div>

          {error && (
            <p role="alert" className="border-b border-amber-100 bg-amber-50 px-5 py-2.5 text-xs text-amber-800">
              {error}
            </p>
          )}

          {notifications.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <Bell size={25} className="mx-auto text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-slate-700">
                You're all caught up
              </p>
              <p className="mt-1 text-xs text-slate-500">
                New application activity will appear here.
              </p>
            </div>
          ) : (
            <div className="max-h-[60vh] overflow-y-auto">
              {notifications.map((notification) => {
                const Icon = notificationIcons[notification.type] || Bell;
                const unread = !notification.readAt;

                return (
                  <Link
                    key={notification._id}
                    to={notification.href || "/notifications"}
                    onClick={() => handleMarkRead(notification)}
                    className={
                      unread
                        ? "tb-notification-popover-row flex gap-3 border-b border-[#e9eef8] bg-[#f3f7ff] px-4 py-4 transition hover:bg-[#eff4ff]"
                        : "tb-notification-popover-row flex gap-3 border-b border-[#eff1f6] px-4 py-4 transition hover:bg-[#fbfcff]"
                    }
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                      <Icon size={17} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-xs font-bold text-slate-900">
                          {notification.title}
                        </span>
                        {unread && <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-slate-600">
                        {notification.message}
                      </span>
                      <span className="mt-1.5 block text-[10px] font-medium text-slate-400">
                        {new Date(notification.createdAt).toLocaleString("en-IN", {
                          day: "numeric",
                          month: "short",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          )}

          <div className="border-t border-slate-100 px-5 py-3 text-center">
            <Link
              to="/notifications"
              onClick={() => setIsOpen(false)}
              className="text-xs font-bold text-blue-700 transition hover:text-blue-900"
            >
              View all notifications
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
