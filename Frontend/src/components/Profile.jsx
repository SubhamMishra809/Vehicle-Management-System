import { useEffect, useState } from "react";
import { useApp } from "../Context/Context";
import { useNavigate } from "react-router-dom";
import API from "../axios";

const Profile = () => {
  const { user, token, fetchProfile, logout } = useApp();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) { navigate("/login"); return; }
    if (user) setForm({ name: user.name || "", phone: user.phone || "", address: user.address || "" });
  }, [user, token]);

  const handleSave = async () => {
    setSaving(true); setMessage("");
    try {
      await API.put("/update-profile", form);
      await fetchProfile();
      setEditing(false);
      setMessage("Profile updated successfully!");
    } catch {
      setMessage("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <div className="loading-spinner">Loading profile...</div>;

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">
          <span>{user.name?.charAt(0)?.toUpperCase() || "U"}</span>
        </div>

        <div className="profile-badge">{user.role}</div>

        <h2>{user.name}</h2>
        <p className="profile-email">{user.email}</p>

        {!editing ? (
          <div className="profile-details">
            <div className="detail-row">
              <span>📞</span>
              <span>{user.phone || "Not set"}</span>
            </div>
            <div className="detail-row">
              <span>📍</span>
              <span>{user.address || "Not set"}</span>
            </div>
            <div className="detail-row">
              <span>📅</span>
              <span>Member since {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</span>
            </div>
            <button className="btn-primary" onClick={() => setEditing(true)}>Edit Profile</button>
          </div>
        ) : (
          <div className="profile-form">
            <div className="form-group">
              <label>Name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            </div>
            <div className="form-actions">
              <button className="btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
              <button className="btn-outline" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </div>
        )}

        {message && <p className={`message ${message.includes("success") ? "success" : "error-msg"}`}>{message}</p>}

        <button className="btn-logout full-width" onClick={() => { logout(); navigate("/login"); }}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
