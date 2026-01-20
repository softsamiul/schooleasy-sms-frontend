import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AdminLayout = () => {
  const { logout, user } = useAuth();

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-4">
        <h2 className="text-xl font-bold mb-6">
          SchoolEasy Admin
        </h2>

        <nav className="space-y-2">
          <a
            href="/admin/dashboard"
            className="block hover:bg-gray-700 p-2 rounded"
          >
            Dashboard
          </a>
          <a
            href="/admin/admissions"
            className="block hover:bg-gray-700 p-2 rounded"
          >
            Admissions
          </a>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 bg-gray-100">
        <header className="bg-white p-4 shadow flex justify-between">
          <span className="font-medium">
            {user?.name || "Admin"}
          </span>
          <button
            onClick={logout}
            className="text-red-600"
          >
            Logout
          </button>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
