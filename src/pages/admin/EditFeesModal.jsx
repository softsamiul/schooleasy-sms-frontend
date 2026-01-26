import { useState } from "react";
import { updateFees } from "../../services/fees.service";

const feeTypes = [
  "Admission Fee",
  "Re-Admission Fee",
  "Books",
  "Tuition Fee",
  "Diary",
  "Card Fee",
  "Examination Fee",
];

const EditFeesModal = ({ record, onClose, onUpdated }) => {
  const existingMap = {};
  record.fees.forEach((f) => {
    existingMap[f.feeType] = f.amount;
  });

  const [fees, setFees] = useState(
    feeTypes.map((type) => ({
      feeType: type,
      amount: existingMap[type] || "",
    })),
  );

  const handleChange = (index, value) => {
    const updated = [...fees];
    updated[index].amount = value;
    setFees(updated);
  };

  const handleSave = async () => {
    try {
      const payload = {
        fees: fees.filter((f) => f.amount !== ""),
      };

      await updateFees(record.classId._id, payload);
      onUpdated();
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6">
        <h2 className="text-lg font-semibold mb-4">
          Edit Fees – Class {record.className}
        </h2>

        <div className="space-y-3 max-h-[400px] overflow-y-auto">
          {fees.map((fee, i) => (
            <div key={i} className="flex items-center justify-between gap-4">
              <span className="w-48">{fee.feeType}</span>
              <input
                type="number"
                className="p-2 border rounded w-36"
                value={fee.amount}
                onChange={(e) => handleChange(i, e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            Update Fees
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditFeesModal;
