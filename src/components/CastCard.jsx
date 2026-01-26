export const CasteCard = ({ label, value }) => (
  <div className="rounded-lg p-4 bg-slate-50 border border-slate-200 text-center">
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <p className="text-lg font-semibold text-gray-800">{value}</p>
  </div>
);
