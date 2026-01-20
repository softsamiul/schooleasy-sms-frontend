import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getAdmissions } from "../../services/admission.service";

const AdminAdmissions = () => {
  const { token } = useAuth();
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdmissions(token)
      .then(setAdmissions)
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) {
    return <p>Loading admissions...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Admissions
      </h1>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Student</th>
              <th className="p-3 text-left">Class</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Payment</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {admissions.map((a) => (
              <tr key={a._id} className="border-t">
                <td className="p-3">{a.studentName}</td>

                <td className="p-3">
                  {a.appliedClassId?.className}{" "}
                  {a.appliedClassId?.section}
                </td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-white text-xs ${
                      a.status === "PENDING"
                        ? "bg-yellow-500"
                        : a.status === "APPROVED"
                        ? "bg-green-600"
                        : "bg-red-600"
                    }`}
                  >
                    {a.status}
                  </span>
                </td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      a.paymentStatus === "PAID"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {a.paymentStatus}
                  </span>
                </td>

                <td className="p-3">
                  <button className="text-blue-600 mr-3">
                    View
                  </button>
                  <button className="text-green-600">
                    Approve
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {admissions.length === 0 && (
          <p className="p-4 text-center text-gray-500">
            No admissions found
          </p>
        )}
      </div>
    </div>
  );
};

export default AdminAdmissions;
