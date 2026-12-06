const Notification = require("../models/Notification");

const createNotificationSafely = async (data) => {
  try {
    return await Notification.create(data);
  } catch (error) {
    console.error("Unable to create notification:", error.message);
    return null;
  }
};

const createNotificationsSafely = async (items) => {
  if (!items?.length) return [];

  try {
    return await Notification.insertMany(items, { ordered: false });
  } catch (error) {
    console.error("Unable to create all notifications:", error.message);
    return [];
  }
};

module.exports = {
  createNotificationSafely,
  createNotificationsSafely,
};
