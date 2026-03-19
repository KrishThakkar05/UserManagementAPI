const Joi = require('joi');

/**
 * Validation schema for user creation.
 */
const userSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  age: Joi.number().integer().min(1).max(120).optional(),
  role: Joi.string().valid('user', 'admin').default('user')
});

/**
 * Middleware to validate the request body against the schema.
 */
const validateUser = (req, res, next) => {
  const { error } = userSchema.validate(req.body, { abortEarly: false });

  if (error) {
    const errorDetails = error.details.map((detail) => detail.message);
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: errorDetails
    });
  }

  next();
};

module.exports = validateUser;
