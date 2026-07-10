import { Link } from "react-router-dom";

const Vehicle = ({ vehicle }) => {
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
    rentalPricePerDay,
    vehicleStatus,
    city,
    area,
    imageName,
    availableForRent,
  } = vehicle;

  const statusClass =
    vehicleStatus === "AVAILABLE"
      ? "status-available"
      : vehicleStatus === "RENTED"
      ? "status-rented"
      : vehicleStatus === "MAINTENANCE"
      ? "status-maintenance"
      : "status-other";

  const typeIcon = {
    Car: "🚗",
    Bike: "🏍️",
    SUV: "🚙",
    Truck: "🚚",
    Van: "🚐",
    Bus: "🚌",
  }[vehicleType] || "🚗";

  return (
    <div className="vehicle-card">
      <div className="vehicle-image">
        {imageName ? (
          <img
            src={`http://localhost:8080/vehicle/${vehicleId}/image`}
            alt={`${brand} ${model}`}
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        ) : (
          <div className="vehicle-placeholder">
            {typeIcon}
          </div>
        )}

        <span
          className={`vehicle-status-badge ${statusClass}`}
        >
          {vehicleStatus}
        </span>
      </div>

      <div className="vehicle-body">
        <div className="vehicle-title-row">
          <h3>
            {brand} {model}
          </h3>

          <span className="vehicle-type-tag">
            {vehicleType}
          </span>
        </div>

        <p className="vehicle-variant">
          {variant || "N/A"} • {color || "N/A"}
        </p>

        <div className="vehicle-meta">
          <span>
            ⛽ {fuelType || "N/A"}
          </span>

          <span>
            ⚙️ {transmissionType || "N/A"}
          </span>

          <span>
            👥 {seatingCapacity || 0} seats
          </span>
        </div>

        <div className="vehicle-location">
          <span>
            📍 {city || "Location not available"}
            {area ? `, ${area}` : ""}
          </span>
        </div>

        <div className="vehicle-footer">
          <div className="vehicle-price">
            <span className="price">
              ₹{rentalPricePerDay}
            </span>

            <span className="per-day">
              /day
            </span>
          </div>

          {availableForRent === true ? (
            <Link
              to={`/vehicles/${vehicleId}`}
              className="btn-book"
            >
              Book Now
            </Link>
          ) : (
            <button
              className="btn-book disabled"
              disabled
            >
              Unavailable
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Vehicle;