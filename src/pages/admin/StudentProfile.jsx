import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getStudentById } from "../../services/student.service";
import avatarPlaceholder from "../../assets/avatar-placeholder.png";

const StudentProfile = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudentById(id)
      .then(setStudent)
      .catch(() => alert("Failed to load student"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!student) return <p>Student not found</p>;

  return (
    <div className="max-w-5xl bg-white p-6 rounded-xl shadow space-y-8">
      <h1 className="text-xl font-semibold">Student Profile</h1>
      <div className="flex items-center gap-6 mb-6">
        <img
          src={student.student.photo || avatarPlaceholder}
          alt="Student"
          className="w-24 h-24 rounded-full border object-cover"
        />
        {!student.student.photo && (
          <span className="text-xs text-gray-400">No photo uploaded</span>
        )}

        <div>
          <h1 className="text-xl font-semibold">{student.student.name}</h1>

          <p className="text-gray-500 text-sm">
            Class {student.classId?.className} • Section {student.section} •
            Roll {student.rollNumber}
          </p>
        </div>
      </div>

      {/* Academic Info */}
      <Section title="Academic Information">
        <Item label="Class" value={student.classId?.className} />
        <Item label="Section" value={student.section} />
        <Item label="Roll No" value={student.rollNumber} />
        <Item label="Status" value={student.status} />
      </Section>

      {/* Student Info */}
      <Section title="Student Details">
        {/* <Item label="Name" value={student.student.name} /> */}
        <Item label="Gender" value={student.student.gender} />
        <Item label="Date of Birth" value={student.student.dob} />
        <Item label="Blood Group" value={student.student.bloodGroup} />
        <Item label="Religion" value={student.student.religion} />
        <Item label="Caste" value={student.student.caste} />
      </Section>

      {/* Parents */}
      <Section title="Parent / Guardian Details">
        <Item label="Father's Name" value={student.parents?.fatherName} />
        <Item label="Mother's Name" value={student.parents?.motherName} />
        <Item label="Guardian Name" value={student.parents?.guardianName} />
      </Section>

      {/* Contact */}
      <Section title="Contact Details">
        <Item label="Address" value={student.contact?.address} />
        <Item
          label="Emergency Contact"
          value={student.contact?.emergencyContact}
        />
        <Item label="WhatsApp" value={student.contact?.whatsapp} />
        <Item label="Email" value={student.contact?.email} />
      </Section>
    </div>
  );
};

/* Small reusable components */

const Section = ({ title, children }) => (
  <div>
    <h2 className="font-semibold mb-3 border-b pb-1">{title}</h2>
    <div className="grid grid-cols-2 gap-4 text-sm">{children}</div>
  </div>
);

const Item = ({ label, value }) => (
  <div>
    <p className="text-gray-500">{label}</p>
    <p className="font-medium">{value || "-"}</p>
  </div>
);

export default StudentProfile;
