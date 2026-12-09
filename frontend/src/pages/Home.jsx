import { Link } from "react-router-dom";
import { Leaf, ScanSearch, ShieldCheck, Sprout } from "lucide-react";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <Link to="/" className="logo">
          <Leaf size={28} />
          CropCare AI
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login-link">Login</Link>
          <Link to="/register" className="register-link">Get Started</Link>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">AI POWERED AGRICULTURE</span>
          <h1>
            Protect Your Crops
            <span> With Smart AI Technology</span>
          </h1>
          <p>
            Identify crop diseases easily with AI.
            Upload a leaf image and get disease information,
            treatment suggestions and prevention guidance.
          </p>
          <Link to="/login" className="hero-button">
            Start Detection <ScanSearch size={19} />
          </Link>
          <div className="hero-points">
            <span><ShieldCheck size={17} /> Smart Detection</span>
            <span><Sprout size={17} /> Healthy Crops</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000"
            alt="Green agricultural field"
          />
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>About CropCare AI</h2>
        <p>
          An AI-based crop disease detection and solution
          recommendation system for Bangladeshi farmers.
        </p>
      </section>

      <section className="features-section" id="features">
        <h2>Our Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <ScanSearch size={35} />
            <h3>Disease Detection</h3>
            <p>Identify possible crop diseases using images.</p>
          </div>
          <div className="feature-card">
            <Leaf size={35} />
            <h3>Disease Information</h3>
            <p>Understand symptoms and disease causes.</p>
          </div>
          <div className="feature-card">
            <ShieldCheck size={35} />
            <h3>Treatment Guidance</h3>
            <p>Get treatment and prevention suggestions.</p>
          </div>
        </div>
      </section>

      <footer id="contact">
        <h3>🌿 CropCare AI</h3>
        <p>Helping Bangladeshi farmers grow healthier crops.</p>
        <p>© 2026 CropCare AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;