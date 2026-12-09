import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, History as HistoryIcon, Leaf, RefreshCw } from "lucide-react";
import api from "../api/axios";

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    const token = localStorage.getItem("access");

    if (!token) {
      setError("Please login first.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.get("detection/history/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = response.data;

      setHistory(
        Array.isArray(data)
          ? data
          : Array.isArray(data.results)
          ? data.results
          : []
      );
    } catch (err) {
      console.error("History API Error:", err);

      setError(
        err.response?.data?.detail ||
        "Failed to load detection history."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f0fdf4",
        padding: "30px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto",
        }}
      >
        <Link
          to="/dashboard"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "#15803d",
            textDecoration: "none",
            marginBottom: "25px",
          }}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 3px 15px rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "15px",
            }}
          >
            <div>
              <h1
                style={{
                  color: "#166534",
                  margin: "0 0 8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <HistoryIcon size={28} />
                Detection History
              </h1>

              <p style={{ color: "#64748b", margin: 0 }}>
                View your previous crop disease detections.
              </p>
            </div>

            <button
              onClick={fetchHistory}
              disabled={loading}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 16px",
                background: "#15803d",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          <hr
            style={{
              border: "none",
              borderTop: "1px solid #e2e8f0",
              margin: "25px 0",
            }}
          />

          {loading && (
            <p style={{ textAlign: "center", color: "#64748b" }}>
              Loading history...
            </p>
          )}

          {error && (
            <div
              style={{
                background: "#fee2e2",
                color: "#b91c1c",
                padding: "15px",
                borderRadius: "8px",
              }}
            >
              {error}
            </div>
          )}

          {!loading && !error && history.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "45px 15px",
                color: "#64748b",
              }}
            >
              <Leaf
                size={45}
                color="#16a34a"
                style={{ marginBottom: "12px" }}
              />

              <h3>No Detection History Found</h3>

              <p>
                Upload a crop leaf image to see your detection
                history here.
              </p>

              <Link
                to="/upload"
                style={{
                  display: "inline-block",
                  marginTop: "12px",
                  background: "#15803d",
                  color: "white",
                  padding: "12px 20px",
                  borderRadius: "8px",
                  textDecoration: "none",
                }}
              >
                Upload Image
              </Link>
            </div>
          )}

          {!loading &&
            !error &&
            history.map((item, index) => (
              <div
                key={item.id || item.detection_id || index}
                style={{
                  border: "1px solid #dcfce7",
                  padding: "18px",
                  marginBottom: "15px",
                  borderRadius: "10px",
                  background: "#fafffb",
                }}
              >
                <h3 style={{ color: "#166534", marginTop: 0 }}>
                  Detection #{item.id || item.detection_id || index + 1}
                </h3>

                <p>
                  <strong>Disease:</strong>{" "}
                  {item.predicted_disease || "Pending"}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {item.status || "Unknown"}
                </p>

                <p>
                  <strong>Confidence:</strong>{" "}
                  {item.confidence ?? 0}%
                </p>

                <p style={{ wordBreak: "break-word" }}>
                  <strong>Image:</strong>{" "}
                  {item.image_path || "No image path"}
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default History;