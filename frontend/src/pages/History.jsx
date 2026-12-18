 
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  History as HistoryIcon,
  Leaf,
  RefreshCw,
} from "lucide-react";
import api from "../api/axios";

function History() {
  const [history, setHistory] = useState([]);
  const [diseases, setDiseases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const language = (
    localStorage.getItem("language") || "en"
  ).toLowerCase();

  const isBangla = language === "bn";

  // Translations
  const text = {
    title: isBangla ? "শনাক্তকরণের ইতিহাস" : "Detection History",

    subtitle: isBangla
      ? "আপনার পূর্বের ফসলের রোগ শনাক্তকরণের ফলাফল দেখুন।"
      : "View your previous crop disease detections.",

    back: isBangla ? "ড্যাশবোর্ডে ফিরে যান" : "Back to Dashboard",

    refresh: isBangla ? "রিফ্রেশ" : "Refresh",

    loading: isBangla
      ? "ইতিহাস লোড হচ্ছে..."
      : "Loading history...",

    noHistory: isBangla
      ? "কোনো শনাক্তকরণের ইতিহাস পাওয়া যায়নি।"
      : "No Detection History Found",

    noHistoryMessage: isBangla
      ? "আপনার শনাক্তকরণের ইতিহাস দেখতে একটি পাতার ছবি আপলোড করুন।"
      : "Upload a crop leaf image to see your detection history here.",

    upload: isBangla ? "ছবি আপলোড করুন" : "Upload Image",

    disease: isBangla ? "রোগের নাম" : "Disease",

    confidence: isBangla
      ? "নির্ভরযোগ্যতার মাত্রা"
      : "Confidence",

    status: isBangla ? "অবস্থা" : "Status",

    image: isBangla ? "ছবি" : "Image",

    date: isBangla ? "শনাক্তকরণের তারিখ" : "Detection Date",

    model: isBangla ? "মডেল সংস্করণ" : "Model Version",

    pending: isBangla ? "অপেক্ষমাণ" : "Pending",

    healthy: isBangla ? "সুস্থ" : "Healthy",

    detected: isBangla ? "রোগ শনাক্ত হয়েছে" : "Disease Detected",

    uncertain: isBangla ? "অনিশ্চিত" : "Uncertain",

    rejected: isBangla ? "প্রত্যাখ্যাত" : "Rejected",

    uploaded: isBangla ? "আপলোড সম্পন্ন" : "Uploaded",

    unknownDisease: isBangla
      ? "রোগের নাম পাওয়া যায়নি"
      : "Disease name unavailable",

    noConfidence: isBangla
      ? "পাওয়া যায়নি"
      : "Not available",

    noImage: isBangla ? "ছবি পাওয়া যায়নি" : "No image available",

    failed: isBangla
      ? "ইতিহাস লোড করা যায়নি। আবার চেষ্টা করুন।"
      : "Failed to load detection history. Please try again.",
  };

  // Convert API response into an array
  const getArrayData = (data) => {
    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data?.results)) {
      return data.results;
    }

    return [];
  };

  // Fetch detection history and disease names
  const fetchData = async () => {
    const token = localStorage.getItem("access");

    if (!token) {
      setError(
        isBangla
          ? "প্রথমে লগইন করুন।"
          : "Please login first."
      );
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    // Fetch Detection History
    try {
      const response = await api.get(
        "detection/history/",
        { headers }
      );

      setHistory(getArrayData(response.data));
    } catch (err) {
      console.error("History API Error:", err);

      setError(
        err.response?.data?.detail || text.failed
      );

      setHistory([]);
    }

    // Fetch Disease List to convert Disease ID into Disease Name
    try {
      const response = await api.get(
        "diseases/",
        { headers }
      );

      setDiseases(getArrayData(response.data));
    } catch (err) {
      console.error("Disease API Error:", err);

      // History can still be displayed if disease API fails
      setDiseases([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Find disease name using disease ID
  const getDiseaseName = (item) => {
    const predictedDisease = item.predicted_disease;

    // If API already provides disease as an object
    if (
      predictedDisease &&
      typeof predictedDisease === "object"
    ) {
      return (
        (isBangla
          ? predictedDisease.name_bn
          : predictedDisease.name_en) ||
        predictedDisease.name_en ||
        predictedDisease.name_bn ||
        text.unknownDisease
      );
    }

    // If API provides disease name directly
    if (
      typeof predictedDisease === "string" &&
      !/^\d+$/.test(predictedDisease)
    ) {
      return predictedDisease;
    }

    // Get disease ID
    const diseaseId =
      predictedDisease ??
      item.predicted_disease_id;

    if (!diseaseId) {
      return text.pending;
    }

    // Match disease ID with disease API
    const foundDisease = diseases.find(
      (disease) =>
        String(
          disease.disease_id ?? disease.id
        ) === String(diseaseId)
    );

    if (foundDisease) {
      return (
        (isBangla
          ? foundDisease.name_bn
          : foundDisease.name_en) ||
        foundDisease.name_en ||
        foundDisease.name_bn ||
        `Disease ID ${diseaseId}`
      );
    }

    return `Disease ID ${diseaseId}`;
  };

  // Display confidence correctly
  const getConfidence = (item) => {
    const value =
      item.confidence_score ??
      item.confidence ??
      null;

    if (value === null || value === "") {
      return text.noConfidence;
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
      return text.noConfidence;
    }

    return `${number.toFixed(2)}%`;
  };

  // Translate detection status
  const getStatus = (status) => {
    const normalizedStatus = String(
      status || ""
    ).toLowerCase();

    const statusMap = {
      detected: text.detected,
      healthy: text.healthy,
      uncertain: text.uncertain,
      rejected: text.rejected,
      confident: text.detected,
    };

    return statusMap[normalizedStatus] || text.uploaded;
  };

  // Format detection date
  const getDate = (date) => {
    if (!date) {
      return text.noConfidence;
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return text.noConfidence;
    }

    return parsedDate.toLocaleString(
      isBangla ? "bn-BD" : "en-BD"
    );
  };

  // Refresh button
  const handleRefresh = () => {
    fetchData();
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* Back to Dashboard */}
        <Link to="/dashboard" style={styles.backLink}>
          <ArrowLeft size={18} />
          {text.back}
        </Link>

        <div style={styles.card}>

          {/* Heading */}
          <div style={styles.header}>

            <div>
              <h1 style={styles.heading}>
                <HistoryIcon size={28} />
                {text.title}
              </h1>

              <p style={styles.subtitle}>
                {text.subtitle}
              </p>
            </div>

            <button
              onClick={handleRefresh}
              disabled={loading}
              style={{
                ...styles.refreshButton,
                opacity: loading ? 0.6 : 1,
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              <RefreshCw size={16} />
              {text.refresh}
            </button>

          </div>

          <hr style={styles.divider} />

          {/* Loading */}
          {loading && (
            <p style={styles.loading}>
              {text.loading}
            </p>
          )}

          {/* Error */}
          {!loading && error && (
            <div style={styles.error}>
              {error}
            </div>
          )}

          {/* Empty History */}
          {!loading &&
            !error &&
            history.length === 0 && (
              <div style={styles.empty}>

                <Leaf
                  size={45}
                  color="#16a34a"
                  style={{ marginBottom: "12px" }}
                />

                <h3>{text.noHistory}</h3>

                <p>{text.noHistoryMessage}</p>

                <Link
                  to="/upload"
                  style={styles.uploadButton}
                >
                  {text.upload}
                </Link>

              </div>
            )}

          {/* Detection History List */}
          {!loading &&
            !error &&
            history.map((item, index) => {

              const detectionId =
                item.detection_id ??
                item.id ??
                index + 1;

              const confidence =
                getConfidence(item);

              const diseaseName =
                getDiseaseName(item);

              const status =
                getStatus(item.status);

              return (
                <div
                  key={detectionId}
                  style={styles.historyItem}
                >

                  <h3 style={styles.itemHeading}>
                    Detection #{detectionId}
                  </h3>

                  {/* Disease */}
                  <p style={styles.detail}>
                    <strong>{text.disease}:</strong>{" "}
                    {diseaseName}
                  </p>

                  {/* Status */}
                  <p style={styles.detail}>
                    <strong>{text.status}:</strong>{" "}
                    {status}
                  </p>

                  {/* Confidence */}
                  <p style={styles.detail}>
                    <strong>{text.confidence}:</strong>{" "}
                    {confidence}
                  </p>

                  {/* Date */}
                  <p style={styles.detail}>
                    <strong>{text.date}:</strong>{" "}
                    {getDate(item.detected_at)}
                  </p>

                  {/* Model Version */}
                  {item.model_version && (
                    <p style={styles.detail}>
                      <strong>{text.model}:</strong>{" "}
                      {item.model_version}
                    </p>
                  )}

                  {/* Image */}
                  {item.image_path ? (
                    <div style={styles.imageSection}>

                      <strong>{text.image}:</strong>

                      <br />

                      <a
                        href={item.image_path}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.imageLink}
                      >
                        <img
                          src={item.image_path}
                          alt={`Detection ${detectionId}`}
                          style={styles.image}
                        />
                      </a>

                    </div>
                  ) : (
                    <p>{text.noImage}</p>
                  )}

                </div>
              );
            })}

        </div>
      </div>
    </div>
  );
}

// Styles
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f0fdf4",
    padding: "30px 20px",
    fontFamily: "Arial, sans-serif",
  },

  container: {
    maxWidth: "850px",
    margin: "0 auto",
    width: "100%",
  },

  backLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    color: "#15803d",
    textDecoration: "none",
    marginBottom: "25px",
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 3px 15px rgba(0,0,0,0.06)",
    boxSizing: "border-box",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
  },

  heading: {
    color: "#166534",
    margin: "0 0 8px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  subtitle: {
    color: "#64748b",
    margin: 0,
    lineHeight: "1.6",
  },

  refreshButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 16px",
    background: "#15803d",
    color: "white",
    border: "none",
    borderRadius: "8px",
  },

  divider: {
    border: "none",
    borderTop: "1px solid #e2e8f0",
    margin: "25px 0",
  },

  loading: {
    textAlign: "center",
    color: "#64748b",
    padding: "25px",
  },

  error: {
    background: "#fee2e2",
    color: "#b91c1c",
    padding: "15px",
    borderRadius: "8px",
  },

  empty: {
    textAlign: "center",
    padding: "45px 15px",
    color: "#64748b",
  },

  uploadButton: {
    display: "inline-block",
    marginTop: "12px",
    background: "#15803d",
    color: "white",
    padding: "12px 20px",
    borderRadius: "8px",
    textDecoration: "none",
  },

  historyItem: {
    border: "1px solid #dcfce7",
    padding: "18px",
    marginBottom: "15px",
    borderRadius: "10px",
    background: "#fafffb",
    overflowWrap: "anywhere",
  },

  itemHeading: {
    color: "#166534",
    marginTop: 0,
  },

  detail: {
    lineHeight: "1.6",
    color: "#334155",
  },

  imageSection: {
    marginTop: "15px",
  },

  imageLink: {
    display: "inline-block",
    marginTop: "10px",
  },

  image: {
    display: "block",
    width: "150px",
    height: "120px",
    objectFit: "cover",
    borderRadius: "8px",
    border: "1px solid #dcfce7",
  },
};

export default History;
