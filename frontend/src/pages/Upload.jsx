
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

function Upload() {
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!image) {
      setMessage("Please select an image first.");
      return;
    }

    const token = localStorage.getItem("access");

    if (!token) {
      setMessage("Please login first.");
      return;
    }

    const formData = new FormData();
    formData.append("image_path", image);

    try {
      setLoading(true);
      setMessage("");

      const response = await api.post(
        "detection/upload/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": undefined,
          },
        }
      );

      console.log("Upload Response:", response.data);

      // Uploaded image URL
      const uploadedImageUrl = response.data.image_path
  ? `http://127.0.0.1:8000${response.data.image_path}`
  : URL.createObjectURL(image);
      // Navigate to Result Page
      navigate("/result", {
        state: {
          result: response.data,
          imageUrl: uploadedImageUrl,
        },
      });

      setImage(null);

    } catch (error) {
      console.error(
        "Upload Error:",
        error.response?.data || error
      );

      setMessage(
        typeof error.response?.data === "object"
          ? JSON.stringify(error.response.data)
          : "Upload failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.icon}>🌿</div>

        <h1 style={styles.heading}>
          Crop Disease Detection
        </h1>

        <p style={styles.subtitle}>
          Upload a picture of your affected crop leaf
          to get started.
        </p>

        <form onSubmit={handleUpload}>
          <label style={styles.uploadBox}>
            <div style={styles.uploadIcon}>📷</div>

            <h3 style={styles.uploadTitle}>
              Choose a Crop Image
            </h3>

            <p style={styles.uploadText}>
              Click here to select an image
            </p>

            <input
              type="file"
              accept=".jpg,.jpeg,.png,image/jpeg,image/png"
              style={{ display: "none" }}
              onChange={(e) => {
                const selectedFile = e.target.files[0];

                setMessage("");

                if (!selectedFile) {
                  setImage(null);
                  return;
                }

                const allowedTypes = [
                  "image/jpeg",
                  "image/png",
                ];

                if (!allowedTypes.includes(selectedFile.type)) {
                  setImage(null);
                  setMessage(
                    "Only JPG, JPEG and PNG images are allowed."
                  );
                  e.target.value = "";
                  return;
                }

                setImage(selectedFile);
              }}
            />
          </label>

          {image && (
            <div style={styles.selectedFile}>
              <span>🖼️</span>
              <span>{image.name}</span>
            </div>
          )}

          <p style={styles.format}>
            Supported formats: JPG, JPEG, PNG
          </p>

          <button
            type="submit"
            disabled={loading || !image}
            style={{
              ...styles.button,
              opacity: loading || !image ? 0.6 : 1,
              cursor:
                loading || !image
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            {loading ? "Uploading..." : "Upload Image"}
          </button>
        </form>

        {message && (
          <div style={styles.message}>
            {message}
          </div>
        )}

        <Link to="/dashboard" style={styles.backLink}>
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e8f5e9, #f1f8e9)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "25px",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "480px",
    background: "#ffffff",
    padding: "35px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 10px 35px rgba(0,0,0,0.09)",
  },

  icon: {
    fontSize: "45px",
    marginBottom: "10px",
  },

  heading: {
    color: "#1b5e20",
    fontSize: "27px",
    marginBottom: "12px",
  },

  subtitle: {
    color: "#667085",
    fontSize: "15px",
    lineHeight: 1.6,
    marginBottom: "28px",
  },

  uploadBox: {
    display: "block",
    border: "2px dashed #81c784",
    borderRadius: "14px",
    padding: "30px 15px",
    background: "#f7fff7",
    cursor: "pointer",
  },

  uploadIcon: {
    fontSize: "38px",
    marginBottom: "10px",
  },

  uploadTitle: {
    color: "#2e7d32",
    margin: "5px 0",
  },

  uploadText: {
    color: "#777",
    fontSize: "13px",
  },

  selectedFile: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    background: "#e8f5e9",
    color: "#2e7d32",
    padding: "12px",
    borderRadius: "9px",
    marginTop: "15px",
    overflowWrap: "anywhere",
  },

  format: {
    color: "#888",
    fontSize: "12px",
    margin: "15px 0 20px",
  },

  button: {
    width: "100%",
    border: "none",
    borderRadius: "10px",
    padding: "14px",
    background: "#2e7d32",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
  },

  message: {
    marginTop: "18px",
    padding: "12px",
    background: "#fff8e1",
    color: "#795548",
    borderRadius: "9px",
    overflowWrap: "anywhere",
    fontSize: "14px",
  },

  backLink: {
    display: "inline-block",
    marginTop: "25px",
    color: "#2e7d32",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Upload;
