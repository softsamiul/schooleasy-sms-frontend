import { Outlet, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AdminLayout = () => {
  const { logout, user } = useAuth();

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-4">
        <h2 className="text-xl font-bold mb-6">SchoolEasy Admin</h2>

        <nav className="space-y-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `block p-2 rounded ${
                isActive ? "bg-gray-700" : "hover:bg-gray-700"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/dashboard/admissions"
            className={({ isActive }) =>
              `block p-2 rounded ${
                isActive ? "bg-gray-700" : "hover:bg-gray-700"
              }`
            }
          >
            Admissions
          </NavLink>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 bg-gray-100">
        <header className="bg-white p-4 shadow flex justify-between">
          <span className="font-medium">{user?.name || "Admin"}</span>
          <button onClick={logout} className="text-red-600 hover:underline">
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
