const { default: mongoose } = require("mongoose");
const Task = require("../models/Task");
const Application = require("../models/Application");
const { createNotificationSafely } = require("../services/notification.service");
const {createTaskSchema, updateTaskSchema} = require("../validators/task.validator");
const { TASK_CATEGORIES, TASK_DIFFICULTIES } = require("../constants/task.constants");

const createTask = async(req, res, next)=>{
    try{

        const result = createTaskSchema.safeParse(req.body);

        if(!result.success){
            return res.status(400).json({
                success:false,
                message:"Validation failed",
                errors: result.error.issues.map((issue)=> ({
                    field: issue.path.join("."),
                    message:issue.message
                })),
            });
        }

        const task = await Task.create({
            ...result.data,
            posterId: req.user.id
        });

        return res.status(201).json({
            success:true,
            message:"Task created successfully",
            task
        });

    }catch(error){
        next(error);
    }
}

      
const escapeRegex = (value) =>
  [...value].map((character) =>
    "\\^$.*+?()[]{}|".includes(character) ? "\\" + character : character
  ).join("");

const getTasks = async (req, res, next) => {
  try {
    const page = req.query.page === undefined
      ? 1
      : Number(req.query.page);

    const limit = req.query.limit === undefined
      ? 5
      : Number(req.query.limit);

    if (!Number.isInteger(page) || page < 1) {
      return res.status(400).json({
        success: false,
        message: 'Page must be a positive integer',
      });
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      return res.status(400).json({
        success: false,
        message: 'Limit must be an integer between 1 and 100',
      });
    }

    const allowedStatuses = [
      'open',
      'in_progress',
      'completed',
      'closed',
    ];

    const status = req.query.status;
    const category = req.query.category;
    const difficulty = req.query.difficulty;
    const query = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const sortKey = req.query.sort || "newest";

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task status',
      });
    }

    if (category && !TASK_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task category",
      });
    }

    if (difficulty && !TASK_DIFFICULTIES.includes(difficulty)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task difficulty",
      });
    }

    if (query.length > 80) {
      return res.status(400).json({
        success: false,
        message: "Search query must be 80 characters or fewer",
      });
    }

    const sortOptions = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      reward_low: { paymentAmount: 1, createdAt: -1 },
      reward_high: { paymentAmount: -1, createdAt: -1 },
    };

    if (!Object.prototype.hasOwnProperty.call(sortOptions, sortKey)) {
      return res.status(400).json({
        success: false,
        message: "Invalid sort option",
      });
    }

    const conditions = [];

    if (status) {
      conditions.push({ status });
    }

    // Legacy tasks created before metadata was introduced use these defaults.
    if (category) {
      conditions.push(
        category === "Web Development"
          ? {
              $or: [
                { category: "Web Development" },
                { category: { $exists: false } },
                { category: null },
              ],
            }
          : { category }
      );
    }

    if (difficulty) {
      conditions.push(
        difficulty === "Intermediate"
          ? {
              $or: [
                { difficulty: "Intermediate" },
                { difficulty: { $exists: false } },
                { difficulty: null },
              ],
            }
          : { difficulty }
      );
    }

    if (status === "open") {
      const now = new Date();
      conditions.push({
        $or: [
          { deadline: { $exists: false } },
          { deadline: null },
          { deadline: { $gt: now } },
        ],
      });
    }

    if (query) {
      const safeQuery = new RegExp(escapeRegex(query), "i");
      conditions.push({
        $or: [
          { title: safeQuery },
          { description: safeQuery },
          { requiredSkills: safeQuery },
        ],
      });
    }

    const filter =
      conditions.length > 1
        ? { $and: conditions }
        : conditions[0] || {};

    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .sort(sortOptions[sortKey])
        .skip(skip)
        .limit(limit)
        .populate('posterId', 'name')
        .lean(),

      Task.countDocuments(filter),
    ]);

    const tasksWithDeadlineState = tasks.map((task) => ({
      ...task,
      isDeadlinePassed: Boolean(
        task.deadline && new Date(task.deadline).getTime() < Date.now()
      ),
    }));

    return res.status(200).json({
      success: true,
      message: 'Tasks fetched successfully',
      tasks: tasksWithDeadlineState,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

const getTaskById = async(req, res, next)=>{
  try{

    const {id}= req.params;

    if(!mongoose.isValidObjectId(id)){
      return res.status(400).json({
        success:false,
        message:"Invalid Task Id."
      });
    }

    const task = await Task.findById(id)
                 .populate('posterId','name')
                 .lean()
     
    if(!task){
      return res.status(404).json({
        success:false,
        message:"Task not found"
      });
    }    
    
    const isDeadlinePassed = Boolean(
      task.deadline && new Date(task.deadline).getTime() < Date.now()
    );

    return res.status(200).json({
      success:true,
      message:"Task fetched successfully..",
      task,
      isDeadlinePassed,
    });

  }catch(error){
    next(error);
  }
}

const updateTask = async(req, res, next)=>{
  try{

    const{id} = req.params;
    if(!mongoose.isValidObjectId(id)){
      return res.status(400).json({
        success:false,
        message:"Invalid task ID"
      });
    }

    const result = updateTaskSchema.safeParse(req.body);
    if(!result.success){
      return res.status(400).json({
        success:false,
        message:"Validation failed",
        errors: result.error.issues.map((issues)=>({
          field:issues.path.join('.'),
          message:issues.message
        }))
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id:id,
        posterId:req.user.id,
        status:"open"
      },
      {$set: result.data},
      {
        new:true,
        runValidators:true
      }
    );

    if(!task){
      const existingTask = await Task.findById(id).select("posterId status");

      if(!existingTask){
        return res.status(404).json({
          success:false,
          message:"Task not found"
        });
      }

      if(existingTask.posterId.toString() !== req.user.id){
        return res.status(403).json({
          success:false,
          message:"You are not authorized to update this task"
        });
      }

      return res.status(409).json({
        success:false,
        message:"Only open tasks can be updated"
      });
    }

    return res.status(200).json({
      success:true,
      message:"Task updated successfully",
      task
    })

  }catch(error){
    next(error);
  }
}

const closeTask = async(req, res,next)=>{
  try{

    const {id} = req.params;
     if(!mongoose.isValidObjectId(id)){
      return res.status(400).json({
        success:false,
        message:"Invalid Tasd id"
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id:id,
        posterId:req.user.id,
        status:'open'
      },{
        $set:{status:'closed'},
      },
      {new:true, runValidators:true}
    );

    if(!task){
      const existingTask = await Task.exists({_id: id});
      
      if(!existingTask){
        return res.status(404).json({
          success:false,
          message:"Invalid Task id"
        });
      }

      return res.status(403).json({
        success:false,
        message:"Invalid Task, not owened by you, no longer exists"
      });
    }

    return res.status(200).json({
      success:true,
      message:"Task closed successfully."
    })

  }catch(error){
    next(error);
  }
}

const completeTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    // Only the owner can complete an in-progress task.
    const task = await Task.findOneAndUpdate(
      {
        _id: id,
        posterId: req.user.id,
        status: "in_progress",
      },
      {
        $set: { status: "completed" },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      const existingTask = await Task.findById(id)
        .select("posterId status");

      if (!existingTask) {
        return res.status(404).json({
          success: false,
          message: "Task not found",
        });
      }

      if (existingTask.posterId.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "You are not authorized to complete this task",
        });
      }

      return res.status(409).json({
        success: false,
        message: "Only in-progress tasks can be completed",
      });
    }

    try {
      const acceptedApplication = await Application.findOne({
        taskId: task._id,
        status: "accepted",
      })
        .select("_id applicantId")
        .lean();

      if (acceptedApplication) {
        await createNotificationSafely({
          recipientId: acceptedApplication.applicantId,
          actorId: req.user.id,
          type: "task_completed",
          title: "Challenge completed",
          message: "The poster marked \"" + task.title + "\" as completed.",
          href: "/tasks/" + task._id,
          taskId: task._id,
          applicationId: acceptedApplication._id,
        });
      }
    } catch (notificationError) {
      console.error("Unable to notify the accepted applicant:", notificationError.message);
    }

    return res.status(200).json({
      success: true,
      message: "Task marked as completed successfully",
      task: {
        _id: task._id,
        status: task.status,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getMyTasks = async (req, res, next) => {
  try {
    const posterId = req.user.id;

    const tasks = await Task.find({ posterId })
      .sort({ createdAt: -1 })
      .lean();

    const tasksWithDeadlineState = tasks.map((task) => ({
      ...task,
      isDeadlinePassed: Boolean(
        task.deadline && new Date(task.deadline).getTime() < Date.now()
      ),
    }));

    return res.status(200).json({
      success: true,
      message: "Your tasks fetched successfully",
      tasks: tasksWithDeadlineState,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {createTask, getTasks, getTaskById, updateTask, closeTask, getMyTasks, completeTask};