 
import { useEffect, useState } from "react";
import {
  Sprout, Plus, Search, Edit, Trash2,
  ArrowLeft, RefreshCw, X, Leaf
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useLanguage } from "../LanguageContext";

export default function CropManagement() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const bn = language === "bn";

  const t = {
    admin: bn ? "অ্যাডমিন প্যানেল" : "Admin Panel",
    dashboard: bn ? "ড্যাশবোর্ড" : "Dashboard",
    title: bn ? "ফসল ব্যবস্থাপনা" : "Crop Management",
    subtitle: bn
      ? "সিস্টেমের ফসলের তথ্য পরিচালনা করুন।"
      : "Manage crop information in your system.",
    add: bn ? "নতুন ফসল যোগ করুন" : "Add New Crop",
    total: bn ? "মোট ফসল" : "Total Crops",
    active: bn ? "সক্রিয় ফসল" : "Active Crops",
    edit: bn ? "ফসল সম্পাদনা" : "Edit Crop",
    nameEn: bn ? "ফসলের নাম (ইংরেজি)" : "Crop Name (English)",
    nameBn: bn ? "ফসলের নাম (বাংলা)" : "Crop Name (Bangla)",
    exampleEn: "Example: Rice",
    exampleBn: "উদাহরণ: ধান",
    activeCrop: bn ? "সক্রিয় ফসল" : "Active Crop",
    saving: bn ? "সংরক্ষণ হচ্ছে..." : "Saving...",
    update: bn ? "ফসল আপডেট করুন" : "Update Crop",
    save: bn ? "ফসল সংরক্ষণ করুন" : "Save Crop",
    cancel: bn ? "বাতিল" : "Cancel",
    all: bn ? "সকল ফসল" : "All Crops",
    search: bn ? "ফসল খুঁজুন..." : "Search crop...",
    id: bn ? "আইডি" : "ID",
    cropName: bn ? "ফসলের নাম" : "Crop Name",
    status: bn ? "অবস্থা" : "Status",
    actions: bn ? "অ্যাকশন" : "Actions",
    inactive: bn ? "নিষ্ক্রিয়" : "Inactive",
    loading: bn ? "ফসলের তথ্য লোড হচ্ছে..." : "Loading crops...",
    noCrops: bn ? "কোনো ফসল পাওয়া যায়নি।" : "No crops found.",
    unable: bn
      ? "ফসলের তথ্য লোড করা যায়নি। অ্যাডমিন লগইন পরীক্ষা করুন।"
      : "Unable to load crops. Please check your admin login.",
    deleteConfirm: bn
      ? "ফসলটি মুছে ফেলতে চান?"
      : "Are you sure you want to delete this crop?",
    deleteError: bn ? "ফসল মুছে ফেলা যায়নি।" : "Could not delete crop.",
    saveError: bn ? "ফসল সংরক্ষণ করা যায়নি।" : "Could not save crop.",
    englishRequired: bn
      ? "ইংরেজি নাম লিখুন।"
      : "Please enter the English crop name.",
    banglaRequired: bn
      ? "বাংলা নাম লিখুন।"
      : "Please enter the Bangla crop name."
  };

  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name_en: "",
    name_bn: "",
    is_active: true
  });

  const headers = {
    Authorization: `Bearer ${localStorage.getItem("access")}`
  };

  const fetchCrops = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("admin/crops/", { headers });

      setCrops(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      );
    } catch (err) {
      setError(
        err.response?.data?.detail || t.unable
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  const resetForm = () => {
    setForm({
      name_en: "",
      name_bn: "",
      is_active: true
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name_en.trim()) {
      setError(t.englishRequired);
      return;
    }

    if (!form.name_bn.trim()) {
      setError(t.banglaRequired);
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (editingId !== null) {
        await api.put(
          `admin/crops/${editingId}/`,
          form,
          { headers }
        );
      } else {
        await api.post("admin/crops/", form, { headers });
      }

      resetForm();
      await fetchCrops();

    } catch (err) {
      const data = err.response?.data;

      setError(
        typeof data === "object" && data !== null
          ? Object.entries(data)
              .map(([key, value]) =>
                `${key}: ${Array.isArray(value) ? value.join(", ") : value}`
              )
              .join(" | ")
          : t.saveError
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (crop) => {
    setForm({
      name_en: crop.name_en || "",
      name_bn: crop.name_bn || "",
      is_active: crop.is_active
    });

    setEditingId(crop.crop_id);
    setShowForm(true);
    setError("");
  };

  const handleDelete = async (crop) => {
    if (!window.confirm(`${t.deleteConfirm}\n${crop.name_en}?`)) {
      return;
    }

    try {
      setError("");

      await api.delete(
        `admin/crops/${crop.crop_id}/`,
        { headers }
      );

      await fetchCrops();

    } catch (err) {
      setError(
        err.response?.data?.detail || t.deleteError
      );
    }
  };

  const filteredCrops = crops.filter((crop) =>
    `${crop.name_en} ${crop.name_bn}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>

      <header style={styles.header}>
        <div style={styles.brand}>
          <Sprout size={30} color="#15803d" />

          <div>
            <h2>CropCare AI</h2>
            <small>{t.admin}</small>
          </div>
        </div>

        <button
          style={styles.back}
          onClick={() => navigate("/admin-dashboard")}
        >
          <ArrowLeft size={17} />
          {t.dashboard}
        </button>
      </header>

      <main style={styles.main}>

        <div style={styles.heading}>
          <div>
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>

          <button
            style={styles.add}
            onClick={() => {
              resetForm();
              setShowForm(true);
              setError("");
            }}
          >
            <Plus size={18} />
            {t.add}
          </button>
        </div>

        <div style={styles.stats}>

          <div style={styles.statCard}>
            <Sprout size={25} color="#15803d" />

            <div>
              <h2>{crops.length}</h2>
              <p>{t.total}</p>
            </div>
          </div>

          <div style={styles.statCard}>
            <Leaf size={25} color="#16a34a" />

            <div>
              <h2>
                {crops.filter(c => c.is_active).length}
              </h2>
              <p>{t.active}</p>
            </div>
          </div>

        </div>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        {showForm && (
          <section style={styles.formCard}>

            <div style={styles.formHeader}>
              <h2>
                {editingId !== null ? t.edit : t.add}
              </h2>

              <button
                style={styles.close}
                onClick={resetForm}
                type="button"
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div style={styles.formGrid}>

                <label style={styles.label}>
                  {t.nameEn}

                  <input
                    style={styles.input}
                    name="name_en"
                    value={form.name_en}
                    onChange={handleChange}
                    placeholder={t.exampleEn}
                    required
                  />
                </label>

                <label style={styles.label}>
                  {t.nameBn}

                  <input
                    style={styles.input}
                    name="name_bn"
                    value={form.name_bn}
                    onChange={handleChange}
                    placeholder={t.exampleBn}
                    required
                  />
                </label>

              </div>

              <label style={styles.checkbox}>
                <input
                  type="checkbox"
                  name="is_active"
                  checked={form.is_active}
                  onChange={handleChange}
                />

                {t.activeCrop}
              </label>

              <div style={styles.actions}>

                <button
                  style={styles.save}
                  type="submit"
                  disabled={saving}
                >
                  {saving
                    ? t.saving
                    : editingId !== null
                      ? t.update
                      : t.save}
                </button>

                <button
                  style={styles.cancel}
                  type="button"
                  onClick={resetForm}
                >
                  {t.cancel}
                </button>

              </div>
            </form>
          </section>
        )}

        <section style={styles.tableCard}>

          <div style={styles.tableHeader}>
            <h2>{t.all}</h2>

            <div style={styles.tools}>

              <div style={styles.search}>
                <Search size={17} />

                <input
                  placeholder={t.search}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                style={styles.refresh}
                onClick={fetchCrops}
                title={t.refresh || "Refresh"}
              >
                <RefreshCw size={17} />
              </button>

            </div>
          </div>

          {loading ? (
            <p style={styles.message}>
              {t.loading}
            </p>
          ) : (
            <div style={{ overflowX: "auto" }}>

              <table style={styles.table}>

                <thead>
                  <tr>
                    <th>{t.id}</th>
                    <th>{t.cropName}</th>
                    <th>{t.nameBn}</th>
                    <th>{t.status}</th>
                    <th>{t.actions}</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredCrops.map((crop) => (
                    <tr key={crop.crop_id}>

                      <td>#{crop.crop_id}</td>

                      <td>
                        <strong>{crop.name_en}</strong>
                      </td>

                      <td>{crop.name_bn}</td>

                      <td>
                        <span
                          style={{
                            ...styles.status,
                            background: crop.is_active
                              ? "#dcfce7"
                              : "#fee2e2",
                            color: crop.is_active
                              ? "#166534"
                              : "#991b1b"
                          }}
                        >
                          {crop.is_active
                            ? t.active
                            : t.inactive}
                        </span>
                      </td>

                      <td>
                        <div style={styles.rowActions}>

                          <button
                            style={styles.edit}
                            onClick={() => handleEdit(crop)}
                            title={t.edit}
                          >
                            <Edit size={17} />
                          </button>

                          <button
                            style={styles.delete}
                            onClick={() => handleDelete(crop)}
                            title={bn ? "মুছে ফেলুন" : "Delete"}
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}

                  {filteredCrops.length === 0 && (
                    <tr>
                      <td colSpan="5" style={styles.message}>
                        {t.noCrops}
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>

            </div>
          )}

        </section>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f0fdf4",
    color: "#1f2937",
    fontFamily: "Arial, sans-serif"
  },
  header: {
    background: "white",
    padding: "16px 5%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
    boxShadow: "0 2px 10px #0000000d"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10
  },
  back: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    border: "1px solid #ddd",
    background: "white",
    padding: "10px 15px",
    borderRadius: 8,
    cursor: "pointer"
  },
  main: {
    maxWidth: 1150,
    margin: "auto",
    padding: "35px 20px"
  },
  heading: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 15,
    flexWrap: "wrap",
    marginBottom: 25
  },
  add: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "#15803d",
    color: "white",
    border: 0,
    padding: "12px 18px",
    borderRadius: 8,
    cursor: "pointer"
  },
  stats: {
    display: "flex",
    gap: 18,
    marginBottom: 25,
    flexWrap: "wrap"
  },
  statCard: {
    background: "white",
    padding: 22,
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    gap: 15,
    minWidth: 180,
    boxShadow: "0 2px 10px #00000008"
  },
  formCard: {
    background: "white",
    borderRadius: 12,
    padding: 24,
    marginBottom: 25,
    boxShadow: "0 2px 10px #00000008"
  },
  formHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20
  },
  close: {
    border: 0,
    background: "transparent",
    cursor: "pointer"
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: 18
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    fontWeight: 600,
    marginBottom: 15
  },
  input: {
    padding: 12,
    border: "1px solid #d1d5db",
    borderRadius: 7,
    fontSize: 15
  },
  checkbox: {
    display: "flex",
    gap: 9,
    alignItems: "center",
    margin: "10px 0 20px"
  },
  actions: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap"
  },
  save: {
    background: "#15803d",
    color: "white",
    border: 0,
    padding: "11px 18px",
    borderRadius: 7,
    cursor: "pointer"
  },
  cancel: {
    background: "#e5e7eb",
    border: 0,
    padding: "11px 18px",
    borderRadius: 7,
    cursor: "pointer"
  },
  error: {
    background: "#fee2e2",
    color: "#991b1b",
    padding: 13,
    borderRadius: 8,
    marginBottom: 18
  },
  tableCard: {
    background: "white",
    borderRadius: 12,
    padding: 22,
    boxShadow: "0 2px 10px #00000008"
  },
  tableHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 15,
    flexWrap: "wrap",
    marginBottom: 20
  },
  tools: {
    display: "flex",
    gap: 10
  },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    border: "1px solid #ddd",
    padding: "9px 12px",
    borderRadius: 8
  },
  refresh: {
    border: "1px solid #ddd",
    background: "white",
    borderRadius: 8,
    padding: 10,
    cursor: "pointer"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left"
  },
  status: {
    padding: "5px 11px",
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 600
  },
  rowActions: {
    display: "flex",
    gap: 8
  },
  edit: {
    background: "#dbeafe",
    color: "#1d4ed8",
    border: 0,
    padding: 8,
    borderRadius: 6,
    cursor: "pointer"
  },
  delete: {
    background: "#fee2e2",
    color: "#dc2626",
    border: 0,
    padding: 8,
    borderRadius: 6,
    cursor: "pointer"
  },
  message: {
    textAlign: "center",
    padding: 25,
    color: "#6b7280"
  }
};
