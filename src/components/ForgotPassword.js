import { useState } from "react";
import { resetPassword } from "../firebase/authService"; 
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await resetPassword(email);
      setMessage("Password reset email sent! Check your inbox.");
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  return (
    <div className="container auth-page">
      <h2>Forgot Password</h2>
      <p>Enter your email and we will send a password reset link.</p>

      <form onSubmit={handleSubmit} className="auth-form">
        <input
          type="email"
          placeholder="Your email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          className="input"
        />

        <button className="btn btn-primary" type="submit">
          Send Reset Link
        </button>
      </form>

      {message && <p className="text-success mt-2">{message}</p>}
      {error && <p className="text-danger mt-2">{error}</p>}

      <p className="mt-3">
        Remember your password?{" "}
        <span
          className="link"
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </p>
    </div>
  );
}
