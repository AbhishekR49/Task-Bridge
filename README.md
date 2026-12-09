# TaskBridge

<p align="center">
  <img src="client/public/favicon.svg" alt="TaskBridge" width="72" />
</p>

<h3 align="center">Real challenges. Real opportunities.</h3>

<p align="center">
  Discover engineering challenges, contribute to public open-source projects, and connect practical work with real outcomes.
</p>

<p align="center">
  <a href="https://task-bridge-mu-nine.vercel.app/">Live application</a> ·
  <a href="https://task-bridge-fwud.onrender.com/health">API health</a> ·
  <a href="https://github.com/AbhishekR49/Task-Bridge">Source code</a>
</p>

<p align="center">
  <img src="https://github.com/AbhishekR49/Task-Bridge/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status" />
  <img src="https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Node.js-22+-43853d?logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Deployment-Vercel%20%2B%20Render-111111?logo=vercel&logoColor=white" alt="Vercel and Render" />
</p>

---

## Production preview

### Home page

[![TaskBridge production home page](https://image.thum.io/get/width/1440/crop/950/noanimate/https://task-bridge-mu-nine.vercel.app/)](https://task-bridge-mu-nine.vercel.app/)

### Challenge marketplace

[![TaskBridge production challenge marketplace](https://image.thum.io/get/width/1440/crop/1000/noanimate/https://task-bridge-mu-nine.vercel.app/tasks)](https://task-bridge-mu-nine.vercel.app/tasks)

*These are browser captures of the deployed TaskBridge application, not design mockups. Open either image to visit the live page.*

## What is TaskBridge?

TaskBridge is a full-stack engineering challenge marketplace with two complementary ways to discover work:

- **TaskBridge opportunities:** companies, teams, or independent posters can publish a challenge with a defined brief, reward, required skills, and deadline. Applicants apply through TaskBridge with a message and resume.
- **Verified public project issues:** contributors can discover open issues from public company and project repositories. Each external listing links to its original issue and shows the source organization, repository, verification date, and reward disclosure. Contributions continue on the upstream project—not through a TaskBridge application.

This distinction is deliberate: a public repository issue is not presented as a job, paid contract, or company-sponsored TaskBridge posting.

## Product capabilities

### Challenge discovery
- Browse challenges with pagination.
- Search by title, description, and required skills.
- Filter by status, category, and difficulty.
- Sort by newest, oldest, reward ascending, or reward descending.
- See the organization or poster, skills, difficulty, deadline, and reward terms.
- Save and remove opportunities from a personal shortlist.

### Applicant experience
- Register and sign in with an applicant account.
- Apply to TaskBridge-posted challenges with a message and PDF/DOCX resume.
- Track pending, accepted, and rejected applications.
- Receive notifications for application decisions and completed work.
- Continue external open-source opportunities on their official issue pages.

### Poster experience
- Publish, update, close, and complete engineering challenges.
- Set INR rewards, categories, difficulty, required skills, and deadlines.
- Review applicants and access their resumes securely.
- Accept or reject applications.
- View role-specific dashboard statistics.

### Security and reliability
- JWT access tokens and cookie-based refresh sessions.
- Role-based authorization for applicant and poster workflows.
- Zod request validation and centralized error handling.
- Protected resume access and upload validation.
- Helmet, CORS allow-listing, and rate limiting.
- GitHub Actions CI for backend validation, dependency audit gates, frontend linting, and production builds.

## Verified public opportunities

TaskBridge can curate selected issues from public upstream repositories. The source organization and original issue are displayed on every external listing.

The seed catalogue currently checks these six upstream issues:

| Organization / project | Public engineering challenge | Difficulty | Source |
| --- | --- | --- | --- |
| Kestra | Show flow descriptions in a Markdown tooltip | Beginner | [Issue #23500](https://github.com/kestra-io/kestra/issues/23500) |
| Kestra | Correct DATE, TIME, and DATETIME values in FORM review | Intermediate | [Issue #23454](https://github.com/kestra-io/kestra/issues/23454) |
| Strapi | Keep admin onboarding working if analytics is blocked | Intermediate | [Issue #28977](https://github.com/strapi/strapi/issues/28977) |
| Dify (LangGenius) | Add a duplicate-code analysis baseline | Intermediate | [Issue #48050](https://github.com/langgenius/dify/issues/48050) |
| Appwrite | Port the Preimages hook to the Rust database adapter | Advanced | [Issue #16630](https://github.com/appwrite/appwrite/issues/16630) |
| React (Meta) | Fix a published React Compiler runtime directive warning | Advanced | [Issue #38691](https://github.com/facebook/react/issues/38691) |

**Reward disclosure:** these issues do not list a cash reward in their source descriptions. TaskBridge displays “No cash reward listed” rather than inventing an amount. They are public open-source contribution opportunities, not paid jobs. Review the linked issue for its latest status, assignment, contribution rules, and maintainer response.

**Attribution:** TaskBridge is an independent discovery platform. Listing an upstream project does not mean that the organization posted the opportunity on TaskBridge, sponsors TaskBridge, or endorses this listing. Company and project names are used only to identify the original source.

The sync script checks the live GitHub issue before inserting it. It skips new issues that are closed, assigned, or missing a required `good first issue` label. On later runs, it refreshes the availability status of entries already in the catalogue.

## Application workflow

### TaskBridge-posted challenge

1. A poster registers and publishes an engineering challenge.
2. Applicants browse the marketplace and review the requirements.
3. An applicant submits an application message and resume.
4. The poster reviews applications and accepts or rejects candidates.
5. An accepted challenge moves to In Progress; the poster can later mark it Completed.

### External open-source issue

1. A contributor discovers a curated issue in the TaskBridge marketplace.
2. TaskBridge shows the upstream organization, repository, issue link, and reward disclosure.
3. The contributor opens the official issue and follows the project's own contribution guide.
4. The upstream maintainers review any contribution. TaskBridge does not accept the application or promise that a pull request will be merged.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, JavaScript, Vite |
| UI | Tailwind CSS, Phosphor Icons / Lucide |
| Routing and state | React Router, React Context |
| API communication | Axios with shared clients and interceptors |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt, cookie-based refresh sessions |
| Validation | Zod |
| File handling | Multer, ImageKit |
| Security | Helmet, CORS, express-rate-limit |
| Quality | Node test runner, ESLint, GitHub Actions |
| Hosting | Vercel (frontend), Render (backend) |

## Architecture

```mermaid
flowchart LR
    U[Applicant / Poster] --> FE[React + Vite]
    FE -->|REST API + access token| API[Express API]
    API --> MW[Auth, role, validation, security middleware]
    MW --> CTRL[Controllers]
    CTRL --> DB[Mongoose]
    DB --> MDB[(MongoDB)]
    CTRL --> IK[ImageKit resume storage]
    EXT[Public GitHub issues] --> CURATOR[Verified opportunity sync]
    CURATOR --> DB
```

The frontend is a separate Vite application in `client/`. The Express API and Mongoose models live at the repository root. The browser communicates with the backend through the `/api` routes. External source records are curated from public upstream issue pages and are kept distinct from TaskBridge-posted opportunities.

## Local setup

### Prerequisites
- Node.js 22 or later.
- MongoDB (local or Atlas).
- ImageKit credentials for testing resume uploads.

### 1. Clone and install backend dependencies

```bash
git clone https://github.com/AbhishekR49/Task-Bridge.git
cd Task-Bridge
npm install
```

### 2. Configure the backend

Copy `.env.example` to `.env` and set the values:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/taskbridge_demo

JWT_ACCESS_SECRET=replace_with_a_long_random_secret
ACCESS_TOKEN_TTL=15m
REFRESH_TOKEN_DAYS=7

CLIENT_ORIGINS=http://localhost:5173

IK_URL=your_imagekit_url
IK_PUBLIC_KEY=your_imagekit_public_key
IK_PRIVATE_KEY=your_imagekit_private_key

ALLOW_REAL_OPPORTUNITIES_SEED=false
```

Start the API:

```bash
npm run dev
```

The backend runs at `http://localhost:3000`. Check `http://localhost:3000/health`.

### 3. Configure and start the frontend

Open a second terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Start Vite:

```bash
npm run dev
```

Open `http://localhost:5173`.

### 4. Sync verified public issues into a local demo database

Use a separate database whose name includes `demo`, `sample`, or `test`. Do not point a local development environment at the production database.

Set the opt-in flag and run the sync from the repository root:

```bash
# PowerShell
$env:ALLOW_REAL_OPPORTUNITIES_SEED = "true"
npm run seed:verified-opportunities
```

The script checks each upstream GitHub issue at run time. New records are inserted only when the issue is still open, unassigned, and has any required maintainer label. Re-running the script refreshes the status of existing source listings rather than duplicating them.

The script creates one internal `TaskBridge Community` curator account. Real organization names appear as **source organizations**, not as poster accounts. Random credentials are generated for this internal account and are not displayed.

### 5. Sync verified opportunities to the production database

Production seeding is intentionally blocked unless all three conditions are met:
- Render environment has `NODE_ENV=production`.
- The command includes `--allow-production`.
- The exact confirmation variable is supplied.

After reviewing the catalogue and merge, run this command from the secured Render Shell for the backend service:

```bash
REAL_OPPORTUNITIES_CONFIRMATION=SEED_VERIFIED_EXTERNAL_OPPORTUNITIES_TO_PRODUCTION npm run seed:verified-opportunities -- --allow-production
```

The script does not delete tasks or user accounts. It inserts missing source issues and updates the open/closed status and verification timestamp of already-listed external issues. It does not create fake company logins or paid reward amounts.

For higher GitHub API rate limits, configure a read-only `GITHUB_TOKEN` in the shell environment before running the sync. Never commit the token.

## API overview

All application endpoints are prefixed with `/api`.

| Area | Method | Endpoint | Description |
| --- | --- | --- | --- |
| Auth | POST | `/auth/register` | Register an applicant or poster |
| Auth | POST | `/auth/login` | Sign in |
| Auth | POST | `/auth/refresh` | Refresh the access token |
| Auth | POST | `/auth/logout` | End the session |
| Auth | GET | `/auth/me` | Get the current user |
| Tasks | GET | `/tasks` | Browse and filter challenges |
| Tasks | POST | `/tasks` | Create a TaskBridge challenge (poster) |
| Tasks | GET | `/tasks/my-tasks` | List the poster's challenges |
| Tasks | GET | `/tasks/:id` | Get challenge details |
| Tasks | PATCH | `/tasks/:id` | Update an open challenge |
| Tasks | PATCH | `/tasks/:id/close` | Close a challenge |
| Tasks | PATCH | `/tasks/:id/complete` | Complete an in-progress challenge |
| Applications | POST | `/application/task/:id` | Apply to a TaskBridge-posted challenge |
| Applications | GET | `/application/my-applications` | List the applicant's applications |
| Saved tasks | GET | `/saved-tasks` | List saved challenges |
| Saved tasks | POST | `/saved-tasks/:taskId` | Save a challenge |
| Saved tasks | DELETE | `/saved-tasks/:taskId` | Remove a saved challenge |
| Dashboard | GET | `/dashboard/applicant` | Applicant statistics |
| Dashboard | GET | `/dashboard/poster` | Poster statistics |
| Notifications | GET | `/notifications` | List notifications |
| Notifications | PATCH | `/notifications/:notificationId/read` | Mark a notification as read |
| Notifications | PATCH | `/notifications/read-all` | Mark all notifications as read |

External open-source listings cannot be submitted through the TaskBridge application endpoint. Contributors are directed to the original source issue.

## Deployment

- **Frontend:** Vercel — `client/`
- **Backend:** Render — repository root
- **Health check:** `/health`

Configure production environment variables in the hosting dashboards. Do not commit `.env` files, tokens, database credentials, or ImageKit private keys. The deployed frontend must use the production API URL configured for its environment.

## Project structure

```text
Task-Bridge/
├── client/                   # React + Vite frontend
│   └── src/
│       ├── components/       # Layout, auth, and UI components
│       ├── context/          # Authentication context
│       ├── pages/             # Marketplace, dashboards, auth, task views
│       └── services/         # Axios clients and API services
├── scripts/
│   └── seed-verified-opportunities.js
├── src/
│   ├── config/                # Database connection
│   ├── controllers/           # Request handlers
│   ├── middlewares/           # Auth, validation, upload, error handling
│   ├── models/                # Mongoose models
│   ├── routes/                # Express API routes
│   ├── services/              # ImageKit and notifications
│   └── validators/            # Zod schemas and tests
├── server.js
└── README.md
```

## Author

**Abhishek Raghuwanshi**  
B.Tech — Computer Science and Engineering

- GitHub: [@AbhishekR49](https://github.com/AbhishekR49)
- Project: [TaskBridge](https://github.com/AbhishekR49/Task-Bridge)

---

<p align="center">
  <strong>TaskBridge — Turn engineering challenges into opportunities.</strong>
</p>
