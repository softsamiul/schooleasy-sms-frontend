import { useState } from "react";
import { applyAdmission } from "../../services/admission.service";
import FormInput from "./FormInput";
import { useEffect } from "react";
import { getPublicClasses } from "../../services/class.service";


const AdmissionForm = ({ schoolCode }) => {
  const [form, setForm] = useState({
    studentName: "",
    parentName: "",
    mobile: "",
    dob: "",
    gender: "",
    appliedClassId: ""
  });
  const [classes, setClasses] = useState([]);


  const [loading, setLoading] = useState(false);
  const [successId, setSuccessId] = useState(null);
  const [error, setError] = useState(null);
useEffect(() => {
  console.log("schoolCode effect", schoolCode)
  getPublicClasses(schoolCode)
    .then(setClasses)
    .catch(() => setError("Unable to load classes"));
}, [schoolCode]);

console.log("classes", classes)



  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await applyAdmission(schoolCode, form);
      setSuccessId(res.admissionId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Success Screen
  if (successId) {
    return (
      <div className="bg-white p-6 rounded shadow max-w-md w-full text-center">
        <h2 className="text-2xl font-bold text-green-600">
          Application Submitted 🎉
        </h2>
        <p className="mt-2 text-gray-600">
          Your Application ID
        </p>
        <p className="mt-2 font-mono text-lg">
          {successId}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow max-w-md w-full"
    >
      <h2 className="text-xl font-bold mb-4 text-center">
        School Admission Form
      </h2>

      <FormInput
        label="Student Name"
        name="studentName"
        value={form.studentName}
        onChange={handleChange}
        required
      />

      <FormInput
        label="Parent Name"
        name="parentName"
        value={form.parentName}
        onChange={handleChange}
        required
      />

      <FormInput
        label="Mobile Number"
        name="mobile"
        value={form.mobile}
        onChange={handleChange}
        required
      />

      <FormInput
        label="Date of Birth"
        type="date"
        name="dob"
        value={form.dob}
        onChange={handleChange}
        required
      />

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">
          Gender
        </label>
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      {/* <FormInput
        label="Applying For Class (temporary)"
        name="appliedClassId"
        value={form.appliedClassId}
        onChange={handleChange}
        required
      /> */}
      <div className="mb-4">
  <label className="block text-sm font-medium mb-1">
    Applying For Class
  </label>

  <select
    name="appliedClassId"
    value={form.appliedClassId}
    onChange={handleChange}
    className="w-full p-2 border rounded"
    required
  >
    <option value="">Select Class</option>
    {classes.map((cls) => (
      <option key={cls._id} value={cls._id}>
        {cls.className} - {cls.section}
      </option>
    ))}
  </select>
</div>



      {error && (
        <p className="text-red-600 text-sm mb-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
};

export default AdmissionForm;
