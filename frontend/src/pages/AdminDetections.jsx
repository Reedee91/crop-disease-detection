 
import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Sprout,
  Leaf,
  ScanSearch,
  LogOut,
  Menu,
  X,
  Search,
  RefreshCw,
  Eye,
  Image as ImageIcon,
  ShieldCheck,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useLanguage } from "../LanguageContext";

const BACKEND_URL = "http://127.0.0.1:8000";

const getHeaders = () => {
  const token = localStorage.getItem("access");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

const getImageUrl = (imagePath) => {
  if (!imagePath) return "";

  if (imagePath.startsWith("http")) {
    return imagePath;
  }

  return `${BACKEND_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
};

// Resolve a disease name when the API returns only a numeric disease ID.
const getDiseaseDisplayName = (item, diseases, isBn, fallback) => {
  const predicted = item.predicted_disease;

  if (predicted && typeof predicted === "object") {
    const directName = isBn
      ? predicted.name_bn || predicted.disease_name_bn
      : predicted.name_en || predicted.disease_name_en;

    const anyName =
      directName ||
      predicted.name ||
      predicted.disease_name;

    if (anyName) return anyName;
  }

  const diseaseId =
    predicted && typeof predicted === "object"
      ? predicted.disease_id ?? predicted.id ?? predicted.pk
      : predicted ?? item.predicted_disease_id;

  if (
    diseaseId !== null &&
    diseaseId !== undefined &&
    String(diseaseId).trim() !== "" &&
    /^\d+$/.test(String(diseaseId))
  ) {
    const matchedDisease = diseases.find(
      (disease) =>
        String(disease.disease_id ?? disease.id ?? disease.pk) ===
        String(diseaseId)
    );

    if (matchedDisease) {
      const name = isBn
        ? matchedDisease.name_bn || matchedDisease.disease_name_bn
        : matchedDisease.name_en || matchedDisease.disease_name_en;

      return (
        name ||
        matchedDisease.name ||
        matchedDisease.disease_name ||
        `Disease ID ${diseaseId}`
      );
    }

    return `Disease ID ${diseaseId}`;
  }

  if (typeof predicted === "string" && predicted.trim()) {
    return predicted;
  }

  return fallback;
};

function AdminDetections() {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();

  const isBn = language === "bn";

  const translations = {
    en: {
      adminPanel: "Admin Panel",
      mainMenu: "MAIN MENU",
      dashboard: "Dashboard",
      userManagement: "User Management",
      cropManagement: "Crop Management",
      diseaseManagement: "Disease Management",
      detectionRecords: "Detection Records",
      administrator: "Administrator",
      systemAdmin: "System Admin",
      logout: "Logout",
      admin: "Admin",
      monitor: "Monitor all crop disease detection activities.",
      total: "Total Detections",
      completed: "Completed",
      detected: "Disease Detected",
      healthy: "Healthy",
      uncertain: "Uncertain",
      uploaded: "Uploaded Images",
      allRecords: "All Detection Records",
      viewInfo: "View uploaded images and detection information.",
      refresh: "Refresh",
      search: "Search ID, farmer, disease or status...",
      allStatus: "All Status",
      failed: "Rejected / Failed",
      loading: "Loading detection records...",
      noRecords: "No detection records found.",
      id: "ID",
      image: "Image",
      farmerId: "Farmer ID",
      disease: "Predicted Disease",
      confidence: "Confidence",
      status: "Status",
      date: "Date",
      action: "Action",
      view: "View",
      showing: "Showing",
      of: "of",
      records: "records",
      details: "Detection Details",
      threshold: "Threshold Used",
      model: "Model Version",
      detectedAt: "Detected At",
      close: "Close",
      imageUnavailable: "Image not available",
      notPredicted: "Not predicted",
      pending: "Pending",
      notAvailable: "N/A",
      expired: "Your session has expired. Please login again.",
      permission: "You do not have permission to view detection records.",
      loadFailed: "Failed to load detection records.",
      english: "English",
      bangla: "বাংলা",
    },

    bn: {
      adminPanel: "অ্যাডমিন প্যানেল",
      mainMenu: "প্রধান মেনু",
      dashboard: "ড্যাশবোর্ড",
      userManagement: "ইউজার ম্যানেজমেন্ট",
      cropManagement: "ফসল ব্যবস্থাপনা",
      diseaseManagement: "রোগ ব্যবস্থাপনা",
      detectionRecords: "রোগ শনাক্তকরণ রেকর্ড",
      administrator: "প্রশাসক",
      systemAdmin: "সিস্টেম অ্যাডমিন",
      logout: "লগআউট",
      admin: "অ্যাডমিন",
      monitor: "ফসলের রোগ শনাক্তকরণের কার্যক্রম পর্যবেক্ষণ করুন।",
      total: "মোট শনাক্তকরণ",
      completed: "সম্পন্ন",
      detected: "রোগ শনাক্ত হয়েছে",
      healthy: "সুস্থ",
      uncertain: "অনিশ্চিত",
      uploaded: "আপলোড করা ছবি",
      allRecords: "সকল শনাক্তকরণ রেকর্ড",
      viewInfo: "আপলোড করা ছবি ও শনাক্তকরণের তথ্য দেখুন।",
      refresh: "রিফ্রেশ",
      search: "আইডি, কৃষক, রোগ অথবা স্ট্যাটাস দিয়ে খুঁজুন...",
      allStatus: "সকল স্ট্যাটাস",
      failed: "প্রত্যাখ্যাত / ব্যর্থ",
      loading: "শনাক্তকরণের রেকর্ড লোড হচ্ছে...",
      noRecords: "কোনো শনাক্তকরণের রেকর্ড পাওয়া যায়নি।",
      id: "আইডি",
      image: "ছবি",
      farmerId: "কৃষক আইডি",
      disease: "শনাক্তকৃত রোগ",
      confidence: "নিশ্চয়তার হার",
      status: "স্ট্যাটাস",
      date: "তারিখ",
      action: "অ্যাকশন",
      view: "দেখুন",
      showing: "দেখানো হচ্ছে",
      of: "মোট",
      records: "টি রেকর্ড",
      details: "শনাক্তকরণের বিস্তারিত",
      threshold: "ব্যবহৃত থ্রেশহোল্ড",
      model: "মডেল ভার্সন",
      detectedAt: "শনাক্তকরণের সময়",
      close: "বন্ধ করুন",
      imageUnavailable: "ছবি পাওয়া যায়নি",
      notPredicted: "শনাক্ত করা হয়নি",
      pending: "অপেক্ষমাণ",
      notAvailable: "পাওয়া যায়নি",
      expired: "আপনার সেশন শেষ হয়েছে। আবার লগইন করুন।",
      permission: "এই রেকর্ড দেখার অনুমতি আপনার নেই।",
      loadFailed: "শনাক্তকরণের রেকর্ড লোড করা যায়নি।",
      english: "English",
      bangla: "বাংলা",
    },
  };

  const t = (key) => translations[language]?.[key] || key;

  const [detections, setDetections] = useState([]);
  const [diseases, setDiseases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedDetection, setSelectedDetection] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Fetch all detection records
  const fetchDetections = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "admin/detections/",
        getHeaders()
      );

      const records = Array.isArray(response.data)
        ? response.data
        : response.data?.results || [];

      setDetections(records);

      // The admin detection endpoint may return predicted_disease as an ID.
      // Fetch disease names separately so the table can display readable names.
      try {
        const diseaseResponse = await api.get(
          "diseases/",
          getHeaders()
        );

        const diseaseRecords = Array.isArray(diseaseResponse.data)
          ? diseaseResponse.data
          : diseaseResponse.data?.results || [];

        setDiseases(diseaseRecords);
      } catch (diseaseError) {
        console.warn("Disease list loading error:", diseaseError);
        setDiseases([]);
      }
    } catch (err) {
      console.error("Detection loading error:", err);

      if (err.response?.status === 401) {
        setError(t("expired"));
      } else if (err.response?.status === 403) {
        setError(t("permission"));
      } else {
        setError(
          err.response?.data?.detail || t("loadFailed")
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetections();
  }, []);

  // Search and status filtering
  const filteredDetections = useMemo(() => {
    return detections.filter((item) => {
      const disease = getDiseaseDisplayName(
        item,
        diseases,
        isBn,
        t("notPredicted")
      );

      const user =
        typeof item.user === "object"
          ? item.user?.user_id || item.user?.id || ""
          : item.user || "";

      const searchText = search.toLowerCase();

      const matchesSearch =
        String(item.detection_id || "")
          .toLowerCase()
          .includes(searchText) ||
        String(disease)
          .toLowerCase()
          .includes(searchText) ||
        String(user)
          .toLowerCase()
          .includes(searchText) ||
        String(item.status || "")
          .toLowerCase()
          .includes(searchText);

      const normalizedStatus = String(
        item.status || ""
      ).toLowerCase();

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "completed" &&
          ["detected", "healthy", "confident", "completed"].includes(
            normalizedStatus
          )) ||
        (statusFilter === "failed" &&
          ["rejected", "failed"].includes(normalizedStatus)) ||
        (statusFilter !== "completed" &&
          statusFilter !== "failed" &&
          normalizedStatus === statusFilter);

      return matchesSearch && matchesStatus;
    });
  }, [detections, diseases, search, statusFilter, isBn, language]);

  // Dashboard statistics
  const totalDetections = detections.length;

  const completedDetections = detections.filter((item) =>
    ["detected", "healthy", "confident", "completed"].includes(
      String(item.status || "").toLowerCase()
    )
  ).length;

  const uncertainDetections = detections.filter(
    (item) => String(item.status).toLowerCase() === "uncertain"
  ).length;

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("role");
    navigate("/login");
  };

  // Disease name (supports numeric IDs and nested disease objects)
  const getDiseaseName = (item) =>
    getDiseaseDisplayName(
      item,
      diseases,
      isBn,
      t("notPredicted")
    );

  // Farmer ID
  const getUserId = (item) => {
    if (!item.user) {
      return t("notAvailable");
    }

    if (typeof item.user === "object") {
      return (
        item.user.user_id ||
        item.user.id ||
        t("notAvailable")
      );
    }

    return item.user;
  };

  // Status translation based on Detection model status choices.
  const getStatusLabel = (status) => {
    const value = String(status || "pending").toLowerCase();

    if (["detected", "confident"].includes(value)) return t("detected");
    if (value === "healthy") return t("healthy");
    if (value === "completed") return t("completed");
    if (value === "uncertain") return t("uncertain");
    if (["rejected", "failed"].includes(value)) return t("failed");

    return t("pending");
  };

  // Status colors based on actual model choices.
  const getStatusStyle = (status) => {
    const value = String(status || "").toLowerCase();

    if (
      ["detected", "healthy", "confident", "completed"].includes(value)
    ) {
      return {
        background: "#dcfce7",
        color: "#15803d",
      };
    }

    if (value === "uncertain") {
      return {
        background: "#fef3c7",
        color: "#b45309",
      };
    }

    if (["rejected", "failed"].includes(value)) {
      return {
        background: "#fee2e2",
        color: "#b91c1c",
      };
    }

    return {
      background: "#e0e7ff",
      color: "#4338ca",
    };
  };

  // Date formatting
  const formatDate = (date) => {
    if (!date) return t("notAvailable");

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return t("notAvailable");
    }

    return parsedDate.toLocaleString(
      isBn ? "bn-BD" : "en-US"
    );
  };

  return (
    <div style={styles.app}>
      {menuOpen && (
        <div
          style={styles.overlay}
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        style={{
          ...styles.sidebar,
          ...(menuOpen ? styles.sidebarOpen : {}),
        }}
      >
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>
            <Leaf size={25} />
          </div>

          <div>
            <h2 style={styles.logoTitle}>CropCare AI</h2>
            <p style={styles.logoSubtitle}>
              {t("adminPanel")}
            </p>
          </div>

          <button
            style={styles.closeMenu}
            onClick={() => setMenuOpen(false)}
          >
            <X size={22} />
          </button>
        </div>

        <div style={styles.sidebarLabel}>
          {t("mainMenu")}
        </div>

        <div
          style={styles.navItem}
          onClick={() => navigate("/admin-dashboard")}
        >
          <LayoutDashboard size={19} />
          <span>{t("dashboard")}</span>
        </div>

        <div
          style={styles.navItem}
          onClick={() => navigate("/admin-users")}
        >
          <Users size={19} />
          <span>{t("userManagement")}</span>
        </div>

        <div
          style={styles.navItem}
          onClick={() => navigate("/admin-crops")}
        >
          <Sprout size={19} />
          <span>{t("cropManagement")}</span>
        </div>

        <div
          style={styles.navItem}
          onClick={() => navigate("/admin-diseases")}
        >
          <Leaf size={19} />
          <span>{t("diseaseManagement")}</span>
        </div>

        <div style={{ ...styles.navItem, ...styles.activeNav }}>
          <ScanSearch size={19} />
          <span>{t("detectionRecords")}</span>
        </div>

        <div style={styles.sidebarBottom}>
          <div style={styles.adminInfo}>
            <div style={styles.adminAvatar}>
              <ShieldCheck size={20} />
            </div>

            <div>
              <strong>{t("administrator")}</strong>
              <p>{t("systemAdmin")}</p>
            </div>
          </div>

          <button
            style={styles.logoutButton}
            onClick={handleLogout}
          >
            <LogOut size={18} />
            {t("logout")}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={styles.main}>
        <header style={styles.topbar}>
          <div style={styles.topbarLeft}>
            <button
              style={styles.menuButton}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={23} />
            </button>

            <div>
              <h1 style={styles.pageTitle}>
                {t("detectionRecords")}
              </h1>

              <p style={styles.pageSubtitle}>
                {t("monitor")}
              </p>
            </div>
          </div>

          <div style={styles.topbarRight}>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={styles.filterSelect}
              aria-label="Select language"
            >
              <option value="en">{t("english")}</option>
              <option value="bn">{t("bangla")}</option>
            </select>

            <div style={styles.adminBadge}>
              <ShieldCheck size={17} />
              {t("admin")}
            </div>
          </div>
        </header>

        <section style={styles.content}>
          {/* Statistics */}
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>
                <ScanSearch size={23} />
              </div>

              <div>
                <p style={styles.statLabel}>{t("total")}</p>
                <h2 style={styles.statNumber}>
                  {totalDetections}
                </h2>
              </div>
            </div>

            <div style={styles.statCard}>
              <div
                style={{
                  ...styles.statIcon,
                  background: "#dcfce7",
                  color: "#15803d",
                }}
              >
                <CheckCircle size={23} />
              </div>

              <div>
                <p style={styles.statLabel}>
                  {t("completed")}
                </p>
                <h2 style={styles.statNumber}>
                  {completedDetections}
                </h2>
              </div>
            </div>

            <div style={styles.statCard}>
              <div
                style={{
                  ...styles.statIcon,
                  background: "#fef3c7",
                  color: "#b45309",
                }}
              >
                <AlertCircle size={23} />
              </div>

              <div>
                <p style={styles.statLabel}>
                  {t("uncertain")}
                </p>
                <h2 style={styles.statNumber}>
                  {uncertainDetections}
                </h2>
              </div>
            </div>

            <div style={styles.statCard}>
              <div
                style={{
                  ...styles.statIcon,
                  background: "#e0e7ff",
                  color: "#4338ca",
                }}
              >
                <ImageIcon size={23} />
              </div>

              <div>
                <p style={styles.statLabel}>
                  {t("uploaded")}
                </p>
                <h2 style={styles.statNumber}>
                  {detections.filter((item) => item.image_path).length}
                </h2>
              </div>
            </div>
          </div>

          {/* Detection records */}
          <section style={styles.tableCard}>
            <div style={styles.tableHeader}>
              <div>
                <h2 style={styles.sectionTitle}>
                  {t("allRecords")}
                </h2>

                <p style={styles.sectionSubtitle}>
                  {t("viewInfo")}
                </p>
              </div>

              <button
                style={styles.refreshButton}
                onClick={fetchDetections}
                disabled={loading}
              >
                <RefreshCw
                  size={17}
                  style={{
                    animation: loading
                      ? "spin 1s linear infinite"
                      : "none",
                  }}
                />
                {t("refresh")}
              </button>
            </div>

            {/* Search and filter */}
            <div style={styles.filterRow}>
              <div style={styles.searchBox}>
                <Search size={19} color="#64748b" />

                <input
                  type="text"
                  placeholder={t("search")}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={styles.searchInput}
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                style={styles.filterSelect}
              >
                <option value="all">{t("allStatus")}</option>
                <option value="completed">{t("completed")}</option>
                <option value="uncertain">{t("uncertain")}</option>
                <option value="failed">{t("failed")}</option>
              </select>
            </div>

            {error && (
              <div style={styles.errorBox}>
                <AlertCircle size={19} />
                {error}
              </div>
            )}

            {loading ? (
              <div style={styles.messageBox}>
                <RefreshCw size={25} />
                <p>{t("loading")}</p>
              </div>
            ) : (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>{t("id")}</th>
                      <th style={styles.th}>{t("image")}</th>
                      <th style={styles.th}>{t("farmerId")}</th>
                      <th style={styles.th}>{t("disease")}</th>
                      <th style={styles.th}>{t("confidence")}</th>
                      <th style={styles.th}>{t("status")}</th>
                      <th style={styles.th}>{t("date")}</th>
                      <th style={styles.th}>{t("action")}</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredDetections.length > 0 ? (
                      filteredDetections.map((item) => {
                        const imageUrl = getImageUrl(item.image_path);

                        return (
                          <tr key={item.detection_id}>
                            <td style={styles.td}>
                              #{item.detection_id || "N/A"}
                            </td>

                            <td style={styles.td}>
                              {imageUrl ? (
                                <img
                                  src={imageUrl}
                                  alt="Uploaded crop"
                                  style={styles.thumbnail}
                                  onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                    e.currentTarget.nextSibling.style.display = "flex";
                                  }}
                                />
                              ) : null}

                              <div
                                style={{
                                  ...styles.imageFallback,
                                  display: imageUrl ? "none" : "flex",
                                }}
                              >
                                <ImageIcon size={22} />
                              </div>
                            </td>

                            <td style={styles.td}>
                              {t("farmerId")} #{getUserId(item)}
                            </td>

                            <td style={styles.td}>
                              {getDiseaseName(item)}
                            </td>

                            <td style={styles.td}>
                              {Number(
                                item.confidence_score || 0
                              ).toFixed(2)}%
                            </td>

                            <td style={styles.td}>
                              <span
                                style={{
                                  ...styles.statusBadge,
                                  ...getStatusStyle(item.status),
                                }}
                              >
                                {getStatusLabel(item.status)}
                              </span>
                            </td>

                            <td style={styles.td}>
                              {formatDate(item.detected_at)}
                            </td>

                            <td style={styles.td}>
                              <button
                                style={styles.viewButton}
                                onClick={() =>
                                  setSelectedDetection(item)
                                }
                                title={t("view")}
                              >
                                <Eye size={17} />
                                {t("view")}
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="8" style={styles.emptyCell}>
                          <ScanSearch size={35} />
                          <p>{t("noRecords")}</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            <div style={styles.tableFooter}>
              {t("showing")} {filteredDetections.length} {t("of")}{" "}
              {totalDetections} {t("records")}
            </div>
          </section>
        </section>
      </main>

      {/* Detection details modal */}
      {selectedDetection && (
        <div
          style={styles.modalOverlay}
          onClick={() => setSelectedDetection(null)}
        >
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={styles.modalHeader}>
              <div>
                <h2 style={styles.modalTitle}>
                  {t("details")}
                </h2>

                <p style={styles.modalSubtitle}>
                  {t("id")} #{selectedDetection.detection_id}
                </p>
              </div>

              <button
                style={styles.modalClose}
                onClick={() => setSelectedDetection(null)}
              >
                <X size={22} />
              </button>
            </div>

            <div style={styles.modalBody}>
              {selectedDetection.image_path ? (
                <img
                  src={getImageUrl(selectedDetection.image_path)}
                  alt="Detection"
                  style={styles.modalImage}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div style={styles.modalImageFallback}>
                  <ImageIcon size={45} />
                  <p>{t("imageUnavailable")}</p>
                </div>
              )}

              <div style={styles.detailGrid}>
                <div style={styles.detailItem}>
                  <span>{t("id")}</span>
                  <strong>
                    #{selectedDetection.detection_id || "N/A"}
                  </strong>
                </div>

                <div style={styles.detailItem}>
                  <span>{t("farmerId")}</span>
                  <strong>{getUserId(selectedDetection)}</strong>
                </div>

                <div style={styles.detailItem}>
                  <span>{t("disease")}</span>
                  <strong>{getDiseaseName(selectedDetection)}</strong>
                </div>

                <div style={styles.detailItem}>
                  <span>{t("confidence")}</span>
                  <strong>
                    {Number(
                      selectedDetection.confidence_score || 0
                    ).toFixed(2)}%
                  </strong>
                </div>

                <div style={styles.detailItem}>
                  <span>{t("threshold")}</span>
                  <strong>
                    {Number(
                      selectedDetection.threshold_used || 0
                    ).toFixed(2)}
                  </strong>
                </div>

                <div style={styles.detailItem}>
                  <span>{t("status")}</span>
                  <strong>
                    {getStatusLabel(selectedDetection.status)}
                  </strong>
                </div>

                <div style={styles.detailItem}>
                  <span>{t("model")}</span>
                  <strong>
                    {selectedDetection.model_version || t("notAvailable")}
                  </strong>
                </div>

                <div style={styles.detailItem}>
                  <span>{t("detectedAt")}</span>
                  <strong>
                    {formatDate(selectedDetection.detected_at)}
                  </strong>
                </div>
              </div>
            </div>

            <div style={styles.modalFooter}>
              <button
                style={styles.modalDone}
                onClick={() => setSelectedDetection(null)}
              >
                {t("close")}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }

          * {
            box-sizing: border-box;
          }

          @media (max-width: 900px) {
            .admin-placeholder {
              display: block;
            }
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "#f8fafc",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },

  sidebar: {
    width: "260px",
    minWidth: "260px",
    background: "#102d24",
    color: "#fff",
    padding: "24px 16px",
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    position: "fixed",
    top: 0,
    left: 0,
    bottom: 0,
    zIndex: 100,
    transition: "transform 0.3s ease",
  },

  sidebarOpen: {
    transform: "translateX(0)",
  },

  logoArea: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "0 6px 30px",
  },

  logoIcon: {
    width: "45px",
    height: "45px",
    borderRadius: "12px",
    background: "#1d8b5c",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
  },

  logoTitle: {
    margin: 0,
    fontSize: "19px",
    fontWeight: 700,
  },

  logoSubtitle: {
    margin: "5px 0 0",
    fontSize: "12px",
    color: "#b8d6c7",
  },

  closeMenu: {
    display: "none",
    marginLeft: "auto",
    background: "transparent",
    border: "none",
    color: "#fff",
    cursor: "pointer",
  },

  sidebarLabel: {
    color: "#91b6a5",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "1px",
    padding: "10px 12px",
  },

  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "13px 14px",
    borderRadius: "9px",
    marginBottom: "7px",
    color: "#d5e7de",
    cursor: "pointer",
    fontSize: "14px",
    transition: "0.2s",
  },

  activeNav: {
    background: "#1d8b5c",
    color: "#fff",
    fontWeight: 600,
  },

  sidebarBottom: {
    marginTop: "auto",
    borderTop: "1px solid #315044",
    paddingTop: "20px",
  },

  adminInfo: {
    display: "flex",
    alignItems: "center",
    gap: "11px",
    marginBottom: "18px",
    padding: "0 5px",
  },

  adminAvatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "#245c45",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  adminInfoText: {
    fontSize: "13px",
  },

  logoutButton: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "100%",
    padding: "12px",
    border: "1px solid #527263",
    borderRadius: "8px",
    background: "transparent",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px",
  },

  main: {
    marginLeft: "260px",
    width: "calc(100% - 260px)",
    minWidth: 0,
  },

  topbar: {
    minHeight: "85px",
    background: "#fff",
    borderBottom: "1px solid #e2e8f0",
    padding: "16px 30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "15px",
  },

  topbarLeft: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  topbarRight: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  menuButton: {
    display: "none",
    border: "none",
    background: "#f1f5f9",
    padding: "9px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  pageTitle: {
    margin: 0,
    fontSize: "22px",
    fontWeight: 700,
    color: "#142d24",
  },

  pageSubtitle: {
    margin: "6px 0 0",
    fontSize: "13px",
    color: "#64748b",
  },

  filterSelect: {
    padding: "10px 13px",
    border: "1px solid #dbe3e9",
    borderRadius: "8px",
    background: "#fff",
    color: "#334155",
    outline: "none",
    cursor: "pointer",
    fontSize: "13px",
    maxWidth: "100%",
  },

  adminBadge: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    background: "#e8f5ee",
    color: "#167347",
    padding: "9px 13px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: 600,
  },

  content: {
    padding: "28px 30px",
    maxWidth: "1600px",
    margin: "0 auto",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "18px",
    marginBottom: "25px",
  },

  statCard: {
    background: "#fff",
    border: "1px solid #e8edf0",
    borderRadius: "13px",
    padding: "21px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
  },

  statIcon: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    background: "#e8f5ee",
    color: "#16804e",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  statLabel: {
    margin: 0,
    color: "#64748b",
    fontSize: "13px",
  },

  statNumber: {
    margin: "7px 0 0",
    fontSize: "25px",
    color: "#172f26",
  },

  tableCard: {
    background: "#fff",
    border: "1px solid #e8edf0",
    borderRadius: "13px",
    padding: "23px",
    boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
  },

  tableHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "22px",
  },

  sectionTitle: {
    margin: 0,
    fontSize: "18px",
    color: "#172f26",
  },

  sectionSubtitle: {
    margin: "7px 0 0",
    color: "#64748b",
    fontSize: "13px",
  },

  refreshButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "10px 15px",
    border: "1px solid #cbded2",
    borderRadius: "8px",
    background: "#f0f9f4",
    color: "#167347",
    fontWeight: 600,
    cursor: "pointer",
  },

  filterRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },

  searchBox: {
    flex: 1,
    minWidth: "220px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "1px solid #dbe3e9",
    borderRadius: "8px",
    padding: "0 12px",
    background: "#fff",
  },

  searchInput: {
    width: "100%",
    border: "none",
    outline: "none",
    padding: "11px 0",
    fontSize: "13px",
    color: "#334155",
    background: "transparent",
  },

  errorBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#b91c1c",
    padding: "13px",
    borderRadius: "8px",
    marginBottom: "15px",
    fontSize: "13px",
  },

  messageBox: {
    minHeight: "200px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    color: "#64748b",
    fontSize: "14px",
  },

  tableWrapper: {
    width: "100%",
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "850px",
    textAlign: "left",
  },

  th: {
    padding: "14px 12px",
    background: "#f8fafc",
    color: "#64748b",
    fontSize: "12px",
    fontWeight: 700,
    borderBottom: "1px solid #e2e8f0",
    whiteSpace: "nowrap",
  },

  td: {
    padding: "13px 12px",
    borderBottom: "1px solid #edf1f4",
    color: "#334155",
    fontSize: "13px",
    verticalAlign: "middle",
  },

  thumbnail: {
    width: "48px",
    height: "42px",
    objectFit: "cover",
    borderRadius: "7px",
    border: "1px solid #e2e8f0",
  },

  imageFallback: {
    width: "48px",
    height: "42px",
    borderRadius: "7px",
    background: "#f1f5f9",
    color: "#94a3b8",
    alignItems: "center",
    justifyContent: "center",
  },

  statusBadge: {
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: 700,
    whiteSpace: "nowrap",
  },

  viewButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "7px 10px",
    background: "#e8f5ee",
    border: "none",
    borderRadius: "7px",
    color: "#167347",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: 600,
  },

  emptyCell: {
    padding: "55px 15px",
    textAlign: "center",
    color: "#94a3b8",
    fontSize: "14px",
  },

  tableFooter: {
    paddingTop: "17px",
    color: "#64748b",
    fontSize: "12px",
    textAlign: "right",
  },

  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15, 23, 42, 0.58)",
    zIndex: 200,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "18px",
    overflowY: "auto",
  },

  modal: {
    width: "100%",
    maxWidth: "650px",
    maxHeight: "90vh",
    overflowY: "auto",
    background: "#fff",
    borderRadius: "14px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
  },

  modalHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "20px 23px",
    borderBottom: "1px solid #e2e8f0",
  },

  modalTitle: {
    margin: 0,
    color: "#172f26",
    fontSize: "19px",
  },

  modalSubtitle: {
    margin: "6px 0 0",
    color: "#64748b",
    fontSize: "12px",
  },

  modalClose: {
    border: "none",
    background: "#f1f5f9",
    color: "#475569",
    borderRadius: "8px",
    padding: "7px",
    cursor: "pointer",
  },

  modalBody: {
    padding: "22px",
  },

  modalImage: {
    display: "block",
    width: "100%",
    maxHeight: "260px",
    objectFit: "contain",
    background: "#f8fafc",
    borderRadius: "10px",
    marginBottom: "22px",
  },

  modalImageFallback: {
    minHeight: "150px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    color: "#94a3b8",
    background: "#f8fafc",
    borderRadius: "10px",
    marginBottom: "22px",
  },

  detailGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "13px",
  },

  detailItem: {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
    padding: "13px",
    background: "#f8fafc",
    borderRadius: "8px",
    minWidth: 0,
    overflowWrap: "anywhere",
  },

  modalFooter: {
    display: "flex",
    justifyContent: "flex-end",
    padding: "16px 22px",
    borderTop: "1px solid #e2e8f0",
  },

  modalDone: {
    padding: "10px 22px",
    border: "none",
    borderRadius: "8px",
    background: "#167347",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600,
  },

  overlay: {
    display: "none",
  },
};

export default AdminDetections;
