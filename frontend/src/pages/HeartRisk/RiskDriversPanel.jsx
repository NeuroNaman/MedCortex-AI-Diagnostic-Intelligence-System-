// import { motion } from "framer-motion";

// export default function RiskDriversPanel({ explanations }) {
//   return (
//     <div className="mb-16">

//       <h3 className="text-2xl font-semibold mb-8 text-purple-300">
//         Top Contributing Risk Drivers
//       </h3>

//       <div className="grid md:grid-cols-2 gap-6">

//         {explanations.map((item, index) => (
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.1 }}
//             className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
//           >
//             <div className="flex justify-between items-center mb-4">
//               <h4 className="font-semibold text-white">
//                 {item.factor}
//               </h4>

//               <span className="text-purple-400 font-bold">
//                 +{item.contribution}%
//               </span>
//             </div>

//             <p className="text-gray-400 text-sm mb-4">
//               {item.message}
//             </p>

//             <div className="text-sm text-indigo-300">
//               Recommendation:
//               <div className="text-gray-400 mt-1">
//                 {item.recommendation}
//               </div>
//             </div>
//           </motion.div>
//         ))}

//       </div>
//     </div>
//   );
// }



import { motion } from "framer-motion";

export default function RiskDriversPanel({ explanations }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {explanations.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="relative bg-[#020403] border border-white/5 p-5 rounded-xl group hover:border-emerald-500/30 transition-all duration-300 shadow-inner"
        >
          {/* Subtle Hover Glow */}
          <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/5 transition-colors rounded-xl pointer-events-none" />

          {/* Factor Header */}
          <div className="flex justify-between items-start mb-4 border-b border-emerald-500/10 pb-3 relative z-10">
            <div className="flex items-center gap-2">
              <span className="text-emerald-500/40 font-mono text-[10px]">
                [{index + 1}]
              </span>
              <h4 className="font-mono text-[11px] text-zinc-200 uppercase tracking-widest">
                {item.factor}
              </h4>
            </div>

            {/* Contribution Badge */}
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 shadow-[0_0_8px_rgba(16,185,129,0.15)]">
              +{item.contribution}%
            </span>
          </div>

          {/* Diagnostic Message */}
          <p className="text-zinc-400 text-xs font-mono leading-relaxed mb-5 relative z-10">
            <span className="text-emerald-500/50 mr-2">›</span>
            {item.message}
          </p>

          {/* Actionable Recommendation Block */}
          <div className="bg-emerald-900/10 border-l-2 border-emerald-500/50 p-3 rounded-r-md relative z-10 group-hover:bg-emerald-900/20 transition-colors">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
              <div className="text-[9px] font-mono text-emerald-500 uppercase tracking-[0.2em]">
                System_Recommendation
              </div>
            </div>
            <div className="text-emerald-50/80 text-[11px] font-mono leading-relaxed pl-3 border-l border-emerald-500/20 ml-0.5">
              {item.recommendation}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}