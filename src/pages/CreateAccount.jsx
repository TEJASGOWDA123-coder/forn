import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const CreateAccount = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleCreateAccount = (e) => {
    e.preventDefault();

    if (!fullName || !email || !password || !confirmPassword) {
      setError("Please fill out all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    localStorage.setItem("token", "signup-token");
    navigate("/dashboard");
  };

  return (
    <div
      className="auth-page"
      style={{
        "--auth-bg-image": `url(${process.env.PUBLIC_URL}/fintechbg1.jpg)`,
      }}
    >
      <div className="auth-shell">
        <div className="auth-brand">
          <h1 className="auth-brandTitle">VaultCore Financial</h1>
          <p className="auth-brandSubtitle">
            Create your account to access wallets, conversion tools, and transaction tracking.
          </p>
          <div className="auth-badges">
            <span className="auth-badge">Secure onboarding</span>
            <span className="auth-badge">Bank-grade UI</span>
            <span className="auth-badge">Fast setup</span>
          </div>
        </div>

        <div className="auth-panel">
          <div className="auth-header">
            <h2 className="auth-title">Create account</h2>
            <p className="auth-subtitle">Enter your details to get started.</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form className="auth-form" onSubmit={handleCreateAccount}>
            <div className="auth-field">
              <label className="auth-label">Full name</label>
              <input
                type="text"
                placeholder="Your name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="auth-input"
              />
            </div>
            <div className="auth-field">
              <label className="auth-label">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="auth-input"
              />
            </div>
            <div className="auth-field">
              <label className="auth-label">Password</label>
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="auth-input"
              />
            </div>
            <div className="auth-field">
              <label className="auth-label">Confirm password</label>
              <input
                type="password"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="auth-input"
              />
            </div>

            <button type="submit" className="auth-primaryBtn">
              Create Account
            </button>
          </form>

          <button
            type="button"
            className="auth-linkBtn"
            onClick={() => navigate("/")}
          >
            Already have an account? Login
          </button>

          <div className="auth-footer">© 2026 VaultCore Financial</div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
