// import { useEffect, useState } from "react";
// import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
// import "react-circular-progressbar/dist/styles.css";

// export default function RiskGauge({ percentage, level }) {
//   const [displayValue, setDisplayValue] = useState(0);

//   useEffect(() => {
//     let start = 0;
//     const duration = 1500;
//     const increment = percentage / (duration / 16);

//     const timer = setInterval(() => {
//       start += increment;
//       if (start >= percentage) {
//         start = percentage;
//         clearInterval(timer);
//       }
//       setDisplayValue(parseFloat(start.toFixed(2)));
//     }, 16);

//     return () => clearInterval(timer);
//   }, [percentage]);

//   const levelColor =
//     level === "high"
//       ? "#9333ea"
//       : level === "moderate"
//       ? "#6366f1"
//       : "#10b981";

//   return (
//     <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl text-center">

//       <h3 className="text-lg text-gray-400 mb-6">
//         Risk Probability
//       </h3>

//       <div className="w-56 mx-auto mb-6">
//         <CircularProgressbar
//           value={displayValue}
//           maxValue={100}
//           text={`${displayValue}%`}
//           styles={buildStyles({
//             textColor: "#ffffff",
//             pathColor: levelColor,
//             trailColor: "rgba(255,255,255,0.08)",
//             textSize: "16px",
//           })}
//         />
//       </div>

//       <div
//         className="px-4 py-2 rounded-full inline-block text-sm font-medium"
//         style={{
//           background: `${levelColor}20`,
//           color: levelColor,
//         }}
//       >
//         {level.toUpperCase()} RISK
//       </div>

//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function RiskGauge({ percentage, level }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = percentage / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= percentage) {
        start = percentage;
        clearInterval(timer);
      }
      setDisplayValue(parseFloat(start.toFixed(1))); // 1 decimal place looks more like raw telemetry
    }, 16);

    return () => clearInterval(timer);
  }, [percentage]);

  // Cyber-Clinical Status Colors
  const levelColor =
    level === "high"
      ? "#e11d48" // rose-600
      : level === "moderate"
      ? "#d97706" // amber-600
      : "#10b981"; // emerald-500

  const glowColor =
    level === "high"
      ? "rgba(225, 29, 72, 0.4)"
      : level === "moderate"
      ? "rgba(217, 119, 6, 0.4)"
      : "rgba(16, 185, 129, 0.4)";

  return (
    <div className="w-full flex flex-col items-center justify-center relative z-10">

      {/* Decorative Top Bracket */}
      <div className="w-16 h-[1px] bg-zinc-700 mb-6 relative">
        <div className="absolute top-[-2px] left-0 w-1 h-1 bg-zinc-500" />
        <div className="absolute top-[-2px] right-0 w-1 h-1 bg-zinc-500" />
      </div>

      {/* HUD Gauge Container */}
      <div className="w-56 h-56 relative mb-8">
        
        {/* Subtle Background Glow behind the ring */}
        <div 
          className="absolute inset-0 blur-2xl rounded-full opacity-50 pointer-events-none" 
          style={{ backgroundColor: glowColor }}
        />

        <CircularProgressbar
          value={displayValue}
          maxValue={100}
          strokeWidth={4} // Thinner, sharper line
          styles={buildStyles({
            strokeLinecap: "butt", // Flat edges for a mechanical feel
            pathColor: levelColor,
            trailColor: "rgba(255, 255, 255, 0.03)",
            pathTransitionDuration: 0.1,
          })}
        />

        {/* Custom HUD Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.3em] mb-2">
            Probability
          </div>
          
          <div 
            className="text-4xl font-mono text-zinc-100 tracking-tighter"
            style={{ textShadow: `0 0 15px ${glowColor}` }}
          >
            {displayValue}<span className="text-xl text-zinc-500">%</span>
          </div>

          <div className="mt-2 flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className={`w-1 h-1 rounded-sm ${i < (displayValue / 20) ? 'bg-zinc-400' : 'bg-zinc-800'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Terminal Status Badge */}
      <div 
        className="group relative flex items-center gap-3 px-6 py-2 rounded border bg-black/50 backdrop-blur-sm"
        style={{ borderColor: `${levelColor}40` }}
      >
        <div 
          className="w-1.5 h-1.5 rounded-full animate-pulse" 
          style={{ backgroundColor: levelColor, boxShadow: `0 0 10px ${levelColor}` }}
        />
        <span 
          className="text-[10px] font-mono uppercase tracking-[0.2em]"
          style={{ color: levelColor }}
        >
          {level}_RISK_DETECTED
        </span>
      </div>

    </div>
  );
}