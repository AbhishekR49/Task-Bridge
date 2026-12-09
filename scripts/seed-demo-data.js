require("dotenv").config();

const { randomBytes } = require("node:crypto");
const mongoose = require("mongoose");
const User = require("../src/models/User");
const Task = require("../src/models/Task");

const PRODUCTION_CONFIRMATION =
  "SEED_TASKBRIDGE_DEMO_LISTINGS_TO_PRODUCTION";

const posters = [
  { key: "northstar", name: "Northstar Labs" },
  { key: "careloop", name: "CareLoop Studio" },
  { key: "finedge", name: "FinEdge Works" },
  { key: "orbit", name: "Orbit Learning" },
  { key: "cloudkite", name: "CloudKite Systems" },
  { key: "civicstack", name: "CivicStack Studio" },
];

const demoTasks = [
  {
    poster: "northstar",
    title: "Build a metrics dashboard for a subscription SaaS",
    description:
      "Northstar Labs is preparing a new workspace for early-stage subscription teams. Build a responsive analytics dashboard that turns product and billing events into clear, decision-ready views. The first release should include KPI cards, a monthly recurring revenue trend, churn and retention summaries, and a filterable table of recent accounts. Use realistic local JSON fixtures, handle loading and empty states, and keep the interface accessible on mobile and desktop. Deliver the source code, a short setup guide, and screenshots of the key views.",
    paymentAmount: 18000,
    category: "Web Development",
    difficulty: "Intermediate",
    requiredSkills: ["React", "JavaScript", "Tailwind CSS", "Charts"],
    status: "open",
    postedDaysAgo: 2,
    deadlineDaysFromNow: 21,
  },
  {
    poster: "careloop",
    title: "Design an accessible mobile onboarding flow",
    description:
      "CareLoop Studio wants to simplify the first-run experience for a wellness appointment application. Design and implement a mobile-first onboarding flow covering account preferences, notification choices, and a clear confirmation state. Focus on readable forms, keyboard accessibility, helpful validation, and a calm visual hierarchy. Use fictional profile data only; no real patient or health information is involved. Provide reusable components, a short interaction walkthrough, and notes explaining the accessibility decisions.",
    paymentAmount: 22000,
    category: "Mobile Development",
    difficulty: "Intermediate",
    requiredSkills: ["React Native", "TypeScript", "Accessibility", "Forms"],
    status: "open",
    postedDaysAgo: 1,
    deadlineDaysFromNow: 16,
  },
  {
    poster: "finedge",
    title: "Prototype an AI ticket triage assistant",
    description:
      "FinEdge Works is exploring ways to help a small support team sort incoming product questions. Build a proof of concept that classifies synthetic support tickets by topic and urgency, explains the predicted category, and lets a reviewer correct the result. Include a small evaluation set, a transparent confidence indicator, and a fallback for uncertain predictions. Keep the implementation modular so a hosted model can be connected later. Do not send private or customer data to external services.",
    paymentAmount: 35000,
    category: "AI / Machine Learning",
    difficulty: "Advanced",
    requiredSkills: ["Python", "LLM APIs", "Prompt Design", "Evaluation"],
    status: "open",
    postedDaysAgo: 3,
    deadlineDaysFromNow: 30,
  },
  {
    poster: "northstar",
    title: "Create a reusable design system for a SaaS workspace",
    description:
      "Northstar Labs needs a compact design system to make a growing SaaS workspace feel consistent. Audit the sample screens, define typography and color tokens, and create reusable patterns for buttons, form controls, cards, tables, alerts, and empty states. Include desktop and mobile behavior, focus states, and guidance for common spacing decisions. Deliver a Figma library or documented component set, plus examples showing how the patterns fit together across two representative screens.",
    paymentAmount: 14000,
    category: "UI / UX",
    difficulty: "Intermediate",
    requiredSkills: ["Figma", "Design Systems", "Responsive UI", "Accessibility"],
    status: "open",
    postedDaysAgo: 5,
    deadlineDaysFromNow: 20,
  },
  {
    poster: "cloudkite",
    title: "Automate CI/CD for a containerized Node.js API",
    description:
      "CloudKite Systems is standardizing delivery for a small Node.js service. Create a repeatable CI pipeline that installs locked dependencies, runs linting and tests, builds a Docker image, and publishes an artifact for a staging deployment. Add sensible caching, environment separation, and clear failure output. Document the required repository secrets without including real credentials, and provide a rollback note. The work should run against a sample service and must not deploy to any live customer environment.",
    paymentAmount: 28000,
    category: "DevOps / Cloud",
    difficulty: "Advanced",
    requiredSkills: ["Docker", "GitHub Actions", "Node.js", "CI/CD"],
    status: "open",
    postedDaysAgo: 7,
    deadlineDaysFromNow: 12,
  },
  {
    poster: "orbit",
    title: "Build a learning engagement analytics report",
    description:
      "Orbit Learning wants a clearer picture of how learners use its practice portal. Analyze a synthetic event dataset and produce a concise report covering weekly active learners, lesson completion, repeat sessions, and cohort retention. Explain data cleaning decisions, call out limitations in the sample, and include a small set of charts that a non-technical stakeholder can understand. Deliver reproducible analysis code, the final report, and a brief list of product questions the results suggest.",
    paymentAmount: 16000,
    category: "Data Science",
    difficulty: "Intermediate",
    requiredSkills: ["Python", "Pandas", "SQL", "Data Visualization"],
    status: "open",
    postedDaysAgo: 4,
    deadlineDaysFromNow: 28,
  },
  {
    poster: "civicstack",
    title: "Review authentication controls for a startup MVP",
    description:
      "CivicStack Studio is preparing a security review of a deliberately small demo API. Review its authentication and authorization flow for common implementation weaknesses, especially token handling, role checks, input validation, and unsafe error responses. Produce a prioritized findings report with reproduction notes and practical fixes. Work only against the supplied local test application and synthetic accounts; do not scan public systems, production services, or third-party infrastructure.",
    paymentAmount: 25000,
    category: "Cybersecurity",
    difficulty: "Advanced",
    requiredSkills: ["OWASP", "API Security", "JWT", "Node.js"],
    status: "open",
    postedDaysAgo: 8,
    deadlineDaysFromNow: 14,
  },
  {
    poster: "finedge",
    title: "Integrate a sandbox payment reconciliation API",
    description:
      "FinEdge Works needs a small integration layer that compares payment events from a mock gateway with internal order records. Build a Node.js API adapter with input validation, idempotency handling, useful error responses, and a reconciliation summary for matched, missing, and duplicated events. Use sandbox fixtures only and keep secrets in environment variables. Include unit tests for partial failures and a README explaining how another developer can run the integration locally.",
    paymentAmount: 32000,
    category: "Web Development",
    difficulty: "Advanced",
    requiredSkills: ["Node.js", "Express", "MongoDB", "API Integration"],
    status: "open",
    postedDaysAgo: 2,
    deadlineDaysFromNow: 25,
  },
  {
    poster: "orbit",
    title: "Develop a habit tracking app prototype",
    description:
      "Orbit Learning is testing a lightweight habit tracker for students who want a simple daily routine. Build a mobile-first prototype with habit creation, daily check-ins, streak summaries, and an encouraging empty state. Persist the demo data locally and make the main interactions usable with a keyboard and screen reader. Keep the experience focused rather than adding social features or complex account settings. Share a short walkthrough and the component structure when the prototype is ready.",
    paymentAmount: 9000,
    category: "Mobile Development",
    difficulty: "Beginner",
    requiredSkills: ["React Native", "JavaScript", "Mobile UI"],
    status: "in_progress",
    postedDaysAgo: 11,
    deadlineDaysFromNow: 5,
  },
  {
    poster: "careloop",
    title: "Build a knowledge-base search assistant",
    description:
      "CareLoop Studio wants to help its internal team find answers across a small collection of product guides. Create a search assistant that retrieves the most relevant passages, shows the source title beside each answer, and gracefully says when the available documents do not contain enough information. Use the included fictional FAQ content, keep retrieval logic separate from the interface, and add a small set of evaluation questions. Do not connect real medical records or personal customer data.",
    paymentAmount: 20000,
    category: "AI / Machine Learning",
    difficulty: "Intermediate",
    requiredSkills: ["JavaScript", "Embeddings", "RAG", "Vector Search"],
    status: "open",
    postedDaysAgo: 6,
    deadlineDaysFromNow: 18,
  },
  {
    poster: "cloudkite",
    title: "Implement role-aware audit logs for an admin portal",
    description:
      "CloudKite Systems is extending an internal project portal and needs an auditable record of important actions. Add a server-side audit log for role changes, task updates, and account security events, recording the actor, action, target, and timestamp. Design access rules so ordinary users cannot read administrative events, and avoid logging passwords, tokens, or other secrets. Include tests for authorization boundaries and a short note on retention and future indexing.",
    paymentAmount: 24000,
    category: "Web Development",
    difficulty: "Advanced",
    requiredSkills: ["Express.js", "MongoDB", "RBAC", "Testing"],
    status: "in_progress",
    postedDaysAgo: 9,
    deadlineDaysFromNow: 8,
  },
  {
    poster: "civicstack",
    title: "Create a cloud spend reporting dashboard",
    description:
      "CivicStack Studio has completed a small reporting exercise using synthetic monthly cloud invoices. The dashboard summarizes spend by service, compares the current month with the previous period, and highlights unusual cost changes. The finished example includes a responsive layout, clear chart labels, and a short methodology note so viewers understand that the figures are illustrative rather than billing data from a real account. Use the sample CSV and document how the report can be refreshed.",
    paymentAmount: 12000,
    category: "Data Science",
    difficulty: "Intermediate",
    requiredSkills: ["SQL", "Data Visualization", "JavaScript", "CSV"],
    status: "completed",
    postedDaysAgo: 15,
    deadlineDaysFromNow: 2,
  },
  {
    poster: "northstar",
    title: "Create a browser extension for API request notes",
    description:
      "Northstar Labs has closed this sample exercise after reviewing a browser extension prototype. The original brief asked for a lightweight side panel where developers could save notes beside a request URL, search previous notes, and export a local JSON backup. The completed example focused on a minimal permission set, clear empty states, and local-only storage. This closed listing remains in the demo dataset so viewers can see how non-open challenge statuses appear in the marketplace.",
    paymentAmount: 7000,
    category: "Other",
    difficulty: "Beginner",
    requiredSkills: ["JavaScript", "Browser APIs", "Chrome Extensions"],
    status: "closed",
    postedDaysAgo: 16,
    deadlineDaysFromNow: 1,
  },
];

const daysAgo = (days) =>
  new Date(Date.now() - days * 24 * 60 * 60 * 1000);

const daysFromNow = (days) =>
  new Date(Date.now() + days * 24 * 60 * 60 * 1000);

async function getOrCreateDemoPosters() {
  const posterIds = new Map();

  for (const poster of posters) {
    const email = "demo-" + poster.key + "@taskbridge.invalid";
    let user = await User.findOne({ email });

    if (!user) {
      user = new User({
        name: poster.name,
        email,
        // Random, undisclosed password: demo poster accounts cannot be used to log in.
        password: randomBytes(48).toString("hex"),
        role: "poster",
      });
      await user.save();
      console.log("Created demo poster:", poster.name);
    } else if (user.role !== "poster") {
      throw new Error(
        "A reserved demo email is already used by a non-poster account: " + email
      );
    }

    posterIds.set(poster.key, user._id);
  }

  return posterIds;
}

async function seedDemoTasks() {
  const posterIds = await getOrCreateDemoPosters();
  let inserted = 0;
  let skipped = 0;

  for (const taskData of demoTasks) {
    const posterId = posterIds.get(taskData.poster);
    const existing = await Task.findOne({
      posterId,
      title: taskData.title,
    }).select("_id");

    if (existing) {
      skipped += 1;
      continue;
    }

    const task = new Task({
      posterId,
      title: taskData.title,
      description: taskData.description,
      paymentAmount: taskData.paymentAmount,
      currency: "INR",
      category: taskData.category,
      difficulty: taskData.difficulty,
      requiredSkills: taskData.requiredSkills,
      deadline: daysFromNow(taskData.deadlineDaysFromNow),
      status: taskData.status,
      isDemo: true,
    });

    const createdAt = daysAgo(taskData.postedDaysAgo);
    task.createdAt = createdAt;
    task.updatedAt = createdAt;

    await task.save({ timestamps: false });
    inserted += 1;
    console.log("Added demo task:", taskData.title);
  }

  return { inserted, skipped, total: demoTasks.length };
}

async function main() {
  const productionMode = process.argv.includes("--allow-production");
  const isProduction = process.env.NODE_ENV === "production";

  if (isProduction) {
    if (!productionMode) {
      throw new Error(
        "Production seeding is blocked. Use --allow-production only after reviewing the README instructions."
      );
    }

    if (
      process.env.DEMO_SEED_CONFIRMATION !== PRODUCTION_CONFIRMATION
    ) {
      throw new Error(
        "Production confirmation is missing. Set DEMO_SEED_CONFIRMATION to the exact value documented in the README."
      );
    }
  } else {
    if (productionMode) {
      throw new Error(
        "--allow-production can only be used when NODE_ENV=production."
      );
    }

    if (process.env.ALLOW_DEMO_SEED !== "true") {
      throw new Error(
        "Demo seeding is opt-in. Set ALLOW_DEMO_SEED=true in your local demo environment."
      );
    }
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured.");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const databaseName = mongoose.connection.name;

  if (!isProduction && !/(demo|sample|test)/i.test(databaseName)) {
    throw new Error(
      "Safety stop: local demo seeding requires a database name containing demo, sample, or test. Current database: " +
        databaseName
    );
  }

  console.log("Connected to database:", databaseName);

  const summary = await seedDemoTasks();

  console.log("");
  console.log("Demo data seeding complete.");
  console.log("Tasks inserted:", summary.inserted);
  console.log("Existing demo tasks left unchanged:", summary.skipped);
  console.log("Dataset size:", summary.total);
  console.log("No existing tasks or user accounts were deleted or overwritten.");
}

main()
  .catch((error) => {
    console.error("Demo data seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
