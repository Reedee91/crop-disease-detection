
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle,
  Clock,
  Search,
  ShieldCheck,
  RefreshCw,
  AlertCircle,
  Languages,
  Leaf,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const DiseaseGuidanceManagement = () => {
  const navigate = useNavigate();

  const [guidanceList, setGuidanceList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [reviewNotes, setReviewNotes] = useState({});
  const [verifyingId, setVerifyingId] = useState(null);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("access");

  // =====================================
  // Fetch Guidance
  // =====================================

  const fetchGuidance = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "disease-guidance/?include_unverified=true",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      setGuidanceList(data);
    } catch (err) {
      console.error("Guidance loading error:", err);

      setError(
        err.response?.data?.detail ||
        "Failed to load disease guidance. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuidance();
  }, []);

  // =====================================
  // Statistics
  // =====================================

  const totalGuidance = guidanceList.length;

  const verifiedGuidance = guidanceList.filter(
    (item) => item.is_verified
  ).length;

  const unverifiedGuidance =
    totalGuidance - verifiedGuidance;

  // =====================================
  // Filter Guidance
  // =====================================

  const filteredGuidance = useMemo(() => {
    return guidanceList.filter((item) => {
      const diseaseName =
        item.disease_name ||
        item.disease_details?.name_en ||
        `Disease ID ${item.disease}`;

      const matchesSearch = diseaseName
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesLanguage =
        languageFilter === "all" ||
        item.language === languageFilter;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "verified" && item.is_verified) ||
        (statusFilter === "unverified" && !item.is_verified);

      return (
        matchesSearch &&
        matchesLanguage &&
        matchesStatus
      );
    });
  }, [guidanceList, search, languageFilter, statusFilter]);

  // =====================================
  // Verify Guidance
  // =====================================

  const handleVerify = async (id) => {
    const reviewNote = reviewNotes[id]?.trim();

    if (!reviewNote) {
      alert("Please enter a review note before verification.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to approve this guidance as an admin?"
    );

    if (!confirmed) return;

    try {
      setVerifyingId(id);
      setMessage("");

      const response = await api.patch(
        `admin/disease-guidance/${id}/verify/`,
        {
          review_note: reviewNote,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(
        response.data.message ||
        "Guidance updated successfully."
      );

      await fetchGuidance();
    } catch (err) {
      console.error("Verification error:", err);

      alert(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Failed to verify guidance."
      );
    } finally {
      setVerifyingId(null);
    }
  };

  // =====================================
  // Styles
  // =====================================

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f4f7f5",
      padding: "30px",
      fontFamily: "Arial, sans-serif",
    },
    container: {
      maxWidth: "1250px",
      margin: "0 auto",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "15px",
      marginBottom: "25px",
    },
    title: {
      color: "#123b2a",
      fontSize: "28px",
      fontWeight: "bold",
      margin: "0 0 8px",
    },
    subtitle: {
      color: "#64748b",
      margin: 0,
    },
    button: {
      padding: "10px 16px",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "600",
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
    },
    stats: {
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit, minmax(190px, 1fr))",
      gap: "18px",
      marginBottom: "25px",
    },
    statCard: {
      background: "#ffffff",
      padding: "22px",
      borderRadius: "12px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    },
    statLabel: {
      color: "#64748b",
      fontSize: "14px",
      marginBottom: "10px",
    },
    statValue: {
      color: "#123b2a",
      fontSize: "30px",
      fontWeight: "bold",
    },
    filterBox: {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      background: "#fff",
      padding: "18px",
      borderRadius: "12px",
      marginBottom: "22px",
    },
    input: {
      padding: "11px 13px",
      border: "1px solid #d7e2db",
      borderRadius: "8px",
      outline: "none",
      fontSize: "14px",
    },
    select: {
      padding: "11px 13px",
      border: "1px solid #d7e2db",
      borderRadius: "8px",
      background: "#fff",
      fontSize: "14px",
    },
    card: {
      background: "#fff",
      borderRadius: "12px",
      padding: "22px",
      marginBottom: "18px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    },
    cardHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "12px",
      marginBottom: "18px",
    },
    sectionTitle: {
      color: "#123b2a",
      fontSize: "17px",
      fontWeight: "bold",
      marginBottom: "7px",
    },
    content: {
      color: "#475569",
      fontSize: "14px",
      lineHeight: "1.7",
      whiteSpace: "pre-wrap",
      margin: "0 0 17px",
    },
    badge: {
      padding: "6px 11px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "bold",
    },
    note: {
      width: "100%",
      minHeight: "75px",
      padding: "12px",
      border: "1px solid #d7e2db",
      borderRadius: "8px",
      resize: "vertical",
      boxSizing: "border-box",
      fontFamily: "inherit",
      fontSize: "14px",
      marginTop: "10px",
    },
    empty: {
      textAlign: "center",
      background: "#fff",
      padding: "45px 20px",
      borderRadius: "12px",
      color: "#64748b",
    },
  };

  // =====================================
  // Render
  // =====================================

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* Header */}

        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>
              <BookOpenCheck
                size={27}
                style={{ verticalAlign: "middle", marginRight: 9 }}
              />
              Disease Guidance Management
            </h1>

            <p style={styles.subtitle}>
              Review and manage disease treatment guidance.
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              style={{
                ...styles.button,
                background: "#e2eee7",
                color: "#123b2a",
              }}
              onClick={() => navigate("/admin-dashboard")}
            >
              <ArrowLeft size={17} />
              Dashboard
            </button>

            <button
              style={{
                ...styles.button,
                background: "#123b2a",
                color: "#fff",
              }}
              onClick={fetchGuidance}
              disabled={loading}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>

        {/* Success Message */}

        {message && (
          <div
            style={{
              background: "#dcfce7",
              color: "#166534",
              padding: "13px",
              borderRadius: "8px",
              marginBottom: "18px",
            }}
          >
            <CheckCircle
              size={17}
              style={{ verticalAlign: "middle", marginRight: 8 }}
            />
            {message}
          </div>
        )}

        {/* Statistics */}

        <div style={styles.stats}>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>
              <BookOpenCheck size={16} /> Total Guidance
            </div>
            <div style={styles.statValue}>
              {totalGuidance}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statLabel}>
              <ShieldCheck size={16} /> Verified
            </div>
            <div style={{ ...styles.statValue, color: "#15803d" }}>
              {verifiedGuidance}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statLabel}>
              <Clock size={16} /> Unverified
            </div>
            <div style={{ ...styles.statValue, color: "#d97706" }}>
              {unverifiedGuidance}
            </div>
          </div>
        </div>

        {/* Filters */}

        <div style={styles.filterBox}>
          <div style={{ flex: "1 1 220px" }}>
            <Search
              size={17}
              style={{ verticalAlign: "middle", marginRight: 7 }}
            />
            <input
              style={styles.input}
              placeholder="Search disease..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            style={styles.select}
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
          >
            <option value="all">All Languages</option>
            <option value="en">English</option>
            <option value="bn">Bangla</option>
          </select>

          <select
            style={styles.select}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="verified">Verified</option>
            <option value="unverified">Unverified</option>
          </select>
        </div>

        {/* Loading */}

        {loading && (
          <div style={styles.empty}>
            <RefreshCw size={25} />
            <p>Loading disease guidance...</p>
          </div>
        )}

        {/* Error */}

        {!loading && error && (
          <div
            style={{
              ...styles.empty,
              color: "#b91c1c",
            }}
          >
            <AlertCircle size={28} />
            <p>{error}</p>
            <button
              style={{
                ...styles.button,
                background: "#123b2a",
                color: "#fff",
              }}
              onClick={fetchGuidance}
            >
              Try Again
            </button>
          </div>
        )}

        {/* Guidance List */}

        {!loading && !error && (
          <>
            {filteredGuidance.length === 0 ? (
              <div style={styles.empty}>
                <Leaf size={30} />
                <h3>No Guidance Found</h3>
                <p>
                  No guidance matches the selected filters.
                </p>
              </div>
            ) : (
              filteredGuidance.map((item) => {
                const diseaseName =
                  item.disease_name ||
                  item.disease_details?.name_en ||
                   `Disease ID ${item.disease}`;
                return (
                  <div
                    key={item.guidance_id}
                    style={styles.card}
                  >
                    <div style={styles.cardHeader}>
                      <div>
                        <h2
                          style={{
                            color: "#123b2a",
                            fontSize: "20px",
                            margin: "0 0 8px",
                          }}
                        >
                          {diseaseName}
                        </h2>

                        <span style={{ color: "#64748b", fontSize: "13px" }}>
                          Guidance ID: {item.guidance_id} |
                          {" "}
                          <Languages
                            size={13}
                            style={{ verticalAlign: "middle" }}
                          />
                          {" "}
                          {item.language === "bn" ? "Bangla" : "English"}
                        </span>
                      </div>

                      <span
                        style={{
                          ...styles.badge,
                          background: item.is_verified
                            ? "#dcfce7"
                            : "#fef3c7",
                          color: item.is_verified
                            ? "#166534"
                            : "#92400e",
                        }}
                      >
                        {item.is_verified
                          ? "Verified"
                          : "Unverified"}
                      </span>
                    </div>

                    <h3 style={styles.sectionTitle}>Symptoms</h3>
                    <p style={styles.content}>
                      {item.symptoms}
                    </p>

                    <h3 style={styles.sectionTitle}>Causes</h3>
                    <p style={styles.content}>
                      {item.causes}
                    </p>

                    <h3 style={styles.sectionTitle}>Treatment Steps</h3>
                    <p style={styles.content}>
                      {item.treatment_steps}
                    </p>

                    <h3 style={styles.sectionTitle}>
                      Prevention Measures
                    </h3>
                    <p style={styles.content}>
                      {item.prevention_measures}
                    </p>

                    <p style={styles.content}>
                      <strong>Source ID:</strong> {item.source}
                    </p>

                    {item.is_verified ? (
                      <div
                        style={{
                          background: "#f0fdf4",
                          padding: "13px",
                          borderRadius: "8px",
                          color: "#166534",
                          fontSize: "13px",
                        }}
                      >
                        <CheckCircle
                          size={16}
                          style={{ verticalAlign: "middle", marginRight: 6 }}
                        />
                        This guidance is approved in the admin system.

                        {item.review_note && (
                          <p style={{ marginBottom: 0 }}>
                            <strong>Review Note:</strong>{" "}
                            {item.review_note}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div>
                        <label
                          style={{
                            fontWeight: "bold",
                            color: "#334155",
                            fontSize: "14px",
                          }}
                        >
                          Admin Review Note
                        </label>

                        <textarea
                          style={styles.note}
                          placeholder="Write your review note before approval..."
                          value={reviewNotes[item.guidance_id] || ""}
                          onChange={(e) =>
                            setReviewNotes((previous) => ({
                              ...previous,
                              [item.guidance_id]: e.target.value,
                            }))
                          }
                        />

                        <button
                          style={{
                            ...styles.button,
                            background: "#15803d",
                            color: "#fff",
                            marginTop: "12px",
                            opacity:
                              verifyingId === item.guidance_id
                                ? 0.6
                                : 1,
                          }}
                          disabled={verifyingId === item.guidance_id}
                          onClick={() =>
                            handleVerify(item.guidance_id)
                          }
                        >
                          <ShieldCheck size={17} />
                          {verifyingId === item.guidance_id
                            ? "Approving..."
                            : "Approve as Admin"}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </>
        )}

        {/* Important Notice */}

        <div
          style={{
            marginTop: "25px",
            padding: "16px",
            background: "#fff7ed",
            border: "1px solid #fed7aa",
            borderRadius: "10px",
            color: "#9a3412",
            fontSize: "13px",
            lineHeight: "1.7",
          }}
        >
          <strong>Important:</strong> Admin approval is a system-level
          approval. It does not automatically mean that an agricultural
          expert has scientifically verified the treatment. Expert review
          should be completed separately before presenting guidance as
          expert-verified.
        </div>

      </div>
    </div>
  );
};

export default DiseaseGuidanceManagement;