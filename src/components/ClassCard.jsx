// export const ClassCard = ({ label, value }) => (
//   <div className="rounded-lg p-4 bg-indigo-50 border border-indigo-100 text-center">
//     <p className="text-xs text-indigo-600 mb-1">{label}</p>
//     <p className="text-xl font-semibold text-indigo-800">{value}</p>
//   </div>
// );

export const ClassCard = ({ label, value, classId, onClick, active }) => (
  <button
    onClick={onClick}
    className={`rounded-lg p-4 border text-center transition ${
      active
        ? "bg-indigo-600 text-white border-indigo-600"
        : "bg-indigo-50 border-indigo-100 hover:bg-indigo-100"
    }`}
  >
    <p
      className={`text-xs mb-1 ${active ? "text-indigo-100" : "text-indigo-600"}`}
    >
      {label}
    </p>
    <p className="text-xl font-semibold">{value}</p>
  </button>
);
