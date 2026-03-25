


// import { useState } from "react";
// import { motion } from "framer-motion";
// import NeuroIntakeForm from "./components/NeuroIntakeForm";
// import NeuroLoadingConsole from "./components/NeuroLoadingConsole";
// import NeuroDashboard from "./components/NeuroDashboard";
// import { predictAlzheimer } from "../../services/alzheimerService";

// export default function Alzheimer() {
//   const [mode, setMode] = useState("intake");
//   const [result, setResult] = useState(null);

//   const handleSubmit = async (formData) => {
//     try {
//       setMode("loading");

//       const response = await predictAlzheimer(formData);
//       setResult(response);

//       setTimeout(() => {
//         setMode("dashboard");
//       }, 1200);
//     } catch (err) {
//       console.error(err);
//       setMode("intake");
//     }
//   };

//   const handleRecalculate = () => {
//     setMode("intake");
//     setResult(null);
//   };

//   const container = {
//     hidden: {},
//     show: {
//       transition: {
//         staggerChildren: 0.15,
//       },
//     },
//   };

//   const item = {
//     hidden: { opacity: 0, y: 20 },
//     show: { opacity: 1, y: 0 },
//   };

//   return (
//     <div className="relative min-h-screen bg-base text-textPrimary px-6 py-20 overflow-hidden">

//       {/* Background Cyan Glow */}
//       <div className="absolute -top-40 left-0 w-[500px] h-[500px] bg-primary/10 blur-3xl rounded-full pointer-events-none"></div>

//       <div className="max-w-7xl mx-auto relative z-10">

//         {/* ===== HEADER ===== */}
//         <motion.section
//           variants={container}
//           initial="hidden"
//           animate="show"
//           className="mb-20 text-center"
//         >

//           <motion.p
//             variants={item}
//             className="text-xs tracking-widest uppercase text-primary mb-4"
//           >
//             Core Neurocognitive Module
//           </motion.p>

//           <motion.h1
//             variants={item}
//             className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-ai bg-clip-text text-transparent"
//           >
//             Neurocognitive Intelligence Engine
//           </motion.h1>

//           <motion.div
//             variants={item}
//             className="w-24 h-[2px] bg-gradient-ai mx-auto mb-8"
//           />

//           <motion.p
//             variants={item}
//             className="max-w-4xl mx-auto text-textMuted text-lg leading-relaxed"
//           >
//             AI-powered Alzheimer’s classification using cognitive,
//             genetic, and demographic indicators to support early
//             neurodegenerative assessment and explainable decision-making.
//           </motion.p>

//           <motion.p
//             variants={item}
//             className="max-w-4xl mx-auto text-textMuted text-lg leading-relaxed mt-4"
//           >
//             Built on structured ADNI clinical data, the system evaluates
//             Mini-Mental State Examination (MMSE) scores, APOE genotypes,
//             and age-related risk patterns to deliver interpretable
//             multi-class neurodiagnostic predictions.
//           </motion.p>

//           <motion.p
//             variants={item}
//             className="max-w-4xl mx-auto text-textMuted text-lg leading-relaxed mt-4"
//           >
//             Designed for research-grade reliability, the model leverages
//             multinomial logistic regression with cross-validation to
//             ensure stability, transparency, and production-ready
//             clinical intelligence.
//           </motion.p>

//         </motion.section>

//         {/* ===== MODE SWITCH ===== */}
//         {mode === "intake" && (
//           <NeuroIntakeForm onSubmit={handleSubmit} />
//         )}

//         {mode === "loading" && <NeuroLoadingConsole />}

//         {mode === "dashboard" && (
//           <NeuroDashboard
//             data={result}
//             onRecalculate={handleRecalculate}
//           />
//         )}

//       </div>
//     </div>
//   );
// }



import { useState } from "react";
import { motion } from "framer-motion";
import NeuroIntakeForm from "./components/NeuroIntakeForm";
import NeuroLoadingConsole from "./components/NeuroLoadingConsole";
import NeuroDashboard from "./components/NeuroDashboard";
import { predictAlzheimer } from "../../services/alzheimerService";

export default function Alzheimer() {
  const [mode, setMode] = useState("intake");
  const [result, setResult] = useState(null);

  const handleSubmit = async (formData) => {
    try {
      setMode("loading");

      const response = await predictAlzheimer(formData);
      setResult(response);

      setTimeout(() => {
        setMode("dashboard");
      }, 1200);
    } catch (err) {
      console.error(err);
      setMode("intake");
    }
  };

  const handleRecalculate = () => {
    setMode("intake");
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
        {mode === "intake" && (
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
              Neurocognitive <span className="text-transparent bg-clip-text bg-gradient-to-b from-emerald-400 to-emerald-600">Prediction</span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-2xl mx-auto text-zinc-500 text-[10px] font-mono uppercase tracking-[0.2em] leading-relaxed mb-16">
              Core Neurocognitive Module // Explainable Clinical Intelligence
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
                "> INIT: AI-powered Alzheimer’s classification engine deployed...",
                "> ANALYZING: Cognitive (MMSE), genetic (APOE), and demographic indicators...",
                "> GOAL: Deliver interpretable multi-class neurodiagnostic predictions with research-grade reliability."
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
          {mode === "intake" && (
            <NeuroIntakeForm onSubmit={handleSubmit} />
          )}

          {mode === "loading" && <NeuroLoadingConsole />}

          {mode === "dashboard" && (
            <NeuroDashboard
              data={result}
              onRecalculate={handleRecalculate}
            />
          )}
        </div>

      </div>
    </div>
  );
}