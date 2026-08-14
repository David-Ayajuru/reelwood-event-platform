import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetMessage, setResetMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/");
  };

  const openForgotModal = () => {
    setResetEmail("");
    setResetMessage("");
    setShowForgotModal(true);
  };

  const closeForgotModal = () => {
    setShowForgotModal(false);
  };

  const handleSendReset = () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!resetEmail.trim() || !emailPattern.test(resetEmail)) {
      setResetMessage("Please enter a valid email address.");
      return;
    }

    setResetMessage("If that email is registered, a reset link has been sent.");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back</h1>

        <p className="auth-subtitle">Login to your Reelwood account</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button
            type="button"
            className="forgot-password-link"
            onClick={openForgotModal}
          >
            Forgot password?
          </button>

          <button type="submit" className="auth-button">
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <a href="/register">Register</a>
        </p>
      </div>

      {showForgotModal && (
        <div className="modal-overlay" onClick={closeForgotModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>Forgot password?</h2>

            <p className="modal-subtitle">
              Resetting your password is easy! Just type in the email address
              you registered to Reelwood.
            </p>

            <input
              type="email"
              placeholder="Email Address"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
            />

            <button className="auth-button" onClick={handleSendReset}>
              Send
            </button>

            {resetMessage && <p className="modal-message">{resetMessage}</p>}

            <p className="modal-footer-text">
              Do you remember your password?{" "}
              <span className="modal-link" onClick={closeForgotModal}>
                Try logging in
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
