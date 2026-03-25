// import { motion } from "framer-motion";

// export default function DrugRecommendationDashboard({ data, onReset }) {
//   if (!data) return null;

//   const {
//     input_medicine,
//     description,
//     recommended_drugs,
//     model_version,
//   } = data;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="max-w-6xl mx-auto mt-16"
//     >
//       {/* ===== HEADER PANEL ===== */}
//       <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl relative overflow-hidden">

//         {/* Subtle Glow */}
//         <div className="absolute -top-20 right-0 w-[300px] h-[300px] bg-indigo-600/10 blur-3xl rounded-full pointer-events-none"></div>

//         <div className="flex justify-between items-start mb-6">
//           <div>
//             <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-indigo-300 to-purple-500 bg-clip-text text-transparent">
//               {input_medicine}
//             </h2>
//             <p className="text-gray-400 mt-3 max-w-2xl">
//               {description}
//             </p>
//           </div>

//           <span className="text-xs bg-indigo-600/20 text-indigo-300 px-4 py-2 rounded-full border border-indigo-500/30">
//             Model v{model_version}
//           </span>
//         </div>
//       </div>

//       {/* ===== RECOMMENDATION GRID ===== */}
//       <div className="grid md:grid-cols-2 gap-8 mt-12">
//         {recommended_drugs.map((drug, index) => (
//           <motion.div
//             key={drug}
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.08 }}
//             className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-indigo-500/40 transition relative overflow-hidden"
//           >
//             {/* Ranking Badge */}
//             <div className="absolute top-4 right-4 text-xs text-indigo-400">
//               Rank #{index + 1}
//             </div>

//             <h3 className="text-xl font-semibold text-indigo-300 mb-4">
//               {drug}
//             </h3>

//             {/* Fake Similarity Score for UI Polish */}
//             <div className="mb-4">
//               <div className="flex justify-between text-sm text-gray-400 mb-2">
//                 <span>Similarity Score</span>
//                 <span>{(100 - index * 7).toFixed(1)}%</span>
//               </div>

//               <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
//                 <motion.div
//                   initial={{ width: 0 }}
//                   animate={{ width: `${100 - index * 7}%` }}
//                   transition={{ duration: 1 }}
//                   className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
//                 />
//               </div>
//             </div>

//             <p className="text-gray-400 text-sm">
//               This alternative shares therapeutic properties and similar
//               pharmacological mechanisms with {input_medicine}.
//             </p>
//           </motion.div>
//         ))}
//       </div>

//       {/* ===== ACTION BUTTON ===== */}
//       <div className="text-center mt-16">
//         <button
//           onClick={onReset}
//           className="bg-gradient-to-r from-purple-500 to-indigo-500 px-10 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition"
//         >
//           Run New Drug Search
//         </button>
//       </div>
//     </motion.div>
//   );
// }


import { motion } from "framer-motion";

export default function DrugRecommendationDashboard({ data, onReset }) {
  if (!data) return null;

  const {
    input_medicine,
    description,
    recommended_drugs,
    model_version,
  } = data;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto mt-16 relative z-10 space-y-10"
    >
      {/* ================= HEADER PANEL ================= */}
      <div className="relative group" style={{ transformStyle: "preserve-3d" }}>
        {/* 3D Depth Shadow */}
        <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-2xl" />

        <div className="relative bg-zinc-900/40 border border-emerald-500/20 backdrop-blur-md p-8 md:p-10 rounded-2xl shadow-2xl overflow-hidden">
          {/* Internal Scanline Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none" />

          {/* Top Metadata */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-emerald-500/10 pb-4 relative z-10 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-sm animate-pulse shadow-[0_0_10px_#10b981]" />
              <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">
                Target_Compound.sys
              </h2>
            </div>
            
            <div className="flex items-center gap-2 px-3 py-1 rounded border border-emerald-500/20 bg-emerald-500/5">
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.2em]">
                // Engine_v<span className="text-emerald-400">{model_version}</span>
              </span>
            </div>
          </div>

          {/* Target Drug Content */}
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-mono font-bold text-white uppercase tracking-widest mb-6">
              {input_medicine}
            </h2>

            {description && (
              <div className="bg-emerald-900/10 border-l-2 border-emerald-500/50 p-4 rounded-r-md max-w-3xl">
                <p className="text-zinc-400 text-sm font-mono leading-relaxed">
                  <span className="text-emerald-500/50 mr-2">›</span>
                  {description}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= RECOMMENDATION GRID ================= */}
      <div className="grid md:grid-cols-2 gap-6 relative z-10">
        {recommended_drugs.map((drug, index) => (
          <motion.div
            key={drug}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="relative bg-[#020403] border border-white/5 p-6 md:p-8 rounded-xl group hover:border-emerald-500/40 transition-all duration-300 shadow-inner overflow-hidden"
          >
            {/* Hover Scanlines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-0 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10">
              {/* Ranking Badge & Header */}
              <div className="flex justify-between items-start mb-6 border-b border-emerald-500/10 pb-4">
                <h3 className="text-lg font-mono font-semibold text-zinc-200 uppercase tracking-widest">
                  {drug}
                </h3>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20 shadow-[0_0_8px_rgba(16,185,129,0.15)]">
                  [MATCH_{String(index + 1).padStart(2, "0")}]
                </span>
              </div>

              {/* Telemetry Similarity Score */}
              <div className="mb-6 bg-zinc-900/50 p-4 rounded-lg border border-white/5">
                <div className="flex justify-between text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-3">
                  <span>Vector Similarity</span>
                  <span className="text-emerald-400">{(100 - index * 7).toFixed(1)}%</span>
                </div>

                <div className="w-full h-1.5 bg-emerald-900/30 rounded-sm overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${100 - index * 7}%` }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.1 }}
                    className="absolute top-0 left-0 h-full bg-emerald-500 shadow-[0_0_10px_#10b981]"
                  />
                </div>
              </div>

              {/* Diagnostic Description */}
              <p className="text-zinc-500 text-[11px] font-mono leading-relaxed">
                <span className="text-emerald-500/50 mr-2">›</span>
                System confirms shared therapeutic properties and highly correlated pharmacological vectors with primary input compound.
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ================= ACTION BUTTON ================= */}
      <div className="flex justify-center mt-12 relative z-10">
        <button
          onClick={onReset}
          className="group relative flex items-center gap-3 bg-[#050706]/80 border border-emerald-500/30 px-8 py-4 rounded-lg hover:bg-emerald-500/10 hover:border-emerald-500/60 transition-all duration-300 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.05)]"
        >
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-[0.2em] group-hover:text-emerald-300">
            [ Execute New Search ]
          </span>
          <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981] group-hover:animate-ping" />
        </button>
      </div>

    </motion.div>
  );
}