import { useEffect, useState } from "react";
import {
  getAcademicYears,
  setActiveAcademicYear,
} from "../services/academicYear.service";

const AcademicYearSelector = () => {
  const [years, setYears] = useState([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    getAcademicYears().then((res) => {
      setYears(res);
      const current = res.find((y) => y.isActive);
      setActive(current?._id);
    });
  }, []);

  const handleChange = async (yearId) => {
    await setActiveAcademicYear(yearId);
    setActive(yearId);
    window.location.reload(); // simple + safe for now
  };

  return (
    <select
      value={active}
      onChange={(e) => handleChange(e.target.value)}
      className="border rounded px-2 py-1 text-sm"
    >
      {years.map((y) => (
        <option key={y._id} value={y._id}>
          {y.name}
        </option>
      ))}
    </select>
  );
};

export default AcademicYearSelector;
