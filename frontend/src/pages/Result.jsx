
import { Link, useLocation } from "react-router-dom";

function Result() {
  const location = useLocation();

  const result = location.state?.result || {};
  const imageUrl = location.state?.imageUrl || "";

  const disease =
    result.predicted_disease ||
    result.disease_name ||
    result.disease ||
    "Prediction Pending";

  const confidence =
    result.confidence ?? result.confidence_score ?? null;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>
          🌿 Crop Disease Detection Result
        </h1>

        {imageUrl && (
          <img
            src={imageUrl}
            alt="Uploaded crop leaf"
            style={styles.image}
          />
        )}

        <h2>Detection Result</h2>

        <p>
          <strong>Disease:</strong> {disease}
        </p>

        <p>
          <strong>Confidence:</strong>{" "}
          {confidence !== null
            ? `${confidence}%`
            : "Not available"}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          {result.status || "Uploaded"}
        </p>

        <p>
          <strong>Description:</strong>{" "}
          {result.description || "Disease information pending."}
        </p>

        <p>
          <strong>Treatment:</strong>{" "}
          {result.treatment || "Treatment information pending."}
        </p>

        <p>
          <strong>Prevention:</strong>{" "}
          {result.prevention || "Prevention information pending."}
        </p>

        <div style={styles.buttons}>
          <Link to="/upload" style={styles.button}>
            Upload Another Image
          </Link>

          <Link to="/history" style={styles.button}>
            View History
          </Link>

          <Link to="/dashboard" style={styles.back}>
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f0fdf4",
    padding: "30px 15px",
    fontFamily: "Arial",
  },
  card: {
    maxWidth: "650px",
    margin: "auto",
    padding: "30px",
    background: "white",
    borderRadius: "15px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
  },
  heading: {
    color: "#166534",
    textAlign: "center",
  },
  image: {
    width: "100%",
    maxHeight: "300px",
    objectFit: "contain",
    borderRadius: "10px",
    margin: "15px 0",
  },
  buttons: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "25px",
  },
  button: {
    background: "#15803d",
    color: "white",
    padding: "12px",
    borderRadius: "8px",
    textDecoration: "none",
  },
  back: {
    color: "#15803d",
    padding: "12px",
  },
};

export default Result;
