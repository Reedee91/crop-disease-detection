import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { User, Leaf, ArrowLeft } from "lucide-react";
import api from "../api/axios";
import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState({
    full_name: "",
    email: "",
    phone: "",
    preferred_language: "en",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("access");

      if (!token) {
        setError("Please login first.");
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("profile/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProfile({
          full_name: response.data.full_name || "",
          email: response.data.email || "",
          phone: response.data.phone || "",
          preferred_language:
            response.data.preferred_language || "en",
        });
      } catch (err) {
        console.error("Profile error:", err.response?.data);
        setError("Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("access");

      const response = await api.patch("profile/", profile, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProfile((prev) => ({ ...prev, ...response.data }));
      setMessage("Profile updated successfully!");
    } catch (err) {
      console.error("Update error:", err.response?.data);
      setError("Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="profile-loading">Loading profile...</p>;

  return (
    <div className="profile-page">
      <nav className="profile-navbar">
        <h2><Leaf size={25} /> CropCare AI</h2>
        <Link to="/dashboard"><ArrowLeft size={17} /> Dashboard</Link>
      </nav>

      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-icon">
            <User size={42} />
          </div>

          <h1>My Profile</h1>
          <p>View and update your account information.</p>

          {message && <p className="profile-success">{message}</p>}
          {error && <p className="profile-error">{error}</p>}

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              name="full_name"
              value={profile.full_name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              value={profile.email}
              readOnly
            />

            <label>Phone Number</label>
            <input
              name="phone"
              value={profile.phone}
              onChange={handleChange}
            />

            <label>Preferred Language</label>
            <select
              name="preferred_language"
              value={profile.preferred_language}
              onChange={handleChange}
            >
              <option value="en">English</option>
              <option value="bn">বাংলা</option>
            </select>

            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Update Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;