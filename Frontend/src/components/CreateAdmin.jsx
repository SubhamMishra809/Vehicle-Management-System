import { useState } from "react";
import API from "../axios";

const CreateAdmin = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async () => {
    try {
      await API.post("/admin/create-admin", form);
      alert("Admin created successfully");
    } catch (err) {
      alert("Failed to create admin");
    }
  };

  return (
    <div className="admin-page">
      <h1>Create Admin</h1>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value,
          })
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({
            ...form,
            password: e.target.value,
          })
        }
      />

      <button onClick={handleSubmit}>
        Create Admin
      </button>
    </div>
  );
};

export default CreateAdmin;