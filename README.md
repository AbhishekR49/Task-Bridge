# TaskBridge

<p align="center">
  <img src="client/public/favicon.svg" alt="TaskBridge mark" width="72" />
</p>

<h3 align="center">Real challenges. Real opportunities.</h3>

<p align="center">
  A full-stack engineering challenge marketplace where teams publish practical work and developers discover opportunities to build, learn, and demonstrate their skills.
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

## Product preview

| Home page | Challenge marketplace |
| --- | --- |
| [![TaskBridge home page](https://image.thum.io/get/width/1200/crop/850/noanimate/https://task-bridge-mu-nine.vercel.app/)](https://task-bridge-mu-nine.vercel.app/) | [![TaskBridge challenge marketplace](https://image.thum.io/get/width/1200/crop/850/noanimate/https://task-bridge-mu-nine.vercel.app/tasks)](https://task-bridge-mu-nine.vercel.app/tasks) |

*The images above are live page captures generated from the public deployment. The marketplace screenshot reflects the listings available in the deployed database. Run the demo seeder described below to populate a dedicated demo database with sample challenges.*

## What is TaskBridge?

TaskBridge connects two sides of a practical-work marketplace:

- **Posters** publish engineering challenges with a brief, reward, difficulty, required skills, and deadline.
- **Applicants** explore challenges, save interesting work, submit an application with a resume, and track application decisions.

The application includes separate poster and applicant experiences, protected workflows, and a task lifecycle from open to completed.

## Features

### Challenge marketplace
- Browse public engineering challenges with pagination.
- Search by challenge title, description, and required skills.
- Filter by status, category, and difficulty.
- Sort by newest, oldest, reward ascending, or reward descending.
- Open the full challenge brief from the task card.
- Save and unsave challenges as an applicant.

### Applicant workflow
- Register and sign in with an applicant account.
- Submit an application message and PDF/DOCX resume.
- Track pending, accepted, and rejected applications.
- Receive notifications about application decisions and completed work.

### Poster workflow
- Create and manage engineering challenges.
- Set reward amounts in INR, category, difficulty, required skills, and deadlines.
- Review applications and access submitted resumes securely.
- Accept or reject applicants.
- Move a challenge through open, in-progress, completed, and closed states.
- View role-specific dashboard statistics.

### Security and reliability
- Short-lived JWT access tokens and refresh-token sessions.
- Role-based authorization for applicant and poster routes.
- Zod request validation and centralized error handling.
- Protected resume access and upload validation.
- Helmet, CORS allow-listing, and rate limiting.
- Automated CI checks for backend tests, syntax, dependency audit gates, frontend linting, and production build.

## Demo marketplace data

The repository includes an opt-in seeder for **12 fictional sample challenges** from six illustrative demo organizations. The listings cover Web Development, Mobile Development, AI / Machine Learning, Data Science, DevOps / Cloud, UI / UX, Cybersecurity, and Other.

The dataset includes open, in-progress, completed, and closed examples so the marketplace can demonstrate its filters and status styles. Each seeded listing is labelled **Sample listing** in the interface. Applications to sample listings are disabled in both the frontend and backend.

The seeder is safe to rerun:
- It creates dedicated poster accounts using reserved `.invalid` email addresses and random, undisclosed passwords.
- It inserts a sample task only when that task does not already exist.
- It does not delete or overwrite existing tasks or user accounts.
- It refuses production seeding unless the explicit production flag and confirmation are supplied.
- Local seeding requires a separate database whose name contains `demo`, `sample`, or `test`.

### Run the sample data locally

1. Start a local MongoDB instance, or create a separate Atlas database named something like `taskbridge_demo`.
2. In the root `.env`, point `MONGODB_URI` at that demo database. For local MongoDB:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/taskbridge_demo
   ALLOW_DEMO_SEED=true
   ```

3. Install backend dependencies and run the seed command from the repository root:

   ```bash
   npm install
   npm run seed:demo
   ```

4. Start the backend and frontend using the setup instructions below. Make sure the backend and seeder use the same demo database.

Expected result: 12 sample tasks and up to six demo poster accounts. Running the command again skips existing demo tasks.

> **Important:** Do not point local development at your production database. To intentionally seed sample listings into the public production database, run the command from a secured production shell after reviewing the dataset and confirming that you want public sample records:
>
> ```bash
> DEMO_SEED_CONFIRMATION=SEED_TASKBRIDGE_DEMO_LISTINGS_TO_PRODUCTION npm run seed:demo -- --allow-production
> ```
>
> The production path requires `NODE_ENV=production`, the `--allow-production` flag, and the exact confirmation value shown above. It still only inserts the dedicated sample accounts and missing sample tasks; it does not delete or overwrite records. Sample listings cannot receive applications.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite, JavaScript |
| UI | Tailwind CSS, Phosphor Icons / Lucide |
| Routing and state | React Router, React Context |
| API communication | Axios with shared API clients and interceptors |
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
    API --> HEALTH[Health endpoint]
```

The frontend is a separate Vite application in `client/`. The Express API and Mongoose models live at the repository root. The browser communicates with the backend through the `/api` routes.

## Run locally

### Prerequisites
- Node.js and npm.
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

ALLOW_DEMO_SEED=false
```

For a local sample dataset, set `ALLOW_DEMO_SEED=true` and run `npm run seed:demo`. The database name must include `demo`, `sample`, or `test`.

Start the API:

```bash
npm run dev
```

The backend runs at `http://localhost:3000`. Check `http://localhost:3000/health` to verify that it is running.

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

### 4. Run quality checks

From the repository root:

```bash
npm test
node --check scripts/seed-demo-data.js
```

From the `client/` directory:

```bash
npm run lint
npm run build
```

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
| Tasks | POST | `/tasks` | Create a challenge (poster) |
| Tasks | GET | `/tasks/my-tasks` | List the poster's challenges |
| Tasks | GET | `/tasks/:id` | Get challenge details |
| Tasks | PATCH | `/tasks/:id` | Update an open challenge |
| Tasks | PATCH | `/tasks/:id/close` | Close a challenge |
| Tasks | PATCH | `/tasks/:id/complete` | Complete an in-progress challenge |
| Applications | POST | `/application/task/:id` | Apply with a message and resume |
| Applications | GET | `/application/my-applications` | List the applicant's applications |
| Applications | GET | `/application/task/:id` | List applications for a poster's challenge |
| Saved tasks | GET | `/saved-tasks` | List saved challenges |
| Saved tasks | POST | `/saved-tasks/:taskId` | Save a challenge |
| Saved tasks | DELETE | `/saved-tasks/:taskId` | Remove a saved challenge |
| Dashboard | GET | `/dashboard/applicant` | Applicant statistics |
| Dashboard | GET | `/dashboard/poster` | Poster statistics |
| Notifications | GET | `/notifications` | List notifications |
| Notifications | PATCH | `/notifications/:notificationId/read` | Mark a notification as read |
| Notifications | PATCH | `/notifications/read-all` | Mark all notifications as read |

Authenticated routes require a valid session and the appropriate role.

## Deployment

- **Frontend:** Vercel — `client/`
- **Backend:** Render — repository root
- **Health check:** `/health`

Configure production environment variables in the hosting dashboards. Do not commit `.env` files, tokens, database credentials, or ImageKit private keys. The deployed frontend must use the production API URL configured for its environment.

## Project structure

```text
Task-Bridge/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # Layout, auth, and UI components
│       ├── context/        # Authentication context
│       ├── pages/          # Marketplace, dashboards, auth, task views
│       └── services/       # Axios clients and API services
├── scripts/
│   └── seed-demo-data.js   # Safe, opt-in sample marketplace seeder
├── src/
│   ├── config/             # Database connection
│   ├── controllers/        # Request handlers
│   ├── middlewares/        # Auth, validation, upload, error handling
│   ├── models/             # Mongoose models
│   ├── routes/             # Express API routes
│   ├── services/           # ImageKit and notifications
│   └── validators/         # Zod schemas and tests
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
