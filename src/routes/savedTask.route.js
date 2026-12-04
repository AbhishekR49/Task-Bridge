const express = require("express");
const { authenticate, authorize } = require("../middlewares/auth.middleware");
const {
  saveTask,
  getSavedTasks,
  removeSavedTask,
} = require("../controllers/savedTask.controller");

const router = express.Router();

router.use(authenticate, authorize("applicant"));

router.get("/", getSavedTasks);
router.post("/:taskId", saveTask);
router.delete("/:taskId", removeSavedTask);

module.exports = router;
