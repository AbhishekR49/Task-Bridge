const mongoose = require("mongoose");

const savedTaskSchema = new mongoose.Schema(
  {
    applicantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },
  },
  { timestamps: true }
);

savedTaskSchema.index({ applicantId: 1, taskId: 1 }, { unique: true });
savedTaskSchema.index({ applicantId: 1, createdAt: -1 });

module.exports = mongoose.model("SavedTask", savedTaskSchema);
