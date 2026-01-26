// import { Outlet, NavLink } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// const AdminLayout = () => {
//   const { logout, user } = useAuth();

//   return (
//     <div className="min-h-screen flex">
//       {/* Sidebar */}
//       <aside className="w-64 bg-gray-800 text-white p-4">
//         <h2 className="text-xl font-bold mb-6">SchoolEasy Admin</h2>

//         <nav className="space-y-2">
//           <NavLink
//             to="/dashboard"
//             className={({ isActive }) =>
//               `block p-2 rounded ${
//                 isActive ? "bg-gray-700" : "hover:bg-gray-700"
//               }`
//             }
//           >
//             Dashboard
//           </NavLink>

//           <NavLink
//             to="/dashboard/admissions"
//             className={({ isActive }) =>
//               `block p-2 rounded ${
//                 isActive ? "bg-gray-700" : "hover:bg-gray-700"
//               }`
//             }
//           >
//             Admissions
//           </NavLink>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <div className="flex-1 bg-gray-100">
//         <header className="bg-white p-4 shadow flex justify-between">
//           <span className="font-medium">{user?.name || "Admin"}</span>
//           <button onClick={logout} className="text-red-600 hover:underline">
//             Logout
//           </button>
//         </header>

//         <main className="p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;

import { Outlet, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  GraduationCap,
  IndianRupee,
  ChevronDown,
  ChevronRight,
  School,
  LogOut,
  HelpCircle,
  User,
} from "lucide-react";
import AcademicYearSelector from "../../components/AcademicYearSelector";
import { getActiveAcademicYear } from "../../services/academicYear.service";

const AdminLayout = () => {
  const { logout, token, user } = useAuth();
  const [activeYear, setActiveYear] = useState(null);
  const [openStudents, setOpenStudents] = useState(false);

  const [openAdmissions, setOpenAdmissions] = useState(false);
  const [openFees, setOpenFees] = useState(false);
  const [openStaff, setOpenStaff] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);

  useEffect(() => {
    getActiveAcademicYear()
      .then((res) => {
        setActiveYear(res);
      })
      .catch(() => {
        setActiveYear(null);
      });
  }, []);

  const DropdownArrow = ({ open }) =>
    open ? (
      <ChevronDown size={16} className="opacity-70" />
    ) : (
      <ChevronRight size={16} className="opacity-70" />
    );

  // console.log("user", token);

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* SIDEBAR */}
      <aside className="w-72 bg-gradient-to-b from-slate-900 to-slate-800 text-slate-100 px-4 py-6">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-10 px-2">
          <School className="text-indigo-400" />
          <h2 className="text-xl font-semibold tracking-wide">Schoolio</h2>
        </div>

        <nav className="space-y-1 text-sm">
          {/* Dashboard */}
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive ? "bg-indigo-600 text-white" : "hover:bg-slate-700/60"
              }`
            }
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
          <NavLink
            to="/dashboard/settings/academic-years"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg ${
                isActive ? "bg-indigo-600 text-white" : "hover:bg-slate-700/60"
              }`
            }
          >
            Academic Years
          </NavLink>

          {/* Students */}
          {/* <button
            onClick={() => setOpenStudents(!openStudents)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-700/60 transition"
          >
            <span className="flex items-center gap-3">
              <Users size={18} />
              Students
            </span>
            <DropdownArrow open={openStudents} />
          </button>

          {openStudents && (
            <div className="ml-6 mt-1 space-y-1 text-slate-300">
              <NavLink className="block px-2 py-1 rounded hover:text-white">
                Upload Students
              </NavLink>
              <NavLink className="block px-2 py-1 rounded hover:text-white">
                Students Info
              </NavLink>
            </div>
          )} */}
          {/* Students */}
          <div>
            <button
              onClick={() => setOpenStudents(!openStudents)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-700/60"
            >
              <span className="flex items-center gap-3">
                <span>🎓</span>
                <span>Students</span>
              </span>
              <span
                className={`transition-transform ${
                  openStudents ? "rotate-90" : ""
                }`}
              >
                ▶
              </span>
            </button>

            {openStudents && (
              <div className="ml-6 mt-2 space-y-1 text-sm">
                <NavLink
                  to="/dashboard/students/add"
                  className={({ isActive }) =>
                    `block px-3 py-1 rounded ${
                      isActive
                        ? "bg-indigo-600 text-white"
                        : "hover:bg-slate-700/50"
                    }`
                  }
                >
                  ➕ Add Student
                </NavLink>

                {/* Placeholder for next step */}

                <NavLink
                  to="/dashboard/students"
                  className={({ isActive }) =>
                    `block px-3 py-1 rounded ${
                      isActive
                        ? "bg-indigo-600 text-white"
                        : "hover:bg-slate-700/50"
                    }`
                  }
                >
                  📋 Students List
                </NavLink>
              </div>
            )}
          </div>

          {/* Admission */}
          <button
            onClick={() => setOpenAdmissions(!openAdmissions)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-700/60 transition"
          >
            <span className="flex items-center gap-3">
              <GraduationCap size={18} />
              Admission
            </span>
            <DropdownArrow open={openAdmissions} />
          </button>

          {openAdmissions && (
            <div className="ml-6 mt-1 space-y-1 text-slate-300">
              <NavLink className="block px-2 py-1 rounded hover:text-white">
                New Admission
              </NavLink>
              <NavLink className="block px-2 py-1 rounded hover:text-white">
                Re-Admission
              </NavLink>
            </div>
          )}

          {/* Fees */}
          <button
            onClick={() => setOpenFees(!openFees)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-700/60 transition"
          >
            <span className="flex items-center gap-3">
              <IndianRupee size={18} />
              Fees
            </span>
            <DropdownArrow open={openFees} />
          </button>

          {/* {openFees && (
            <div className="ml-6 mt-1 space-y-1 text-slate-300">
              <NavLink className="block px-2 py-1 rounded hover:text-white">
                Set Course Fees
              </NavLink>
              <NavLink className="block px-2 py-1 rounded hover:text-white">
                Fees Report
              </NavLink>
            </div>
          )} */}
          {openFees && (
            <div className="ml-6 mt-1 space-y-1 text-slate-300">
              <NavLink
                to="/dashboard/fees/set-course-fees"
                className={({ isActive }) =>
                  `block px-2 py-1 rounded transition ${
                    isActive ? "text-white font-medium" : "hover:text-white"
                  }`
                }
              >
                Set Course Fees
              </NavLink>

              {/* <NavLink
                to="#"
                className="block px-2 py-1 rounded hover:text-white opacity-70 cursor-not-allowed"
              >
                Fees Report
              </NavLink> */}
              <NavLink
                to="/dashboard/fees/fees-report"
                className={({ isActive }) =>
                  `block px-2 py-1 rounded ${
                    isActive ? "text-white font-medium" : "hover:text-white"
                  }`
                }
              >
                Fees Report
              </NavLink>
            </div>
          )}

          {/* Staff */}
          <button
            onClick={() => setOpenStaff(!openStaff)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-700/60 transition"
          >
            <span className="flex items-center gap-3">
              <UserPlus size={18} />
              All Staff
            </span>
            <DropdownArrow open={openStaff} />
          </button>

          {openStaff && (
            <div className="ml-6 mt-1 space-y-1 text-slate-300">
              <NavLink className="block px-2 py-1 rounded hover:text-white">
                Teachers
              </NavLink>
              <NavLink className="block px-2 py-1 rounded hover:text-white">
                Non-teaching Staff
              </NavLink>
            </div>
          )}
        </nav>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <header className="bg-white border-b px-6 py-3 flex justify-between items-center">
          {/* School identity */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-700">
              P
            </div>
            <div>
              <p className="font-semibold text-slate-800">Polladanga Maktab</p>
              <p className="text-xs text-slate-500">School Dashboard</p>
            </div>
          </div>
          {activeYear ? (
            <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700">
              Active Year: {activeYear.name}
            </span>
          ) : (
            <span className="text-xs px-3 py-1 rounded-full bg-red-100 text-red-700">
              No Active Academic Year
            </span>
          )}
          {/* <AcademicYearSelector /> */}

          {/* Profile dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpenProfile(!openProfile)}
              className="flex items-center gap-2 px-3 py-2 border rounded-lg hover:bg-slate-50 transition"
            >
              <User size={16} />
              <span className="text-sm font-medium">
                {user?.role || "ADMIN"}
              </span>
              <ChevronDown size={16} />
            </button>

            {openProfile && (
              <div className="absolute right-0 mt-2 w-64 bg-white border rounded-xl shadow-lg text-sm z-50">
                <div className="px-4 py-3 border-b">
                  <p className="font-medium text-slate-800">
                    {user?.name || "Admin User"}
                  </p>
                  <p className="text-xs text-slate-500">Polladanga Maktab</p>
                  <p className="text-xs text-slate-500">Role: {user?.role}</p>
                </div>

                <button className="w-full flex items-center gap-2 px-4 py-2 hover:bg-slate-50">
                  <User size={16} /> My Profile
                </button>

                <button className="w-full flex items-center gap-2 px-4 py-2 hover:bg-slate-50">
                  <HelpCircle size={16} /> Need Help
                </button>

                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
