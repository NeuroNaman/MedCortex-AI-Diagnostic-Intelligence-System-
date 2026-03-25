


// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import { useState } from "react";

// const COLORS = [
//   "#a855f7",
//   "#9333ea",
//   "#7c3aed",
//   "#6366f1",
//   "#8b5cf6",
//   "#c084fc",
// ];

// export default function RiskDonutChart({ chartData }) {
//   const [activeIndex, setActiveIndex] = useState(null);

//   const handleEnter = (_, index) => {
//     setActiveIndex(index);
//   };

//   const CustomTooltip = ({ active, payload }) => {
//     if (active && payload && payload.length) {
//       return (
//         <div className="bg-white text-black px-4 py-2 rounded-xl shadow-xl text-sm">
//           <div className="font-semibold">
//             {payload[0].name}
//           </div>
//           <div>{payload[0].value}% contribution</div>
//         </div>
//       );
//     }
//     return null;
//   };

//   return (
//     <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">

//       <h3 className="text-lg text-gray-400 mb-6 text-center">
//         Risk Composition
//       </h3>

//       {/* Subtle Glow */}
//       <div className="absolute inset-0 bg-purple-600/10 blur-3xl rounded-3xl pointer-events-none"></div>

//       <div className="h-72 relative">
//         <ResponsiveContainer>
//           <PieChart>
//             <Pie
//               data={chartData}
//               dataKey="value"
//               nameKey="label"
//               innerRadius={75}
//               outerRadius={105}
//               paddingAngle={4}
//               onMouseEnter={handleEnter}
//               animationDuration={900}
//             >
//               {chartData.map((entry, index) => (
//                 <Cell
//                   key={`cell-${index}`}
//                   fill={COLORS[index % COLORS.length]}
//                   stroke={activeIndex === index ? "#ffffff" : "#05060f"}
//                   strokeWidth={activeIndex === index ? 2 : 1}
//                   style={{
//                     transform:
//                       activeIndex === index
//                         ? "scale(1.05)"
//                         : "scale(1)",
//                     transformOrigin: "center",
//                     transition: "all 0.3s ease",
//                   }}
//                 />
//               ))}
//             </Pie>

//             <Tooltip content={<CustomTooltip />} />
//           </PieChart>
//         </ResponsiveContainer>

//         {/* Center Label */}
//         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//           <div className="text-center">
//             <div className="text-xl font-semibold text-white">
//               Risk
//             </div>
//             <div className="text-xs text-gray-400 uppercase tracking-wider">
//               Composition
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }


import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";

// Cyber-clinical Emerald palette
const COLORS = [
  "#10b981", // emerald-500
  "#34d399", // emerald-400
  "#059669", // emerald-600
  "#6ee7b7", // emerald-300
  "#047857", // emerald-700
  "#a7f3d0", // emerald-200
];

export default function RiskDonutChart({ chartData }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleEnter = (_, index) => {
    setActiveIndex(index);
  };

  const handleLeave = () => {
    setActiveIndex(null);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#050706]/95 border border-emerald-500/30 px-4 py-3 rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.15)] backdrop-blur-md">
          <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-1">
            {payload[0].name}
          </div>
          <div className="text-xs font-mono text-zinc-300">
            <span className="text-emerald-500 mr-2">»</span>
            {payload[0].value}% Impact
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full relative h-72">
      {/* Subtle Data Glow */}
      <div className="absolute inset-0 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="label"
            innerRadius={80}
            outerRadius={110}
            paddingAngle={3}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            animationDuration={900}
            stroke="none"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
                stroke={activeIndex === index ? "#6ee7b7" : "#020403"}
                strokeWidth={2}
                style={{
                  transform: activeIndex === index ? "scale(1.03)" : "scale(1)",
                  transformOrigin: "center",
                  transition: "all 0.3s ease",
                  filter: activeIndex === index ? "drop-shadow(0 0 8px rgba(16,185,129,0.5))" : "none",
                }}
              />
            ))}
          </Pie>

          <Tooltip content={<CustomTooltip />} cursor={false} />
        </PieChart>
      </ResponsiveContainer>

      {/* Center HUD Label */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center flex flex-col items-center">
          <div className="w-1.5 h-1.5 bg-emerald-500/50 rounded-sm mb-2" />
          <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-[0.2em] mb-1">
            Data Core
          </div>
          <div className="text-[8px] font-mono text-zinc-500 uppercase tracking-[0.3em]">
            Composition
          </div>
        </div>
      </div>

    </div>
  );
}