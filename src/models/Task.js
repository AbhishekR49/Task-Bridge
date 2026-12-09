const { default: mongoose } = require("mongoose");
const { TASK_CATEGORIES, TASK_DIFFICULTIES } = require("../constants/task.constants");

const taskSchema = new mongoose.Schema({
    posterId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    title:{
        type:String,
        required:true,
        trim:true,
        minlength:5,
        maxlength:150
    },
     description:{
        type:String,
        required:true,
        trim: true,
        minlength:20,
        maxlength:5000
    },
    paymentAmount:{
        type:Number,
        required:true,
        min:0
    },
    currency:{
        type:String,
        required:true,
        default:"INR",
        enum:["INR"]
    },
    category: {
        type: String,
        enum: TASK_CATEGORIES,
        default: "Web Development",
        required: true,
    },
    difficulty: {
        type: String,
        enum: TASK_DIFFICULTIES,
        default: "Intermediate",
        required: true,
    },
    requiredSkills: {
        type: [{
            type: String,
            trim: true,
            maxlength: 30,
        }],
        default: [],
        validate: {
            validator: (skills) => skills.length <= 10,
            message: "A task can have at most 10 required skills",
        },
    },
    deadline: {
        type: Date,
        default: null,
    },
    sourceType: {
        type: String,
        enum: ["platform", "open_source"],
        default: "platform",
        index: true,
    },
    sourceOrganization: {
        type: String,
        trim: true,
        maxlength: 120,
        default: null,
    },
    sourceRepository: {
        type: String,
        trim: true,
        maxlength: 160,
        default: null,
    },
    sourceUrl: {
        type: String,
        trim: true,
        maxlength: 500,
        default: null,
    },
    sourceLabel: {
        type: String,
        trim: true,
        maxlength: 160,
        default: null,
    },
    rewardNote: {
        type: String,
        trim: true,
        maxlength: 300,
        default: null,
    },
    sourceVerifiedAt: {
        type: Date,
        default: null,
    },
    status:{
        type:String,
        enum:["open", "in_progress", "completed", "closed"],
        default:"open",
        required:true,
    },
},{
    timestamps:true
});

taskSchema.index({posterId: 1, createdAt: -1});
taskSchema.index({status: 1, createdAt: -1});
taskSchema.index({category: 1, status: 1, createdAt: -1});
taskSchema.index({difficulty: 1, status: 1, createdAt: -1});


const Task = mongoose.model("Task", taskSchema);

module.exports = Task;