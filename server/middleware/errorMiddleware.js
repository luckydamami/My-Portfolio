// Handle unknown API routes
export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);

  error.statusCode = 404;

  next(error);
};

// Centralized error handler
export const errorHandler = (err, req, res, next) => {
  // Delegate if response headers have already been sent
  if (res.headersSent) {
    return next(err);
  }

  // Get valid HTTP status code
  const requestedStatus = Number(err.statusCode || err.status || 500);

  const statusCode =
    requestedStatus >= 400 && requestedStatus <= 599 ? requestedStatus : 500;

  // Log error on server
  console.error(err);

  // Avoid exposing internal server errors
  const message = statusCode >= 500 ? "Internal server error." : err.message;

  return res.status(statusCode).json({
    success: false,
    message,
  });
};
