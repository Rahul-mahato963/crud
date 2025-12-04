import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

const UserForm = ({ editingUser, setEditingUser }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
    } else {
      setName("");
      setEmail("");
    }
  }, [editingUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        // Update
        await axios.post(`${API_URL}/${editingUser.id}`, { name, email });
        alert("User updated");
      } else {
        // Create
        await axios.post(API_URL, { name, email });
        alert("User created");
      }
      setEditingUser(null);
      setName("");
      setEmail("");
      window.location.reload(); // refresh list
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="w-full md:w-1/3 bg-white p-5 rounded shadow">
      <h2 className="text-xl font-bold mb-4">
        {editingUser ? "Edit User" : "Add User"}
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          {editingUser ? "Update" : "Add"}
        </button>
        {editingUser && (
          <button
            type="button"
            className="bg-gray-400 text-white p-2 rounded hover:bg-gray-500"
            onClick={() => setEditingUser(null)}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};

export default UserForm;
