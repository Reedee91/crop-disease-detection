import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Leaf,
  Upload,
  History,
  User,
  LogOut,
  Sprout,
  ArrowRight,
} from "lucide-react";

import api from "../api/axios";
import "./Dashboard.css";

function Dashboard() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const token = localStorage.getItem("access");

        if (!token) {
          setError("Please login first.");
          return;
        }

        const response = await api.get("crops/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setCrops(response.data);
      } catch (err) {
        console.error("Crop API Error:", err);

        if (err.response?.status === 401) {
          setError("Session expired. Please login again.");
        } else {
          setError("Unable to load crops. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCrops();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/login";
  };

  return (
    <div className="dashboard-page">

      {/* Navbar */}
      <nav className="dashboard-navbar">
        <div className="dashboard-logo">
          <Leaf size={28} />
          <span>CropCare AI</span>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={17} />
          Logout
        </button>
      </nav>

      <main className="dashboard-container">

        {/* Welcome Section */}
        <section className="dashboard-welcome">
          <div>
            <span className="welcome-tag">
              <Sprout size={16} /> Farmer Dashboard
            </span>

            <h1>Welcome to CropCare AI!</h1>

            <p>
              Manage your crops, detect plant diseases,
              and get smart solutions for healthier farming.
            </p>
          </div>

          <div className="welcome-icon">
            <Leaf size={75} />
          </div>
        </section>

        {/* Crops Section */}
        <section>
          <h2 className="dashboard-section-title">
            Available Crops
          </h2>

          <p className="section-description">
            Select and explore the crops supported by our system.
          </p>

          {loading && <p>Loading crops...</p>}

          {error && (
            <p className="dashboard-error">{error}</p>
          )}

          {!loading && !error && (
            <div className="crop-grid">
              {crops.map((crop) => (
                <div className="crop-card" key={crop.crop_id}>
                  <div className="crop-icon">
                    <Leaf size={28} />
                  </div>

                  <h3>{crop.name_en}</h3>
                  <p className="crop-bangla">{crop.name_bn}</p>

                  <span className="crop-status">
                    {crop.is_active ? "Available" : "Inactive"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Services Section */}
        <section className="services-section">
          <h2 className="dashboard-section-title">
            Dashboard Services
          </h2>

          <p className="section-description">
            Access your farming tools and account information.
          </p>

          <div className="service-grid">
            <Link to="/upload" className="service-card">
              <Upload size={30} />
              <div>
                <h3>Upload Crop Image</h3>
                <p>Upload a leaf image for disease detection.</p>
              </div>
              <ArrowRight size={20} />
            </Link>

            <Link to="/history" className="service-card">
              <History size={30} />
              <div>
                <h3>Detection History</h3>
                <p>View your previous detection records.</p>
              </div>
              <ArrowRight size={20} />
            </Link>

            <Link to="/profile" className="service-card">
              <User size={30} />
              <div>
                <h3>My Profile</h3>
                <p>Manage your personal account information.</p>
              </div>
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>

      </main>

      <footer className="dashboard-footer">
        <p>© 2026 CropCare AI | Smart Farming for Bangladesh</p>
      </footer>

    </div>
  );
}

export default Dashboard;