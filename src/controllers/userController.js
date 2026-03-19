/**
 * Controller for handling User-related requests (In-Memory Implementation)
 */
let users = [
  { id: 1, username: 'johndoe', email: 'john@example.com', age: 30, role: 'admin' },
  { id: 2, username: 'janedoe', email: 'jane@example.com', age: 25, role: 'user' }
];

let nextId = 3;

// Create (POST)
const createUser = (req, res) => {
  const newUser = { id: nextId++, ...req.body };
  users.push(newUser);
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser
  });
};

// Retrieve All (GET)
const getAllUsers = (req, res) => {
  res.status(200).json({
    success: true,
    data: users
  });
};

// Retrieve One (GET)
const getUserById = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.status(200).json({
    success: true,
    data: user
  });
};

// Update (PUT)
const updateUser = (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  users[index] = { ...users[index], ...req.body, id }; // Ensure id stays same
  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: users[index]
  });
};

// Delete (DELETE)
const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  const deletedUser = users.splice(index, 1);
  res.status(200).json({
    success: true,
    message: 'User deleted successfully',
    data: deletedUser[0]
  });
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
};
