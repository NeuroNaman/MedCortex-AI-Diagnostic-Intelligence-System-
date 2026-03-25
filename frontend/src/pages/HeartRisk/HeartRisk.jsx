


// import { useState } from "react";
// import { motion } from "framer-motion";
// import IntakeForm from "./IntakeForm";
// import LoadingConsole from "./LoadingConsole";
// import RiskDashboard from "./RiskDashboard";
// import { assessHeartRisk } from "../../services/heartService";

// export default function HeartRisk() {
//   const [mode, setMode] = useState("intake");
//   const [result, setResult] = useState(null);

//   const handleSubmit = async (formData) => {
//     try {
//       setMode("loading");

//       const response = await assessHeartRisk(formData);
//       setResult(response.result);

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

//   return (
//     <div className="relative min-h-screen bg-[#05060f] text-gray-200 px-6 py-20 overflow-hidden">

//       {/* Subtle Background Glow */}
//       <div className="absolute -top-40 left-0 w-[500px] h-[500px] bg-purple-600/10 blur-3xl rounded-full pointer-events-none"></div>

//       <div className="max-w-7xl mx-auto relative z-10">

//         {/* ================= HEADER SECTION ================= */}
//         {mode === "intake" && (
//           <section className="text-center mb-20">

//             <p className="text-xs tracking-widest uppercase text-purple-400 mb-4">
//               Core Risk Analytics Engine
//             </p>

//             <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white via-purple-300 to-indigo-500 bg-clip-text text-transparent mb-8">
//               Cardiovascular Risk Intelligence
//             </h1>

//             {/* Fade Stagger Animated Paragraph */}
//             <motion.div
//               initial="hidden"
//               animate="visible"
//               variants={{
//                 hidden: {},
//                 visible: {
//                   transition: {
//                     staggerChildren: 0.2,
//                   },
//                 },
//               }}
//               className="max-w-3xl mx-auto text-lg text-gray-400 leading-relaxed"
//             >
//               {[
//                 "The AI-Powered Heart Disease Risk Assessment platform provides tailored cardiovascular risk scores using advanced ensemble learning techniques.",
//                 "It analyzes demographic, clinical, behavioral, and lifestyle factors to generate probabilistic risk stratification.",
//                 "The system delivers explainable AI insights and actionable clinical recommendations to support early intervention and preventive care.",
//               ].map((line, index) => (
//                 <motion.p
//                   key={index}
//                   variants={{
//                     hidden: { opacity: 0, y: 10 },
//                     visible: { opacity: 1, y: 0 },
//                   }}
//                   transition={{ duration: 0.6 }}
//                   className="mb-4"
//                 >
//                   {line}
//                 </motion.p>
//               ))}
//             </motion.div>

//           </section>
//         )}

//         {/* ================= MODULE STATES ================= */}
//         {mode === "intake" && (
//           <IntakeForm onSubmit={handleSubmit} />
//         )}

//         {mode === "loading" && <LoadingConsole />}

//         {mode === "dashboard" && (
//           <RiskDashboard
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
import IntakeForm from "./IntakeForm";
import LoadingConsole from "./LoadingConsole";
import RiskDashboard from "./RiskDashboard";
import { assessHeartRisk } from "../../services/heartService";

export default function HeartRisk() {
  const [mode, setMode] = useState("intake");
  const [result, setResult] = useState(null);

  const handleSubmit = async (formData) => {
    try {
      setMode("loading");

      const response = await assessHeartRisk(formData);
      setResult(response.result);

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

      {/* --- ATMOSPHERIC BACKGROUND LAYERS (From Reference) --- */}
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
              Heart Risk <span className="text-transparent bg-clip-text bg-gradient-to-b from-emerald-400 to-emerald-600">Prediction</span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-2xl mx-auto text-zinc-500 text-[10px] font-mono uppercase tracking-[0.2em] leading-relaxed mb-16">
              Biometric analysis engine // Secure clinical diagnostic environment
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
              className="max-w-2xl mx-auto text-xs md:text-sm font-mono text-zinc-400 leading-relaxed text-left border-l border-emerald-500/20 pl-6 space-y-4"
            >
              {[
                "> INIT: AI-Powered Cardiovascular Risk Assessment engine...",
                "> ANALYZING: Demographic, clinical, behavioral, and lifestyle telemetry...",
                "> GOAL: Generating probabilistic risk stratification and actionable clinical insights."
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
            <IntakeForm onSubmit={handleSubmit} />
          )}

          {mode === "loading" && <LoadingConsole />}

          {mode === "dashboard" && (
            <RiskDashboard
              data={result}
              onRecalculate={handleRecalculate}
            />
          )}
        </div>

      </div>
    </div>
  );
}

