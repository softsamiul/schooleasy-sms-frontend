import { useEffect, useState } from "react";
import { getPublicClasses } from "../../services/class.service";
import {
  getFeesByClass,
  createFees,
  updateFees,
} from "../../services/fees.service";
import { getActiveAcademicYear } from "../../services/academicYear.service";

const feeTypes = [
  "Admission Fee",
  "Re-Admission Fee",
  "Books",
  "Tuition Fee",
  "Diary",
  "Card Fee",
  "Examination Fee",
];

const SetCourseFees = () => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [fees, setFees] = useState(
    feeTypes.map((type) => ({ feeType: type, amount: "" })),
  );
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeYear, setActiveYear] = useState(null);

  useEffect(() => {
    getActiveAcademicYear().then(setActiveYear);
  }, []);
  // Load classes (admin classes – reuse existing endpoint if you want later)
  useEffect(() => {
    getPublicClasses("ABC123") // temp schoolCode, replace later
      .then(setClasses);
  }, []);

  // Load fees when class changes
  useEffect(() => {
    if (!selectedClass) return;

    setLoading(true);
    // getFeesByClass(selectedClass)
    //   .then((res) => {
    //     if (res && res.fees) {

    //       setFees([...res.fees]);
    //       setIsEdit(true);
    //     } else {
    //       setFees(feeTypes.map((type) => ({ feeType: type, amount: "" })));
    //       setIsEdit(false);
    //     }
    //   })
    //   .finally(() => setLoading(false));
    getFeesByClass(selectedClass)
      .then((res) => {
        if (res && res.fees) {
          // Create a map of existing fees
          const existingFeesMap = {};
          res.fees.forEach((f) => {
            existingFeesMap[f.feeType] = f.amount;
          });

          // Build full fee list (ALL fee types)
          const mergedFees = feeTypes.map((type) => ({
            feeType: type,
            amount: existingFeesMap[type] || "",
          }));

          setFees(mergedFees);
          setIsEdit(true);
        } else {
          // No fees exist yet
          setFees(
            feeTypes.map((type) => ({
              feeType: type,
              amount: "",
            })),
          );
          setIsEdit(false);
        }
      })
      .finally(() => setLoading(false));
  }, [selectedClass]);

  const handleAmountChange = (index, value) => {
    const updated = [...fees];
    updated[index].amount = value;
    setFees(updated);
  };

  const handleSubmit = async () => {
    if (!selectedClass) {
      alert("Please select a class");
      return;
    }

    const payload = {
      classId: selectedClass,
      fees: fees.filter((f) => f.amount !== ""),
    };

    try {
      if (isEdit) {
        await updateFees(selectedClass, payload);
        alert("Fees updated successfully");
      } else {
        await createFees(payload);
        alert("Fees added successfully");
        setIsEdit(true);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-3xl">
      <h1 className="text-xl font-semibold mb-6">Set Course Fees</h1>

      {/* Class selection */}
      <select
        className="mb-6 p-2 border rounded w-72"
        value={selectedClass}
        onChange={(e) => setSelectedClass(e.target.value)}
      >
        <option value="">Select Class</option>
        {classes.map((cls) => (
          <option key={cls._id} value={cls._id}>
            {cls.className}
          </option>
        ))}
      </select>

      {loading ? (
        <p>Loading fees...</p>
      ) : (
        <div className="space-y-4">
          {fees.map((fee, i) => (
            <div key={i} className="flex items-center justify-between gap-4">
              <span className="w-56">{fee.feeType}</span>
              <input
                type="number"
                placeholder="Amount"
                className="p-2 border rounded w-40"
                value={fee.amount}
                onChange={(e) => handleAmountChange(i, e.target.value)}
              />
            </div>
          ))}
        </div>
      )}

      {/* <button
        onClick={handleSubmit}
        className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
      >
        {isEdit ? "Update Fees" : "Save Fees"}
      </button> */}
      <button
        onClick={handleSubmit}
        disabled={!activeYear}
        className={`mt-6 px-6 py-2 rounded ${
          activeYear
            ? "bg-indigo-600 text-white hover:bg-indigo-700"
            : "bg-gray-300 cursor-not-allowed"
        }`}
      >
        {isEdit ? "Update Fees" : "Save Fees"}
      </button>
    </div>
  );
};

export default SetCourseFees;
