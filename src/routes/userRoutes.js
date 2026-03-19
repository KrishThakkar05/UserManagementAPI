const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const validateUser = require('../validators/userValidator');
const authMiddleware = require('../middleware/auth.js');

/**
 * All User-related API routes.
 */

// Route to get all users (Public, no API key needed?)
// Let's protect them all for better demonstrations of "middleware".
router.use(authMiddleware);

// CRUD Endpoints
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', validateUser, userController.createUser);
router.put('/:id', validateUser, userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
