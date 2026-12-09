const notFoundHandler = (req, res, next) => {
  const error = new Error(`Route ${req.method} ${req.originalUrl} was not found`);
  error.statusCode = 404;
  next(error);
};

const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode =
    error.statusCode || error.status || 500;

  if (error.code === "LIMIT_FILE_SIZE") {
    statusCode = 413;
  } else if (error.code === 11000) {
    statusCode = 409;
  } else if (
    error.name === "ValidationError" ||
    error.name === "CastError" ||
    error.name === "SyntaxError"
  ) {
    statusCode = 400;
  } else if (error.message === "Not allowed by CORS") {
    statusCode = 403;
  }

  const message =
    statusCode >= 500
      ? "Internal server error"
      : statusCode === 413
        ? "Uploaded file exceeds the allowed size limit"
        : error.message || "Request failed";

  if (statusCode >= 500) {
    console.error("Unhandled API error:", error);
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
