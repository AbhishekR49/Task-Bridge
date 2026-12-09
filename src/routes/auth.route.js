const express = require("express");
const { register, login, getMe, refresh, logout } = require("../controllers/auth.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const validateOrigin = require("../middlewares/csrf.middleware");
const rateLimit = require("express-rate-limit");

const authAttemptLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication attempts. Please try again in 15 minutes.",
  },
});

const router = express.Router();

router.post('/register', authAttemptLimiter, register );
router.post('/login', authAttemptLimiter, validateOrigin, login);
router.get('/me', authenticate, getMe);
router.post('/refresh', validateOrigin, refresh);
router.post('/logout', validateOrigin, logout);

module.exports = router;