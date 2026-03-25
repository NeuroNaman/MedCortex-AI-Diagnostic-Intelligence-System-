// import { motion } from "framer-motion";

// export default function DrugCard({ name, index }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ delay: index * 0.08 }}
//       whileHover={{ scale: 1.03 }}
//       className="bg-white/5 backdrop-blur-xl border border-white/10 
//                  rounded-2xl p-6 shadow-xl 
//                  hover:border-indigo-500/40 transition-all duration-300"
//     >
//       <div className="flex items-center justify-between">

//         <div>
//           <p className="text-sm text-gray-400 uppercase tracking-wide mb-1">
//             Alternative Drug
//           </p>

//           <h4 className="text-lg font-semibold text-white">
//             {name}
//           </h4>
//         </div>

//         <div className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse" />

//       </div>
//     </motion.div>
//   );
// }


import { motion } from "framer-motion";

export default function DrugCard({ name, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ scale: 1.02 }}
      className="relative bg-[#020403] border border-white/5 p-5 rounded-xl group hover:border-emerald-500/30 transition-all duration-300 shadow-inner overflow-hidden cursor-pointer"
    >
      {/* Subtle Hover Glow & Scanlines */}
      <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/5 transition-colors pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-0 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative z-10 flex items-start justify-between">
        
        {/* Left: Metadata & Name */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-emerald-500/40 font-mono text-[10px]">
              [{String(index + 1).padStart(2, "0")}]
            </span>
            <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.2em] group-hover:text-emerald-500/70 transition-colors">
              Alternative_Compound
            </p>
          </div>

          <h4 className="text-sm font-mono font-semibold text-zinc-200 uppercase tracking-widest">
            {name}
          </h4>
        </div>

        {/* Right: Active Match Indicator */}
        <div className="mt-1 flex items-center justify-center p-1.5 border border-emerald-500/20 bg-emerald-500/5 rounded group-hover:bg-emerald-500/20 transition-colors">
          <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500 shadow-[0_0_8px_#10b981] group-hover:animate-pulse" />
        </div>

      </div>
    </motion.div>
  );
}