import { useEffect, useState } from "react";
import { getStudents } from "../../services/student.service";
import { getPublicClasses } from "../../services/class.service";
import { NavLink } from "react-router-dom";
import { StatCard } from "../../components/StatCard";
import { CasteCard } from "../../components/CastCard";
import { getStudentStats } from "../../services/student.service";
import { PremiumVerticalBar } from "../../components/ClassProgressBar";
import {
  AlertKpi,
  CasteKpi,
  DonutKpi,
  KpiCard,
  ProgressKpi,
} from "../../components/KpiCards";

const StudentsDashboard = () => {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    classId: "",
    section: "",
  });
  useEffect(() => {
    getPublicClasses().then(setClasses);
    fetchStudents();

    getStudentStats()
      .then(setStats)
      .catch(() => setStats(null));
  }, []);

  useEffect(() => {
    getPublicClasses("ABC123").then(setClasses);
    fetchStudents();
  }, []);

  const fetchStudents = async (params = {}) => {
    try {
      setLoading(true);
      const res = await getStudents(params);
      setStudents(res);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    const query = {};
    if (filters.search) query.name = filters.search;
    if (filters.classId) query.classId = filters.classId;
    if (filters.section) query.section = filters.section;

    fetchStudents(query);
  };

  const resetFilters = () => {
    setFilters({ search: "", classId: "", section: "" });
    fetchStudents();
  };
  const handleClassCardClick = (classId) => {
    const updatedFilters = {
      ...filters,
      classId,
      section: "", // reset section
    };

    setFilters(updatedFilters);

    fetchStudents({
      classId,
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      {/* Student Management Summary */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Student Management
          </h2>
          <p className="text-sm text-gray-500">Academic Year – 2026–2027</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <KpiCard title="Total Students" value={stats?.total} />

          <ProgressKpi
            title="Active"
            value={stats?.active}
            total={stats?.total}
            color="bg-emerald-500"
          />

          <ProgressKpi
            title="Inactive"
            value={stats?.inactive}
            total={stats?.total}
            color="bg-rose-400"
          />

          <DonutKpi
            title="Boys"
            value={stats?.boys}
            total={stats?.total}
            color="text-sky-500"
          />

          <DonutKpi
            title="Girls"
            value={stats?.girls}
            total={stats?.total}
            color="text-pink-500"
          />

          <AlertKpi
            title="No Photo"
            value={stats?.noPhoto}
            total={stats?.total}
          />
        </div>

        {/* Stats Grid */}
        {/* <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <StatCard title="Total Students" value={stats?.total || 0} />

          <StatCard title="Active Students" value={stats?.active || 0} />

          <StatCard title="Inactive Students" value={stats?.inactive || 0} />

          <StatCard title="Boys" value={stats?.boys || 0} />

          <StatCard title="Girls" value={stats?.girls || 0} />

          <StatCard title="No Photo" value={stats?.noPhoto || 0} highlight />
        </div> */}

        {/* Caste Distribution */}
        <div>
          <h3 className="text-sm font-semibold text-gray-600 mb-3 mt-8">
            Caste Distribution
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <CasteCard label="General" value={stats?.caste?.GENERAL || 0} />
            <CasteCard label="SC" value={stats?.caste?.SC || 0} />
            <CasteCard label="ST" value={stats?.caste?.ST || 0} />
            <CasteCard label="OBC-A" value={stats?.caste?.["OBC-A"] || 0} />
            <CasteCard label="OBC-B" value={stats?.caste?.["OBC-B"] || 0} />
            <CasteCard label="Others" value={stats?.caste?.OTHERS || 0} />
          </div>

          {/* Caste Distribution */}
          {/* <div className="mt-8 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="mb-4">
              <h3 className="text-base font-semibold text-gray-800">
                Caste Distribution
              </h3>
              <p className="text-xs text-gray-500">
                Student composition by caste (current academic year)
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <CasteKpi
                label="General"
                value={stats?.caste?.GENERAL}
                total={stats?.total}
                color="bg-indigo-500"
              />
              <CasteKpi
                label="SC"
                value={stats?.caste.SC}
                total={stats?.total}
                color="bg-emerald-500"
              />
              <CasteKpi
                label="ST"
                value={stats?.caste.ST}
                total={stats?.total}
                color="bg-sky-500"
              />
              <CasteKpi
                label="OBC-A"
                value={stats?.caste["OBC-A"]}
                total={stats?.total}
                color="bg-amber-500"
              />
              <CasteKpi
                label="OBC-B"
                value={stats?.caste["OBC-B"]}
                total={stats?.total}
                color="bg-violet-500"
              />
              <CasteKpi
                label="Others"
                value={stats?.caste.OTHERS}
                total={stats?.total}
                color="bg-gray-500"
              />
            </div>
          </div> */}

          {/* Class-wise Strength */}
          <div className="mt-8">
            {/* Class-wise Student Strength */}
            <div className="mt-8 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="mb-6">
                <h3 className="text-base font-semibold text-gray-800">
                  Class-wise Student Strength
                </h3>
                <p className="text-xs text-gray-500">
                  Distribution across classes (current academic year)
                </p>
              </div>

              <div className="flex items-end justify-between gap-6 h-72 px-2">
                {stats?.classSummary?.map((cls, index) => (
                  <PremiumVerticalBar
                    key={cls.classId}
                    label={cls.className}
                    value={cls.count}
                    max={Math.max(...stats.classSummary.map((c) => c.count))}
                    active={filters.classId === cls.classId}
                    onClick={() => handleClassCardClick(cls.classId)}
                    colorIndex={index}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <h1 className="text-xl font-semibold mb-4">Students</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name or roll"
          className="border p-2 rounded w-60"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <select
          className="border p-2 rounded"
          value={filters.classId}
          onChange={(e) => setFilters({ ...filters, classId: e.target.value })}
        >
          <option value="">All Classes</option>
          {classes.map((c) => (
            <option key={c._id} value={c._id}>
              {c.className}
            </option>
          ))}
        </select>

        <select
          className="border p-2 rounded"
          value={filters.section}
          onChange={(e) => setFilters({ ...filters, section: e.target.value })}
        >
          <option value="">All Sections</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>

        <button
          onClick={handleFilter}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Apply
        </button>

        <button
          onClick={resetFilters}
          className="border px-4 py-2 rounded hover:bg-gray-50"
        >
          Reset
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <p>Loading students...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Roll</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Class</th>
                <th className="p-3 text-left">Section</th>
                <th className="p-3 text-left">Phone</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s._id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{s.rollNumber}</td>
                  <td className="p-3 font-medium">{s.student?.name}</td>
                  <td className="p-3">{s.classId?.className}</td>
                  <td className="p-3">{s.section}</td>
                  <td className="p-3">{s.contact?.emergencyContact}</td>
                  <td className="p-3">
                    <NavLink
                      to={`/dashboard/students/${s._id}`}
                      className="text-indigo-600 hover:underline"
                    >
                      View
                    </NavLink>
                  </td>

                  <td className="p-3">
                    <span className="text-green-600">{s.status}</span>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-gray-500">
                    No students found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentsDashboard;
