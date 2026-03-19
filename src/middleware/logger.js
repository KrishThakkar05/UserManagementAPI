/**
 * Custom logging middleware.
 * Logs simple request information to the console.
 */
const loggerMiddleware = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};

module.exports = loggerMiddleware;
