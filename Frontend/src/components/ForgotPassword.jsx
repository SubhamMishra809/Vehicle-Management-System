import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../axios";

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1: email, 2: otp + new password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSendOtp = async () => {
    if (!email) { setError("Enter your email."); return; }
    setLoading(true); setError("");
    try {
      const res = await API.post("/forgot-password", { email });
      setMessage(res.data);
      setStep(2);
    } catch {
      setError("Failed to send OTP. Check your email.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!otp || !newPassword) { setError("Fill in OTP and new password."); return; }
    setLoading(true); setError("");
    try {
      const res = await API.post("/verify-otp", { email, otp, newPassword });
      setMessage(res.data + " — You can now login.");
      setStep(3);
    } catch {
      setError("Invalid OTP or expired. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand"><span>🔐</span><h1>Reset Password</h1></div>

        {step === 1 && (
          <>
            <p className="auth-sub">Enter your email to receive an OTP</p>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {error && <p className="error-msg">{error}</p>}
            <button className="btn-primary full-width" onClick={handleSendOtp} disabled={loading}>
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <p className="auth-sub success">{message}</p>
            <div className="form-group">
              <label>OTP</label>
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            {error && <p className="error-msg">{error}</p>}
            <button className="btn-primary full-width" onClick={handleVerify} disabled={loading}>
              {loading ? "Verifying..." : "Reset Password"}
            </button>
          </>
        )}

        {step === 3 && (
          <div className="success-state">
            <span>✅</span>
            <p>{message}</p>
            <Link to="/login" className="btn-primary">Go to Login</Link>
          </div>
        )}

        <p className="auth-footer"><Link to="/login">← Back to Login</Link></p>
      </div>
    </div>
  );
};

export default ForgotPassword;
