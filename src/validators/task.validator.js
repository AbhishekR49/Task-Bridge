const { z } = require("zod");
const {
  TASK_CATEGORIES,
  TASK_DIFFICULTIES,
} = require("../constants/task.constants");

const taskSkillSchema = z.string().trim().min(1).max(30);
const futureDeadlineSchema = z.coerce.date().refine(
  (date) => date.getTime() > Date.now(),
  { message: "Deadline must be in the future" }
);

const createTaskSchema = z.object({
  title: z.string().trim().min(5).max(120),
  description: z.string().trim().min(200).max(5000),
  paymentAmount: z.coerce.number().positive(),
  currency: z.literal("INR").default("INR"),
  category: z.enum(TASK_CATEGORIES).default("Web Development"),
  difficulty: z.enum(TASK_DIFFICULTIES).default("Intermediate"),
  requiredSkills: z.array(taskSkillSchema).max(10).default([]),
  deadline: futureDeadlineSchema.optional(),
});

const updateTaskSchema = z.object({
  title: z.string().trim().min(5).max(120).optional(),
  description: z.string().trim().min(200).max(5000).optional(),
  paymentAmount: z.coerce.number().positive().optional(),
  currency: z.literal("INR").optional(),
  category: z.enum(TASK_CATEGORIES).optional(),
  difficulty: z.enum(TASK_DIFFICULTIES).optional(),
  requiredSkills: z.array(taskSkillSchema).max(10).optional(),
  deadline: futureDeadlineSchema.nullable().optional(),
}).strict().refine(
  (data) => Object.keys(data).length > 0,
  { message: "Provide at least one field to update" }
);

module.exports = {
  createTaskSchema,
  updateTaskSchema,
};
