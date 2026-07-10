import { useEffect, useState } from "react";
import { useApp } from "../Context/Context";
import Vehicle from "./Vehicle";
import API from "../axios";

const SearchResults = () => {
  const { vehicles, fetchVehicles } = useApp();
  const [filtered, setFiltered] = useState([]);
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [search, setSearch] = useState("");

  const vehicleTypes = ["Car", "Bike", "SUV", "Truck", "Van", "Bus"];

  useEffect(() => {
    fetchVehicles();
  }, []);

  useEffect(() => {
    let result = [...vehicles];
    if (city) result = result.filter((v) => v.city?.toLowerCase().includes(city.toLowerCase()));
    if (type) result = result.filter((v) => v.vehicleType === type);
    if (search) result = result.filter((v) =>
      `${v.brand} ${v.model}`.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [vehicles, city, type, search]);

  const clearFilters = () => {
    setCity(""); setType(""); setSearch("");
  };

  return (
    <div className="search-results-page">
      <div className="search-header">
        <h1>Browse Vehicles</h1>
        <p>{filtered.length} vehicle{filtered.length !== 1 ? "s" : ""} found</p>
      </div>

      <div className="filters-bar">
        <input
          className="filter-input"
          placeholder="🔍 Search brand or model..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          className="filter-input"
          placeholder="📍 Filter by city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <select className="filter-select" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All Types</option>
          {vehicleTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        {(city || type || search) && (
          <button className="btn-clear" onClick={clearFilters}>Clear Filters</button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span>🚗</span>
          <p>No vehicles match your filters.</p>
          <button className="btn-primary" onClick={clearFilters}>Clear Filters</button>
        </div>
      ) : (
        <div className="vehicle-grid">
          {filtered.map((v) => <Vehicle key={v.vehicleId} vehicle={v} />)}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
