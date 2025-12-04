// backend/src/models/userModel.js
import { db } from "../config/db.js";

// Get all users
export const getAllUsers = (result) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) result(err, null);
    else result(null, results);
  });
};

// Get user by ID
export const getUserById = (id, result) => {
  db.query("SELECT * FROM users WHERE id = ?", [id], (err, results) => {
    if (err) result(err, null);
    else result(null, results[0]);
  });
};

// Create new user
export const createUser = (data, result) => {
  db.query("INSERT INTO users SET ?", data, (err, results) => {
    if (err) result(err, null);
    else result(null, results.insertId);
  });
};

// Update user by ID
export const updateUser = (id, data, result) => {
  db.query(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [data.name, data.email, id],
    (err, results) => {
      if (err) result(err, null);
      else result(null, results);
    }
  );
};

// Delete user by ID
export const deleteUser = (id, result) => {
  db.query("DELETE FROM users WHERE id = ?", [id], (err, results) => {
    if (err) result(err, null);
    else result(null, results);
  });
};
