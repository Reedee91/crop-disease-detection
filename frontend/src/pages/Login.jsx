 
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Leaf } from "lucide-react";
import api from "../api/axios";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("login/", {
        email: email,
        password: password,
      });

      const { access, refresh } = response.data;

      if (!access || !refresh) {
        throw new Error("Backend did not return valid JWT tokens.");
      }

      // Save JWT tokens
      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);

      // Get user role
      let role = response.data.user?.role;

      // If login response does not contain user role,
      // fetch the authenticated user's profile.
      if (!role) {
        const profileResponse = await api.get("profile/", {
          headers: {
            Authorization: `Bearer ${access}`,
          },
        });

        role = profileResponse.data.role;
      }

      if (!role) {
        throw new Error("User role not found in backend response.");
      }

      // Save user role
      localStorage.setItem("role", role);

      alert("Login successful!");

      // Redirect according to role
      if (role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      const data = err.response?.data;

      const message =
        data?.detail ||
        data?.error ||
        data?.message ||
        data?.non_field_errors?.[0] ||
        err.message ||
        "Login failed. Please try again.";

      setError(message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <Link to="/" className="login-logo">
          <Leaf size={30} /> CropCare AI
        </Link>

        <h2>Welcome Back!</h2>
        <p>Login to your CropCare AI account</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p style={{ color: "red" }}>
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="signup-text">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
