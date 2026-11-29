const test = require("node:test");
const assert = require("node:assert/strict");

const {
  createTaskSchema,
  updateTaskSchema,
} = require("./task.validator");

const validTask = {
  title: "Build a task management dashboard",
  description: "A detailed engineering challenge description. ".repeat(5),
  paymentAmount: "12500",
};

test("create schema applies safe category, difficulty, and skills defaults", () => {
  const result = createTaskSchema.safeParse(validTask);

  assert.equal(result.success, true);
  assert.equal(result.data.category, "Web Development");
  assert.equal(result.data.difficulty, "Intermediate");
  assert.deepEqual(result.data.requiredSkills, []);
  assert.equal(result.data.paymentAmount, 12500);
});

test("create schema accepts valid structured challenge metadata", () => {
  const result = createTaskSchema.safeParse({
    ...validTask,
    category: "AI / Machine Learning",
    difficulty: "Advanced",
    requiredSkills: ["Python", "Model evaluation"],
    deadline: "2099-06-01T23:59:59.000Z",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.category, "AI / Machine Learning");
  assert.equal(result.data.difficulty, "Advanced");
  assert.deepEqual(result.data.requiredSkills, ["Python", "Model evaluation"]);
  assert.ok(result.data.deadline instanceof Date);
});

test("create schema rejects more than ten required skills", () => {
  const result = createTaskSchema.safeParse({
    ...validTask,
    requiredSkills: Array.from({ length: 11 }, (_, index) => "Skill " + index),
  });

  assert.equal(result.success, false);
});

test("create schema rejects unsupported categories and past deadlines", () => {
  const invalidCategory = createTaskSchema.safeParse({
    ...validTask,
    category: "Unlisted category",
  });
  const pastDeadline = createTaskSchema.safeParse({
    ...validTask,
    deadline: "2000-01-01T00:00:00.000Z",
  });

  assert.equal(invalidCategory.success, false);
  assert.equal(pastDeadline.success, false);
});

test("update schema rejects empty and unknown-field updates", () => {
  assert.equal(updateTaskSchema.safeParse({}).success, false);
  assert.equal(
    updateTaskSchema.safeParse({ status: "completed" }).success,
    false
  );
});

test("update schema allows clearing an optional deadline", () => {
  const result = updateTaskSchema.safeParse({ deadline: null });

  assert.equal(result.success, true);
  assert.equal(result.data.deadline, null);
});
