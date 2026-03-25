




// import ConfidenceRing from "./ConfidenceRing";
// import { motion } from "framer-motion";

// export default function NeuroDashboard({ data, onRecalculate }) {

//   // Risk Severity Color Logic (Enterprise Version)
//   const riskColor =
//     data.code === "AD"
//       ? "text-red-400"
//       : data.code === "LMCI"
//       ? "text-amber-400"
//       : "text-primary";

//   const badgeBackground =
//     data.code === "AD"
//       ? "bg-red-500/10 border-red-500/30"
//       : data.code === "LMCI"
//       ? "bg-amber-500/10 border-amber-500/30"
//       : "bg-primary/10 border-primary/30";

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="bg-surface border border-primary/10 rounded-3xl p-10 shadow-glow"
//     >

//       {/* ===== Diagnosis Header ===== */}
//       <div className="text-center mb-12">

//         <div className={`inline-block px-6 py-2 rounded-full border ${badgeBackground} mb-6`}>
//           <span className={`text-sm font-medium ${riskColor}`}>
//             {data.diagnosis}
//           </span>
//         </div>

//         <p className="text-textMuted max-w-3xl mx-auto leading-relaxed">
//           {data.description}
//         </p>
//       </div>

//       {/* ===== Confidence Ring ===== */}
//       <ConfidenceRing value={data.confidence_percentage} />

//       {/* ===== Explanation Section ===== */}
//       {data.explanation && (
//         <div className="mt-14 space-y-10">

//           <div>
//             <h4 className="text-primary font-semibold mb-3">
//               Model Summary
//             </h4>
//             <p className="text-textMuted leading-relaxed">
//               {data.explanation.summary}
//             </p>
//           </div>

//           <div>
//             <h4 className="text-primary font-semibold mb-3">
//               Key Observations
//             </h4>
//             <ul className="list-disc pl-6 text-textMuted space-y-2">
//               {data.explanation.key_observations.map((item, i) => (
//                 <li key={i}>{item}</li>
//               ))}
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-primary font-semibold mb-3">
//               Supporting Factors
//             </h4>
//             <ul className="list-disc pl-6 text-textMuted space-y-2">
//               {data.explanation.supporting_factors.map((item, i) => (
//                 <li key={i}>{item}</li>
//               ))}
//             </ul>
//           </div>

//         </div>
//       )}

//       {/* ===== Recalculate Button ===== */}
//       <div className="text-center mt-14">
//         <button
//           onClick={onRecalculate}
//           className="border border-primary/40 px-8 py-3 rounded-xl hover:bg-primary/10 transition-all duration-300 text-primary font-medium"
//         >
//           Recalculate Assessment
//         </button>
//       </div>

//     </motion.div>
//   );
// }


import { motion } from "framer-motion";
import ConfidenceRing from "./ConfidenceRing";

export default function NeuroDashboard({ data, onRecalculate }) {
  // Cyber-Clinical Risk Severity Logic
  const getSeverityConfig = (code) => {
    if (code === "AD") {
      return {
        color: "text-rose-500",
        border: "border-rose-500/30",
        bg: "bg-rose-500/10",
        glow: "shadow-[0_0_15px_rgba(225,29,72,0.2)]",
        dot: "bg-rose-500",
      };
    }
    if (code === "LMCI") {
      return {
        color: "text-amber-500",
        border: "border-amber-500/30",
        bg: "bg-amber-500/10",
        glow: "shadow-[0_0_15px_rgba(217,119,6,0.2)]",
        dot: "bg-amber-500",
      };
    }
    return {
      color: "text-emerald-500",
      border: "border-emerald-500/30",
      bg: "bg-emerald-500/10",
      glow: "shadow-[0_0_15px_rgba(16,185,129,0.2)]",
      dot: "bg-emerald-500",
    };
  };

  const severity = getSeverityConfig(data.code);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto relative z-10"
    >
      {/* ================= HUD HEADER ================= */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-emerald-500/20 pb-6 gap-6 relative">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-1.5 h-1.5 rounded-sm animate-pulse ${severity.dot}`} style={{ boxShadow: `0 0 10px currentColor` }} />
            <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.3em]">
              Neuro_Diagnostic_Output.log
            </h2>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white uppercase tracking-widest">
            Neurocognitive <span className="text-emerald-500 font-light">//</span> Intelligence
          </h1>
        </div>

        {/* Terminal Command Button */}
        <button
          onClick={onRecalculate}
          className="group relative flex items-center gap-3 bg-[#050706]/80 border border-emerald-500/30 px-6 py-3 rounded-lg hover:bg-emerald-500/10 hover:border-emerald-500/60 transition-all duration-300 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.05)]"
        >
          <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-[0.2em] group-hover:text-emerald-300">
            [ Initialize New Scan ]
          </span>
        </button>
      </div>

      {/* ================= MAIN TELEMETRY PANEL ================= */}
      <div className="relative group mb-8">
        <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-10px] blur-xl rounded-2xl" />
        
        <div className="relative bg-zinc-900/40 border border-emerald-500/10 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-12 items-center">
          
          {/* Left: Confidence Ring Container */}
          <div className="w-full md:w-1/3 flex flex-col items-center border-r border-white/5 pr-0 md:pr-12">
            <div className="flex items-center gap-2 mb-6 opacity-60 w-full justify-center">
              <span className="text-emerald-500 text-xs">■</span>
              <h3 className="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">Confidence_Matrix</h3>
            </div>
            <ConfidenceRing value={data.confidence_percentage} />
          </div>

          {/* Right: Diagnosis Result */}
          <div className="w-full md:w-2/3 text-center md:text-left">
            <div className="flex items-center gap-2 mb-6 opacity-60 justify-center md:justify-start">
              <span className="text-emerald-500 text-xs">■</span>
              <h3 className="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">Primary_Diagnosis</h3>
            </div>

            <div className={`inline-flex items-center gap-3 px-6 py-2 rounded border ${severity.border} ${severity.bg} ${severity.glow} mb-6`}>
              <span className={`text-sm font-mono uppercase tracking-widest ${severity.color}`}>
                [{data.code}] {data.diagnosis}
              </span>
            </div>

            <p className="text-zinc-400 text-sm font-mono leading-relaxed border-l border-white/10 pl-4">
              <span className="text-emerald-500/50 mr-2">›</span>
              {data.description}
            </p>
          </div>
        </div>
      </div>

      {/* ================= EXPLANATION SECTION ================= */}
      {data.explanation && (
        <div className="grid md:grid-cols-3 gap-6 relative z-10">
          
          {/* Model Summary */}
          <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-xl shadow-inner hover:border-emerald-500/20 transition-colors">
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
              <span className="text-emerald-500/40 font-mono text-[10px]">[1]</span>
              <h4 className="font-mono text-[11px] text-zinc-200 uppercase tracking-widest">Model Summary</h4>
            </div>
            <p className="text-zinc-400 text-[11px] font-mono leading-relaxed">
              {data.explanation.summary}
            </p>
          </div>

          {/* Key Observations */}
          <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-xl shadow-inner hover:border-emerald-500/20 transition-colors">
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
              <span className="text-emerald-500/40 font-mono text-[10px]">[2]</span>
              <h4 className="font-mono text-[11px] text-zinc-200 uppercase tracking-widest">Key Observations</h4>
            </div>
            <ul className="space-y-3">
              {data.explanation.key_observations.map((item, i) => (
                <li key={i} className="text-zinc-400 text-[11px] font-mono leading-relaxed flex items-start">
                  <span className="text-emerald-500/50 mr-2 mt-[2px]">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Supporting Factors */}
          <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-xl shadow-inner hover:border-emerald-500/20 transition-colors">
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
              <span className="text-emerald-500/40 font-mono text-[10px]">[3]</span>
              <h4 className="font-mono text-[11px] text-zinc-200 uppercase tracking-widest">Supporting Factors</h4>
            </div>
            <ul className="space-y-3">
              {data.explanation.supporting_factors.map((item, i) => (
                <li key={i} className="text-zinc-400 text-[11px] font-mono leading-relaxed flex items-start">
                  <span className="text-emerald-500/50 mr-2 mt-[2px]">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      )}

    </motion.div>
  );
}