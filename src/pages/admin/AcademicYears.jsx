import { useEffect, useState } from "react";
import {
  getAcademicYears,
  createAcademicYear,
  setActiveAcademicYear,
} from "../../services/academicYear.service";

const AcademicYears = () => {
  const [years, setYears] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    startDate: "",
    endDate: "",
  });

  const loadYears = async () => {
    setLoading(true);
    try {
      const res = await getAcademicYears();
      setYears(res);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadYears();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!form.name || !form.startDate || !form.endDate) {
      alert("All fields are required");
      return;
    }

    try {
      await createAcademicYear(form);
      setForm({ name: "", startDate: "", endDate: "" });
      loadYears();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleActivate = async (yearId) => {
    try {
      await setActiveAcademicYear(yearId);
      loadYears();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8">
      {/* Create Academic Year */}
      <div className="bg-white p-6 rounded-xl shadow max-w-xl">
        <h2 className="text-lg font-semibold mb-4">Create Academic Year</h2>

        <form onSubmit={handleCreate} className="space-y-4">
          <input
            type="text"
            placeholder="Academic Year Name (e.g. 2024-2025)"
            className="w-full p-2 border rounded"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <div className="flex gap-4">
            <input
              type="date"
              className="w-full p-2 border rounded"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            />
            <input
              type="date"
              className="w-full p-2 border rounded"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Create Year
          </button>
        </form>
      </div>

      {/* Academic Years List */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Academic Years</h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full text-sm border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Duration</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {years.map((year) => (
                <tr key={year._id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-medium">{year.name}</td>
                  <td className="p-3">
                    {new Date(year.startDate).toLocaleDateString()}
                    {" → "}
                    {new Date(year.endDate).toLocaleDateString()}
                  </td>
                  <td className="p-3">
                    {year.isActive ? (
                      <span className="text-green-600 font-medium">Active</span>
                    ) : (
                      <span className="text-gray-500">Inactive</span>
                    )}
                  </td>
                  <td className="p-3">
                    {!year.isActive && (
                      <button
                        onClick={() => handleActivate(year._id)}
                        className="text-indigo-600 hover:underline"
                      >
                        Activate
                      </button>
                    )}
                  </td>
                </tr>
              ))}

              {years.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-4 text-center text-gray-500">
                    No academic years found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AcademicYears;
