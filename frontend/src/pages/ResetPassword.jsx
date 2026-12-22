
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Leaf } from "lucide-react";
import api from "../api/axios";

function ResetPassword() {
  const { uidb64, token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        `reset-password/${encodeURIComponent(uidb64)}/${encodeURIComponent(token)}/`,
        {
          new_password: password,
          confirm_password: confirmPassword,
        }
      );

      setMessage(response.data.detail);

      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      const data = err.response?.data;

      const errorMessage =
        data?.detail ||
        data?.new_password?.join(" ") ||
        data?.confirm_password?.join(" ") ||
        "Password reset failed. Your reset link may be invalid or expired.";

      setError(errorMessage);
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

        <h2 style={styles.title}>Reset Password</h2>

        <p style={styles.subtitle}>
          Create a new password for your account.
        </p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>New Password</label>

          <input
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
            style={styles.input}
          />

          <label style={styles.label}>Confirm Password</label>

          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            minLength={8}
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
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>

        <p style={styles.footer}>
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
    marginBottom: "25px",
  },
  label: {
    display: "block",
    marginTop: "15px",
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
    marginTop: "22px",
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
  },
  link: {
    color: "#16834b",
    fontWeight: "bold",
    textDecoration: "none",
  },
};

export default ResetPassword;

