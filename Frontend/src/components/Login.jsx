import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../Context/Context";

const Login = () => {
  const { login } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");

    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      await login(form.email, form.password);

      navigate("/home");

    } catch (err) {
      setError(
        err.response?.data ||
        "Login failed. Check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <span>🚗</span>
          <h1>VehicleRent</h1>
        </div>

        <h2>Welcome Back</h2>
        <p className="auth-sub">
          Login to manage your bookings
        </p>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            onKeyDown={(e) =>
              e.key === "Enter" && handleSubmit()
            }
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
            onKeyDown={(e) =>
              e.key === "Enter" && handleSubmit()
            }
          />
        </div>

        <div className="forgot-link">
          <Link to="/forgot-password">
            Forgot Password?
          </Link>
        </div>

        {error && (
          <p className="error-msg">
            {error}
          </p>
        )}

        <button
          className="btn-primary full-width"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;