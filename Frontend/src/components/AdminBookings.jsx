import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../Context/Context";
import API from "../axios";

const bookingStatuses = [
  "PENDING",
  "WAITLISTED",
  "CONFIRMED",
  "ACTIVE",
  "COMPLETED",
  "CANCELLED",
];

const statusColor = {
  PENDING: "#f59e0b",
  WAITLISTED: "#8b5cf6",
  CONFIRMED: "#3b82f6",
  ACTIVE: "#10b981",
  COMPLETED: "#6b7280",
  CANCELLED: "#ef4444",
};

const AdminBookings = () => {
  const { isAdmin, token } = useApp();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!isAdmin) {
      navigate("/home");
      return;
    }

    API.get("/admin-book/all-bok")
      .then((res) => setBookings(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [token, isAdmin, navigate]);

  const handleStatusUpdate = async (
    bookingId,
    status
  ) => {
    try {
      const res = await API.put(
        `/admin-book/update-status/${bookingId}`,
        null,
        {
          params: { status },
        }
      );

      setBookings((prev) =>
        prev.map((b) =>
          b.bookingId === bookingId
            ? res.data
            : b
        )
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update status.");
    }
  };

  const filtered =
    filter === "ALL"
      ? bookings
      : bookings.filter(
          (b) => b.bookingStatus === filter
        );

  if (loading) {
    return (
      <div className="loading-spinner">
        Loading bookings...
      </div>
    );
  }

  return (
    <div className="admin-page">
      <h1>All Bookings</h1>

      <div className="filter-tabs">
        <button
          className={`tab ${
            filter === "ALL" ? "active" : ""
          }`}
          onClick={() => setFilter("ALL")}
        >
          All
        </button>

        {bookingStatuses.map((status) => (
          <button
            key={status}
            className={`tab ${
              filter === status ? "active" : ""
            }`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Vehicle</th>
              <th>Pickup</th>
              <th>Return</th>
              <th>Days</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((b) => (
              <tr key={b.bookingId}>
                <td>{b.bookingNumber}</td>

                <td>
                  {b.user?.name}
                  <br />
                  <small>{b.user?.email}</small>
                </td>

                <td>
                  {b.vehicle?.brand}{" "}
                  {b.vehicle?.model}
                </td>

                <td>{b.pickupDate}</td>
                <td>{b.returnDate}</td>
                <td>{b.totalRentalDays}</td>

                <td>
                  ₹{b.totalAmount?.toFixed(2)}
                </td>

                <td>
                  <span
                    style={{
                      color:
                        statusColor[
                          b.bookingStatus
                        ],
                      fontWeight: 600,
                    }}
                  >
                    {b.bookingStatus}
                  </span>
                </td>

                <td>
                  <select
                    value={
                      b.bookingStatus || ""
                    }
                    onChange={(e) =>
                      handleStatusUpdate(
                        b.bookingId,
                        e.target.value
                      )
                    }
                  >
                    {bookingStatuses.map(
                      (status) => (
                        <option
                          key={status}
                          value={status}
                        >
                          {status}
                        </option>
                      )
                    )}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="empty-state-table">
            No bookings found.
          </p>
        )}
      </div>
    </div>
  );
};

export default AdminBookings;