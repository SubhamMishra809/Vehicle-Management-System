import { useEffect, useState } from "react";
import { useApp } from "../Context/Context";
import { useNavigate, Link } from "react-router-dom";
import API from "../axios";

const statusColor = {
  PENDING: "#f59e0b",
  WAITLISTED: "#8b5cf6",
  CONFIRMED: "#3b82f6",
  ACTIVE: "#10b981",
  COMPLETED: "#6b7280",
  CANCELLED: "#ef4444",
};

const MyBookings = () => {
  const { token } = useApp();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    API.get("/booking/my-book")
      .then((res) => setBookings(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [token, navigate]);

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }

    setCancellingId(bookingId);

    try {
      await API.put(`/booking/cancel/${bookingId}`);

      setBookings((prev) =>
        prev.map((booking) =>
          booking.bookingId === bookingId
            ? { ...booking, bookingStatus: "CANCELLED" }
            : booking
        )
      );
    } catch (err) {
      console.error(err);
      alert("Cancellation failed.");
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        Loading bookings...
      </div>
    );
  }

  return (
    <div className="my-bookings-page">
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <span>📋</span>
          <p>You have no bookings yet.</p>

          <button
            className="btn-primary"
            onClick={() => navigate("/vehicles")}
          >
            Browse Vehicles
          </button>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((b) => (
            <div key={b.bookingId} className="booking-card">

              <div className="booking-header">
                <span className="booking-number">
                  #{b.bookingNumber}
                </span>

                <span
                  className="booking-status"
                  style={{
                    color:
                      statusColor[b.bookingStatus] || "#666",
                  }}
                >
                  ● {b.bookingStatus}
                </span>
              </div>

              <div className="booking-vehicle-info">

                <img
  src={`http://localhost:8080/vehicle/${b.vehicle?.vehicleId}/image`}
  alt={`${b.vehicle?.brand} ${b.vehicle?.model}`}
  className="booking-vehicle-image"
  onError={(e) => {
    console.log("Image failed:", e.target.src);
    e.target.src =
      "https://via.placeholder.com/120x80?text=No+Image";
  }}
/>

                <div>
                  <strong>
                    {b.vehicle?.brand} {b.vehicle?.model}
                  </strong>

                  <p>
                    {b.vehicle?.variant} ·{" "}
                    {b.vehicle?.vehicleType}
                  </p>

                  <p>
                    {b.vehicle?.color} ·{" "}
                    {b.vehicle?.fuelType}
                  </p>
                </div>

              </div>

              <div className="booking-dates">
                <div>
                  <span>Pickup</span>
                  <strong>{b.pickupDate}</strong>
                </div>

                <span className="date-arrow">→</span>

                <div>
                  <span>Return</span>
                  <strong>{b.returnDate}</strong>
                </div>
              </div>

              <div className="booking-footer">

  <div className="booking-amount">
    <span>
      {b.totalRentalDays} day
      {b.totalRentalDays !== 1 ? "s" : ""}
    </span>

    <strong>
      ₹{b.totalAmount?.toFixed(2)}
    </strong>

    <p>
      Payment Status :
      <strong
        style={{
          marginLeft: "8px",
          color:
            b.paymentStatus === "PAID"
              ? "#10b981"
              : "#f59e0b",
        }}
      >
        {b.paymentStatus || "PENDING"}
      </strong>
    </p>

  </div>

  <div className="booking-actions">

    {b.paymentStatus === "PENDING" && (
      <Link
        to={`/payment/${b.bookingId}`}
      >
        <button
          className="btn-primary"
        >
          Pay Now
        </button>
      </Link>
    )}

    {["PENDING", "CONFIRMED"].includes(
      b.bookingStatus
    ) && (
      <button
        className="btn-cancel"
        onClick={() =>
          handleCancel(b.bookingId)
        }
        disabled={
          cancellingId === b.bookingId
        }
      >
        {cancellingId === b.bookingId
          ? "Cancelling..."
          : "Cancel"}
      </button>
    )}

  </div>

</div>

              <p className="booking-date-meta">
                Booked on:{" "}
                {new Date(
                  b.bookingDate
                ).toLocaleDateString()}
              </p>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;