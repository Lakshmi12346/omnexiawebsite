import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import ResourcePage from "./pages/ResourcePage";
import AdminCertificate from "./pages/AdminCertificate";
import Certificate from "./pages/Certificate";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Login */}
          <Route path="/login" element={<Login />} />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* USER */}
        <Route path="/certificate" element={<Certificate />} />

        {/* ADMIN */}
        

          {/* ✅ MODEL ROUTE (FIXED) */}
          <Route
            path="/models/:model"
            element={
              <ProtectedRoute>
                <ResourcePage />
              </ProtectedRoute>
            }
          />
          <Route path="/admin/certificate" element={<AdminCertificateList />} />
          <Route path="/admin/certificate/upload" element={<AdminCertificateUpload />} />


          {/* Root redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
