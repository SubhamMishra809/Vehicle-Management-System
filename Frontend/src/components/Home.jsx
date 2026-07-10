import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../Context/Context";
import Vehicle from "./Vehicle";

const Home = () => {
  const { vehicles, fetchVehicles, loading } = useApp();

  useEffect(() => {
    fetchVehicles();
  }, []);

  const featured = vehicles.slice(0, 6);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Find Your Perfect <span className="accent">Ride</span>
          </h1>

          <p>
            Premium vehicle rentals — cars, bikes, SUVs and more.
            Available in your city.
          </p>

          <div className="hero-actions">
            <Link
              to="/vehicles"
              className="btn-primary"
            >
              Browse Vehicles
            </Link>
          </div>
        </div>

        <div className="hero-graphic">
          <div className="hero-car-emoji">🚗</div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="stat">
          <span>500+</span>
          <p>Vehicles</p>
        </div>

        <div className="stat">
          <span>50+</span>
          <p>Cities</p>
        </div>

        <div className="stat">
          <span>10k+</span>
          <p>Happy Customers</p>
        </div>

        <div className="stat">
          <span>24/7</span>
          <p>Support</p>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="featured">
        <div className="section-header">
          <h2>Available Vehicles</h2>

          <Link
            to="/vehicles"
            className="see-all"
          >
            See All →
          </Link>
        </div>

        {loading ? (
          <div className="loading-spinner">
            Loading...
          </div>
        ) : (
          <div className="vehicle-grid">
            {featured.map((v) => (
              <Vehicle
                key={v.vehicleId}
                vehicle={v}
              />
            ))}
          </div>
        )}

        {featured.length === 0 && !loading && (
          <p className="empty-state">
            No vehicles available right now.
          </p>
        )}
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature-card">
          <span>🔐</span>
          <h3>Secure Booking</h3>
          <p>
            JWT-secured transactions with instant
            confirmation
          </p>
        </div>

        <div className="feature-card">
          <span>📍</span>
          <h3>City-wise Search</h3>
          <p>
            Find vehicles near you by city or area
          </p>
        </div>

        <div className="feature-card">
          <span>💳</span>
          <h3>Transparent Pricing</h3>
          <p>
            Daily rental rates — no hidden charges
          </p>
        </div>

        <div className="feature-card">
          <span>🛡️</span>
          <h3>Insured Fleet</h3>
          <p>
            Every vehicle is insured and regularly
            serviced
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;