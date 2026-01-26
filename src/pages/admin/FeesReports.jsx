import { useEffect, useState } from "react";
import { getAllFees } from "../../services/fees.service";
import EditFeesModal from "./EditFeesModal";

const FeesReport = () => {
  const [feesData, setFeesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const loadFees = async () => {
    setLoading(true);
    try {
      const res = await getAllFees();
      setFeesData(res);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFees();
  }, []);

  const calculateTotal = (fees) =>
    fees.reduce((sum, f) => sum + Number(f.amount || 0), 0);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h1 className="text-xl font-semibold mb-4">Fees Report</h1>

      {loading ? (
        <p>Loading fees...</p>
      ) : (
        <table className="w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Class</th>
              <th className="p-3 text-left">Total Fees</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {feesData.map((row) => (
              <tr key={row._id} className="border-t hover:bg-gray-50">
                <td className="p-3 font-medium">
                  {row.classId.className}
                  {row.classId.section ? ` - ${row.classId.section}` : ""}
                </td>
                <td className="p-3">₹ {calculateTotal(row.fees)}</td>
                <td className="p-3">
                  <button
                    onClick={() => setSelectedRecord(row)}
                    className="text-indigo-600 hover:underline"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}

            {feesData.length === 0 && (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-500">
                  No fees records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* Edit modal */}
      {selectedRecord && (
        <EditFeesModal
          record={selectedRecord}
          onClose={() => setSelectedRecord(null)}
          onUpdated={loadFees}
        />
      )}
    </div>
  );
};

export default FeesReport;
