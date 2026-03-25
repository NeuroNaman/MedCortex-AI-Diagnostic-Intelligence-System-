// import { useState } from "react";
// import { motion } from "framer-motion";
// import DrugSearchConsole from "./components/DrugSearchConsole";
// import DrugLoadingConsole from "./components/DrugLoadingConsole";
// import DrugDashboard from "./components/DrugDashboard";
// import { recommendDrug } from "../../services/drugService";

// export default function DrugRecommendation() {
//   const [mode, setMode] = useState("search");
//   const [result, setResult] = useState(null);

//   const handleSearch = async (medicineName) => {
//     try {
//       setMode("loading");

//       const response = await recommendDrug(medicineName);
//       setResult(response);

//       // Slightly smoother enterprise delay
//       setTimeout(() => {
//         setMode("dashboard");
//       }, 900);

//     } catch (error) {
//       console.error(error);
//       setMode("search");
//     }
//   };

//   const handleReset = () => {
//     setMode("search");
//     setResult(null);
//   };

//   const container = {
//     hidden: {},
//     show: {
//       transition: { staggerChildren: 0.18 },
//     },
//   };

//   const item = {
//     hidden: { opacity: 0, y: 25 },
//     show: { opacity: 1, y: 0 },
//   };

//   return (
//     <div className="relative min-h-screen bg-[#05060f] text-gray-200 px-6 py-20 overflow-hidden">

//       {/* === Background Glow Layers === */}
//       <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-3xl rounded-full pointer-events-none"></div>
//       <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 blur-3xl rounded-full pointer-events-none"></div>

//       <div className="max-w-7xl mx-auto relative z-10">

//         {/* ================= HEADER ================= */}
//         <motion.section
//           variants={container}
//           initial="hidden"
//           animate="show"
//           className="mb-24 text-center"
//         >
//           <motion.p
//             variants={item}
//             className="text-xs tracking-widest uppercase text-indigo-400 mb-4"
//           >
//             Pharmaceutical Intelligence Module
//           </motion.p>

//           <motion.h1
//             variants={item}
//             className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-300 to-purple-400 bg-clip-text text-transparent"
//           >
//             Molecular Similarity Recommendation Engine
//           </motion.h1>

//           <motion.div
//             variants={item}
//             className="w-28 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-8"
//           />

//           <motion.p
//             variants={item}
//             className="max-w-4xl mx-auto text-gray-400 text-lg leading-relaxed"
//           >
//             AI-driven pharmaceutical intelligence platform leveraging
//             natural language processing and vector similarity search
//             to identify therapeutically comparable medications with
//             precision and scalability.
//           </motion.p>

//           <motion.p
//             variants={item}
//             className="max-w-4xl mx-auto text-gray-500 text-lg leading-relaxed mt-4"
//           >
//             Powered by CountVectorizer feature engineering and cosine
//             similarity modeling across 9,700+ indexed drug profiles,
//             enabling real-time alternative discovery in production-grade environments.
//           </motion.p>
//         </motion.section>

//         {/* ================= MODE SWITCH ================= */}
//         {mode === "search" && (
//           <DrugSearchConsole onSearch={handleSearch} />
//         )}

//         {mode === "loading" && (
//           <DrugLoadingConsole />
//         )}

//         {mode === "dashboard" && (
//           <DrugDashboard
//             data={result}
//             onReset={handleReset}
//           />
//         )}

//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import { motion } from "framer-motion";
import DrugSearchConsole from "./components/DrugSearchConsole";
import DrugLoadingConsole from "./components/DrugLoadingConsole";
import DrugDashboard from "./components/DrugDashboard";
import { recommendDrug } from "../../services/drugService";

export default function DrugRecommendation() {
  const [mode, setMode] = useState("search");
  const [result, setResult] = useState(null);

  const handleSearch = async (medicineName) => {
    try {
      setMode("loading");

      const response = await recommendDrug(medicineName);
      setResult(response);

      setTimeout(() => {
        setMode("dashboard");
      }, 900);

    } catch (error) {
      console.error(error);
      setMode("search");
    }
  };

  const handleReset = () => {
    setMode("search");
    setResult(null);
  };

  return (
    <div className="relative min-h-screen bg-[#020403] text-zinc-300 font-sans selection:bg-emerald-500/30 overflow-hidden cursor-default">

      {/* --- ATMOSPHERIC BACKGROUND LAYERS --- */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* 3D Perspective Grid */}
        <div 
          className="absolute inset-0 opacity-[0.15]" 
          style={{ 
            backgroundImage: `linear-gradient(#10b981 1px, transparent 1px), linear-gradient(90deg, #10b981 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            maskImage: 'radial-gradient(ellipse at center, black, transparent 70%)',
            transform: 'perspective(1000px) rotateX(60deg) translateY(150px) scale(2.5)',
          }} 
        />
        {/* Subdued Emerald Ambient Glows */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-emerald-900/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 px-6 py-20">

        {/* ================= HEADER SECTION ================= */}
        {mode === "search" && (
          <motion.section 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center mb-20"
          >
            {/* Top HUD Text */}
            <div className="flex flex-col items-center gap-4 mb-8">
              <span className="text-[10px] font-mono tracking-[0.5em] text-emerald-500 uppercase">
                Neural Link Interface v4.0
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 uppercase">
              Pharmaceutical <span className="text-transparent bg-clip-text bg-gradient-to-b from-emerald-400 to-emerald-600">Intelligence</span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-2xl mx-auto text-zinc-500 text-[10px] font-mono uppercase tracking-[0.2em] leading-relaxed mb-16">
              Molecular Similarity Engine // AI-Driven Discovery
            </p>

            {/* Terminal-Style Animated Paragraphs */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.2 },
                },
              }}
              className="max-w-3xl mx-auto text-xs md:text-sm font-mono text-zinc-400 leading-relaxed text-left border-l border-emerald-500/20 pl-6 space-y-4"
            >
              {[
                "> INIT: Pharmaceutical similarity engine online...",
                "> ANALYZING: 9,700+ indexed drug profiles via natural language processing...",
                "> GOAL: Execute vector similarity searches to identify therapeutically comparable medications."
              ].map((line, index) => (
                <motion.p
                  key={index}
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-emerald-500/50 mr-2">[{index + 1}]</span>
                  {line}
                </motion.p>
              ))}
            </motion.div>

          </motion.section>
        )}

        {/* ================= MODULE STATES ================= */}
        <div className="relative z-10">
          {mode === "search" && (
            <DrugSearchConsole onSearch={handleSearch} />
          )}

          {mode === "loading" && <DrugLoadingConsole />}

          {mode === "dashboard" && (
            <DrugDashboard
              data={result}
              onReset={handleReset}
            />
          )}
        </div>

      </div>
    </div>
  );
}