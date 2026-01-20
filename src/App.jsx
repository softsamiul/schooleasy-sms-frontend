import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdmissionPage from "./pages/AdmissionPage";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminAdmissions from "./pages/admin/AdminAdmissions";
import Home from "./components/Home/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AdminLogin />} />
        <Route
          path="/admission/:schoolCode"
          element={<AdmissionPage />}
        />

        {/* 🔒 PROTECTED ADMIN ROUTES */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />
          <Route
            path="admissions"
            element={<AdminAdmissions />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
