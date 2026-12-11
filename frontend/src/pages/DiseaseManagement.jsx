 
import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  X,
  Activity,
  Leaf,
  RefreshCw,
  ArrowLeft
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useLanguage } from "../LanguageContext";

export default function DiseaseManagement() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const bn = language === "bn";

  const t = {
    dashboard: bn ? "ড্যাশবোর্ড" : "Dashboard",
    title: bn ? "রোগ ব্যবস্থাপনা" : "Disease Management",
    subtitle: bn
      ? "ফসলের রোগ এবং AI মডেলের লেবেল পরিচালনা করুন।"
      : "Manage crop diseases and their AI model labels.",
    add: bn ? "রোগ যোগ করুন" : "Add Disease",
    total: bn ? "মোট রোগ" : "Total Diseases",
    active: bn ? "সক্রিয় রোগ" : "Active Diseases",
    search: bn ? "রোগ খুঁজুন..." : "Search disease...",
    refresh: bn ? "রিফ্রেশ" : "Refresh",
    id: bn ? "আইডি" : "ID",
    diseaseName: bn ? "রোগের নাম" : "Disease Name",
    cropId: bn ? "ফসলের আইডি" : "Crop ID",
    modelLabel: bn ? "মডেল লেবেল" : "Model Label",
    type: bn ? "ধরন" : "Type",
    status: bn ? "অবস্থা" : "Status",
    actions: bn ? "অ্যাকশন" : "Actions",
    healthy: bn ? "সুস্থ" : "Healthy",
    disease: bn ? "রোগ" : "Disease",
    inactive: bn ? "নিষ্ক্রিয়" : "Inactive",
    loading: bn ? "রোগের তথ্য লোড হচ্ছে..." : "Loading diseases...",
    noDiseases: bn ? "কোনো রোগ পাওয়া যায়নি।" : "No diseases found.",
    edit: bn ? "রোগ সম্পাদনা" : "Edit Disease",
    addNew: bn ? "নতুন রোগ যোগ করুন" : "Add New Disease",
    crop: bn ? "ফসল" : "Crop",
    selectCrop: bn ? "ফসল নির্বাচন করুন" : "Select Crop",
    nameEn: bn ? "রোগের নাম (ইংরেজি)" : "Disease Name (English)",
    nameBn: bn ? "রোগের নাম (বাংলা)" : "Disease Name (Bangla)",
    modelClass: bn ? "AI মডেল ক্লাস লেবেল" : "AI Model Class Label",
    example: "Example: Rice Brown Spot",
    exampleBn: "উদাহরণ: ধানের বাদামি দাগ রোগ",
    modelExample: "Example: brown_spot",
    healthyClass: bn ? "সুস্থ গাছের ক্লাস" : "Healthy Class",
    activeClass: bn ? "সক্রিয়" : "Active",
    update: bn ? "রোগ আপডেট করুন" : "Update Disease",
    save: bn ? "রোগ সংরক্ষণ করুন" : "Save Disease",
    deleteConfirm: bn
      ? "আপনি কি এই রোগটি মুছে ফেলতে চান?"
      : "Are you sure you want to delete this disease?",
    added: bn ? "রোগ সফলভাবে যোগ হয়েছে!" : "Disease added successfully!",
    updated: bn ? "রোগ সফলভাবে আপডেট হয়েছে!" : "Disease updated successfully!",
    deleted: bn ? "রোগ সফলভাবে মুছে ফেলা হয়েছে!" : "Disease deleted successfully!",
    loadError: bn
      ? "রোগের তথ্য লোড করা যায়নি। অ্যাডমিন লগইন পরীক্ষা করুন।"
      : "Failed to load diseases. Please check your Admin login.",
    saveError: bn ? "রোগ সংরক্ষণ করা যায়নি।" : "Failed to save disease.",
    deleteError: bn ? "রোগ মুছে ফেলা যায়নি।" : "Failed to delete disease.",
    required: bn
      ? "সব প্রয়োজনীয় তথ্য পূরণ করুন।"
      : "Please fill in all required fields."
  };

  const [diseases, setDiseases] = useState([]);
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const initialForm = {
    crop: "",
    name_en: "",
    name_bn: "",
    model_class_label: "",
    is_healthy_class: false,
    is_active: true
  };

  const [form, setForm] = useState(initialForm);

  const getHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("access")}`
  });

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [diseaseResponse, cropResponse] = await Promise.all([
        api.get("admin/diseases/", { headers: getHeaders() }),
        api.get("crops/")
      ]);

      setDiseases(
        Array.isArray(diseaseResponse.data)
          ? diseaseResponse.data
          : diseaseResponse.data.results || []
      );

      setCrops(
        Array.isArray(cropResponse.data)
          ? cropResponse.data
          : cropResponse.data.results || []
      );

    } catch (err) {
      setError(err.response?.data?.detail || t.loadError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (disease) => {
    setEditingId(disease.disease_id);

    setForm({
      crop: disease.crop,
      name_en: disease.name_en || "",
      name_bn: disease.name_bn || "",
      model_class_label: disease.model_class_label || "",
      is_healthy_class: disease.is_healthy_class,
      is_active: disease.is_active
    });

    setError("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.crop ||
      !form.name_en.trim() ||
      !form.name_bn.trim() ||
      !form.model_class_label.trim()
    ) {
      setError(t.required);
      return;
    }

    try {
      setSaving(true);

      const payload = {
        ...form,
        crop: Number(form.crop)
      };

      if (editingId !== null) {
        await api.put(
          `admin/diseases/${editingId}/`,
          payload,
          { headers: getHeaders() }
        );

        alert(t.updated);
      } else {
        await api.post(
          "admin/diseases/",
          payload,
          { headers: getHeaders() }
        );

        alert(t.added);
      }

      closeForm();
      await loadData();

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

  const handleDelete = async (id) => {
    if (!window.confirm(t.deleteConfirm)) return;

    try {
      setError("");

      await api.delete(`admin/diseases/${id}/`, {
        headers: getHeaders()
      });

      alert(t.deleted);
      await loadData();

    } catch (err) {
      setError(
        err.response?.data?.detail || t.deleteError
      );
    }
  };

  const filteredDiseases = diseases.filter((disease) =>
    `${disease.name_en} ${disease.name_bn} ${disease.model_class_label}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>

      <div style={styles.header}>

        <button
          style={styles.backButton}
          onClick={() => navigate("/admin-dashboard")}
        >
          <ArrowLeft size={18} />
          {t.dashboard}
        </button>

        <div>
          <h1 style={styles.title}>{t.title}</h1>
          <p style={styles.subtitle}>{t.subtitle}</p>
        </div>

        <button style={styles.addButton} onClick={openAddForm}>
          <Plus size={18} />
          {t.add}
        </button>

      </div>

      {error && (
        <div style={styles.error}>
          {error}
        </div>
      )}

      <div style={styles.stats}>

        <div style={styles.statCard}>
          <Activity size={25} color="#16834b" />
          <div>
            <h2>{diseases.length}</h2>
            <p>{t.total}</p>
          </div>
        </div>

        <div style={styles.statCard}>
          <Leaf size={25} color="#16834b" />
          <div>
            <h2>{diseases.filter(d => d.is_active).length}</h2>
            <p>{t.active}</p>
          </div>
        </div>

      </div>

      <div style={styles.toolbar}>

        <div style={styles.searchBox}>
          <Search size={19} color="#64748b" />

          <input
            style={styles.searchInput}
            placeholder={t.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button style={styles.refreshButton} onClick={loadData}>
          <RefreshCw size={17} />
          {t.refresh}
        </button>

      </div>

      <div style={styles.tableContainer}>

        {loading ? (
          <p style={styles.message}>{t.loading}</p>
        ) : filteredDiseases.length === 0 ? (
          <p style={styles.message}>{t.noDiseases}</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>

              <thead>
                <tr>
                  <th style={styles.th}>{t.id}</th>
                  <th style={styles.th}>{t.diseaseName}</th>
                  <th style={styles.th}>{t.cropId}</th>
                  <th style={styles.th}>{t.modelLabel}</th>
                  <th style={styles.th}>{t.type}</th>
                  <th style={styles.th}>{t.status}</th>
                  <th style={styles.th}>{t.actions}</th>
                </tr>
              </thead>

              <tbody>
                {filteredDiseases.map((disease) => (
                  <tr key={disease.disease_id}>

                    <td style={styles.td}>
                      {disease.disease_id}
                    </td>

                    <td style={styles.td}>
                      <strong>{disease.name_en}</strong>
                      <br />
                      <span style={{ color: "#64748b" }}>
                        {disease.name_bn}
                      </span>
                    </td>

                    <td style={styles.td}>
                      {disease.crop}
                    </td>

                    <td style={styles.td}>
                      {disease.model_class_label}
                    </td>

                    <td style={styles.td}>
                      {disease.is_healthy_class
                        ? t.healthy
                        : t.disease}
                    </td>

                    <td style={styles.td}>
                      <span style={{
                        ...styles.status,
                        background: disease.is_active
                          ? "#dcfce7"
                          : "#fee2e2",
                        color: disease.is_active
                          ? "#166534"
                          : "#991b1b"
                      }}>
                        {disease.is_active ? t.active : t.inactive}
                      </span>
                    </td>

                    <td style={styles.td}>
                      <button
                        style={styles.editButton}
                        onClick={() => openEditForm(disease)}
                        title={t.edit}
                      >
                        <Edit size={16} />
                      </button>

                      <button
                        style={styles.deleteButton}
                        onClick={() => handleDelete(disease.disease_id)}
                        title={bn ? "মুছে ফেলুন" : "Delete"}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </div>

      {showForm && (
        <div style={styles.overlay}>

          <form style={styles.modal} onSubmit={handleSubmit}>

            <div style={styles.modalHeader}>
              <h2>
                {editingId !== null ? t.edit : t.addNew}
              </h2>

              <button
                type="button"
                style={styles.closeButton}
                onClick={closeForm}
              >
                <X size={21} />
              </button>
            </div>

            <label style={styles.label}>{t.crop}</label>

            <select
              name="crop"
              value={form.crop}
              onChange={handleChange}
              required
              style={styles.input}
            >
              <option value="">{t.selectCrop}</option>

              {crops.map((crop) => (
                <option key={crop.crop_id} value={crop.crop_id}>
                  {crop.name_en} ({crop.name_bn})
                </option>
              ))}
            </select>

            <label style={styles.label}>{t.nameEn}</label>

            <input
              name="name_en"
              value={form.name_en}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder={t.example}
            />

            <label style={styles.label}>{t.nameBn}</label>

            <input
              name="name_bn"
              value={form.name_bn}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder={t.exampleBn}
            />

            <label style={styles.label}>{t.modelClass}</label>

            <input
              name="model_class_label"
              value={form.model_class_label}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder={t.modelExample}
            />

            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="is_healthy_class"
                checked={form.is_healthy_class}
                onChange={handleChange}
              />
              {t.healthyClass}
            </label>

            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="is_active"
                checked={form.is_active}
                onChange={handleChange}
              />
              {t.activeClass}
            </label>

            <button
              type="submit"
              style={{
                ...styles.submitButton,
                opacity: saving ? 0.7 : 1
              }}
              disabled={saving}
            >
              {saving
                ? (bn ? "সংরক্ষণ হচ্ছে..." : "Saving...")
                : editingId !== null
                  ? t.update
                  : t.save}
            </button>

          </form>
        </div>
      )}

    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "35px",
    background: "#f4f8f5",
    fontFamily: "Arial, sans-serif"
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "30px"
  },
  backButton: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "11px 15px",
    border: "1px solid #d1d5db",
    borderRadius: "9px",
    background: "white",
    cursor: "pointer"
  },
  title: {
    margin: 0,
    color: "#163c29",
    fontSize: "28px"
  },
  subtitle: {
    color: "#64748b",
    marginTop: "8px"
  },
  addButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#16834b",
    color: "white",
    border: "none",
    padding: "13px 18px",
    borderRadius: "9px",
    cursor: "pointer"
  },
  stats: {
    display: "flex",
    gap: "18px",
    marginBottom: "25px",
    flexWrap: "wrap"
  },
  statCard: {
    display: "flex",
    alignItems: "center",
    gap: "17px",
    background: "white",
    padding: "22px",
    borderRadius: "13px",
    minWidth: "190px",
    boxShadow: "0 3px 12px #00000008"
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "20px",
    flexWrap: "wrap"
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "white",
    padding: "0 14px",
    borderRadius: "9px",
    border: "1px solid #e2e8f0",
    width: "min(100%, 350px)"
  },
  searchInput: {
    border: "none",
    outline: "none",
    padding: "13px 0",
    width: "100%"
  },
  refreshButton: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
    padding: "11px 16px",
    border: "1px solid #d1d5db",
    borderRadius: "9px",
    background: "white",
    cursor: "pointer"
  },
  tableContainer: {
    background: "white",
    borderRadius: "13px",
    overflowX: "auto",
    boxShadow: "0 3px 12px #00000008"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "850px"
  },
  th: {
    textAlign: "left",
    padding: "16px",
    background: "#edf5ef",
    color: "#315b43",
    whiteSpace: "nowrap"
  },
  td: {
    padding: "15px",
    borderBottom: "1px solid #edf0ed",
    color: "#334155"
  },
  status: {
    padding: "6px 10px",
    borderRadius: "20px",
    fontSize: "12px"
  },
  editButton: {
    background: "#e0f2fe",
    color: "#0369a1",
    border: "none",
    padding: "8px",
    borderRadius: "7px",
    cursor: "pointer",
    marginRight: "7px"
  },
  deleteButton: {
    background: "#fee2e2",
    color: "#b91c1c",
    border: "none",
    padding: "8px",
    borderRadius: "7px",
    cursor: "pointer"
  },
  message: {
    textAlign: "center",
    padding: "35px",
    color: "#64748b"
  },
  error: {
    background: "#fee2e2",
    color: "#991b1b",
    padding: "13px",
    borderRadius: "8px",
    marginBottom: "20px"
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "#0008",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "15px",
    zIndex: 1000
  },
  modal: {
    background: "white",
    padding: "25px",
    borderRadius: "14px",
    width: "min(100%, 500px)",
    maxHeight: "90vh",
    overflowY: "auto"
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },
  closeButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer"
  },
  label: {
    display: "block",
    marginBottom: "7px",
    marginTop: "13px",
    fontWeight: "600"
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px"
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    marginTop: "15px"
  },
  submitButton: {
    width: "100%",
    marginTop: "22px",
    padding: "13px",
    background: "#16834b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};
