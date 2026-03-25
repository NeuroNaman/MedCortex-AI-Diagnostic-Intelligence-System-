// import { useState } from "react";

// export default function RecommendationTabs({ result }) {
//   const tabs = ["precautions", "medications", "diet", "workout"];
//   const [active, setActive] = useState("precautions");

//   return (
//     <div>
//       <div className="flex gap-4 mb-6">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActive(tab)}
//             className={`capitalize px-4 py-2 rounded-lg ${
//               active === tab
//                 ? "bg-purple-500 text-white"
//                 : "bg-purple-500/10 text-purple-300"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       <ul className="space-y-3 text-gray-300">
//         {result[active]?.map((item, index) => (
//           <li key={index} className="border-b border-purple-500/10 pb-2">
//             {item}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// import { useState } from "react";

// export default function RecommendationTabs({ result }) {
//   // Map the basic backend keys to premium clinical UI labels
//   const tabData = [
//     { id: "precautions", label: "Safety Protocols" },
//     { id: "medications", label: "Prescriptions" },
//     { id: "diet", label: "Dietary Regimen" },
//     { id: "workout", label: "Physical Therapy" },
//   ];
  
//   const [active, setActive] = useState("precautions");

//   return (
//     <div className="mt-8">
//       {/* ================= TAB NAVIGATION ================= */}
//       <div className="flex flex-wrap gap-4 md:gap-8 mb-6 border-b border-emerald-800/50">
//         {tabData.map((tab) => (
//           <button
//             key={tab.id}
//             onClick={() => setActive(tab.id)}
//             className={`relative pb-4 text-[10px] md:text-[11px] font-mono tracking-[0.2em] uppercase transition-all duration-300 ${
//               active === tab.id
//                 ? "text-emerald-400"
//                 : "text-zinc-500 hover:text-emerald-300"
//             }`}
//           >
//             {tab.label}
            
//             {/* Active Glowing Underline */}
//             {active === tab.id && (
//               <div className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-400 shadow-[0_0_10px_#34d399]"></div>
//             )}
//           </button>
//         ))}
//       </div>

//       {/* ================= DATA OUTPUT PANEL ================= */}
//       <div 
//         // Using 'key' forces React to re-trigger the fade animation when tabs switch
//         key={active} 
//         className="animate-[fadeIn_0.4s_ease-out] bg-[#010a06]/80 border border-emerald-900/40 rounded-xl p-6 md:p-8 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]"
//       >
//         {result[active] && result[active].length > 0 ? (
//           <ul className="space-y-2">
//             {result[active].map((item, index) => (
//               <li 
//                 key={index} 
//                 className="flex items-start gap-4 py-3 border-b border-emerald-900/30 last:border-0"
//               >
//                 {/* Clinical LED Bullet Point */}
//                 <div className="mt-1.5 flex-shrink-0">
//                   <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/50 border border-emerald-400/50 shadow-[0_0_8px_rgba(16,185,129,0.3)]"></div>
//                 </div>
                
//                 {/* Data Text - High Contrast Zinc for perfect readability */}
//                 <span className="text-zinc-300 font-light text-sm md:text-base leading-relaxed tracking-wide">
//                   {item}
//                 </span>
//               </li>
//             ))}
//           </ul>
//         ) : (
//           /* Empty State Fallback */
//           <div className="flex flex-col items-center justify-center py-10 opacity-50">
//             <span className="text-emerald-500 font-mono text-xs tracking-widest uppercase mb-2">
//               [ NO_DATA_FOUND ]
//             </span>
//             <span className="text-zinc-500 text-sm font-light">
//               No specific protocols logged for {tabData.find(t => t.id === active)?.label}.
//             </span>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";

// export default function RecommendationTabs({ result }) {

//   const tabData = [
//     { id: "precautions", label: "Safety Protocols" },
//     { id: "medications", label: "Prescriptions" },
//     { id: "diet", label: "Dietary Regimen" },
//     { id: "workout", label: "Physical Therapy" },
//   ];

//   const [active, setActive] = useState("precautions");

//   return (
//     <div className="mt-10">

//       {/* ===== TAB NAVIGATION ===== */}

//       <div className="flex flex-wrap gap-6 border-b border-white/10 mb-8">

//         {tabData.map((tab) => (

//           <button
//             key={tab.id}
//             onClick={() => setActive(tab.id)}
//             className={`relative pb-3 text-xs font-mono tracking-[0.2em] uppercase transition-all duration-300 ${
//               active === tab.id
//                 ? "text-emerald-400"
//                 : "text-zinc-500 hover:text-emerald-200"
//             }`}
//           >

//             {tab.label}

//             {active === tab.id && (
//               <motion.div
//                 layoutId="tabIndicator"
//                 className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.6)]"
//               />
//             )}

//           </button>

//         ))}

//       </div>


//       {/* ===== CONTENT PANEL ===== */}

//       <motion.div
//         key={active}
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="bg-black/40 border border-white/10 backdrop-blur-xl rounded-xl p-7 shadow-[0_0_40px_rgba(16,185,129,0.05)]"
//       >

//         {result[active] && result[active].length > 0 ? (

//           <ul className="space-y-4">

//             {result[active].map((item, index) => (

//               <li
//                 key={index}
//                 className="flex items-start gap-4 pb-4 border-b border-white/5 last:border-0"
//               >

//                 {/* bullet */}

//                 <div className="mt-2 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.7)]"></div>

//                 {/* text */}

//                 <span className="text-zinc-300 text-sm leading-relaxed">

//                   {item}

//                 </span>

//               </li>

//             ))}

//           </ul>

//         ) : (

//           <div className="flex flex-col items-center justify-center py-12 text-center">

//             <div className="text-emerald-500 text-xs font-mono tracking-[0.2em] uppercase mb-2">
//               No Clinical Data
//             </div>

//             <p className="text-zinc-500 text-sm max-w-xs">

//               No specific medical guidance recorded for this category.

//             </p>

//           </div>

//         )}

//       </motion.div>

//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RecommendationTabs({ result }) {
  const tabData = [
    { id: "precautions", label: "Safety_Protocols" },
    { id: "medications", label: "Prescriptions" },
    { id: "diet", label: "Dietary_Regimen" },
    { id: "workout", label: "Physical_Therapy" },
  ];

  const [active, setActive] = useState("precautions");

  return (
    <div className="mt-8 w-full relative z-10">
      
      {/* ================= TAB NAVIGATION ================= */}
      <div className="flex flex-wrap gap-4 md:gap-6 border-b border-emerald-500/10 mb-6 relative">
        {tabData.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`relative pb-3 text-[9px] md:text-[10px] font-mono tracking-[0.2em] uppercase transition-all duration-300 ${
              active === tab.id
                ? "text-emerald-400"
                : "text-zinc-600 hover:text-emerald-500/50"
            }`}
          >
            [ {tab.label} ]
            {active === tab.id && (
              <motion.div
                layoutId="recommendationTabIndicator"
                className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-emerald-500 shadow-[0_0_8px_#10b981]"
              />
            )}
          </button>
        ))}
      </div>

      {/* ================= CONTENT PANEL ================= */}
      <div className="relative bg-[#050706]/80 border border-emerald-500/20 rounded-xl shadow-inner overflow-hidden min-h-[200px]">
        {/* Internal Scanline Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-0" />

        <div className="relative z-10 p-5 md:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              {result[active] && result[active].length > 0 ? (
                <ul className="space-y-3">
                  {result[active].map((item, index) => (
                    <li
                      key={index}
                      className="group flex items-start gap-3 p-3 bg-emerald-900/10 border-l border-emerald-500/30 rounded-r-md hover:bg-emerald-900/20 hover:border-emerald-400 transition-colors"
                    >
                      {/* Terminal Index Indicator */}
                      <div className="mt-[2px] text-emerald-500/40 font-mono text-[9px] group-hover:text-emerald-400 transition-colors">
                        [{String(index + 1).padStart(2, "0")}]
                      </div>

                      {/* Content Text */}
                      <span className="text-zinc-300 text-[11px] font-mono leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                /* EMPTY / NULL STATE */
                <div className="flex flex-col items-center justify-center py-10 text-center opacity-60">
                  <div className="w-1 h-1 bg-zinc-600 rounded-full mb-3 shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
                  <div className="text-emerald-500 text-[10px] font-mono tracking-[0.2em] uppercase mb-2">
                    NULL_RETURN
                  </div>
                  <p className="text-zinc-500 text-[9px] font-mono uppercase tracking-widest max-w-xs">
                    No clinical directives recorded for this specific telemetry vector.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}