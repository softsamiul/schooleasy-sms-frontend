import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdmissionPage from "./pages/AdmissionPage";
import Login from "./pages/Login";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminAdmissions from "./pages/admin/AdminAdmissions";
import Home from "./components/Home/Home";
import SetCourseFees from "./pages/admin/SetCourseFees";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ✅ PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admission/:schoolCode" element={<AdmissionPage />} />

        {/* 🔒 PROTECTED ADMIN ROUTES */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          {/* default page: /dashboard */}
          <Route index element={<AdminDashboard />} />

          {/* /dashboard/admissions */}
          <Route path="admissions" element={<AdminAdmissions />} />
          <Route path="fees/set-course-fees" element={<SetCourseFees />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
