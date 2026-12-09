const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const authRoutes = require('./routes/auth.route')
const taskRoutes = require('./routes/task.route')
const applicationRoutes = require('./routes/application.route');
const dashboardRoutes = require('./routes/dashboard.route');
const savedTaskRoutes = require('./routes/savedTask.route');
const notificationRoutes = require('./routes/notification.route');
const { notFoundHandler, errorHandler } = require('./middlewares/error.middleware');

const app = express();

// Render terminates TLS at its reverse proxy; trust that single hop for client IPs.
app.set('trust proxy', 1);

app.use(helmet());

// Keep the platform health check outside the API rate limiter.
// Render probes this endpoint repeatedly; counting those probes against
// the public API limit can return 429 and cause unnecessary restarts.
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Task-Bridge is running successfully"
    });
});

const allowedOrigins = (
  process.env.CLIENT_ORIGINS || "http://localhost:5173"
).split(",").map((origin) => origin.trim()).filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Requests without Origin are handled by the
      // server; browser cookie endpoints have separate validation.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json({limit:"1mb"}));

app.use(rateLimit({
    windowMs:15*60*1000,
    limit:100,
    standardHeaders: true,
    legacyHeaders: false,
}));

app.use(cookieParser());

app.use('/api/auth', authRoutes);

app.use('/api/tasks', taskRoutes);

app.use('/api/application', applicationRoutes);

app.use('/api/dashboard', dashboardRoutes);

app.use('/api/saved-tasks', savedTaskRoutes);

app.use('/api/notifications', notificationRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;