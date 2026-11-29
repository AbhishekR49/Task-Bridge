const mongoose = require("mongoose");
const Task = require("../models/Task");
const SavedTask = require("../models/SavedTask");

const validateTaskId = (taskId, res) => {
  if (!mongoose.isValidObjectId(taskId)) {
    res.status(400).json({
      success: false,
      message: "Invalid task ID",
    });
    return false;
  }

  return true;
};

const saveTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    if (!validateTaskId(taskId, res)) return;

    const taskExists = await Task.exists({ _id: taskId });
    if (!taskExists) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const savedTask = await SavedTask.findOneAndUpdate(
      {
        applicantId: req.user.id,
        taskId,
      },
      {
        $setOnInsert: {
          applicantId: req.user.id,
          taskId,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      saved: true,
      message: "Task added to your saved list",
      savedTaskId: savedTask._id,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({
        success: true,
        saved: true,
        message: "Task is already in your saved list",
      });
    }

    next(error);
  }
};

const getSavedTasks = async (req, res, next) => {
  try {
    const savedEntries = await SavedTask.find({
      applicantId: req.user.id,
    })
      .sort({ createdAt: -1 })
      .populate({
        path: "taskId",
        select: "title description paymentAmount currency status posterId createdAt category difficulty requiredSkills deadline",
        populate: {
          path: "posterId",
          select: "name",
        },
      })
      .lean();

    const savedTasks = savedEntries
      .filter((entry) => entry.taskId)
      .map((entry) => ({
        ...entry.taskId,
        isDeadlinePassed: Boolean(
          entry.taskId.deadline &&
            new Date(entry.taskId.deadline).getTime() < Date.now()
        ),
        savedId: entry._id,
        savedAt: entry.createdAt,
      }));

    return res.status(200).json({
      success: true,
      count: savedTasks.length,
      savedTasks,
    });
  } catch (error) {
    next(error);
  }
};

const removeSavedTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    if (!validateTaskId(taskId, res)) return;

    const savedTask = await SavedTask.findOneAndDelete({
      applicantId: req.user.id,
      taskId,
    });

    if (!savedTask) {
      return res.status(404).json({
        success: false,
        message: "This task is not in your saved list",
      });
    }

    return res.status(200).json({
      success: true,
      saved: false,
      message: "Task removed from your saved list",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  saveTask,
  getSavedTasks,
  removeSavedTask,
};
