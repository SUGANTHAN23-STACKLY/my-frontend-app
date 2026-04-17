import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    id: null,
    name: "",
    email: ""
  });

  const [editing, setEditing] = useState(false);

  // Load users from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(saved);
  }, []);

  // Save to localStorage
  const saveUsers = (data) => {
    localStorage.setItem("users", JSON.stringify(data));
    setUsers(data);
  };

  // Add or Update user
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) return;

    if (editing) {
      const updated = users.map((u) =>
        u.id === form.id ? form : u
      );
      saveUsers(updated);
      setEditing(false);
    } else {
      const newUser = {
        ...form,
        id: Date.now()
      };
      saveUsers([...users, newUser]);
    }

    setForm({ id: null, name: "", email: "" });
  };

  // Delete user
  const deleteUser = (id) => {
    const filtered = users.filter((u) => u.id !== id);
    saveUsers(filtered);
  };

  // Edit user
  const editUser = (user) => {
    setForm(user);
    setEditing(true);
  };

  // Search filter
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        User Management
      </h1>

      {/* SEARCH */}
      <input
        placeholder="Search users..."
        className="border p-2 w-full mb-4 rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 mb-6"
      >
        <input
          placeholder="Name"
          className="border p-2 rounded w-1/3"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          className="border p-2 rounded w-1/3"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <button
          className="bg-blue-600 text-white px-4 rounded"
        >
          {editing ? "Update" : "Add"}
        </button>
      </form>

      {/* TABLE */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id} className="border-t">
              <td className="p-2">{user.name}</td>
              <td>{user.email}</td>
              <td className="flex gap-2 p-2">
                <button
                  onClick={() => editUser(user)}
                  className="bg-yellow-500 px-3 py-1 text-white rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteUser(user.id)}
                  className="bg-red-500 px-3 py-1 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Users;