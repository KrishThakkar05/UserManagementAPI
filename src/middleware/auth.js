/**
 * Simple authentication middleware.
 * Checks for a predefined API key in headers.
 */
const API_KEY = 'mysecretkey123';

const authMiddleware = (req, res, next) => {
  const providedKey = req.headers['x-api-key'];

  if (!providedKey || providedKey !== API_KEY) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Missing or invalid API key'
    });
  }

  next();
};

module.exports = authMiddleware;
