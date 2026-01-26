const BAR_COLORS = [
  "bg-indigo-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-sky-500",
  "bg-violet-500",
  "bg-teal-500",
  "bg-orange-500",
];

// export const VerticalBar = ({
//   label,
//   value,
//   max,
//   active,
//   onClick,
//   colorIndex,
// }) => {
//   const heightPercent = max ? (value / max) * 100 : 0;
//   const color = BAR_COLORS[colorIndex % BAR_COLORS.length];

//   return (
//     <button
//       onClick={onClick}
//       className="flex flex-col items-center gap-2 focus:outline-none"
//     >
//       {/* Value */}
//       <span className="text-xs font-semibold text-gray-700">{value}</span>

//       {/* Bar */}
//       <div className="w-10 h-48 bg-gray-200 rounded-lg flex items-end overflow-hidden">
//         <div
//           className={`w-full rounded-lg transition-all duration-300 ${
//             active ? "ring-2 ring-indigo-600" : ""
//           } ${color}`}
//           style={{ height: `${heightPercent}%` }}
//         />
//       </div>

//       {/* Label */}
//       <span
//         className={`text-xs font-medium ${
//           active ? "text-indigo-600" : "text-gray-600"
//         }`}
//       >
//         {label}
//       </span>
//     </button>
//   );
// };

const BAR_THEMES = [
  "from-indigo-500 to-indigo-600",
  "from-emerald-500 to-emerald-600",
  "from-sky-500 to-sky-600",
  "from-amber-500 to-amber-600",
  "from-rose-500 to-rose-600",
  "from-violet-500 to-violet-600",
  "from-teal-500 to-teal-600",
  "from-orange-500 to-orange-600",
];
export const PremiumVerticalBar = ({
  label,
  value,
  max,
  active,
  onClick,
  colorIndex,
}) => {
  const heightPercent = max ? (value / max) * 100 : 0;
  const gradient = BAR_THEMES[colorIndex % BAR_THEMES.length];

  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-center gap-3 focus:outline-none"
    >
      {/* Floating value */}
      <span
        className={`text-xs font-semibold transition ${
          active ? "text-indigo-600" : "text-gray-500 group-hover:text-gray-700"
        }`}
      >
        {value}
      </span>

      {/* Bar wrapper */}
      <div className="relative w-12 h-56 bg-gray-100 rounded-2xl overflow-hidden">
        {/* Bar */}
        <div
          className={`
            absolute bottom-0 left-0 w-full rounded-2xl
            bg-gradient-to-t ${gradient}
            transition-all duration-500 ease-out
            ${active ? "shadow-lg scale-105" : "group-hover:scale-105"}
          `}
          style={{ height: `${heightPercent}%` }}
        />

        {/* Glow for active */}
        {active && (
          <div className="absolute inset-0 rounded-2xl ring-2 ring-indigo-400/50" />
        )}
      </div>

      {/* Label */}
      <span
        className={`text-xs font-medium transition ${
          active ? "text-indigo-600" : "text-gray-600 group-hover:text-gray-800"
        }`}
      >
        Class {label}
      </span>
    </button>
  );
};
