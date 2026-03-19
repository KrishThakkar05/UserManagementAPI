const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const loggerMiddleware = require('./middleware/logger');
const userRoutes = require('./routes/userRoutes');
const swaggerUi = require('swagger-ui-express');
const fs = require('fs');
const path = require('path');
const yaml = require('yaml');

const swaggerFile = fs.readFileSync(path.join(__dirname, 'swagger/swagger.yaml'), 'utf8');
const swaggerDocument = yaml.parse(swaggerFile);

/**
 * Main Application Module.
 */
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json()); // Body parser
app.use(cors()); // Enable CORS
app.use(morgan('tiny')); // Morgan logging
app.use(loggerMiddleware); // Custom logger

// Route for health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'up', message: 'User Management API is running' });
});

// User routes
app.use('/api/users', userRoutes);

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Basic error handler
app.use((err, req, res, next) => {
  console.error('[Error Notification]', err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error'
  });
});

// Start the server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\n\x1b[32m🚀 User Management API is now online!\x1b[0m`);
    console.log(`\x1b[36m🔗 Access it at: http://localhost:${PORT}/api/users\x1b[0m\n`);
  });
}

module.exports = app;
