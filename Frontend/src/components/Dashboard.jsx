import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../Context/Context";
import API from "../axios";

const StatCard = ({ label, value, icon, color }) => (
  <div className="stat-card" style={{ borderLeftColor: color }}>
    <div className="stat-card-icon">{icon}</div>
    <div>
      <p className="stat-card-label">{label}</p>
      <strong className="stat-card-value">{value ?? "—"}</strong>
    </div>
  </div>
);

const Dashboard = () => {
  const { isAdmin, token } = useApp();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) { navigate("/login"); return; }
    if (!isAdmin) { navigate("/"); return; }
    API.get("/dashboard")
      .then((res) => setStats(res.data))
      .finally(() => setLoading(false));
  }, [token, isAdmin]);

  if (loading) return <div className="loading-spinner">Loading dashboard...</div>;
  if (!stats) return null;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <section className="dashboard-section">
        <h2>Users</h2>
        <div className="stat-grid">
          <StatCard label="Total Users" value={stats.totalUsers} icon="👥" color="#3b82f6" />
          <StatCard label="Active Users" value={stats.activeUsers} icon="✅" color="#10b981" />
          <StatCard label="Blocked Users" value={stats.blockedUsers} icon="🚫" color="#ef4444" />
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Fleet</h2>
        <div className="stat-grid">
          <StatCard label="Total Vehicles" value={stats.totalVehicles} icon="🚗" color="#6366f1" />
          <StatCard label="Available" value={stats.availableVehicles} icon="✅" color="#10b981" />
          <StatCard label="Rented" value={stats.rentedVehicles} icon="🔑" color="#f59e0b" />
          <StatCard label="Maintenance" value={stats.maintenanceVehicles} icon="🔧" color="#f97316" />
          <StatCard label="Retired" value={stats.retiredVehicles} icon="❌" color="#6b7280" />
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Bookings</h2>
        <div className="stat-grid">
          <StatCard label="Pending" value={stats.pendingBookings} icon="⏳" color="#f59e0b" />
          <StatCard label="Confirmed" value={stats.confirmedBookings} icon="✅" color="#3b82f6" />
          <StatCard label="Active" value={stats.activeBookings} icon="🚗" color="#10b981" />
          <StatCard label="Completed" value={stats.completedBookings} icon="🏁" color="#6b7280" />
          <StatCard label="Cancelled" value={stats.cancelledBookings} icon="❌" color="#ef4444" />
        </div>
      </section>

      <div className="admin-quick-links">
        <button className="quick-link" onClick={() => navigate("/admin/manage-vehicles")}>Manage Vehicles</button>
        <button className="quick-link" onClick={() => navigate("/admin/bookings")}>All Bookings</button>
        <button className="quick-link" onClick={() => navigate("/admin/users")}>Manage Users</button>
      </div>
    </div>
  );
};

export default Dashboard;
