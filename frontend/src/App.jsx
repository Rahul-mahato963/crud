import React, { useState } from "react";
import UserList from "./component/UserList.jsx";
import UserForm from "./component/UserForm.jsx";

const App = () => {
  const [editingUser, setEditingUser] = useState(null);

  return (
    <div className="container mx-auto p-5">
      <h1 className="text-3xl font-bold mb-5 text-center">CRUD Users</h1>
      <div className="flex flex-col md:flex-row gap-10">
        <UserForm editingUser={editingUser} setEditingUser={setEditingUser} />
        <UserList setEditingUser={setEditingUser} />
      </div>
    </div>
  );
};

export default App;
