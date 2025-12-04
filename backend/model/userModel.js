import { db } from "../config/db.js";

export const getAllUsers = (result) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) result(err, null);
    else result(null, results);
  });
};

export const getUserById = (id, result) => {
  db.query("SELECT * FROM users WHERE id = ?", [id], (err, results) => {
    if (err) result(err, null);
    else result(null, results[0]);
  });
};

export const createUser = (data, result) => {
  db.query("INSERT INTO users SET ?", data, (err, results) => {
    if (err) result(err, null);
    else result(null, results.insertId);
  });
};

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

export const deleteUser = (id, result) => {
  db.query("DELETE FROM users WHERE id = ?", [id], (err, results) => {
    if (err) result(err, null);
    else result(null, results);
  });
};
