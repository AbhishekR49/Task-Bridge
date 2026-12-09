require("dotenv").config();

const { randomBytes } = require("node:crypto");
const mongoose = require("mongoose");
const User = require("../src/models/User");
const Task = require("../src/models/Task");

const PRODUCTION_CONFIRMATION =
  "SEED_VERIFIED_EXTERNAL_OPPORTUNITIES_TO_PRODUCTION";

const rewardNote =
  "No cash reward is listed in the upstream issue. This is an open-source contribution, not paid employment. Maintainers control review and acceptance; a merge or reward is not guaranteed.";

const opportunities = [
  {
    repository: "kestra-io/kestra",
    issueNumber: 23500,
    organization: "Kestra",
    title: "Show flow descriptions in a lightweight Markdown tooltip",
    description:
      "The Kestra flows list currently opens a full-height drawer when a user clicks the help icon, even when the flow description is only a sentence or two. The upstream issue requests a Markdown tooltip on hover so users can inspect several descriptions without repeatedly opening and closing a drawer. Long descriptions should retain a path to the full text. Review the current flows list and tooltip components, implement the interaction accessibly, and add coverage for short and long descriptions.",
    category: "Web Development",
    difficulty: "Beginner",
    skills: ["Vue.js", "TypeScript", "UI Accessibility", "Component Testing"],
    expectedLabels: ["good first issue"],
  },
  {
    repository: "kestra-io/kestra",
    issueNumber: 23454,
    organization: "Kestra",
    title: "Format DATE, TIME and DATETIME values correctly in form review",
    description:
      "Kestra's FORM review step currently renders DATE, TIME and DATETIME values as raw JavaScript or UTC strings. In time zones such as Asia/Kolkata, a date can appear on the previous day and a time-only input can appear as a full GMT date. The upstream issue asks the review step to preserve the value and format the user selected. Inspect the input wizard's recap formatting, handle each input type deliberately, and add tests covering a non-UTC time zone.",
    category: "Web Development",
    difficulty: "Intermediate",
    skills: ["TypeScript", "Vue.js", "Date and Time", "Unit Testing"],
    expectedLabels: ["good first issue"],
  },
  {
    repository: "strapi/strapi",
    issueNumber: 28977,
    organization: "Strapi",
    title: "Keep admin onboarding working when analytics is blocked",
    description:
      "A reported Strapi 5 admin onboarding bug leaves the first-admin setup page stuck when a browser or network blocker prevents the analytics registration request from completing. The upstream report includes a reproduction project and identifies the Finish and Skip actions as affected. Investigate the onboarding submit flow, make analytics failure non-blocking for onboarding navigation, and add regression coverage for blocked or failed analytics requests.",
    category: "Web Development",
    difficulty: "Intermediate",
    skills: ["React", "TypeScript", "Async Error Handling", "Testing"],
    expectedLabels: [],
  },
  {
    repository: "langgenius/dify",
    issueNumber: 48050,
    organization: "Dify (LangGenius)",
    title: "Add a duplicate-code analysis baseline for the Dify repository",
    description:
      "A public Dify issue proposes running jscpd against the repository to measure duplicated code. The report identifies cloned blocks and duplicated lines across multiple languages. Turn the experiment into a maintainable quality check: define the command and baseline, decide which generated or vendored paths should be excluded, document how developers can reproduce the report, and keep the check useful without producing noisy results.",
    category: "DevOps / Cloud",
    difficulty: "Intermediate",
    skills: ["JavaScript", "Python", "Static Analysis", "CI"],
    expectedLabels: ["good first issue"],
  },
  {
    repository: "appwrite/appwrite",
    issueNumber: 16630,
    organization: "Appwrite",
    title: "Port the Preimages hook to the Rust database adapter",
    description:
      "Appwrite's public issue describes a missing Preimages hook in the Rust utopia-database adapter. The requested behavior includes capturing pre-write document images after the outermost transaction commits, excluding rolled-back writes and retries, handling unconfirmed commits, and matching the existing PHP compatibility behavior. This is an advanced database and Rust contribution requiring unit and compatibility tests; read the full issue and linked specifications before attempting it.",
    category: "Other",
    difficulty: "Advanced",
    skills: ["Rust", "Database Transactions", "Concurrency", "Integration Testing"],
    expectedLabels: [],
  },
  {
    repository: "facebook/react",
    issueNumber: 38691,
    organization: "React (Meta)",
    title: "Fix the published React Compiler runtime directive warning",
    description:
      "A public issue reports that react-compiler-runtime's published distribution includes a top-level use no memo directive. Downstream Rollup and Rolldown builds can emit MODULE_LEVEL_DIRECTIVE warnings when dependencies are bundled. Investigate the package build and distribution pipeline, distinguish source-only compiler hints from published runtime output, and add a regression check so generated artifacts do not reintroduce the warning.",
    category: "Web Development",
    difficulty: "Advanced",
    skills: ["JavaScript", "React", "Package Publishing", "Rollup / Rolldown"],
    expectedLabels: [],
  },
];

const apiHeaders = {
  Accept: "application/vnd.github+json",
  "User-Agent": "TaskBridge-External-Opportunity-Curator",
  "X-GitHub-Api-Version": "2022-11-28",
};

if (process.env.GITHUB_TOKEN) {
  apiHeaders.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
}

const issueUrl = (repository, issueNumber) =>
  "https://api.github.com/repos/" + repository + "/issues/" + issueNumber;

async function verifyIssue(opportunity) {
  const response = await fetch(
    issueUrl(opportunity.repository, opportunity.issueNumber),
    { headers: apiHeaders }
  );

  if (!response.ok) {
    throw new Error(
      "GitHub verification failed for " +
        opportunity.repository +
        "#" +
        opportunity.issueNumber +
        " (HTTP " +
        response.status +
        "). Set GITHUB_TOKEN if the API rate limit has been reached."
    );
  }

  const issue = await response.json();

  if (issue.pull_request) {
    throw new Error("The source URL is a pull request, not an issue.");
  }

  const labels = (issue.labels || []).map((label) => label.name);
  const missingLabels = opportunity.expectedLabels.filter(
    (label) => !labels.includes(label)
  );

  return {
    issue,
    labels,
    isOpen: issue.state === "open",
    isUnassigned: !(issue.assignees || []).length,
    requiredLabelsPresent: missingLabels.length === 0,
  };
}

async function getCuratorAccount() {
  const email = "community-curator@taskbridge.internal";
  let curator = await User.findOne({ email });

  if (!curator) {
    curator = new User({
      name: "TaskBridge Community",
      email,
      password: randomBytes(48).toString("hex"),
      role: "poster",
    });
    await curator.save();
    console.log("Created internal curator account.");
  }

  if (curator.role !== "poster") {
    throw new Error("The reserved TaskBridge curator account has an unexpected role.");
  }

  return curator._id;
}

function toTaskDocument(opportunity, verification, posterId) {
  const issue = verification.issue;

  return {
    posterId,
    title: opportunity.title,
    description: opportunity.description,
    paymentAmount: 0,
    currency: "INR",
    category: opportunity.category,
    difficulty: opportunity.difficulty,
    requiredSkills: opportunity.skills,
    deadline: null,
    status:
      verification.isOpen &&
      verification.isUnassigned &&
      verification.requiredLabelsPresent
        ? "open"
        : "closed",
    sourceType: "open_source",
    sourceOrganization: opportunity.organization,
    sourceRepository: opportunity.repository,
    sourceUrl: issue.html_url,
    sourceLabel:
      "GitHub issue #" +
      issue.number +
      (verification.labels.includes("good first issue")
        ? " · good first issue"
        : ""),
    rewardNote,
    sourceVerifiedAt: new Date(),
  };
}

async function syncOpportunities() {
  const posterId = await getCuratorAccount();
  let inserted = 0;
  let updated = 0;
  let skipped = 0;

  for (const opportunity of opportunities) {
    const verification = await verifyIssue(opportunity);
    const issue = verification.issue;
    const sourceUrl = issue.html_url || issueUrl(
      opportunity.repository,
      opportunity.issueNumber
    );

    // Do not add new opportunities that are closed, assigned, or missing a
    // required maintainer label. Keep already-listed records but mark them
    // closed when they are no longer available to new contributors.
    const isEligible =
      verification.isOpen &&
      verification.isUnassigned &&
      verification.requiredLabelsPresent;

    const existing = await Task.findOne({ sourceUrl });

    if (!isEligible && !existing) {
      skipped += 1;
      console.log(
        "Skipped no-longer-eligible issue:",
        opportunity.repository + "#" + opportunity.issueNumber
      );
      continue;
    }

    const document = toTaskDocument(opportunity, verification, posterId);

    if (existing) {
      await Task.updateOne(
        { _id: existing._id },
        {
          $set: {
            status: document.status,
            sourceVerifiedAt: document.sourceVerifiedAt,
            sourceLabel: document.sourceLabel,
          },
        }
      );
      updated += 1;
      console.log(
        "Refreshed source status:",
        opportunity.repository + "#" + opportunity.issueNumber,
        "→",
        document.status
      );
      continue;
    }

    await Task.create(document);
    inserted += 1;
    console.log(
      "Added verified opportunity:",
      opportunity.repository + "#" + opportunity.issueNumber
    );
  }

  return {
    inserted,
    updated,
    skipped,
    totalSources: opportunities.length,
  };
}

async function main() {
  const allowProduction = process.argv.includes("--allow-production");
  const isProduction = process.env.NODE_ENV === "production";

  if (isProduction) {
    if (!allowProduction) {
      throw new Error(
        "Production seeding is blocked. Review the README and use --allow-production intentionally."
      );
    }

    if (
      process.env.REAL_OPPORTUNITIES_CONFIRMATION !==
      PRODUCTION_CONFIRMATION
    ) {
      throw new Error(
        "Production confirmation is missing. Set REAL_OPPORTUNITIES_CONFIRMATION to the exact documented value."
      );
    }
  } else {
    if (allowProduction) {
      throw new Error(
        "--allow-production can only be used when NODE_ENV=production."
      );
    }

    if (process.env.ALLOW_REAL_OPPORTUNITIES_SEED !== "true") {
      throw new Error(
        "Seeding is opt-in. Set ALLOW_REAL_OPPORTUNITIES_SEED=true for an isolated demo/test database."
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
      "Safety stop: non-production seeding requires a database name containing demo, sample, or test. Current database: " +
        databaseName
    );
  }

  console.log("Connected to database:", databaseName);

  const result = await syncOpportunities();

  console.log("\nExternal opportunity sync complete.");
  console.log("Inserted:", result.inserted);
  console.log("Updated source status:", result.updated);
  console.log("Skipped:", result.skipped);
  console.log("Sources checked:", result.totalSources);
  console.log(
    "These are public open-source issues, not paid job postings or company endorsements."
  );
}

main()
  .catch((error) => {
    console.error("External opportunity sync failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
