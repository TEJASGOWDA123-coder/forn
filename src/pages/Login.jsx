import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Google login success callback
  const handleGoogleLogin = useCallback((response) => {
    if (!response.credential) {
      setError("Google authentication failed");
      return;
    }

    // Store JWT token
    localStorage.setItem("token", response.credential);

    // Redirect to dashboard
    navigate("/dashboard");
  }, [navigate]);

  // Load & render Google Login button
  useEffect(() => {
    /* global google */
    if (window.google) {
      google.accounts.id.initialize({
        client_id:
          process.env.REACT_APP_GOOGLE_CLIENT_ID ||
          "891281211116-o8r7kt3uo0ur94cirgp8a3qe6vgq5j0v.apps.googleusercontent.com",
        callback: handleGoogleLogin,
      });

      // REAL Google button (email selection popup)
      google.accounts.id.renderButton(
        document.getElementById("google-login-btn"),
        {
          theme: "outline",
          size: "large",
          width: 260,
          text: "continue_with",
          shape: "rectangular",
          logo_alignment: "left",
        }
      );
    }
  }, [handleGoogleLogin]);

  // Email/password login (local)
  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    localStorage.setItem("token", "email-login-token");
    navigate("/dashboard");
  };

  return (
    <div
      className="auth-page"
    >
      <div className="auth-shell">
        <div className="auth-brand">
          <h1 className="auth-brandTitle">VaultCore Financial</h1>
          <p className="auth-brandSubtitle">
            Secure banking and trading experience with a modern, simple dashboard.
          </p>
          <div className="auth-badges">
            <span className="auth-badge">Multi-currency wallets</span>
            <span className="auth-badge">Fast exchanges</span>
            <span className="auth-badge">Session protection</span>
          </div>
        </div>

        <div className="auth-panel">
          <div className="auth-header">
            <h2 className="auth-title">Sign in</h2>
            <p className="auth-subtitle">Use your email or continue with Google.</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          {/* Email / Password Login */}
          <form className="auth-form" onSubmit={handleLogin}>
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
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="auth-input"
              />
            </div>

            <button type="submit" className="auth-primaryBtn">
              Login
            </button>
          </form>

          <div className="auth-divider">OR</div>

          {/* REAL Google Login Button */}
          <div className="auth-googleWrap">
            <div id="google-login-btn"></div>
          </div>

          <button
            type="button"
            className="auth-linkBtn"
            onClick={() => navigate("/create-account")}
          >
            Create an account
          </button>

          <div className="auth-footer">© 2026 VaultCore Financial</div>
        </div>
      </div>
    </div>
  );
};

export default Login;
