export const StatCard = ({ title, value, highlight }) => (
  <div
    className={`rounded-lg p-4 border ${
      highlight ? "bg-amber-50 border-amber-200" : "bg-gray-50 border-gray-200"
    }`}
  >
    <p className="text-xs text-gray-500 mb-1">{title}</p>
    <p className="text-xl font-semibold text-gray-800">{value}</p>
  </div>
);
