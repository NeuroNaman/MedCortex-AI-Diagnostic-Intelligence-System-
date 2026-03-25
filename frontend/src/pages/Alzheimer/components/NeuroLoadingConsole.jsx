



// import { motion } from "framer-motion";

// export default function NeuroLoadingConsole() {
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 0.4 }}
//       className="flex flex-col items-center justify-center py-32 text-center"
//     >

//       {/* Animated Pulse Ring */}
//       <div className="relative mb-10">
//         <div className="w-20 h-20 rounded-full border-4 border-cyan-500/30 animate-ping absolute"></div>
//         <div className="w-20 h-20 rounded-full border-4 border-cyan-400"></div>
//       </div>

//       {/* Main Status */}
//       <div className="text-cyan-400 text-xl font-semibold mb-4">
//         Analyzing Cognitive Indicators...
//       </div>

//       {/* Sub Status */}
//       <div className="animate-pulse text-slate-400 max-w-md leading-relaxed">
//         Evaluating genetic risk factors, MMSE scoring patterns,
//         and probabilistic neurodegenerative markers.
//       </div>

//     </motion.div>
//   );
// }



import { motion } from "framer-motion";

export default function NeuroLoadingConsole() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-2xl mx-auto"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* 3D Depth Shadow */}
        <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-2xl" />

        <div className="relative bg-zinc-900/40 border border-emerald-500/20 backdrop-blur-md p-10 md:p-16 rounded-2xl shadow-2xl overflow-hidden text-center flex flex-col items-center">
          
          {/* Internal Scanline Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none" />

          {/* HUD Header */}
          <div className="absolute top-0 left-0 w-full flex items-center justify-between p-6 border-b border-emerald-500/10 z-10">
            <div className="space-y-1 text-left">
              <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Neuro_Engine.exe</h2>
              <div className="h-[1px] w-12 bg-gradient-to-r from-emerald-500 to-transparent" />
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
              <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest">Processing</span>
            </div>
          </div>

          {/* Animated Biometric Radar Ring */}
          <div className="relative mt-12 mb-12 z-10">
            {/* Outer dashed spin */}
            <div className="w-24 h-24 rounded-full border border-emerald-500/20 absolute inset-0 animate-[spin_4s_linear_infinite]" />
            {/* Inner solid spin */}
            <div className="w-24 h-24 rounded-full border-t-2 border-r-2 border-emerald-500 absolute inset-0 animate-[spin_1.5s_linear_infinite]" />
            {/* Ping effect */}
            <div className="w-24 h-24 rounded-full border-2 border-emerald-500/20 animate-ping absolute inset-0" />
            
            {/* Center Node */}
            <div className="w-24 h-24 flex items-center justify-center">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_20px_#10b981]" />
            </div>
          </div>

          {/* Main Status Terminal Output */}
          <div className="flex items-center justify-center gap-3 mb-6 relative z-10 w-full">
            <span className="text-emerald-500/60 text-sm font-mono">&gt;</span>
            <span className="text-emerald-400 text-xs md:text-sm font-mono uppercase tracking-[0.2em]">
              Analyzing Cognitive Indicators
            </span>
            <motion.div 
              animate={{ opacity: [1, 0, 1] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-1.5 h-3.5 bg-emerald-500/80"
            />
          </div>

          {/* Sub Status */}
          <div className="animate-pulse text-zinc-500 text-[9px] font-mono uppercase tracking-widest max-w-sm leading-loose relative z-10">
            Evaluating genetic risk factors, MMSE scoring patterns, and probabilistic neurodegenerative markers.
          </div>

        </div>
      </motion.div>
    </div>
  );
}