// import { motion } from "framer-motion";
// import DrugCard from "./DrugCard";

// export default function DrugDashboard({ data, onReset }) {
//   const { input_medicine, description, recommended_drugs, model_version } = data;

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       className="space-y-10"
//     >

//       {/* ===== INPUT SUMMARY ===== */}
//       <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">

//         <p className="text-xs uppercase tracking-widest text-indigo-400 mb-3">
//           Query Medicine
//         </p>

//         <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-indigo-300 to-purple-400 bg-clip-text text-transparent mb-4">
//           {input_medicine}
//         </h2>

//         {description && (
//           <p className="text-gray-400 leading-relaxed max-w-3xl">
//             {description}
//           </p>
//         )}

//         <div className="mt-6 text-sm text-gray-500">
//           Model Version: {model_version}
//         </div>

//       </div>

//       {/* ===== RECOMMENDATIONS ===== */}
//       <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">

//         <h3 className="text-xl font-semibold text-white mb-8">
//           Recommended Alternatives
//         </h3>

//         <div className="grid md:grid-cols-2 gap-6">
//           {recommended_drugs.map((drug, index) => (
//             <DrugCard key={drug} name={drug} index={index} />
//           ))}
//         </div>

//       </div>

//       {/* ===== RESET BUTTON ===== */}
//       <div className="text-center">
//         <button
//           onClick={onReset}
//           className="bg-gradient-to-r from-indigo-500 to-purple-500 
//                      px-8 py-3 rounded-xl font-semibold 
//                      hover:opacity-90 transition"
//         >
//           Search Another Medicine
//         </button>
//       </div>

//     </motion.div>
//   );
// }
import { motion } from "framer-motion";
import DrugCard from "./DrugCard";

export default function DrugDashboard({ data, onReset }) {
  const { input_medicine, description, recommended_drugs, model_version } = data;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8 max-w-5xl mx-auto relative z-10"
    >

      {/* ================= INPUT SUMMARY PANEL ================= */}
      <div className="relative group" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-2xl" />
        
        <div className="relative bg-zinc-900/40 border border-emerald-500/20 backdrop-blur-md p-8 md:p-10 rounded-2xl shadow-2xl overflow-hidden">
          {/* Internal Scanline Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none" />

          {/* Panel Header */}
          <div className="flex items-center justify-between mb-8 border-b border-emerald-500/10 pb-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-sm animate-pulse shadow-[0_0_10px_#10b981]" />
              <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">
                Target_Compound.sys
              </h2>
            </div>
            <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.2em]">
              // Engine_Version: <span className="text-emerald-500/70">{model_version}</span>
            </div>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-mono font-bold text-white uppercase tracking-widest mb-6">
              {input_medicine}
            </h2>

            {description && (
              <p className="text-zinc-400 text-sm font-mono leading-relaxed border-l-2 border-emerald-500/30 pl-4 bg-emerald-500/5 py-3 pr-4 rounded-r-md">
                <span className="text-emerald-500/50 mr-2">›</span>
                {description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ================= RECOMMENDATIONS PANEL ================= */}
      <div className="relative group" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-2xl" />
        
        <div className="relative bg-zinc-900/40 border border-emerald-500/20 backdrop-blur-md p-8 md:p-10 rounded-2xl shadow-2xl overflow-hidden">
          
          <div className="flex items-center gap-3 mb-8 border-b border-emerald-500/10 pb-4 relative z-10">
            <span className="text-emerald-500 text-xs">■</span>
            <h3 className="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">
              Vector_Similarity_Matches.log
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-4 relative z-10">
            {recommended_drugs.map((drug, index) => (
              <DrugCard key={drug} name={drug} index={index} />
            ))}
          </div>

        </div>
      </div>

      {/* ================= RESET ACTION ================= */}
      <div className="flex justify-center mt-12 relative z-10">
        <button
          onClick={onReset}
          className="group relative flex items-center gap-3 bg-[#050706]/80 border border-emerald-500/30 px-8 py-4 rounded-lg hover:bg-emerald-500/10 hover:border-emerald-500/60 transition-all duration-300 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.05)]"
        >
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-[0.2em] group-hover:text-emerald-300">
            [ Initiate New Query ]
          </span>
          <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981] group-hover:animate-ping" />
        </button>
      </div>

    </motion.div>
  );
}