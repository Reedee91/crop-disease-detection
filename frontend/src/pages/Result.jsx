 
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../api/axios";

function Result() {
  const location = useLocation();

  const result = location.state?.result || {};
  const imageUrl = location.state?.imageUrl || "";

  const [guidance, setGuidance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Get selected language
  const language = (
    localStorage.getItem("language") || "en"
  ).toLowerCase();

  const isBangla = language === "bn";

  // Get detection status
  const resultStatus = String(
    result.status || ""
  ).trim().toLowerCase();

  // Get disease ID
  const diseaseId =
    result.predicted_disease_id ??
    (typeof result.predicted_disease === "number"
      ? result.predicted_disease
      : null);

  // Get disease name
  const diseaseName =
    (typeof result.predicted_disease === "string" &&
      result.predicted_disease.trim() &&
      result.predicted_disease !== "Prediction Pending"
      ? result.predicted_disease
      : null) ||
    result.disease_name ||
    result.disease ||
    null;

  // Get confidence score
  const confidence =
    result.confidence ??
    result.confidence_score ??
    null;

  // All translated text
  const text = {
    title: isBangla
      ? "ফসলের রোগ শনাক্তকরণের ফলাফল"
      : "Crop Disease Detection Result",

    detection: isBangla
      ? "শনাক্তকরণের ফলাফল"
      : "Detection Result",

    disease: isBangla
      ? "রোগের নাম"
      : "Disease",

    confidence: isBangla
      ? "নির্ভরযোগ্যতার মাত্রা"
      : "Confidence",

    status: isBangla
      ? "অবস্থা"
      : "Status",

    symptoms: isBangla
      ? "রোগের লক্ষণ"
      : "Symptoms",

    causes: isBangla
      ? "রোগের কারণ"
      : "Causes",

    treatment: isBangla
      ? "প্রতিকার"
      : "Treatment",

    prevention: isBangla
      ? "প্রতিরোধের উপায়"
      : "Prevention",

    source: isBangla
      ? "তথ্যের উৎস"
      : "Information Source",

    loading: isBangla
      ? "রোগের তথ্য লোড হচ্ছে..."
      : "Loading disease guidance...",

    unavailable: isBangla
      ? "এই ভাষায় যাচাইকৃত রোগের তথ্য পাওয়া যায়নি।"
      : "Verified disease guidance is not available in this language.",

    upload: isBangla
      ? "নতুন ছবি আপলোড"
      : "Upload Another Image",

    history: isBangla
      ? "পূর্বের ফলাফল"
      : "View History",

    dashboard: isBangla
      ? "ড্যাশবোর্ডে ফিরে যান"
      : "Back to Dashboard",

    warning: isBangla
      ? "সতর্কতা: Admin system-এ অনুমোদিত হওয়া মানেই কৃষি বিশেষজ্ঞের বৈজ্ঞানিক অনুমোদন নয়। চিকিৎসা প্রয়োগের আগে স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।"
      : "Important: Admin system approval does not necessarily mean that an agricultural expert has scientifically verified this treatment. Consult a local agricultural officer before applying treatment.",

    adminApproved: isBangla
      ? "Admin system-এ অনুমোদিত"
      : "Approved in Admin System",

    healthy: isBangla
      ? "গাছটি সুস্থ হিসেবে শনাক্ত হয়েছে।"
      : "The plant was classified as healthy.",

    detected: isBangla
      ? "রোগ শনাক্ত হয়েছে"
      : "Disease Detected",

    uncertain: isBangla
      ? "ফলাফল নিশ্চিত নয়"
      : "Uncertain Result",

    rejected: isBangla
      ? "ছবিটি শনাক্তকরণের জন্য গ্রহণ করা হয়নি"
      : "Image was rejected for detection",

    uncertainMessage: isBangla
      ? "AI রোগটি নিশ্চিতভাবে শনাক্ত করতে পারেনি। পরিষ্কার ছবি তুলে আবার চেষ্টা করুন।"
      : "AI could not confidently identify the disease. Please upload a clearer image and try again.",

    rejectedMessage: isBangla
      ? "এই ছবিটি রোগ শনাক্তকরণের জন্য গ্রহণ করা হয়নি। পাতার একটি পরিষ্কার ছবি আপলোড করুন।"
      : "This image was not accepted for disease detection. Please upload a clear leaf image.",

    notIdentified: isBangla
      ? "নিশ্চিতভাবে শনাক্ত করা যায়নি"
      : "Not confidently identified",

    predictionPending: isBangla
      ? "ফলাফল অপেক্ষমাণ"
      : "Prediction Pending",

    otherStatus: isBangla
      ? "আপলোড সম্পন্ন"
      : "Uploaded",

    noDiseaseId: isBangla
      ? "রোগের তথ্যের জন্য প্রয়োজনীয় ID পাওয়া যায়নি।"
      : "Disease ID was not available for loading guidance.",
  };

  // Display disease name according to prediction status
  const disease =
    diseaseName ||
    (resultStatus === "uncertain"
      ? text.notIdentified
      : text.predictionPending);

  // Status label
  const statusLabel = {
    detected: text.detected,
    healthy: text.healthy,
    uncertain: text.uncertain,
    rejected: text.rejected,
  }[resultStatus] || text.otherStatus;

  // Fetch guidance ONLY when disease is confidently detected
  useEffect(() => {
    let active = true;

    // Do not fetch guidance for uncertain, healthy or rejected results
    if (!diseaseId || resultStatus !== "detected") {
      setGuidance(null);
      setLoading(false);
      setError("");
      return;
    }

    const fetchGuidance = async () => {
      try {
        setLoading(true);
        setError("");
        setGuidance(null);

        const response = await api.get(
          "disease-guidance/",
          {
            params: {
              disease: diseaseId,
              language: language,
            },
          }
        );

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.results || [];

        if (active) {
          setGuidance(data[0] || null);
        }
      } catch (err) {
        console.error("Guidance API error:", err);

        if (active) {
          setError(
            isBangla
              ? "রোগের তথ্য লোড করা যায়নি। আবার চেষ্টা করুন।"
              : "Unable to load disease guidance. Please try again."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchGuidance();

    return () => {
      active = false;
    };
  }, [diseaseId, language, resultStatus, isBangla]);

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* Page Heading */}
        <h1 style={styles.heading}>
          🌿 {text.title}
        </h1>

        {/* Uploaded Image */}
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Uploaded crop leaf"
            style={styles.image}
          />
        )}

        {/* Detection Information */}
        <h2>{text.detection}</h2>

        <p>
          <strong>{text.disease}:</strong>{" "}
          {disease}
        </p>

        <p>
          <strong>{text.confidence}:</strong>{" "}
          {confidence !== null
            ? `${confidence}%`
            : "Not available"}
        </p>

        <p>
          <strong>{text.status}:</strong>{" "}
          {statusLabel}
        </p>

        {/* Healthy Result */}
        {resultStatus === "healthy" ? (

          <div style={styles.info}>
            {text.healthy}
          </div>

        ) : resultStatus === "uncertain" ? (

          /* Uncertain Result */
          <div style={styles.warning}>
            ⚠️ {text.uncertainMessage}
          </div>

        ) : resultStatus === "rejected" ? (

          /* Rejected Image */
          <div style={styles.warning}>
            ⚠️ {text.rejectedMessage}
          </div>

        ) : resultStatus === "detected" && loading ? (

          /* Loading Guidance */
          <p>{text.loading}</p>

        ) : resultStatus === "detected" && error ? (

          /* API Error */
          <p style={styles.error}>
            {error}
          </p>

        ) : resultStatus === "detected" && guidance ? (

          /* Disease Guidance */
          <div style={styles.guidance}>

            {/* Admin Approval */}
            {guidance.is_verified && (
              <div style={styles.approved}>
                ✓ {text.adminApproved}
              </div>
            )}

            {/* Agricultural Expert Warning */}
            <div style={styles.warning}>
              ⚠️ {text.warning}
            </div>

            {/* Symptoms */}
            <h3>{text.symptoms}</h3>
            <p>{guidance.symptoms}</p>

            {/* Causes */}
            <h3>{text.causes}</h3>
            <p>{guidance.causes}</p>

            {/* Treatment */}
            <h3>{text.treatment}</h3>
            <p>{guidance.treatment_steps}</p>

            {/* Prevention */}
            <h3>{text.prevention}</h3>
            <p>{guidance.prevention_measures}</p>

            {/* Source */}
            {guidance.source && (
              <p>
                <strong>{text.source}:</strong>{" "}
                {guidance.source}
              </p>
            )}

          </div>

        ) : resultStatus === "detected" ? (

          /* Guidance Not Found */
          <div style={styles.info}>
            {text.unavailable}
          </div>

        ) : (

          /* Unknown Status */
          <div style={styles.info}>
            {text.noDiseaseId}
          </div>

        )}

        {/* Navigation Buttons */}
        <div style={styles.buttons}>

          <Link to="/upload" style={styles.button}>
            {text.upload}
          </Link>

          <Link to="/history" style={styles.button}>
            {text.history}
          </Link>

          <Link to="/dashboard" style={styles.back}>
            {text.dashboard}
          </Link>

        </div>

      </div>
    </div>
  );
}

// Page Styles
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f0fdf4",
    padding: "30px 15px",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    maxWidth: "750px",
    width: "100%",
    margin: "auto",
    padding: "30px",
    background: "white",
    borderRadius: "15px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    boxSizing: "border-box",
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

  guidance: {
    marginTop: "25px",
    lineHeight: "1.8",
    overflowWrap: "anywhere",
  },

  approved: {
    background: "#f0fdf4",
    color: "#166534",
    border: "1px solid #bbf7d0",
    borderRadius: "8px",
    padding: "12px",
    marginBottom: "12px",
  },

  warning: {
    background: "#fff7ed",
    color: "#9a3412",
    border: "1px solid #fed7aa",
    borderRadius: "8px",
    padding: "12px",
    marginBottom: "20px",
    lineHeight: "1.7",
  },

  info: {
    background: "#f0fdf4",
    padding: "12px",
    borderRadius: "8px",
    color: "#166534",
    lineHeight: "1.7",
  },

  error: {
    color: "#dc2626",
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
