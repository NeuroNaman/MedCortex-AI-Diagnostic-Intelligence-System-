


// import { motion } from "framer-motion";

// export default function ConfidenceRing({ value }) {
//   const radius = 80;
//   const circumference = 2 * Math.PI * radius;
//   const offset = circumference - (value / 100) * circumference;

//   return (
//     <div className="flex justify-center items-center relative">

//       <svg width="200" height="200" className="rotate-[-90deg]">

//         {/* Background Ring */}
//         <circle
//           cx="100"
//           cy="100"
//           r={radius}
//           stroke="rgba(255,255,255,0.08)"
//           strokeWidth="12"
//           fill="none"
//         />

//         {/* Animated Progress Ring */}
//         <motion.circle
//           cx="100"
//           cy="100"
//           r={radius}
//           stroke="url(#confidenceGradient)"
//           strokeWidth="12"
//           fill="none"
//           strokeDasharray={circumference}
//           strokeDashoffset={offset}
//           initial={{ strokeDashoffset: circumference }}
//           animate={{ strokeDashoffset: offset }}
//           transition={{ duration: 1.5, ease: "easeInOut" }}
//           strokeLinecap="round"
//           className="drop-shadow-[0_0_10px_rgba(6,182,212,0.6)]"
//         />

//         {/* Gradient Definition */}
//         <defs>
//           <linearGradient id="confidenceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//             <stop offset="0%" stopColor="#06b6d4" />
//             <stop offset="100%" stopColor="#0ea5e9" />
//           </linearGradient>
//         </defs>

//       </svg>

//       {/* Center Value */}
//       <div className="absolute text-3xl font-bold text-primary">
//         {value}%
//       </div>

//     </div>
//   );
// }



import { motion } from "framer-motion";

export default function ConfidenceRing({ value }) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex justify-center items-center relative w-full h-full min-h-[220px]">
      
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-emerald-500/10 blur-2xl rounded-full pointer-events-none w-48 h-48 m-auto" />

      <svg width="220" height="220" className="relative z-10">
        
        {/* Decorative Outer Radar Ring (Slowly Rotating) */}
        <motion.circle
          cx="110"
          cy="110"
          r="100"
          stroke="rgba(16,185,129,0.2)"
          strokeWidth="1"
          fill="none"
          strokeDasharray="4 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{ originX: "50%", originY: "50%" }}
        />

        {/* Decorative Inner Reticle Ring */}
        <circle
          cx="110"
          cy="110"
          r="62"
          stroke="rgba(16,185,129,0.1)"
          strokeWidth="1"
          fill="none"
        />

        {/* Main Progress Rings Group (Rotated to start at top) */}
        <g transform="rotate(-90 110 110)">
          {/* Background Track */}
          <circle
            cx="110"
            cy="110"
            r={radius}
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="6"
            fill="none"
          />

          {/* Animated Confidence Progress */}
          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            stroke="url(#confidenceGradient)"
            strokeWidth="6"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            strokeLinecap="butt"
            style={{ filter: "drop-shadow(0 0 8px rgba(16,185,129,0.6))" }}
          />
        </g>

        {/* Cyber-Clinical Gradient Definition */}
        <defs>
          <linearGradient id="confidenceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" /> {/* emerald-400 */}
            <stop offset="100%" stopColor="#047857" /> {/* emerald-700 */}
          </linearGradient>
        </defs>

      </svg>

      {/* Center HUD Text Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
        <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-[0.3em] mb-1">
          Certainty
        </span>
        
        <div 
          className="text-4xl font-mono text-zinc-100 tracking-tighter flex items-start"
          style={{ textShadow: "0 0 15px rgba(16,185,129,0.4)" }}
        >
          {value}<span className="text-lg text-emerald-500 mt-1 ml-0.5">%</span>
        </div>
        
        {/* Data Block Meter */}
        <div className="mt-2 flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className={`w-1 h-1.5 rounded-sm ${i < Math.round(value / 20) ? 'bg-emerald-500' : 'bg-zinc-800'}`}
              style={i < Math.round(value / 20) ? { boxShadow: "0 0 5px #10b981" } : {}}
            />
          ))}
        </div>
      </div>

    </div>
  );
}