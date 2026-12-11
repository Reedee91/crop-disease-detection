 
import { useEffect, useState } from "react";
import {
  Users,
  Search,
  Sprout,
  ShieldCheck,
  Leaf,
  RefreshCw,
  ArrowLeft,
  Mail,
  Phone
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useLanguage } from "../LanguageContext";

function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { language } = useLanguage();

  const bn = language === "bn";

  const text = {
    title: bn ? "ইউজার ম্যানেজমেন্ট" : "User Management",
    back: bn ? "ড্যাশবোর্ডে ফিরে যান" : "Back to Dashboard",
    subtitle: bn
      ? "CropCare AI-এর নিবন্ধিত ব্যবহারকারীদের পরিচালনা করুন"
      : "Manage registered CropCare AI users",
    refresh: bn ? "রিফ্রেশ" : "Refresh",
    total: bn ? "মোট ব্যবহারকারী" : "Total Users",
    farmers: bn ? "কৃষক" : "Farmers",
    experts: bn ? "বিশেষজ্ঞ" : "Experts",
    admins: bn ? "অ্যাডমিন" : "Admins",
    search: bn
      ? "নাম অথবা ইমেইল দিয়ে খুঁজুন..."
      : "Search by name or email...",
    allRoles: bn ? "সকল ভূমিকা" : "All Roles",
    id: bn ? "আইডি" : "ID",
    user: bn ? "ব্যবহারকারী" : "User",
    contact: bn ? "যোগাযোগ" : "Contact",
    role: bn ? "ভূমিকা" : "Role",
    loading: bn ? "ব্যবহারকারীদের তথ্য লোড হচ্ছে..." : "Loading users...",
    noUsers: bn ? "কোনো ব্যবহারকারী পাওয়া যায়নি।" : "No users found.",
    notProvided: bn ? "দেওয়া হয়নি" : "Not provided",
    showing: bn ? "মোট প্রদর্শিত ব্যবহারকারী:" : "Showing",
    unable: bn
      ? "ব্যবহারকারীদের তথ্য লোড করা যায়নি।"
      : "Unable to load users.",
    farmer: bn ? "কৃষক" : "Farmer",
    expert: bn ? "বিশেষজ্ঞ" : "Expert",
    admin: bn ? "অ্যাডমিন" : "Admin"
  };

  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("access");

      const response = await api.get("admin/users/", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = response.data;
      setUsers(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      setError(
        err.response?.data?.detail || text.unable
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      role === "all" || user.role === role;

    return matchesSearch && matchesRole;
  });

  const roleColor = (userRole) => {
    if (userRole === "admin") return "#7c3aed";
    if (userRole === "expert") return "#2563eb";
    return "#15803d";
  };

  const roleLabel = (userRole) => {
    if (userRole === "admin") return text.admin;
    if (userRole === "expert") return text.expert;
    if (userRole === "farmer") return text.farmer;
    return userRole;
  };

  const stats = [
    {
      title: text.total,
      value: users.length,
      icon: Users,
      color: "#2563eb"
    },
    {
      title: text.farmers,
      value: users.filter(u => u.role === "farmer").length,
      icon: Sprout,
      color: "#16a34a"
    },
    {
      title: text.experts,
      value: users.filter(u => u.role === "expert").length,
      icon: ShieldCheck,
      color: "#9333ea"
    },
    {
      title: text.admins,
      value: users.filter(u => u.role === "admin").length,
      icon: Leaf,
      color: "#ea580c"
    }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5f8f6",
      fontFamily: "Arial, sans-serif",
      padding: "30px"
    }}>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 15,
        marginBottom: 25
      }}>
        <div>
          <button
            onClick={() => navigate("/admin-dashboard")}
            style={{
              border: "none",
              background: "transparent",
              color: "#16804a",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 7,
              marginBottom: 12
            }}
          >
            <ArrowLeft size={18} />
            {text.back}
          </button>

          <h1 style={{ color: "#17452e", margin: 0 }}>
            {text.title}
          </h1>

          <p style={{ color: "#7b8b80" }}>
            {text.subtitle}
          </p>
        </div>

        <button
          onClick={fetchUsers}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "#166534",
            color: "white",
            border: "none",
            padding: "12px 18px",
            borderRadius: 9,
            cursor: "pointer"
          }}
        >
          <RefreshCw size={17} />
          {text.refresh}
        </button>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
        gap: 16,
        marginBottom: 25
      }}>
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} style={{
              background: "white",
              borderRadius: 13,
              padding: 22,
              border: "1px solid #e5eee7"
            }}>
              <Icon color={item.color} size={25} />

              <p style={{ color: "#809087", marginBottom: 5 }}>
                {item.title}
              </p>

              <h2 style={{ margin: 0, color: "#183e2b" }}>
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div style={{
        background: "white",
        borderRadius: 14,
        padding: 20,
        border: "1px solid #e5eee7"
      }}>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 20
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            border: "1px solid #dce7df",
            borderRadius: 9,
            padding: "10px 13px",
            flex: 1,
            minWidth: 200
          }}>
            <Search size={18} color="#829087" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={text.search}
              style={{
                border: "none",
                outline: "none",
                width: "100%",
                fontSize: 14
              }}
            />
          </div>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              padding: "10px 15px",
              border: "1px solid #dce7df",
              borderRadius: 9,
              background: "white",
              minWidth: 140
            }}
          >
            <option value="all">{text.allRoles}</option>
            <option value="farmer">{text.farmers}</option>
            <option value="expert">{text.experts}</option>
            <option value="admin">{text.admins}</option>
          </select>
        </div>

        {loading ? (
          <p style={{ textAlign: "center", padding: 35 }}>
            {text.loading}
          </p>
        ) : error ? (
          <div style={{
            background: "#fff1f2",
            color: "#be123c",
            padding: 18,
            borderRadius: 9
          }}>
            {error}
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              minWidth: 650,
              borderCollapse: "collapse",
              textAlign: "left"
            }}>
              <thead>
                <tr style={{ background: "#f5f9f6" }}>
                  {[text.id, text.user, text.contact, text.role].map((heading) => (
                    <th key={heading} style={{
                      padding: 15,
                      color: "#718078",
                      fontSize: 13
                    }}>
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.user_id}>
                    <td style={cellStyle}>#{user.user_id}</td>

                    <td style={cellStyle}>
                      <strong style={{ color: "#254532" }}>
                        {user.full_name}
                      </strong>
                    </td>

                    <td style={cellStyle}>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 7,
                        marginBottom: 5
                      }}>
                        <Mail size={14} />
                        {user.email}
                      </div>

                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 7
                      }}>
                        <Phone size={14} />
                        {user.phone || text.notProvided}
                      </div>
                    </td>

                    <td style={cellStyle}>
                      <span style={{
                        background: `${roleColor(user.role)}15`,
                        color: roleColor(user.role),
                        padding: "7px 12px",
                        borderRadius: 20,
                        fontSize: 12,
                        fontWeight: 700
                      }}>
                        {roleLabel(user.role)}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{
                      textAlign: "center",
                      padding: 30,
                      color: "#829087"
                    }}>
                      {text.noUsers}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <p style={{
          color: "#829087",
          fontSize: 13,
          marginTop: 20
        }}>
          {text.showing} {filteredUsers.length} {bn ? "জন" : "users"}
        </p>
      </div>
    </div>
  );
}

const cellStyle = {
  padding: 15,
  borderBottom: "1px solid #edf1ee",
  fontSize: 13,
  color: "#64746a"
};

export default UsersManagement;
