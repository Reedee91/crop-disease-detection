
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import History from "./pages/History";
import Profile from "./pages/Profile";
import Result from "./pages/Result";

import AdminDashboard from "./pages/AdminDashboard";
import UsersManagement from "./pages/UsersManagement";
import CropManagement from "./pages/CropManagement";
import DiseaseManagement from "./pages/DiseaseManagement";
import AdminDetections from "./pages/AdminDetections";
import Settings from "./pages/Settings";
import DiseaseGuidanceManagement from "./pages/DiseaseGuidanceManagement";

import { LanguageProvider } from "./LanguageContext";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import "./App.css";

// =====================================
// Protected Route
// =====================================

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("access");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// =====================================
// Admin Protected Route
// =====================================

function AdminProtectedRoute({ children }) {
  const token = localStorage.getItem("access");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

// =====================================
// Main App
// =====================================

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>

          {/* =====================================
              Public Routes
          ===================================== */}

          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

<Route
  path="/reset-password/:uidb64/:token"
  element={<ResetPassword />}
/>


          {/* =====================================
              Farmer / Expert Protected Routes
          ===================================== */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/upload"
            element={
              <ProtectedRoute>
                <Upload />
              </ProtectedRoute>
            }
          />

          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/result"
            element={
              <ProtectedRoute>
                <Result />
              </ProtectedRoute>
            }
          />


          {/* =====================================
              Admin Protected Routes
          ===================================== */}

          <Route
            path="/admin-dashboard"
            element={
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin-users"
            element={
              <AdminProtectedRoute>
                <UsersManagement />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin-crops"
            element={
              <AdminProtectedRoute>
                <CropManagement />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin-diseases"
            element={
              <AdminProtectedRoute>
                <DiseaseManagement />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin-detections"
            element={
              <AdminProtectedRoute>
                <AdminDetections />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin-guidance"
            element={
              <AdminProtectedRoute>
                <DiseaseGuidanceManagement />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin-settings"
            element={
              <AdminProtectedRoute>
                <Settings />
              </AdminProtectedRoute>
            }
          />


          {/* =====================================
              Unknown Route
          ===================================== */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
