import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../axios";

const BookingPopup = ({ vehicle, onClose }) => {
  const navigate = useNavigate();
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const calcDays = () => {
    if (!pickupDate || !returnDate) return 0;
    const diff = new Date(returnDate) - new Date(pickupDate);
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const totalAmount = calcDays() * (vehicle?.rentalPricePerDay || 0);

  const handleBook = async () => {
    setError("");
    if (!pickupDate || !returnDate) {
      setError("Please select both pickup and return dates.");
      return;
    }
    if (new Date(returnDate) <= new Date(pickupDate)) {
      setError("Return date must be after pickup date.");
      return;
    }
    try {
      setLoading(true);
      await API.post("/booking/book-vehicle", {
        vehicleId: vehicle.vehicleId,
        pickupDate,
        returnDate,
      });
      onClose();
      navigate("/my-bookings");
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-card" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>

        <h2>Book Vehicle</h2>
        <div className="popup-vehicle-info">
          <span className="popup-vehicle-name">{vehicle?.brand} {vehicle?.model}</span>
          <span className="popup-price">₹{vehicle?.rentalPricePerDay}/day</span>
        </div>

        <div className="form-group">
          <label>Pickup Date</label>
          <input
            type="date"
            min={today}
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Return Date</label>
          <input
            type="date"
            min={pickupDate || today}
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
          />
        </div>

        {calcDays() > 0 && (
          <div className="booking-summary">
            <span>{calcDays()} day{calcDays() !== 1 ? "s" : ""}</span>
            <span className="total-amount">Total: ₹{totalAmount.toFixed(2)}</span>
          </div>
        )}

        {error && <p className="error-msg">{error}</p>}

        <button className="btn-confirm" onClick={handleBook} disabled={loading}>
          {loading ? "Booking..." : "Confirm Booking"}
        </button>
      </div>
    </div>
  );
};

export default BookingPopup;
