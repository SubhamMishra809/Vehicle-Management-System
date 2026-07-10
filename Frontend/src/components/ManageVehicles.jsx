import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../Context/Context";
import API from "../axios";

const vehicleStatuses = [
  "Available",
  "Rented",
  "Sold",
  "Maintenance",
  "Retired",
];

const ManageVehicles = () => {
  const { isAdmin, token } = useApp();
  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!isAdmin) {
      navigate("/home");
      return;
    }

    API.get("/admin/all-vehicles")
      .then((res) => setVehicles(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [token, isAdmin, navigate]);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await API.put(
        `/admin/update-vehicle-status/${id}`,
        null,
        {
          params: { status },
        }
      );

      setVehicles((prev) =>
        prev.map((v) =>
          v.vehicleId === id ? res.data : v
        )
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update status.");
    }
  };

  const handleEdit = (vehicle) => {
  setEditId(vehicle.vehicleId);

  setEditForm({
    registrationNumber: vehicle.registrationNumber,
    brand: vehicle.brand,
    model: vehicle.model,
    variant: vehicle.variant,
    vehicleType: vehicle.vehicleType,
    color: vehicle.color,
    fuelType: vehicle.fuelType,
    transmissionType: vehicle.transmissionType,
    seatingCapacity: vehicle.seatingCapacity,
    mileage: vehicle.mileage,
    vehicleStatus: vehicle.vehicleStatus,
    availableForRent: vehicle.availableForRent,
    rentalPricePerDay: vehicle.rentalPricePerDay,
    description: vehicle.description,
    city: vehicle.city,
    area: vehicle.area,
    purchaseDate: vehicle.purchaseDate,
    insuranceExpiryDate: vehicle.insuranceExpiryDate,
    lastServiceDate: vehicle.lastServiceDate,
    isActive: vehicle.isActive,
  });
};

  const handleSaveEdit = async (id) => {
    try {
      const res = await API.put(
        `/admin/update-vehicle/${id}`,
        editForm
      );

      setVehicles((prev) =>
        prev.map((v) =>
          v.vehicleId === id ? res.data : v
        )
      );

      setEditId(null);
    } catch (err) {
      console.error(err);
      alert("Update failed.");
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        Loading vehicles...
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>Manage Vehicles</h1>

        <button
          className="btn-primary"
          onClick={() =>
            navigate("/admin/add-vehicle")
          }
        >
          Add Vehicle
        </button>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Brand</th>
              <th>Model</th>
              <th>Type</th>
              <th>City</th>
              <th>Price/Day</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {vehicles.map((v) => (
              <tr key={v.vehicleId}>
                <td>{v.vehicleId}</td>

                <td>
                  {editId === v.vehicleId ? (
                    <input
                      value={editForm.brand || ""}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          brand: e.target.value,
                        })
                      }
                    />
                  ) : (
                    v.brand
                  )}
                </td>

                <td>
                  {editId === v.vehicleId ? (
                    <input
                      value={editForm.model || ""}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          model: e.target.value,
                        })
                      }
                    />
                  ) : (
                    v.model
                  )}
                </td>

                <td>{v.vehicleType}</td>

                <td>{v.city || "N/A"}</td>

                <td>
                  {editId === v.vehicleId ? (
                    <input
                      type="number"
                      value={
                        editForm.rentalPricePerDay || ""
                      }
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          rentalPricePerDay:
                            e.target.value,
                        })
                      }
                    />
                  ) : (
                    `₹${v.rentalPricePerDay}`
                  )}
                </td>

                <td>
                  <select
                    value={v.vehicleStatus || ""}
                    onChange={(e) =>
                      handleStatusChange(
                        v.vehicleId,
                        e.target.value
                      )
                    }
                  >
                    {vehicleStatuses.map((status) => (
                      <option
                        key={status}
                        value={status}
                      >
                        {status}
                      </option>
                    ))}
                  </select>
                </td>

                <td>
                  {editId === v.vehicleId ? (
                    <>
                      <button
                        className="btn-sm btn-success"
                        onClick={() =>
                          handleSaveEdit(v.vehicleId)
                        }
                      >
                        Save
                      </button>

                      <button
                        className="btn-sm"
                        onClick={() =>
                          setEditId(null)
                        }
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn-sm btn-edit"
                      onClick={() =>
                        handleEdit(v)
                      }
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {vehicles.length === 0 && (
          <p>No vehicles found.</p>
        )}
      </div>
    </div>
  );
};

export default ManageVehicles;