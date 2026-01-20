import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdmissionPage from "./pages/AdmissionPage";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminAdmissions from "./pages/admin/AdminAdmissions";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<div>Home</div>} />
        <Route
          path="/admission/:schoolCode"
          element={<AdmissionPage />}
        />
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* Protected admin routes */}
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
          <Route path="admissions" element={<AdminAdmissions />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
