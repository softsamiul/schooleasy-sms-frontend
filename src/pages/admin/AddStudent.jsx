import { useEffect, useState } from "react";
import { getPublicClasses } from "../../services/class.service";
import { createStudent } from "../../services/student.service";

const AddStudent = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    classId: "",
    section: "",
    rollNumber: "",
    formNo: "",
    admissionNo: "",

    student: {
      name: "",
      dob: "",
      gender: "",
      bloodGroup: "",
      nationality: "",
      religion: "",
      caste: "",
    },

    parents: {
      fatherName: "",
      fatherOccupation: "",
      motherName: "",
      motherOccupation: "",
      guardianName: "",
      isOrphan: false,
      totalChildren: "",
    },

    contact: {
      address: "",
      emergencyContact: "",
      whatsapp: "",
      email: "",
      fatherPhone: "",
      motherPhone: "",
    },

    declarationAccepted: false,
  });

  useEffect(() => {
    getPublicClasses("ABC123").then(setClasses);
  }, []);

  const updateField = (path, value) => {
    setForm((prev) => {
      const updated = { ...prev };
      const keys = path.split(".");
      let obj = updated;
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.declarationAccepted) {
      alert("Please accept the declaration");
      return;
    }

    try {
      setLoading(true);
      await createStudent(form);
      alert("Student admitted successfully");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl bg-white p-6 rounded-xl shadow">
      <h1 className="text-xl font-semibold mb-6">Student Admission Form</h1>

      <form onSubmit={handleSubmit} className="space-y-8 text-sm">
        {/* A. Academic Info */}
        <section>
          <h2 className="font-semibold mb-3 border-b pb-1">
            Academic / Office Details
          </h2>

          <div className="grid grid-cols-3 gap-4">
            <select
              className="border p-2 rounded"
              required
              onChange={(e) => updateField("classId", e.target.value)}
            >
              <option value="">Select Class</option>
              {classes.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.className}
                </option>
              ))}
            </select>

            <input
              placeholder="Section"
              className="border p-2 rounded"
              required
              onChange={(e) => updateField("section", e.target.value)}
            />

            <input
              placeholder="Roll Number"
              className="border p-2 rounded"
              required
              onChange={(e) => updateField("rollNumber", e.target.value)}
            />

            <input
              placeholder="Form No (optional)"
              className="border p-2 rounded"
              onChange={(e) => updateField("formNo", e.target.value)}
            />

            <input
              placeholder="Admission No (optional)"
              className="border p-2 rounded"
              onChange={(e) => updateField("admissionNo", e.target.value)}
            />
          </div>
        </section>

        {/* B. Student Details */}
        <section>
          <h2 className="font-semibold mb-3 border-b pb-1">Student Details</h2>

          <div className="grid grid-cols-3 gap-4">
            <input
              placeholder="Student Name"
              className="border p-2 rounded col-span-2"
              required
              onChange={(e) => updateField("student.name", e.target.value)}
            />

            <select
              className="border p-2 rounded"
              required
              onChange={(e) => updateField("student.gender", e.target.value)}
            >
              <option value="">Gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>

            <input
              type="date"
              className="border p-2 rounded"
              onChange={(e) => updateField("student.dob", e.target.value)}
            />

            <input
              placeholder="Blood Group"
              className="border p-2 rounded"
              onChange={(e) =>
                updateField("student.bloodGroup", e.target.value)
              }
            />

            <input
              placeholder="Religion"
              className="border p-2 rounded"
              onChange={(e) => updateField("student.religion", e.target.value)}
            />

            <input
              placeholder="Caste"
              className="border p-2 rounded"
              onChange={(e) => updateField("student.caste", e.target.value)}
            />
          </div>
        </section>

        {/* C. Parents */}
        <section>
          <h2 className="font-semibold mb-3 border-b pb-1">
            Parent / Guardian Details
          </h2>

          <div className="grid grid-cols-3 gap-4">
            <input
              placeholder="Father's Name"
              className="border p-2 rounded"
              onChange={(e) =>
                updateField("parents.fatherName", e.target.value)
              }
            />
            <input
              placeholder="Father's Occupation"
              className="border p-2 rounded"
              onChange={(e) =>
                updateField("parents.fatherOccupation", e.target.value)
              }
            />
            <input
              placeholder="Mother's Name"
              className="border p-2 rounded"
              onChange={(e) =>
                updateField("parents.motherName", e.target.value)
              }
            />
          </div>
        </section>

        {/* D. Contact */}
        <section>
          <h2 className="font-semibold mb-3 border-b pb-1">Contact Details</h2>

          <div className="grid grid-cols-2 gap-4">
            <textarea
              placeholder="Address"
              className="border p-2 rounded"
              required
              onChange={(e) => updateField("contact.address", e.target.value)}
            />

            <input
              placeholder="Emergency Contact No"
              className="border p-2 rounded"
              required
              onChange={(e) =>
                updateField("contact.emergencyContact", e.target.value)
              }
            />
          </div>
        </section>

        {/* Declaration */}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            onChange={(e) =>
              updateField("declarationAccepted", e.target.checked)
            }
          />
          I hereby declare that the above information is true.
        </label>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
        >
          {loading ? "Saving..." : "Submit Admission"}
        </button>
      </form>
    </div>
  );
};

export default AddStudent;
