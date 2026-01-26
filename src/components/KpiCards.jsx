import { useCountUp } from "../hooks/useCountUp";

export const ProgressKpi = ({ title, value, total, color }) => {
  const count = useCountUp(value);
  const percent = total ? (value / total) * 100 : 0;

  return (
    <div className="bg-white rounded-xl border p-4 shadow-sm">
      <p className="text-xs text-gray-500 mb-2">{title}</p>

      <p className="text-xl font-semibold text-gray-800 mb-2">{count}</p>

      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-2 rounded-full ${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export const KpiCard = ({ title, value }) => {
  const count = useCountUp(value);

  return (
    <div className="bg-white rounded-xl border p-4 shadow-sm">
      <p className="text-xs text-gray-500 mb-1">{title}</p>
      <p className="text-3xl font-semibold text-gray-800">{count}</p>
    </div>
  );
};

export const DonutKpi = ({ title, value, total, color }) => {
  const count = useCountUp(value);
  const percent = total ? (value / total) * 100 : 0;

  return (
    <div className="bg-white rounded-xl border p-4 shadow-sm flex items-center gap-4">
      <div className="relative w-12 h-12">
        <svg viewBox="0 0 36 36" className="w-full h-full">
          <path
            className="text-gray-200"
            strokeWidth="3"
            stroke="currentColor"
            fill="none"
            d="M18 2 a16 16 0 1 1 0 32 a16 16 0 1 1 0 -32"
          />
          <path
            strokeWidth="3"
            strokeLinecap="round"
            stroke="currentColor"
            fill="none"
            className={color}
            strokeDasharray={`${percent}, 100`}
            d="M18 2 a16 16 0 1 1 0 32 a16 16 0 1 1 0 -32"
          />
        </svg>

        <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
          {Math.round(percent)}%
        </span>
      </div>

      <div>
        <p className="text-xs text-gray-500">{title}</p>
        <p className="text-lg font-semibold text-gray-800">{count}</p>
      </div>
    </div>
  );
};

export const AlertKpi = ({ title, value, total }) => {
  const count = useCountUp(value);
  const percent = total ? (value / total) * 100 : 0;

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
      <p className="text-xs text-amber-700 mb-1">{title}</p>
      <p className="text-xl font-semibold text-amber-800 mb-2">{count}</p>

      <div className="w-full h-2 bg-amber-200 rounded-full overflow-hidden">
        <div
          className="h-2 bg-amber-500 rounded-full"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export const CasteKpi = ({ label, value = 0, total = 0, color }) => {
  const count = useCountUp(value);
  const percent = total ? (value / total) * 100 : 0;

  return (
    <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-semibold text-gray-800">{count}</span>
      </div>

      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-2 rounded-full ${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};
