// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";

// const steps = [
//   "Initializing EasyEnsembleClassifier...",
//   "Optimizing LightGBM Base Learners...",
//   "Calculating Risk Probability...",
//   "Generating SHAP Explainability...",
//   "Rendering Intelligence Dashboard...",
// ];

// export default function LoadingConsole() {
//   const [visibleSteps, setVisibleSteps] = useState([]);

//   useEffect(() => {
//     let index = 0;

//     const interval = setInterval(() => {
//       setVisibleSteps((prev) => [...prev, steps[index]]);
//       index++;

//       if (index >= steps.length) {
//         clearInterval(interval);
//       }
//     }, 700);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="min-h-[60vh] flex items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 shadow-2xl w-full max-w-3xl"
//       >
//         <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-purple-300 to-indigo-500 bg-clip-text text-transparent mb-8">
//           Cardiovascular Risk Intelligence Engine
//         </h2>

//         <div className="space-y-4">
//           {visibleSteps.map((step, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.4 }}
//               className="flex items-center gap-3"
//             >
//               <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
//               <span className="text-gray-300 text-sm">
//                 {step}
//               </span>
//             </motion.div>
//           ))}
//         </div>

//         {/* Subtle Loader Line */}
//         <div className="mt-10 h-[2px] bg-white/10 rounded overflow-hidden">
//           <motion.div
//             initial={{ width: 0 }}
//             animate={{ width: "100%" }}
//             transition={{ duration: 3 }}
//             className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
//           />
//         </div>
//       </motion.div>
//     </div>
//   );
// }




import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const steps = [
  "[SYSTEM] Initializing EasyEnsembleClassifier...",
  "[DATA] Optimizing LightGBM Base Learners...",
  "[CALC] Calculating Probabilistic Risk Score...",
  "[AI] Generating SHAP Explainability Matrix...",
  "[UI] Rendering Intelligence Dashboard...",
];

export default function LoadingConsole() {
  const [visibleSteps, setVisibleSteps] = useState([]);

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setVisibleSteps((prev) => [...prev, steps[index]]);
      index++;

      if (index >= steps.length) {
        clearInterval(interval);
      }
    }, 700);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-3xl mx-auto"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* 3D Depth Shadow */}
        <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-2xl" />

        <div className="relative bg-zinc-900/40 border border-emerald-500/20 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Internal Scanline Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none" />

          {/* HUD Header */}
          <div className="flex items-center justify-between mb-12 relative z-10 border-b border-emerald-500/10 pb-6">
            <div className="space-y-1">
              <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Diagnostic_Engine.exe</h2>
              <div className="h-[1px] w-16 bg-gradient-to-r from-emerald-500 to-transparent" />
            </div>
            
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
              <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest">Processing</span>
            </div>
          </div>

          {/* Terminal Console Output */}
          <div className="space-y-4 relative z-10 min-h-[160px] font-mono">
            {visibleSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3"
              >
                <span className="text-emerald-500/60 text-xs">&gt;</span>
                <span className="text-zinc-400 text-[11px] uppercase tracking-widest">
                  {step}
                </span>
                {index === visibleSteps.length - 1 && index !== steps.length - 1 && (
                  <motion.div 
                    animate={{ opacity: [1, 0, 1] }} 
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="w-1.5 h-3 bg-emerald-500/80 ml-1"
                  />
                )}
              </motion.div>
            ))}
          </div>

          {/* Glowing Loader Line */}
          <div className="mt-12 relative z-10">
            <div className="flex justify-between items-end mb-2">
              <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-[0.2em]">Executing Analysis</span>
              <span className="text-[8px] font-mono text-emerald-500/50 uppercase tracking-[0.2em]">{Math.min(Math.round((visibleSteps.length / steps.length) * 100), 100)}%</span>
            </div>
            <div className="h-[2px] bg-emerald-900/30 rounded overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(visibleSteps.length / steps.length) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute top-0 left-0 h-full bg-emerald-500 shadow-[0_0_10px_#10b981]"
              />
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}