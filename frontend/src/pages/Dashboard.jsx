 
import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  Upload,
  History,
  UserRound,
  LogOut,
  Menu,
  X,
  Leaf,
  Sprout,
  ScanSearch,
  ShieldCheck,
  ArrowRight,
  CircleUserRound,
  TrendingUp,
  Bell,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useLanguage } from "../LanguageContext";
import api from "../api/axios";

function Dashboard() {
  const navigate = useNavigate();

  const { language, setLanguage } = useLanguage();

  const tr = {
    en: {
      dashboard: "Dashboard",
      farmerPanel: "Farmer Panel",
      farmer: "Farmer",
      mainMenu: "MAIN MENU",
      upload: "Upload Image",
      history: "Detection History",
      profile: "My Profile",
      logout: "Logout",
      language: "Language",
      overview: "Your crop health overview",
      welcome: "WELCOME TO CROPCARE AI",
      hello: "Hello",
      welcomeText:
        "Keep your crops healthy with AI-powered disease detection and smart recommendations.",
      detect: "Detect Crop Disease",
      total: "Total Detections",
      crops: "Available Crops",
      healthy: "Healthy Results",
      yourOverview: "Your Overview",
      summary: "Summary of your crop activities",
      quick: "Quick Actions",
      detectDisease: "Detect Disease",
      uploadLeaf: "Upload a crop leaf image",
      viewHistory: "View History",
      previous: "See previous detections",
      manage: "Manage your account",
      supported: "Crops supported by CropCare AI",
      recent: "Recent Detection History",
      latest: "Your latest crop detection activities",
      viewAll: "View All",
      noDetection: "No Detection Yet",
      firstDetection:
        "Upload a crop leaf image to start your first disease detection.",
      pending: "Pending",
      unknown: "Unknown",
      disease: "Disease",
      status: "Status",
      confidence: "Confidence",
      date: "Date",
      loading: "Loading...",
      loadingCrops: "Loading crops...",
      loadingHistory: "Loading detection history...",
      noCrops: "No crop information available.",
      retry: "Retry",
      refresh: "Refresh",
      notifications: "Notifications",
      footer:
        "AI-Based Crop Disease Detection System for Bangladeshi Farmers",
      logoutConfirm: "Are you sure you want to logout?",
      error: "Unable to load dashboard information.",
      selectLanguage: "Select Language",
    },

    bn: {
      dashboard: "ড্যাশবোর্ড",
      farmerPanel: "কৃষক প্যানেল",
      farmer: "কৃষক",
      mainMenu: "প্রধান মেনু",
      upload: "ছবি আপলোড",
      history: "রোগ শনাক্তকরণের ইতিহাস",
      profile: "আমার প্রোফাইল",
      logout: "লগআউট",
      language: "ভাষা",
      overview: "আপনার ফসলের স্বাস্থ্য সংক্ষিপ্ত বিবরণ",
      welcome: "CropCare AI-তে স্বাগতম",
      hello: "হ্যালো",
      welcomeText:
        "AI প্রযুক্তির মাধ্যমে ফসলের রোগ শনাক্ত করুন এবং সঠিক পরামর্শ নিয়ে ফসল সুস্থ রাখুন।",
      detect: "ফসলের রোগ শনাক্ত করুন",
      total: "মোট শনাক্তকরণ",
      crops: "উপলব্ধ ফসল",
      healthy: "সুস্থ ফলাফল",
      yourOverview: "আপনার সংক্ষিপ্ত বিবরণ",
      summary: "আপনার ফসলের কার্যক্রমের সারাংশ",
      quick: "দ্রুত কাজ",
      detectDisease: "রোগ শনাক্ত করুন",
      uploadLeaf: "ফসলের পাতার ছবি আপলোড করুন",
      viewHistory: "ইতিহাস দেখুন",
      previous: "আগের শনাক্তকরণ দেখুন",
      manage: "আপনার অ্যাকাউন্ট পরিচালনা করুন",
      supported: "CropCare AI-তে সমর্থিত ফসল",
      recent: "সাম্প্রতিক রোগ শনাক্তকরণের ইতিহাস",
      latest: "আপনার সর্বশেষ ফসল শনাক্তকরণের তথ্য",
      viewAll: "সব দেখুন",
      noDetection: "এখনো কোনো শনাক্তকরণ নেই",
      firstDetection:
        "প্রথমবার রোগ শনাক্ত করতে ফসলের পাতার ছবি আপলোড করুন।",
      pending: "অপেক্ষমাণ",
      unknown: "অজানা",
      disease: "রোগ",
      status: "অবস্থা",
      confidence: "নিশ্চয়তার হার",
      date: "তারিখ",
      loading: "লোড হচ্ছে...",
      loadingCrops: "ফসলের তথ্য লোড হচ্ছে...",
      loadingHistory: "শনাক্তকরণের ইতিহাস লোড হচ্ছে...",
      noCrops: "কোনো ফসলের তথ্য পাওয়া যায়নি।",
      retry: "আবার চেষ্টা করুন",
      refresh: "রিফ্রেশ",
      notifications: "বিজ্ঞপ্তি",
      footer:
        "বাংলাদেশি কৃষকদের জন্য AI-ভিত্তিক ফসলের রোগ শনাক্তকরণ ব্যবস্থা",
      logoutConfirm: "আপনি কি লগআউট করতে চান?",
      error: "ড্যাশবোর্ডের তথ্য লোড করা যায়নি।",
      selectLanguage: "ভাষা নির্বাচন করুন",
    },
  }[language] || {};

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [crops, setCrops] = useState([]);
  const [history, setHistory] = useState([]);

  const [user, setUser] = useState({
    full_name: localStorage.getItem("full_name") || "Farmer",
    email: "",
  });

  const accessToken = localStorage.getItem("access");

  const getHeaders = () => ({
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        profileResponse,
        cropResponse,
        historyResponse,
      ] = await Promise.allSettled([
        api.get("profile/", getHeaders()),
        api.get("crops/", getHeaders()),
        api.get("detection/history/", getHeaders()),
      ]);

      if (profileResponse.status === "fulfilled") {
        const profile = profileResponse.value.data;

        setUser({
          full_name: profile.full_name || "Farmer",
          email: profile.email || "",
        });

        localStorage.setItem(
          "full_name",
          profile.full_name || "Farmer"
        );
      }

      if (cropResponse.status === "fulfilled") {
        const cropData = cropResponse.value.data;

        setCrops(
          Array.isArray(cropData)
            ? cropData
            : cropData.results || []
        );
      }

      if (historyResponse.status === "fulfilled") {
        const historyData = historyResponse.value.data;

        setHistory(
          Array.isArray(historyData)
            ? historyData
            : historyData.results || []
        );
      }

      if (
        profileResponse.status === "rejected" &&
        cropResponse.status === "rejected" &&
        historyResponse.status === "rejected"
      ) {
        setError(tr.error);
      }
    } catch (err) {
      console.error("Dashboard loading error:", err);
      setError(tr.error);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigation = (path) => {
    setSidebarOpen(false);
    navigate(path);
  };

  const handleLogout = async () => {
    const confirmed = window.confirm(tr.logoutConfirm);

    if (!confirmed) return;

    const refresh = localStorage.getItem("refresh");

    try {
      if (refresh) {
        await api.post(
          "logout/",
          { refresh },
          getHeaders()
        );
      }
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      localStorage.removeItem("role");
      localStorage.removeItem("full_name");

      navigate("/login");
    }
  };

  const menuItems = [
    {
      title: tr.dashboard,
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      title: tr.upload,
      icon: Upload,
      path: "/upload",
    },
    {
      title: tr.history,
      icon: History,
      path: "/history",
    },
    {
      title: tr.profile,
      icon: UserRound,
      path: "/profile",
    },
  ];

  const totalDetections = history.length;

  const healthyCount = history.filter(
    (item) =>
      item.status?.toLowerCase() === "healthy"
  ).length;

  const stats = [
    {
      title: tr.total,
      value: totalDetections,
      icon: ScanSearch,
      color: "#2563eb",
      background: "#dbeafe",
    },
    {
      title: tr.crops,
      value: crops.length,
      icon: Sprout,
      color: "#15803d",
      background: "#dcfce7",
    },
    {
      title: tr.healthy,
      value: healthyCount,
      icon: ShieldCheck,
      color: "#0d9488",
      background: "#ccfbf1",
    },
  ];

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString(
      language === "bn" ? "bn-BD" : "en-US"
    );
  };

  const getStatusStyle = (status) => {
    const value = (status || "").toLowerCase();

    if (value === "healthy") {
      return {
        background: "#dcfce7",
        color: "#166534",
      };
    }

    if (value === "uncertain") {
      return {
        background: "#fef3c7",
        color: "#92400e",
      };
    }

    return {
      background: "#fee2e2",
      color: "#b91c1c",
    };
  };

  const getStatusLabel = (status) => {
    if (!status) return tr.unknown;

    if (status.toLowerCase() === "healthy") {
      return language === "bn" ? "সুস্থ" : "Healthy";
    }

    if (status.toLowerCase() === "uncertain") {
      return language === "bn" ? "অনিশ্চিত" : "Uncertain";
    }

    if (status.toLowerCase() === "diseased") {
      return language === "bn" ? "রোগাক্রান্ত" : "Diseased";
    }

    return status;
  };

  return (
    <div style={styles.layout}>

      {sidebarOpen && (
        <div
          style={styles.overlay}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        style={{
          ...styles.sidebar,
          transform: sidebarOpen
            ? "translateX(0)"
            : undefined,
        }}
      >
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>
            <Leaf size={25} />
          </div>

          <div>
            <h2 style={styles.logoTitle}>CropCare AI</h2>
            <p style={styles.logoSubtitle}>
              {tr.farmerPanel}
            </p>
          </div>

          <button
            style={styles.closeButton}
            onClick={() => setSidebarOpen(false)}
          >
            <X size={21} />
          </button>
        </div>

        {/* User Information */}
        <div style={styles.userInfo}>
          <div style={styles.avatar}>
            <CircleUserRound size={27} />
          </div>

          <div>
            <h4 style={styles.userName}>
              {user.full_name}
            </h4>

            <p style={styles.userRole}>{tr.farmer}</p>
          </div>
        </div>

        <p style={styles.menuLabel}>{tr.mainMenu}</p>

        <nav style={styles.navigation}>
          {menuItems.map((item) => {
            const Icon = item.icon;

            const active =
              window.location.pathname === item.path;

            return (
              <button
                type="button"
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                style={{
                  ...styles.menuItem,
                  ...(active ? styles.activeMenuItem : {}),
                }}
              >
                <Icon size={19} />

                <span>{item.title}</span>

                {active && (
                  <span style={styles.activeDot} />
                )}
              </button>
            );
          })}
        </nav>

        <button
          style={styles.logoutButton}
          onClick={handleLogout}
        >
          <LogOut size={19} />
          {tr.logout}
        </button>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>

        {/* Header */}
        <header style={styles.topbar}>
          <div style={styles.topbarLeft}>
            <button
              style={styles.menuButton}
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={23} />
            </button>

            <div>
              <h1 style={styles.pageTitle}>
                {tr.dashboard}
              </h1>

              <p style={styles.pageSubtitle}>
                {tr.overview}
              </p>
            </div>
          </div>

          <div style={styles.topbarRight}>

            {/* Language Selector */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={styles.languageSelect}
              aria-label={tr.selectLanguage}
            >
              <option value="en">English</option>
              <option value="bn">বাংলা</option>
            </select>

            <button
              style={styles.iconButton}
              title={tr.notifications}
            >
              <Bell size={20} />
            </button>

            <button
              style={styles.profileButton}
              onClick={() => navigate("/profile")}
            >
              <CircleUserRound size={22} />
            </button>
          </div>
        </header>

        <div style={styles.content}>

          {/* Welcome Section */}
          <section style={styles.welcomeCard}>
            <div>
              <p style={styles.welcomeSmall}>
                {tr.welcome}
              </p>

              <h2 style={styles.welcomeTitle}>
                {tr.hello}, {user.full_name}!
              </h2>

              <p style={styles.welcomeDescription}>
                {tr.welcomeText}
              </p>

              <button
                style={styles.uploadButton}
                onClick={() => navigate("/upload")}
              >
                <Upload size={18} />
                {tr.detect}
                <ArrowRight size={18} />
              </button>
            </div>

            <div style={styles.welcomeIcon}>
              <Sprout size={90} />
            </div>
          </section>

          {/* Error */}
          {error && (
            <div style={styles.errorBox}>
              {error}

              <button
                style={styles.retryButton}
                onClick={fetchDashboardData}
              >
                {tr.retry}
              </button>
            </div>
          )}

          {/* Statistics */}
          <div style={styles.sectionHeader}>
            <div>
              <h2 style={styles.sectionTitle}>
                {tr.yourOverview}
              </h2>

              <p style={styles.sectionSubtitle}>
                {tr.summary}
              </p>
            </div>

            <button
              style={styles.refreshButton}
              onClick={fetchDashboardData}
              disabled={loading}
            >
              <TrendingUp size={17} />
              {loading ? tr.loading : tr.refresh}
            </button>
          </div>

          <section style={styles.statsGrid}>
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div key={stat.title} style={styles.statCard}>
                  <div style={styles.statTop}>
                    <div
                      style={{
                        ...styles.statIcon,
                        background: stat.background,
                        color: stat.color,
                      }}
                    >
                      <Icon size={24} />
                    </div>
                  </div>

                  <p style={styles.statTitle}>
                    {stat.title}
                  </p>

                  <h2 style={styles.statValue}>
                    {loading ? "..." : stat.value}
                  </h2>
                </div>
              );
            })}
          </section>

          {/* Quick Actions */}
          <section style={styles.quickSection}>
            <h2 style={styles.sectionTitle}>
              {tr.quick}
            </h2>

            <div style={styles.quickGrid}>
              <button
                style={styles.quickCard}
                onClick={() => navigate("/upload")}
              >
                <div style={styles.quickIcon}>
                  <ScanSearch size={25} />
                </div>

                <div>
                  <strong>{tr.detectDisease}</strong>
                  <p>{tr.uploadLeaf}</p>
                </div>

                <ArrowRight size={18} />
              </button>

              <button
                style={styles.quickCard}
                onClick={() => navigate("/history")}
              >
                <div style={styles.quickIcon}>
                  <History size={25} />
                </div>

                <div>
                  <strong>{tr.viewHistory}</strong>
                  <p>{tr.previous}</p>
                </div>

                <ArrowRight size={18} />
              </button>

              <button
                style={styles.quickCard}
                onClick={() => navigate("/profile")}
              >
                <div style={styles.quickIcon}>
                  <UserRound size={25} />
                </div>

                <div>
                  <strong>{tr.profile}</strong>
                  <p>{tr.manage}</p>
                </div>

                <ArrowRight size={18} />
              </button>
            </div>
          </section>

          {/* Available Crops */}
          <section style={styles.cropsSection}>
            <div style={styles.tableHeader}>
              <div>
                <h2 style={styles.sectionTitle}>
                  {tr.crops}
                </h2>

                <p style={styles.sectionSubtitle}>
                  {tr.supported}
                </p>
              </div>
            </div>

            {loading ? (
              <p style={styles.emptyText}>
                {tr.loadingCrops}
              </p>
            ) : crops.length === 0 ? (
              <p style={styles.emptyText}>
                {tr.noCrops}
              </p>
            ) : (
              <div style={styles.cropsGrid}>
                {crops.map((crop, index) => (
                  <div
                    key={crop.crop_id || crop.id || index}
                    style={styles.cropCard}
                  >
                    <div style={styles.cropIcon}>
                      <Leaf size={25} />
                    </div>

                    <div>
                      <h3 style={styles.cropName}>
                        {crop.name || crop.crop_name || "Crop"}
                      </h3>

                      <p style={styles.cropBengali}>
                        {crop.name_bn || crop.bengali_name || ""}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recent History */}
          <section style={styles.historyCard}>
            <div style={styles.tableHeader}>
              <div>
                <h2 style={styles.sectionTitle}>
                  {tr.recent}
                </h2>

                <p style={styles.sectionSubtitle}>
                  {tr.latest}
                </p>
              </div>

              <button
                style={styles.viewAllButton}
                onClick={() => navigate("/history")}
              >
                {tr.viewAll}
              </button>
            </div>

            {loading ? (
              <p style={styles.emptyText}>
                {tr.loadingHistory}
              </p>
            ) : history.length === 0 ? (
              <div style={styles.emptyState}>
                <ScanSearch size={40} />

                <h3>{tr.noDetection}</h3>

                <p>{tr.firstDetection}</p>

                <button
                  style={styles.smallUploadButton}
                  onClick={() => navigate("/upload")}
                >
                  {tr.upload}
                </button>
              </div>
            ) : (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>ID</th>
                      <th style={styles.th}>{tr.disease}</th>
                      <th style={styles.th}>{tr.status}</th>
                      <th style={styles.th}>{tr.confidence}</th>
                      <th style={styles.th}>{tr.date}</th>
                    </tr>
                  </thead>

                  <tbody>
                    {history.slice(0, 5).map((item, index) => (
                      <tr key={item.detection_id || index}>
                        <td style={styles.td}>
                          #{item.detection_id || index + 1}
                        </td>

                        <td style={styles.td}>
                          {item.predicted_disease_name ||
                            item.predicted_disease ||
                            tr.pending}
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
                          {Number(item.confidence_score || 0) > 0
                            ? `${(
                                Number(item.confidence_score) <= 1
                                  ? Number(item.confidence_score) * 100
                                  : Number(item.confidence_score)
                              ).toFixed(2)}%`
                            : tr.pending}
                        </td>

                        <td style={styles.td}>
                          {formatDate(item.detected_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Footer */}
          <footer style={styles.footer}>
            <p>© 2026 CropCare AI</p>

            <p>{tr.footer}</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background: "#f1f5f9",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },

  sidebar: {
    width: "255px",
    minWidth: "255px",
    background: "#123b2a",
    color: "white",
    display: "flex",
    flexDirection: "column",
    padding: "22px 15px",
    boxSizing: "border-box",
    position: "fixed",
    top: 0,
    bottom: 0,
    left: 0,
    zIndex: 100,
    overflowY: "auto",
    transition: "transform 0.3s ease",
  },

  logoArea: {
    display: "flex",
    alignItems: "center",
    gap: "11px",
    padding: "0 8px 25px",
    borderBottom: "1px solid rgba(255,255,255,0.15)",
  },

  logoIcon: {
    width: "43px",
    height: "43px",
    background: "#16a34a",
    borderRadius: "11px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  logoTitle: {
    fontSize: "19px",
    margin: 0,
  },

  logoSubtitle: {
    fontSize: "12px",
    color: "#bbf7d0",
    margin: "4px 0 0",
  },

  closeButton: {
    display: "none",
    marginLeft: "auto",
    color: "white",
    background: "transparent",
    border: "none",
    cursor: "pointer",
  },

  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "22px 8px",
  },

  avatar: {
    width: "43px",
    height: "43px",
    background: "#dcfce7",
    color: "#166534",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  userName: {
    margin: 0,
    fontSize: "14px",
  },

  userRole: {
    margin: "5px 0 0",
    fontSize: "12px",
    color: "#bbf7d0",
  },

  menuLabel: {
    fontSize: "10px",
    color: "#86b89a",
    fontWeight: 700,
    letterSpacing: "1.5px",
    padding: "10px",
  },

  navigation: {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
  },

  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "13px 12px",
    color: "#d1fae5",
    background: "transparent",
    border: "none",
    borderRadius: "8px",
    textAlign: "left",
    cursor: "pointer",
    fontSize: "13px",
    width: "100%",
  },

  activeMenuItem: {
    background: "#166534",
    color: "white",
    fontWeight: 700,
  },

  activeDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#86efac",
    marginLeft: "auto",
  },

  logoutButton: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "13px",
    marginTop: "auto",
    color: "#fecaca",
    background: "rgba(255,255,255,0.08)",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  main: {
    flex: 1,
    minWidth: 0,
    marginLeft: "255px",
  },

  topbar: {
    minHeight: "78px",
    background: "white",
    borderBottom: "1px solid #e2e8f0",
    padding: "15px 28px",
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

  pageTitle: {
    margin: 0,
    fontSize: "21px",
    color: "#123b2a",
  },

  pageSubtitle: {
    margin: "5px 0 0",
    fontSize: "12px",
    color: "#64748b",
  },

  topbarRight: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  languageSelect: {
    padding: "9px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    background: "white",
    cursor: "pointer",
    fontSize: "13px",
  },

  iconButton: {
    width: "40px",
    height: "40px",
    border: "1px solid #e2e8f0",
    background: "white",
    borderRadius: "9px",
    cursor: "pointer",
  },

  profileButton: {
    width: "40px",
    height: "40px",
    background: "#dcfce7",
    color: "#166534",
    border: "none",
    borderRadius: "50%",
    cursor: "pointer",
  },

  menuButton: {
    display: "none",
    background: "white",
    border: "none",
    cursor: "pointer",
  },

  content: {
    maxWidth: "1500px",
    margin: "0 auto",
    padding: "28px",
  },

  welcomeCard: {
    background: "linear-gradient(120deg, #14532d, #15803d)",
    color: "white",
    borderRadius: "14px",
    padding: "30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    marginBottom: "30px",
  },

  welcomeSmall: {
    fontSize: "11px",
    letterSpacing: "1.5px",
    color: "#bbf7d0",
    fontWeight: 700,
  },

  welcomeTitle: {
    fontSize: "26px",
    margin: "10px 0",
  },

  welcomeDescription: {
    color: "#dcfce7",
    fontSize: "13px",
    lineHeight: 1.7,
    maxWidth: "550px",
  },

  welcomeIcon: {
    color: "#bbf7d0",
    padding: "15px",
  },

  uploadButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "9px",
    marginTop: "15px",
    padding: "12px 17px",
    border: "none",
    borderRadius: "8px",
    background: "white",
    color: "#166534",
    fontWeight: 700,
    cursor: "pointer",
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "18px",
  },

  sectionTitle: {
    margin: 0,
    fontSize: "18px",
    color: "#123b2a",
  },

  sectionSubtitle: {
    margin: "6px 0 0",
    color: "#64748b",
    fontSize: "12px",
  },

  refreshButton: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "10px 15px",
    border: "1px solid #bbf7d0",
    borderRadius: "8px",
    background: "white",
    color: "#166534",
    cursor: "pointer",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "17px",
  },

  statCard: {
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "20px",
  },

  statTop: {
    display: "flex",
    justifyContent: "space-between",
  },

  statIcon: {
    width: "46px",
    height: "46px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  statTitle: {
    fontSize: "13px",
    color: "#64748b",
    margin: "18px 0 7px",
  },

  statValue: {
    fontSize: "27px",
    margin: 0,
    color: "#123b2a",
  },

  quickSection: {
    marginTop: "32px",
  },

  quickGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "15px",
    marginTop: "17px",
  },

  quickCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "17px",
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    color: "#166534",
    cursor: "pointer",
    textAlign: "left",
  },

  quickIcon: {
    width: "43px",
    height: "43px",
    borderRadius: "9px",
    background: "#dcfce7",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  cropsSection: {
    marginTop: "32px",
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "22px",
  },

  cropsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: "14px",
    marginTop: "18px",
  },

  cropCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "15px",
    background: "#f8fafc",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
  },

  cropIcon: {
    width: "43px",
    height: "43px",
    borderRadius: "9px",
    background: "#dcfce7",
    color: "#166534",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  cropName: {
    margin: 0,
    fontSize: "14px",
  },

  cropBengali: {
    margin: "5px 0 0",
    color: "#64748b",
    fontSize: "12px",
  },

  historyCard: {
    marginTop: "32px",
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "22px",
  },

  tableHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    marginBottom: "20px",
  },

  viewAllButton: {
    border: "none",
    background: "#dcfce7",
    color: "#166534",
    borderRadius: "7px",
    padding: "10px 14px",
    cursor: "pointer",
    fontWeight: 600,
  },

  tableWrapper: {
    width: "100%",
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "650px",
  },

  th: {
    textAlign: "left",
    padding: "13px",
    background: "#f8fafc",
    color: "#64748b",
    fontSize: "12px",
  },

  td: {
    padding: "14px 13px",
    borderBottom: "1px solid #e2e8f0",
    fontSize: "12px",
  },

  statusBadge: {
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "20px",
    fontSize: "11px",
  },

  emptyText: {
    textAlign: "center",
    padding: "30px",
    color: "#64748b",
    fontSize: "13px",
  },

  emptyState: {
    textAlign: "center",
    padding: "35px 15px",
    color: "#64748b",
  },

  smallUploadButton: {
    padding: "10px 16px",
    marginTop: "10px",
    background: "#166534",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
  },

  errorBox: {
    padding: "15px",
    background: "#fee2e2",
    color: "#b91c1c",
    borderRadius: "8px",
    marginBottom: "20px",
  },

  retryButton: {
    marginLeft: "12px",
    padding: "7px 12px",
    cursor: "pointer",
  },

  footer: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "10px",
    color: "#94a3b8",
    fontSize: "11px",
    marginTop: "35px",
    padding: "15px 0",
  },

  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    zIndex: 99,
  },
};

export default Dashboard;
