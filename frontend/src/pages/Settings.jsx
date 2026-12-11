 
import { useEffect, useState } from "react";

import {
  UserRound,
  Lock,
  Languages,
  Bell,
  Save,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useLanguage } from "../LanguageContext";

function Settings() {
  const navigate = useNavigate();

  const { language, setLanguage } = useLanguage();

  const translations = {
    en: {
      title: "Admin Settings",
      subtitle: "Manage your account and application preferences.",
      administrator: "Administrator",
      profile: "Admin Profile",
      profileDescription: "Manage your personal account information.",
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      preferredLanguage: "Preferred Language",
      enterName: "Enter your name",
      enterPhone: "Enter phone number",
      saveProfile: "Save Profile",
      password: "Change Password",
      passwordDescription: "Keep your administrator account secure.",
      currentPassword: "Current Password",
      newPassword: "New Password",
      confirmPassword: "Confirm New Password",
      enterCurrent: "Enter current password",
      enterNew: "Enter new password",
      confirmNew: "Confirm new password",
      showPassword: "Show Password",
      hidePassword: "Hide Password",
      updatePassword: "Update Password",
      updating: "Updating...",
      languageSettings: "Language Settings",
      languageDescription: "Select your preferred account language.",
      languageInfo: "Your selected language will be saved in your profile.",
      notifications: "Notification Settings",
      notificationDescription: "Manage notification preferences.",
      systemNotifications: "System Notifications",
      systemDescription: "General application updates and alerts.",
      detectionNotifications: "Detection Notifications",
      detectionDescription: "Updates about crop disease detection activities.",
      loadingProfile: "Loading profile...",
      profileSuccess: "Profile updated successfully!",
      passwordSuccess: "Password changed successfully!",
      profileError: "Could not update profile.",
      loadError: "Could not load admin profile.",
      passwordError: "Password change failed. Check your current password.",
      fillFields: "Please fill in all password fields.",
      minPassword: "New password must contain at least 8 characters.",
      passwordMismatch: "New password and confirm password do not match.",
      back: "Back",
      english: "English",
      bangla: "বাংলা",
      savedLocally: "Notification preferences are currently temporary and are not saved to the backend.",
    },

    bn: {
      title: "অ্যাডমিন সেটিংস",
      subtitle: "আপনার অ্যাকাউন্ট এবং অ্যাপ্লিকেশনের পছন্দ পরিচালনা করুন।",
      administrator: "প্রশাসক",
      profile: "অ্যাডমিন প্রোফাইল",
      profileDescription: "আপনার ব্যক্তিগত অ্যাকাউন্টের তথ্য পরিচালনা করুন।",
      fullName: "সম্পূর্ণ নাম",
      email: "ইমেইল ঠিকানা",
      phone: "ফোন নম্বর",
      preferredLanguage: "পছন্দের ভাষা",
      enterName: "আপনার নাম লিখুন",
      enterPhone: "ফোন নম্বর লিখুন",
      saveProfile: "প্রোফাইল সংরক্ষণ করুন",
      password: "পাসওয়ার্ড পরিবর্তন",
      passwordDescription: "আপনার অ্যাডমিন অ্যাকাউন্ট নিরাপদ রাখুন।",
      currentPassword: "বর্তমান পাসওয়ার্ড",
      newPassword: "নতুন পাসওয়ার্ড",
      confirmPassword: "নতুন পাসওয়ার্ড নিশ্চিত করুন",
      enterCurrent: "বর্তমান পাসওয়ার্ড লিখুন",
      enterNew: "নতুন পাসওয়ার্ড লিখুন",
      confirmNew: "নতুন পাসওয়ার্ড নিশ্চিত করুন",
      showPassword: "পাসওয়ার্ড দেখান",
      hidePassword: "পাসওয়ার্ড লুকান",
      updatePassword: "পাসওয়ার্ড আপডেট করুন",
      updating: "আপডেট হচ্ছে...",
      languageSettings: "ভাষা সেটিংস",
      languageDescription: "আপনার পছন্দের অ্যাকাউন্ট ভাষা নির্বাচন করুন।",
      languageInfo: "আপনার নির্বাচিত ভাষা প্রোফাইলে সংরক্ষিত হবে।",
      notifications: "নোটিফিকেশন সেটিংস",
      notificationDescription: "নোটিফিকেশনের পছন্দ পরিচালনা করুন।",
      systemNotifications: "সিস্টেম নোটিফিকেশন",
      systemDescription: "অ্যাপ্লিকেশনের সাধারণ আপডেট এবং সতর্কবার্তা।",
      detectionNotifications: "রোগ শনাক্তকরণ নোটিফিকেশন",
      detectionDescription: "ফসলের রোগ শনাক্তকরণ কার্যক্রমের আপডেট।",
      loadingProfile: "প্রোফাইল লোড হচ্ছে...",
      profileSuccess: "প্রোফাইল সফলভাবে আপডেট হয়েছে!",
      passwordSuccess: "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!",
      profileError: "প্রোফাইল আপডেট করা যায়নি।",
      loadError: "অ্যাডমিন প্রোফাইল লোড করা যায়নি।",
      passwordError: "পাসওয়ার্ড পরিবর্তন ব্যর্থ হয়েছে। বর্তমান পাসওয়ার্ড পরীক্ষা করুন।",
      fillFields: "পাসওয়ার্ডের সব ঘর পূরণ করুন।",
      minPassword: "নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।",
      passwordMismatch: "নতুন পাসওয়ার্ড এবং নিশ্চিত পাসওয়ার্ড মিলছে না।",
      back: "ফিরে যান",
      english: "English",
      bangla: "বাংলা",
      savedLocally: "নোটিফিকেশনের পছন্দ বর্তমানে সাময়িকভাবে সংরক্ষিত থাকে, ব্যাকএন্ডে সংরক্ষিত হয় না।",
    },
  };

  const t = (key) => translations[language]?.[key] || key;

  const [profile, setProfile] = useState({
    full_name: "",
    email: "",
    phone: "",
    preferred_language: language || "en",
  });

  const [password, setPassword] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [notifications, setNotifications] = useState({
    system: true,
    detection: true,
  });

  const getHeaders = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("access")}`,
    },
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setProfileLoading(true);

      const response = await api.get("profile/", getHeaders());

      const savedLanguage =
        response.data.preferred_language || language || "en";

      setProfile({
        full_name: response.data.full_name || "",
        email: response.data.email || "",
        phone: response.data.phone || "",
        preferred_language: savedLanguage,
      });

      setLanguage(savedLanguage);
    } catch (err) {
      console.error("Profile loading error:", err);

      setError(
        err.response?.data?.detail || t("loadError")
      );
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordChange = (e) => {
    setPassword({
      ...password,
      [e.target.name]: e.target.value,
    });
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (
      !password.old_password ||
      !password.new_password ||
      !password.confirm_password
    ) {
      setError(t("fillFields"));
      return;
    }

    if (password.new_password.length < 8) {
      setError(t("minPassword"));
      return;
    }

    if (password.new_password !== password.confirm_password) {
      setError(t("passwordMismatch"));
      return;
    }

    try {
      setLoading(true);

      await api.post(
        "change-password/",
        password,
        getHeaders()
      );

      setMessage(t("passwordSuccess"));

      setPassword({
        old_password: "",
        new_password: "",
        confirm_password: "",
      });
    } catch (err) {
      console.error("Password change error:", err);

      const data = err.response?.data;

      setError(
        typeof data === "string"
          ? data
          : data?.detail ||
            data?.old_password?.[0] ||
            data?.new_password?.[0] ||
            t("passwordError")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleProfileSave = async () => {
    setMessage("");
    setError("");

    try {
      setLoading(true);

      await api.patch(
        "profile/",
        {
          full_name: profile.full_name,
          phone: profile.phone,
          preferred_language: profile.preferred_language,
        },
        getHeaders()
      );

      // Update global application language
      setLanguage(profile.preferred_language);

      // Update displayed admin name
      localStorage.setItem("full_name", profile.full_name);

      setMessage(t("profileSuccess"));
    } catch (err) {
      console.error("Profile update error:", err);

      setError(
        err.response?.data?.detail || t("profileError")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageSelect = (selectedLanguage) => {
    setProfile({
      ...profile,
      preferred_language: selectedLanguage,
    });
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <button
            style={styles.backButton}
            onClick={() => navigate("/admin-dashboard")}
            type="button"
            title={t("back")}
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <h1 style={styles.title}>{t("title")}</h1>
            <p style={styles.subtitle}>{t("subtitle")}</p>
          </div>
        </div>

        <div style={styles.adminBadge}>
          <ShieldCheck size={18} />
          {t("administrator")}
        </div>
      </header>

      <main style={styles.container}>
        {message && (
          <div style={styles.successMessage}>
            <CheckCircle size={19} />
            {message}
          </div>
        )}

        {error && (
          <div style={styles.errorMessage}>
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {/* Profile Settings */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.iconBox}>
              <UserRound size={22} />
            </div>

            <div>
              <h2 style={styles.cardTitle}>{t("profile")}</h2>
              <p style={styles.cardDescription}>
                {t("profileDescription")}
              </p>
            </div>
          </div>

          {profileLoading ? (
            <p style={styles.loadingText}>
              {t("loadingProfile")}
            </p>
          ) : (
            <>
              <div style={styles.formGrid}>
                <div style={styles.field}>
                  <label style={styles.label}>
                    {t("fullName")}
                  </label>

                  <input
                    style={styles.input}
                    value={profile.full_name}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        full_name: e.target.value,
                      })
                    }
                    placeholder={t("enterName")}
                  />
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>
                    {t("email")}
                  </label>

                  <input
                    style={{
                      ...styles.input,
                      background: "#f1f5f9",
                    }}
                    value={profile.email}
                    disabled
                  />
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>
                    {t("phone")}
                  </label>

                  <input
                    style={styles.input}
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        phone: e.target.value,
                      })
                    }
                    placeholder={t("enterPhone")}
                  />
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>
                    {t("preferredLanguage")}
                  </label>

                  <select
                    style={styles.input}
                    value={profile.preferred_language}
                    onChange={(e) =>
                      handleLanguageSelect(e.target.value)
                    }
                  >
                    <option value="en">English</option>
                    <option value="bn">বাংলা</option>
                  </select>
                </div>
              </div>

              <button
                style={styles.primaryButton}
                onClick={handleProfileSave}
                disabled={loading}
                type="button"
              >
                <Save size={17} />
                {t("saveProfile")}
              </button>
            </>
          )}
        </section>

        {/* Password Settings */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.iconBox}>
              <Lock size={22} />
            </div>

            <div>
              <h2 style={styles.cardTitle}>
                {t("password")}
              </h2>

              <p style={styles.cardDescription}>
                {t("passwordDescription")}
              </p>
            </div>
          </div>

          <form onSubmit={handleChangePassword}>
            <div style={styles.formGrid}>
              <div style={styles.field}>
                <label style={styles.label}>
                  {t("currentPassword")}
                </label>

                <input
                  style={styles.input}
                  type={showPassword ? "text" : "password"}
                  name="old_password"
                  value={password.old_password}
                  onChange={handlePasswordChange}
                  placeholder={t("enterCurrent")}
                  required
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  {t("newPassword")}
                </label>

                <input
                  style={styles.input}
                  type={showPassword ? "text" : "password"}
                  name="new_password"
                  value={password.new_password}
                  onChange={handlePasswordChange}
                  placeholder={t("enterNew")}
                  required
                  minLength={8}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  {t("confirmPassword")}
                </label>

                <input
                  style={styles.input}
                  type={showPassword ? "text" : "password"}
                  name="confirm_password"
                  value={password.confirm_password}
                  onChange={handlePasswordChange}
                  placeholder={t("confirmNew")}
                  required
                  minLength={8}
                />
              </div>
            </div>

            <button
              type="button"
              style={styles.showPasswordButton}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}

              {showPassword
                ? t("hidePassword")
                : t("showPassword")}
            </button>

            <button
              type="submit"
              style={styles.primaryButton}
              disabled={loading}
            >
              <Lock size={17} />
              {loading ? t("updating") : t("updatePassword")}
            </button>
          </form>
        </section>

        {/* Language Settings */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.iconBox}>
              <Languages size={22} />
            </div>

            <div>
              <h2 style={styles.cardTitle}>
                {t("languageSettings")}
              </h2>

              <p style={styles.cardDescription}>
                {t("languageDescription")}
              </p>
            </div>
          </div>

          <p style={styles.languageInfo}>
            {t("languageInfo")}
          </p>

          <div style={styles.languageOptions}>
            <button
              type="button"
              style={{
                ...styles.languageButton,
                ...(profile.preferred_language === "en"
                  ? styles.selectedLanguage
                  : {}),
              }}
              onClick={() => handleLanguageSelect("en")}
            >
              {t("english")}

              {profile.preferred_language === "en" && (
                <CheckCircle size={17} />
              )}
            </button>

            <button
              type="button"
              style={{
                ...styles.languageButton,
                ...(profile.preferred_language === "bn"
                  ? styles.selectedLanguage
                  : {}),
              }}
              onClick={() => handleLanguageSelect("bn")}
            >
              {t("bangla")}

              {profile.preferred_language === "bn" && (
                <CheckCircle size={17} />
              )}
            </button>
          </div>

          <button
            style={styles.primaryButton}
            onClick={handleProfileSave}
            disabled={loading || profileLoading}
            type="button"
          >
            <Save size={17} />
            {t("saveProfile")}
          </button>
        </section>

        {/* Notification Settings */}
        <section style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.iconBox}>
              <Bell size={22} />
            </div>

            <div>
              <h2 style={styles.cardTitle}>
                {t("notifications")}
              </h2>

              <p style={styles.cardDescription}>
                {t("notificationDescription")}
              </p>
            </div>
          </div>

          <div style={styles.notificationRow}>
            <div>
              <strong>{t("systemNotifications")}</strong>
              <p>{t("systemDescription")}</p>
            </div>

            <input
              type="checkbox"
              checked={notifications.system}
              onChange={(e) =>
                setNotifications({
                  ...notifications,
                  system: e.target.checked,
                })
              }
            />
          </div>

          <div style={styles.notificationRow}>
            <div>
              <strong>{t("detectionNotifications")}</strong>
              <p>{t("detectionDescription")}</p>
            </div>

            <input
              type="checkbox"
              checked={notifications.detection}
              onChange={(e) =>
                setNotifications({
                  ...notifications,
                  detection: e.target.checked,
                })
              }
            />
          </div>

          <p style={styles.languageInfo}>
            {t("savedLocally")}
          </p>
        </section>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f1f5f9",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },

  header: {
    background: "white",
    padding: "22px 30px",
    borderBottom: "1px solid #e2e8f0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
  },

  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  backButton: {
    width: "40px",
    height: "40px",
    border: "1px solid #e2e8f0",
    borderRadius: "9px",
    background: "white",
    cursor: "pointer",
  },

  title: {
    margin: 0,
    fontSize: "23px",
    color: "#123b2a",
  },

  subtitle: {
    margin: "6px 0 0",
    fontSize: "13px",
    color: "#64748b",
  },

  adminBadge: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "9px 13px",
    background: "#dcfce7",
    color: "#166534",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: 700,
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "28px 22px",
  },

  card: {
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "13px",
    padding: "25px",
    marginBottom: "22px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
  },

  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "25px",
  },

  iconBox: {
    width: "46px",
    height: "46px",
    background: "#dcfce7",
    color: "#166534",
    borderRadius: "11px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  cardTitle: {
    margin: 0,
    fontSize: "18px",
    color: "#123b2a",
  },

  cardDescription: {
    margin: "5px 0 0",
    fontSize: "13px",
    color: "#64748b",
  },

  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#475569",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    outline: "none",
    fontSize: "14px",
    background: "white",
  },

  primaryButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    marginTop: "22px",
    padding: "12px 18px",
    background: "#166534",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: 600,
    cursor: "pointer",
  },

  showPasswordButton: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    marginTop: "15px",
    padding: "5px 0",
    background: "transparent",
    border: "none",
    color: "#166534",
    cursor: "pointer",
  },

  languageOptions: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },

  languageButton: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 20px",
    background: "white",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    cursor: "pointer",
  },

  selectedLanguage: {
    background: "#dcfce7",
    border: "1px solid #16a34a",
    color: "#166534",
    fontWeight: 700,
  },

  languageInfo: {
    color: "#64748b",
    fontSize: "13px",
    lineHeight: 1.6,
    marginBottom: "16px",
  },

  notificationRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "15px",
    padding: "17px 0",
    borderBottom: "1px solid #e2e8f0",
  },

  successMessage: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#dcfce7",
    color: "#166534",
    padding: "14px",
    borderRadius: "8px",
    marginBottom: "18px",
  },

  errorMessage: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#fee2e2",
    color: "#b91c1c",
    padding: "14px",
    borderRadius: "8px",
    marginBottom: "18px",
  },

  loadingText: {
    color: "#64748b",
    padding: "15px 0",
  },
};

export default Settings;
