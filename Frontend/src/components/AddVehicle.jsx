import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../Context/Context";
import API from "../axios";

const vehicleTypes = ["Car", "Bike", "SUV", "Truck", "Van", "Bus"];
const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"];
const transmissionTypes = ["Manual", "Automatic", "Semi-Automatic"];

const AddVehicle = () => {
  const { isAdmin } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    registrationNumber: "", brand: "", model: "", variant: "",
    vehicleType: "Car", color: "", fuelType: "Petrol",
    transmissionType: "Manual", seatingCapacity: 5, mileage: "",
    vehicleStatus: "Available", availableForRent: true,
    rentalPricePerDay: "", description: "", city: "", area: "",
    purchaseDate: "", insuranceExpiryDate: "", lastServiceDate: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const handleSubmit = async () => {
    if (!form.registrationNumber || !form.brand || !form.model) {
      setError("Registration number, brand and model are required.");
      return;
    }
    setLoading(true); setError("");
    try {
      const formData = new FormData();
      formData.append("vehicle", new Blob([JSON.stringify(form)], { type: "application/json" }));
      if (image) formData.append("imageFile", image);
      await API.post("/admin/add-vehicle", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate("/admin/manage-vehicles");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add vehicle.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-vehicle-page">
      <h1>Add New Vehicle</h1>
      <div className="add-vehicle-form">
        <div className="form-section">
          <h3>Basic Info</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Registration Number *</label>
              <input value={form.registrationNumber} onChange={(e) => set("registrationNumber", e.target.value)} />
            </div>
            <div className="form-group">
              <label>Brand *</label>
              <input value={form.brand} onChange={(e) => set("brand", e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Model *</label>
              <input value={form.model} onChange={(e) => set("model", e.target.value)} />
            </div>
            <div className="form-group">
              <label>Variant</label>
              <input value={form.variant} onChange={(e) => set("variant", e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Type</label>
              <select value={form.vehicleType} onChange={(e) => set("vehicleType", e.target.value)}>
                {vehicleTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Color</label>
              <input value={form.color} onChange={(e) => set("color", e.target.value)} />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Technical Details</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Fuel Type</label>
              <select value={form.fuelType} onChange={(e) => set("fuelType", e.target.value)}>
                {fuelTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Transmission</label>
              <select value={form.transmissionType} onChange={(e) => set("transmissionType", e.target.value)}>
                {transmissionTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Seating Capacity</label>
              <input type="number" value={form.seatingCapacity} onChange={(e) => set("seatingCapacity", e.target.value)} />
            </div>
            <div className="form-group">
              <label>Mileage (km/l)</label>
              <input type="number" value={form.mileage} onChange={(e) => set("mileage", e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Rental Price / Day (₹)</label>
              <input type="number" value={form.rentalPricePerDay} onChange={(e) => set("rentalPricePerDay", e.target.value)} />
            </div>
            <div className="form-group">
              <label>City</label>
              <input value={form.city} onChange={(e) => set("city", e.target.value)} />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Dates & Image</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Purchase Date</label>
              <input type="date" value={form.purchaseDate} onChange={(e) => set("purchaseDate", e.target.value)} />
            </div>
            <div className="form-group">
              <label>Insurance Expiry</label>
              <input type="date" value={form.insuranceExpiryDate} onChange={(e) => set("insuranceExpiryDate", e.target.value)} />
            </div>
          </div>
          <div className="form-group">
  <label>Vehicle Image</label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setImage(e.target.files[0])}
  />

  {image && (
    <img
      src={URL.createObjectURL(image)}
      alt="preview"
      style={{
        width: "200px",
        marginTop: "10px",
        borderRadius: "10px",
        border: "1px solid #ddd"
      }}
    />
  )}
</div>
          <div className="form-group">
            <label>Description</label>
            <textarea rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} />
          </div>
        </div>

        {error && <p className="error-msg">{error}</p>}

        <div className="form-actions">
          <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? "Adding..." : "Add Vehicle"}
          </button>
          <button className="btn-outline" onClick={() => navigate("/admin/manage-vehicles")}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default AddVehicle;
