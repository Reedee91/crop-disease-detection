
import { useState } from "react";
import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import api from "../api/axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await api.post("forgot-password/", {
        email: email.trim(),
      });

      setMessage(response.data.detail);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <Link to="/" style={styles.logo}>
          <Leaf size={30} />
          CropCare AI
        </Link>

        <h2 style={styles.title}>Forgot Password?</h2>

        <p style={styles.subtitle}>
          Enter your registered email address.
          We will send you a password reset link.
        </p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email Address</label>

          <input
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          {message && (
            <p style={styles.success}>{message}</p>
          )}

          {error && (
            <p style={styles.error}>{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={styles.button}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <p style={styles.footer}>
          Remember your password?{" "}
          <Link to="/login" style={styles.link}>
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f0f7f2",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "430px",
    background: "#fff",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 5px 25px rgba(0,0,0,0.08)",
    boxSizing: "border-box",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "9px",
    color: "#16834b",
    fontSize: "22px",
    fontWeight: "bold",
    textDecoration: "none",
  },
  title: {
    textAlign: "center",
    color: "#163c29",
    marginTop: "30px",
  },
  subtitle: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: 1.6,
    marginBottom: "25px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
  },
  input: {
    width: "100%",
    padding: "13px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    boxSizing: "border-box",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "13px",
    marginTop: "20px",
    background: "#16834b",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  success: {
    color: "#166534",
    background: "#dcfce7",
    padding: "10px",
    borderRadius: "7px",
    fontSize: "13px",
  },
  error: {
    color: "#b91c1c",
    background: "#fee2e2",
    padding: "10px",
    borderRadius: "7px",
    fontSize: "13px",
  },
  footer: {
    textAlign: "center",
    marginTop: "22px",
    fontSize: "13px",
    color: "#64748b",
  },
  link: {
    color: "#16834b",
    fontWeight: "bold",
    textDecoration: "none",
  },
};

export default ForgotPassword;
