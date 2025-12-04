// backend/src/controllers/userController.js
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../model/userModel.js";

// Get all users
export const fetchUsers = (req, res) => {
  getAllUsers((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Get user by ID
export const fetchUserById = (req, res) => {
  const id = req.params.id;
  getUserById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results) return res.status(404).json({ message: "User not found" });
    res.json(results);
  });
};

// Create new user
export const addUser = (req, res) => {
  const data = req.body;
  createUser(data, (err, insertId) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "User created", id: insertId });
  });
};

// Update user
export const modifyUser = (req, res) => {
  const id = req.params.id;
  const data = req.body;
  updateUser(id, data, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User updated" });
  });
};

// Delete user
export const removeUser = (req, res) => {
  const id = req.params.id;
  deleteUser(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User deleted" });
  });
};
