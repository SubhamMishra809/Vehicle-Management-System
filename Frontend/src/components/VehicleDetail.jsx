import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../Context/Context";
import BookingPopup from "./BookingPopup";
import API from "../axios";

const VehicleDetail = () => {
  const { id } = useParams();
  const { user } = useApp();
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/vehicle/${id}`)
      .then((res) => {
        setVehicle(res.data);
      })
      .catch((err) => {
        console.error(err);
        navigate("/vehicles");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="loading-spinner">
        Loading vehicle details...
      </div>
    );
  }

  if (!vehicle) return null;

  const {
    vehicleId,
    brand,
    model,
    variant,
    vehicleType,
    color,
    fuelType,
    transmissionType,
    seatingCapacity,
    mileage,
    rentalPricePerDay,
    vehicleStatus,
    availableForRent,
    description,
    city,
    area,
    purchaseDate,
    insuranceExpiryDate,
    lastServiceDate,
    registrationNumber,
    imageName,
  } = vehicle;

  const handleBookNow = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    setShowBooking(true);
  };

  return (
    <div className="vehicle-detail-page">
      <button
        className="btn-back"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="detail-layout">

        {/* IMAGE SECTION */}
        <div className="detail-image-section">
          <div className="detail-image">
            {imageName ? (
              <img
                src={`http://localhost:8080/vehicle/${vehicleId}/image`}
                alt={`${brand} ${model}`}
                style={{
                  width: "100%",
                  borderRadius: "12px",
                  objectFit: "cover",
                }}
              />
            ) : (
              <div className="vehicle-placeholder large">
                {vehicleType === "Car"
                  ? "🚗"
                  : vehicleType === "Bike"
                  ? "🏍️"
                  : vehicleType === "SUV"
                  ? "🚙"
                  : vehicleType === "Truck"
                  ? "🚚"
                  : "🚗"}
              </div>
            )}
          </div>

          <div className="detail-status-row">
            <span
              className={`status-badge ${
                vehicleStatus === "Available"
                  ? "status-available"
                  : "status-other"
              }`}
            >
              {vehicleStatus}
            </span>

            <span className="reg-number">
              {registrationNumber}
            </span>
          </div>
        </div>

        {/* INFO SECTION */}
        <div className="detail-info-section">
          <h1>
            {brand} {model}
          </h1>

          <p className="detail-variant">
            {variant || "N/A"} • {color || "N/A"} • {vehicleType || "N/A"}
          </p>

          <div className="price-box">
            <span className="big-price">
              ₹{rentalPricePerDay}
            </span>

            <span className="per-day">
              per day
            </span>
          </div>

          <div className="detail-specs">
            <div className="spec">
              <span>⛽</span>
              <p>Fuel</p>
              <strong>{fuelType || "N/A"}</strong>
            </div>

            <div className="spec">
              <span>⚙️</span>
              <p>Transmission</p>
              <strong>{transmissionType || "N/A"}</strong>
            </div>

            <div className="spec">
              <span>👥</span>
              <p>Seats</p>
              <strong>{seatingCapacity || 0}</strong>
            </div>

            <div className="spec">
              <span>💨</span>
              <p>Mileage</p>
              <strong>{mileage || 0} km/l</strong>
            </div>
          </div>

          <div className="detail-location">
            <span>
              📍 {city || "Location not available"}
              {area ? `, ${area}` : ""}
            </span>
          </div>

          {description && (
            <p className="detail-description">
              {description}
            </p>
          )}

          <div className="detail-dates">
            {purchaseDate && (
              <span>
                Purchase Date: {purchaseDate}
              </span>
            )}

            {insuranceExpiryDate && (
              <span>
                Insurance Expiry: {insuranceExpiryDate}
              </span>
            )}

            {lastServiceDate && (
              <span>
                Last Service: {lastServiceDate}
              </span>
            )}
          </div>

          {availableForRent ? (
            <button
              className="btn-primary btn-large"
              onClick={handleBookNow}
            >
              Book This Vehicle
            </button>
          ) : (
            <button
              className="btn-primary btn-large disabled"
              disabled
            >
              Not Available for Rent
            </button>
          )}
        </div>
      </div>

      {showBooking && (
        <BookingPopup
          vehicle={vehicle}
          onClose={() => setShowBooking(false)}
        />
      )}
    </div>
  );
};

export default VehicleDetail;