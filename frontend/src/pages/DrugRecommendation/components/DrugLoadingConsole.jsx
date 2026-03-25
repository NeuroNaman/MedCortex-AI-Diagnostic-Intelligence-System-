// import { motion } from "framer-motion";

// export default function DrugLoadingConsole() {
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       className="bg-white/5 backdrop-blur-xl border border-white/10 
//                  rounded-3xl p-10 shadow-2xl text-center"
//     >
//       <p className="text-xs uppercase tracking-widest text-indigo-400 mb-6">
//         Molecular Similarity Engine
//       </p>

//       <h2 className="text-2xl font-semibold text-white mb-8">
//         Computing Vector Similarity...
//       </h2>

//       {/* Animated Bars */}
//       <div className="space-y-3 max-w-md mx-auto">
//         <div className="h-3 bg-indigo-500/30 rounded-full animate-pulse"></div>
//         <div className="h-3 bg-purple-500/30 rounded-full animate-pulse delay-150"></div>
//         <div className="h-3 bg-indigo-500/30 rounded-full animate-pulse delay-300"></div>
//       </div>

//       <p className="text-gray-500 mt-8">
//         Analyzing therapeutic embeddings and ranking alternatives...
//       </p>
//     </motion.div>
//   );
// }
import { motion } from "framer-motion";

export default function DrugLoadingConsole() {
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
              <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Similarity_Engine.exe</h2>
              <div className="h-[1px] w-12 bg-gradient-to-r from-emerald-500 to-transparent" />
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
              <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest">Processing</span>
            </div>
          </div>

          {/* Computational Vector Grid Animation */}
          <div className="relative mt-12 mb-10 z-10 w-full max-w-sm">
            <div className="grid grid-cols-12 gap-1.5">
              {[...Array(36)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.1, 1, 0.1] }}
                  transition={{ 
                    duration: Math.random() * 2 + 0.8, 
                    repeat: Infinity, 
                    delay: Math.random() * 2,
                    ease: "linear"
                  }}
                  className="h-2 bg-emerald-500/80 rounded-sm shadow-[0_0_5px_rgba(16,185,129,0.5)]"
                />
              ))}
            </div>
            {/* Overlay Scanning Beam */}
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 bottom-0 w-12 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent blur-md pointer-events-none"
            />
          </div>

          {/* Main Status Terminal Output */}
          <div className="flex items-center justify-center gap-3 mb-4 relative z-10 w-full">
            <span className="text-emerald-500/60 text-sm font-mono">&gt;</span>
            <span className="text-emerald-400 text-xs md:text-sm font-mono uppercase tracking-[0.2em]">
              Computing Vector Similarity
            </span>
            <motion.div 
              animate={{ opacity: [1, 0, 1] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-1.5 h-3.5 bg-emerald-500/80"
            />
          </div>

          {/* Sub Status */}
          <div className="animate-pulse text-zinc-500 text-[9px] font-mono uppercase tracking-widest max-w-sm leading-loose relative z-10">
            Analyzing therapeutic embeddings and ranking alternatives across neural index...
          </div>

        </div>
      </motion.div>
    </div>
  );
}