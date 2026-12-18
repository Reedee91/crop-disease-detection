 
import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  Users,
  Sprout,
  Leaf,
  BookOpenCheck,
  ScanSearch,
  Settings,
  LogOut,
  Menu,
  Bell,
  ShieldCheck,
  TrendingUp,
  CircleUserRound,
  X,
  Activity,
  ArrowUpRight,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";
import api from "../api/axios";
import { useLanguage } from "../LanguageContext";

function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const { language, setLanguage } = useLanguage();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const translations = {
    en: {
      adminPanel: "Admin Panel",
      administrator: "Administrator",
      mainMenu: "MAIN MENU",
      dashboard: "Dashboard",
      users: "User Management",
      crops: "Crop Management",
      diseases: "Disease Management",
      guidance: "Guidance Management",
      records: "Detection Records",
      settings: "Settings",
      logout: "Logout",
      notifications: "Notifications",
      welcomeBack: "Welcome back",
      adminDashboard: "Admin Dashboard",
      adminWelcome: "Welcome to Admin Dashboard",
      welcomeDescription:
        "Monitor farmers, crop information, disease records and detection activities.",
      overview: "Overview",
      statistics: "Application statistics",
      refresh: "Refresh",
      loading: "Loading...",
      totalUsers: "Total Users",
      totalFarmers: "Total Farmers",
      totalExperts: "Total Experts",
      totalCrops: "Total Crops",
      totalDiseases: "Total Diseases",
      totalDetections: "Total Detections",
      quickActions: "Quick Actions",
      manageUsers: "Manage Users",
      manageCrops: "Manage Crops",
      manageDiseases: "Manage Diseases",
      viewDetections: "View Detections",
      recentRecords: "Recent Detection Records",
      latestActivities:
        "Latest crop disease detection activities",
      viewAll: "View All",
      detectionId: "Detection ID",
      user: "User",
      disease: "Disease",
      status: "Status",
      date: "Date",
      noRecords: "No detection records available yet.",
      retry: "Retry",
      unknown: "Unknown",
      pending: "Pending",
      confirmLogout: "Are you sure you want to logout?",
      footer: "AI-Based Crop Disease Detection System",
      language: "Language",
      errorMessage: "Unable to load dashboard data.",
    },

    bn: {
      adminPanel: "অ্যাডমিন প্যানেল",
      administrator: "প্রশাসক",
      mainMenu: "প্রধান মেনু",
      dashboard: "ড্যাশবোর্ড",
      users: "ব্যবহারকারী ব্যবস্থাপনা",
      crops: "ফসল ব্যবস্থাপনা",
      diseases: "রোগ ব্যবস্থাপনা",
      guidance: "রোগের পরামর্শ ব্যবস্থাপনা",
      records: "শনাক্তকরণ রেকর্ড",
      settings: "সেটিংস",
      logout: "লগআউট",
      notifications: "নোটিফিকেশন",
      welcomeBack: "আবারও স্বাগতম",
      adminDashboard: "অ্যাডমিন ড্যাশবোর্ড",
      adminWelcome: "অ্যাডমিন ড্যাশবোর্ডে স্বাগতম",
      welcomeDescription:
        "কৃষক, ফসলের তথ্য, রোগের রেকর্ড এবং রোগ শনাক্তকরণ কার্যক্রম পর্যবেক্ষণ করুন।",
      overview: "সারসংক্ষেপ",
      statistics: "অ্যাপ্লিকেশনের পরিসংখ্যান",
      refresh: "রিফ্রেশ",
      loading: "লোড হচ্ছে...",
      totalUsers: "মোট ব্যবহারকারী",
      totalFarmers: "মোট কৃষক",
      totalExperts: "মোট বিশেষজ্ঞ",
      totalCrops: "মোট ফসল",
      totalDiseases: "মোট রোগ",
      totalDetections: "মোট শনাক্তকরণ",
      quickActions: "দ্রুত কার্যক্রম",
      manageUsers: "ব্যবহারকারী পরিচালনা",
      manageCrops: "ফসল পরিচালনা",
      manageDiseases: "রোগ পরিচালনা",
      viewDetections: "শনাক্তকরণ দেখুন",
      recentRecords: "সাম্প্রতিক শনাক্তকরণ রেকর্ড",
      latestActivities: "সাম্প্রতিক ফসলের রোগ শনাক্তকরণ কার্যক্রম",
      viewAll: "সব দেখুন",
      detectionId: "শনাক্তকরণ আইডি",
      user: "ব্যবহারকারী",
      disease: "রোগ",
      status: "অবস্থা",
      date: "তারিখ",
      noRecords: "এখনো কোনো শনাক্তকরণ রেকর্ড নেই।",
      retry: "আবার চেষ্টা করুন",
      unknown: "অজানা",
      pending: "অপেক্ষমাণ",
      confirmLogout: "আপনি কি লগআউট করতে চান?",
      footer: "এআই-ভিত্তিক ফসলের রোগ শনাক্তকরণ সিস্টেম",
      language: "ভাষা",
      errorMessage: "ড্যাশবোর্ডের তথ্য লোড করা সম্ভব হয়নি।",
    },
  };

  const t = (key) => translations[language]?.[key] || key;

  const [dashboardData, setDashboardData] = useState({
    total_users: 0,
    total_farmers: 0,
    total_experts: 0,
    total_crops: 0,
    total_diseases: 0,
    total_detections: 0,
    recent_detections: [],
  });

  const adminName =
    localStorage.getItem("full_name") || "Administrator";

  const getHeaders = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("access")}`,
    },
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "admin/dashboard/",
        getHeaders()
      );

      const data = response.data;

      setDashboardData({
        total_users: data.total_users || 0,
        total_farmers: data.total_farmers || 0,
        total_experts: data.total_experts || 0,
        total_crops: data.total_crops || 0,
        total_diseases: data.total_diseases || 0,
        total_detections: data.total_detections || 0,
        recent_detections: Array.isArray(data.recent_detections)
          ? data.recent_detections
          : [],
      });
    } catch (err) {
      console.error("Dashboard error:", err);

      setError(
        err.response?.data?.detail || t("errorMessage")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleNavigation = (path) => {
    setSidebarOpen(false);
    navigate(path);
  };

  const handleLogout = async () => {
    const confirmLogout = window.confirm(t("confirmLogout"));

    if (!confirmLogout) return;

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
      title: t("dashboard"),
      icon: LayoutDashboard,
      path: "/admin-dashboard",
    },
    {
      title: t("users"),
      icon: Users,
      path: "/admin-users",
    },
    {
      title: t("crops"),
      icon: Sprout,
      path: "/admin-crops",
    },
    {
  title: t("diseases"),
  icon: Leaf,
  path: "/admin-diseases",
},
{
  title: t("guidance"),
  icon: BookOpenCheck,
  path: "/admin-guidance",
},
    {
      title: t("records"),
      icon: ScanSearch,
      path: "/admin-detections",
    },
    {
      title: t("settings"),
      icon: Settings,
      path: "/admin-settings",
    },
  ];

  const statCards = [
    {
      title: t("totalUsers"),
      value: dashboardData.total_users,
      icon: Users,
      color: "#2563eb",
      background: "#dbeafe",
    },
    {
      title: t("totalFarmers"),
      value: dashboardData.total_farmers,
      icon: Sprout,
      color: "#15803d",
      background: "#dcfce7",
    },
    {
      title: t("totalExperts"),
      value: dashboardData.total_experts,
      icon: ShieldCheck,
      color: "#7c3aed",
      background: "#ede9fe",
    },
    {
      title: t("totalCrops"),
      value: dashboardData.total_crops,
      icon: Leaf,
      color: "#0d9488",
      background: "#ccfbf1",
    },
    {
      title: t("totalDiseases"),
      value: dashboardData.total_diseases,
      icon: Activity,
      color: "#ea580c",
      background: "#ffedd5",
    },
    {
      title: t("totalDetections"),
      value: dashboardData.total_detections,
      icon: ScanSearch,
      color: "#db2777",
      background: "#fce7f3",
    },
  ];

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString(
      language === "bn" ? "bn-BD" : "en-US"
    );
  };

  const getStatusLabel = (status) => {
    if (!status) return t("unknown");

    if (language === "bn") {
      const statuses = {
        uncertain: "অনিশ্চিত",
        completed: "সম্পন্ন",
        pending: "অপেক্ষমাণ",
        processing: "প্রক্রিয়াধীন",
        failed: "ব্যর্থ",
      };

      return statuses[status.toLowerCase()] || status;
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
              {t("adminPanel")}
            </p>
          </div>

          <button
            style={styles.closeButton}
            onClick={() => setSidebarOpen(false)}
            type="button"
          >
            <X size={21} />
          </button>
        </div>

        {/* Admin Information */}
        <div style={styles.adminInfo}>
          <div style={styles.avatar}>
            <CircleUserRound size={27} />
          </div>

          <div>
            <h4 style={styles.adminName}>{adminName}</h4>
            <p style={styles.adminRole}>
              {t("administrator")}
            </p>
          </div>
        </div>

        <p style={styles.menuLabel}>
          {t("mainMenu")}
        </p>

        {/* Navigation */}
        <nav style={styles.navigation}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <button
                key={item.path}
                type="button"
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

        {/* Logout */}
        <button
          type="button"
          style={styles.logoutButton}
          onClick={handleLogout}
        >
          <LogOut size={19} />
          {t("logout")}
        </button>
      </aside>

      {/* Main Area */}
      <main style={styles.main}>

        {/* Topbar */}
        <header style={styles.topbar}>
          <div style={styles.topbarLeft}>
            <button
              style={styles.menuButton}
              onClick={() => setSidebarOpen(true)}
              type="button"
            >
              <Menu size={23} />
            </button>

            <div>
              <h1 style={styles.pageTitle}>
                {t("adminDashboard")}
              </h1>

              <p style={styles.pageSubtitle}>
                {t("welcomeBack")}, {adminName}!
              </p>
            </div>
          </div>

          <div style={styles.topbarRight}>

            {/* Language Switcher */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={styles.languageSelect}
              aria-label="Select language"
            >
              <option value="en">English</option>
              <option value="bn">বাংলা</option>
            </select>

            <button
              style={styles.iconButton}
              title={t("notifications")}
              type="button"
            >
              <Bell size={20} />
            </button>

            <div style={styles.topbarAvatar}>
              <CircleUserRound size={23} />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div style={styles.content}>

          {/* Welcome Card */}
          <section style={styles.welcomeCard}>
            <div>
              <p style={styles.welcomeSmall}>
                CROPCARE AI ADMINISTRATION
              </p>

              <h2 style={styles.welcomeTitle}>
                {t("adminWelcome")}
              </h2>

              <p style={styles.welcomeDescription}>
                {t("welcomeDescription")}
              </p>
            </div>

            <div style={styles.welcomeIcon}>
              <ShieldCheck size={65} />
            </div>
          </section>

          {/* Error */}
          {error && (
            <div style={styles.errorBox}>
              {error}

              <button
                onClick={fetchDashboardData}
                style={styles.retryButton}
                type="button"
              >
                {t("retry")}
              </button>
            </div>
          )}

          {/* Overview */}
          <div style={styles.sectionHeader}>
            <div>
              <h2 style={styles.sectionTitle}>
                {t("overview")}
              </h2>

              <p style={styles.sectionSubtitle}>
                {t("statistics")}
              </p>
            </div>

            <button
              style={styles.refreshButton}
              onClick={fetchDashboardData}
              disabled={loading}
              type="button"
            >
              <TrendingUp size={17} />
              {loading ? t("loading") : t("refresh")}
            </button>
          </div>

          {/* Statistics */}
          <section style={styles.statsGrid}>
            {statCards.map((card) => {
              const Icon = card.icon;

              return (
                <div key={card.title} style={styles.statCard}>
                  <div style={styles.statTop}>
                    <div
                      style={{
                        ...styles.statIcon,
                        background: card.background,
                        color: card.color,
                      }}
                    >
                      <Icon size={23} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      color="#94a3b8"
                    />
                  </div>

                  <p style={styles.statTitle}>
                    {card.title}
                  </p>

                  <h2 style={styles.statValue}>
                    {loading ? "..." : card.value}
                  </h2>
                </div>
              );
            })}
          </section>

          {/* Quick Actions */}
          <section style={styles.quickSection}>
            <h2 style={styles.sectionTitle}>
              {t("quickActions")}
            </h2>

            <div style={styles.quickGrid}>
              <button
                style={styles.quickCard}
                onClick={() => handleNavigation("/admin-users")}
                type="button"
              >
                <Users size={24} />
                <span>{t("manageUsers")}</span>
              </button>

              <button
                style={styles.quickCard}
                onClick={() => handleNavigation("/admin-crops")}
                type="button"
              >
                <Sprout size={24} />
                <span>{t("manageCrops")}</span>
              </button>

              <button
                style={styles.quickCard}
                onClick={() => handleNavigation("/admin-diseases")}
                type="button"
              >
                <Leaf size={24} />
                <span>{t("manageDiseases")}</span>
              </button>

              <button
                style={styles.quickCard}
                onClick={() => handleNavigation("/admin-detections")}
                type="button"
              >
                <ScanSearch size={24} />
                <span>{t("viewDetections")}</span>
              </button>

              <button
                style={styles.quickCard}
                onClick={() => handleNavigation("/admin-settings")}
                type="button"
              >
                <Settings size={24} />
                <span>{t("settings")}</span>
              </button>
            </div>
          </section>

          {/* Recent Detections */}
          <section style={styles.tableCard}>
            <div style={styles.tableHeader}>
              <div>
                <h2 style={styles.sectionTitle}>
                  {t("recentRecords")}
                </h2>

                <p style={styles.sectionSubtitle}>
                  {t("latestActivities")}
                </p>
              </div>

              <button
                style={styles.viewAllButton}
                onClick={() => handleNavigation("/admin-detections")}
                type="button"
              >
                {t("viewAll")}
              </button>
            </div>

            {loading ? (
              <p style={styles.emptyText}>
                {t("loading")}
              </p>
            ) : dashboardData.recent_detections.length === 0 ? (
              <p style={styles.emptyText}>
                {t("noRecords")}
              </p>
            ) : (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>
                        {t("detectionId")}
                      </th>
                      <th style={styles.th}>
                        {t("user")}
                      </th>
                      <th style={styles.th}>
                        {t("disease")}
                      </th>
                      <th style={styles.th}>
                        {t("status")}
                      </th>
                      <th style={styles.th}>
                        {t("date")}
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {dashboardData.recent_detections.map(
                      (item, index) => (
                        <tr key={item.detection_id || index}>
                          <td style={styles.td}>
                            #{item.detection_id || "N/A"}
                          </td>

                          <td style={styles.td}>
                            {item.user_name ||
                              item.user ||
                              t("unknown")}
                          </td>

                          <td style={styles.td}>
                            {item.predicted_disease_name ||
                              item.predicted_disease ||
                              t("pending")}
                          </td>

                          <td style={styles.td}>
                            <span style={styles.statusBadge}>
                              {getStatusLabel(item.status)}
                            </span>
                          </td>

                          <td style={styles.td}>
                            {formatDate(item.detected_at)}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Footer */}
          <footer style={styles.footer}>
            <p>
              © 2026 CropCare AI | {t("adminDashboard")}
            </p>

            <p>{t("footer")}</p>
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

  adminInfo: {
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

  adminName: {
    margin: 0,
    fontSize: "14px",
  },

  adminRole: {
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
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "white",
    color: "#166534",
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

  topbarAvatar: {
    width: "40px",
    height: "40px",
    background: "#dcfce7",
    color: "#166534",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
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
    fontSize: "25px",
    margin: "10px 0",
  },

  welcomeDescription: {
    color: "#dcfce7",
    fontSize: "13px",
    lineHeight: 1.6,
  },

  welcomeIcon: {
    color: "#bbf7d0",
    padding: "15px",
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
    gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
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
    alignItems: "center",
  },

  statIcon: {
    width: "45px",
    height: "45px",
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
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: "15px",
    marginTop: "17px",
  },

  quickCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "19px",
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    color: "#166534",
    fontWeight: 600,
    cursor: "pointer",
    textAlign: "left",
  },

  tableCard: {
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
    background: "#fef3c7",
    color: "#92400e",
    fontSize: "11px",
  },

  emptyText: {
    textAlign: "center",
    padding: "30px",
    color: "#64748b",
    fontSize: "13px",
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

export default AdminDashboard;
