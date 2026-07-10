import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../Context/Context";
import API from "../axios";

const ManageUsers = () => {
  const { isAdmin, token } = useApp();
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!isAdmin) {
      navigate("/home");
      return;
    }

    API.get("/admin/all-users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [token, isAdmin, navigate]);

  const toggleBlock = async (user) => {
    const url = user.active
      ? `/admin/block-user/${user.id}`
      : `/admin/unblock-user/${user.id}`;

    try {
      await API.put(url);

      setUsers((prev) =>
        prev.map((u) =>
          u.id === user.id
            ? { ...u, active: !u.active }
            : u
        )
      );
    } catch (err) {
      console.error(err);
      alert("Action failed.");
    }
  };

  const makeAdmin = async (id) => {
    if (!window.confirm("Promote this user to Admin?")) return;

    try {
      await API.put(`/admin/update-user/${id}`);

      setUsers((prev) =>
        prev.map((u) =>
          u.id === id
            ? { ...u, role: "ADMIN" }
            : u
        )
      );
    } catch (err) {
      console.error(err);
      alert("Failed to promote user.");
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        Loading users...
      </div>
    );
  }

  return (
    <div className="admin-page">
      <h1>Manage Users</h1>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone || "—"}</td>

                <td>
                  <span
                    className={`role-badge ${u.role?.toLowerCase()}`}
                  >
                    {u.role}
                  </span>
                </td>

                <td>
                  <span
                    className={
                      u.active
                        ? "status-active"
                        : "status-blocked"
                    }
                  >
                    {u.active ? "Active" : "Blocked"}
                  </span>
                </td>

                <td className="action-btns">
                  <button
                    className={`btn-sm ${
                      u.active
                        ? "btn-danger"
                        : "btn-success"
                    }`}
                    onClick={() => toggleBlock(u)}
                  >
                    {u.active
                      ? "Block"
                      : "Unblock"}
                  </button>

                  {u.role !== "ADMIN" && (
                    <button
                      className="btn-sm btn-edit"
                      onClick={() => makeAdmin(u.id)}
                    >
                      Make Admin
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <p>No users found.</p>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;