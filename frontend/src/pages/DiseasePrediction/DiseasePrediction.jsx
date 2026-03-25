



// import { useState } from "react";
// import SymptomPanel from "./SymptomPanel";
// import DiagnosisPanel from "./DiagnosisPanel";
// import {
//   predictDisease,
//   getRecommendations,
// } from "../../services/diseaseService";

// export default function DiseasePrediction() {
//   const [prediction, setPrediction] = useState(null);
//   const [recommendations, setRecommendations] = useState(null);

//   const [predicting, setPredicting] = useState(false);
//   const [fetchingPlan, setFetchingPlan] = useState(false);

//   const handleDiagnosis = async (symptoms) => {
//     try {
//       setPrediction(null);
//       setRecommendations(null);

//       setPredicting(true);

//       // Step 1: ML Prediction
//       const predictionResponse = await predictDisease(symptoms);
//       const diseaseName = predictionResponse.result.disease;

//       setPrediction({
//         disease: diseaseName,
//         description: predictionResponse.result.description,
//       });

//       setPredicting(false);

//       // Step 2: Knowledge Retrieval
//       setFetchingPlan(true);

//       const recommendationResponse =
//         await getRecommendations(diseaseName);

//       setRecommendations(recommendationResponse.result);

//     } catch (error) {
//       console.error(error);
//     } finally {
//       setPredicting(false);
//       setFetchingPlan(false);
//     }
//   };

//   return (
//     <div className="relative min-h-screen bg-[#05060f] text-gray-200 py-24 px-6 overflow-hidden">

//       {/* Background Glow */}
//       <div className="absolute -top-40 left-0 w-[500px] h-[500px] bg-purple-600/10 blur-3xl rounded-full pointer-events-none"></div>

//       <div className="max-w-7xl mx-auto relative z-10">

//         {/* ================= HEADER SECTION ================= */}
//         <section className="mb-20 text-center">

//           {/* Small Label */}
//           <p className="text-xs tracking-widest uppercase text-purple-400 mb-4">
//             Core Clinical Module
//           </p>

//           {/* Main Heading (Centered + White Touch Gradient) */}
//           <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-300 to-indigo-500 bg-clip-text text-transparent">
//             Clinical Decision Support System
//           </h1>

//           {/* Divider */}
//           <div className="w-24 h-[2px] bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mb-10 opacity-60"></div>

//           {/* Animated Description (Staggered Reveal) */}
//           <div className="max-w-3xl mx-auto space-y-4 text-gray-400 text-lg leading-relaxed">

//             <p className="animate-fadeUp delay-0">
//               The Disease Prediction & Medical Recommendation system uses AI
//               to analyze symptoms and predict diseases.
//             </p>

//             <p className="animate-fadeUp delay-200">
//               It assesses health risks and suggests personalized treatments—
//               enhancing early diagnosis.
//             </p>

//             <p className="animate-fadeUp delay-400">
//               Designed to improve healthcare decision-making and deliver
//               better patient outcomes.
//             </p>

//           </div>

//         </section>

//         {/* ================= MAIN GRID ================= */}
//         <div className="grid md:grid-cols-2 gap-12">

//           <SymptomPanel
//             onDiagnose={handleDiagnosis}
//             loading={predicting}
//           />

//           <DiagnosisPanel
//             prediction={prediction}
//             recommendations={recommendations}
//             predicting={predicting}
//             fetchingPlan={fetchingPlan}
//           />

//         </div>

//       </div>
//     </div>
//   );
// }


// import { useState } from "react";
// import SymptomPanel from "./SymptomPanel";
// import DiagnosisPanel from "./DiagnosisPanel";
// import {
//   predictDisease,
//   getRecommendations,
// } from "../../services/diseaseService";

// export default function DiseasePrediction() {
//   const [prediction, setPrediction] = useState(null);
//   const [recommendations, setRecommendations] = useState(null);

//   const [predicting, setPredicting] = useState(false);
//   const [fetchingPlan, setFetchingPlan] = useState(false);

//   const handleDiagnosis = async (symptoms) => {
//     try {
//       setPrediction(null);
//       setRecommendations(null);

//       setPredicting(true);

//       // Step 1: ML Prediction
//       const predictionResponse = await predictDisease(symptoms);
//       const diseaseName = predictionResponse.result.disease;

//       setPrediction({
//         disease: diseaseName,
//         description: predictionResponse.result.description,
//       });

//       setPredicting(false);

//       // Step 2: Knowledge Retrieval
//       setFetchingPlan(true);

//       const recommendationResponse =
//         await getRecommendations(diseaseName);

//       setRecommendations(recommendationResponse.result);

//     } catch (error) {
//       console.error(error);
//     } finally {
//       setPredicting(false);
//       setFetchingPlan(false);
//     }
//   };

//   return (
//     // THE VOID: Midnight slate base color
//     <div className="relative min-h-screen bg-[#020403] py-32 px-6 overflow-hidden">

//       {/* BACKGROUND TEXTURE: Fine tech grid matching the homepage */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none z-0"></div>

//       {/* AMBIENT GLOW: Illuminates the header */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.1),transparent_70%)] pointer-events-none z-0"></div>

//       <div className="max-w-7xl mx-auto relative z-10">

//         {/* ================= HEADER SECTION ================= */}
//         <section className="mb-20 text-center flex flex-col items-center">

//           {/* SYSTEM STATUS BADGE: High-tech monospace pill */}
//           <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 border border-emerald-500/20 bg-[#022c22]/30 backdrop-blur-md rounded-full shadow-[0_0_15px_rgba(16,185,129,0.1)]">
//             <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]"></span>
//             <span className="text-emerald-400 font-mono text-[10px] font-bold tracking-[0.2em] uppercase">
//               Core Clinical Module // Active
//             </span>
//           </div>

//           {/* MAIN TITLE: Tightly tracked, ultra-sharp typography */}
//           <h1 className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-white mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.05)]">
//             Clinical Decision <br className="hidden md:block" />
//             <span className="bg-gradient-to-r from-emerald-300 to-teal-600 bg-clip-text text-transparent">
//               Support System
//             </span>
//           </h1>

//           {/* TERMINAL DESCRIPTION: High contrast frosted text */}
//           <div className="max-w-2xl mx-auto space-y-3 text-zinc-300 text-sm md:text-base font-light leading-relaxed">
//             <p className="animate-[fadeIn_0.5s_ease-out]">
//               Neural architecture designed to process symptom telemetry and execute probabilistic disease matching.
//             </p>
//             <p className="animate-[fadeIn_0.5s_ease-out_0.2s_both] text-emerald-100/70">
//               Engineered to assess biological risk vectors and retrieve peer-reviewed treatment protocols in real-time.
//             </p>
//           </div>

//         </section>

//         {/* ================= STACKED UP-DOWN GRID ================= */}
//         {/* Changed from grid-cols-2 to a clean, centered vertical stack */}
//         <div className="flex flex-col gap-10 max-w-4xl mx-auto">

//           <SymptomPanel
//             onDiagnose={handleDiagnosis}
//             loading={predicting}
//           />

//           <DiagnosisPanel
//             prediction={prediction}
//             recommendations={recommendations}
//             predicting={predicting}
//             fetchingPlan={fetchingPlan}
//           />

//         </div>

//       </div>
//     </div>
//   );
// }



// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";
// import SymptomPanel from "./SymptomPanel";
// import DiagnosisPanel from "./DiagnosisPanel";
// import {
//   predictDisease,
//   getRecommendations,
// } from "../../services/diseaseService";

// export default function DiseasePrediction() {
//   const [prediction, setPrediction] = useState(null);
//   const [recommendations, setRecommendations] = useState(null);

//   const [predicting, setPredicting] = useState(false);
//   const [fetchingPlan, setFetchingPlan] = useState(false);

//   const handleDiagnosis = async (symptoms) => {
//     try {
//       setPrediction(null);
//       setRecommendations(null);

//       setPredicting(true);

//       const predictionResponse = await predictDisease(symptoms);
//       const diseaseName = predictionResponse.result.disease;

//       setPrediction({
//         disease: diseaseName,
//         description: predictionResponse.result.description,
//       });

//       setPredicting(false);

//       setFetchingPlan(true);

//       const recommendationResponse =
//         await getRecommendations(diseaseName);

//       setRecommendations(recommendationResponse.result);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setPredicting(false);
//       setFetchingPlan(false);
//     }
//   };

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#020403] via-[#021b16] to-[#020403] px-6 py-28">

//       {/* Neural grid */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.04)_1px,transparent_1px)] bg-[size:42px_42px] pointer-events-none"></div>

//       {/* Glow Orb */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.18),transparent_70%)] blur-3xl opacity-60 pointer-events-none"></div>

//       {/* Subtle noise */}
//       <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none"></div>

//       <div className="relative z-10 max-w-7xl mx-auto">

//         {/* ================= HERO ================= */}

//         <motion.section
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           className="text-center mb-24 flex flex-col items-center"
//         >

//           {/* Status badge */}
//           <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-md rounded-full shadow-[0_0_30px_rgba(16,185,129,0.15)]">
//             <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>

//             <span className="text-emerald-400 text-[11px] font-mono tracking-[0.25em] uppercase">
//               Clinical AI Engine Active
//             </span>
//           </div>

//           {/* Title */}
//           <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white mb-6 leading-[1.05]">

//             AI Clinical Intelligence

//             <span className="block bg-gradient-to-r from-emerald-300 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
//               Decision Platform
//             </span>

//           </h1>

//           {/* Description */}
//           <p className="max-w-2xl text-zinc-400 text-sm md:text-base leading-relaxed">

//             Advanced machine learning infrastructure designed to analyse
//             patient symptom telemetry and generate probabilistic disease
//             predictions supported by medical knowledge retrieval.

//           </p>

//         </motion.section>

//         {/* ================= MAIN GRID ================= */}

//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.4 }}
//           className="grid lg:grid-cols-2 gap-10"
//         >

//           {/* Symptom Panel */}
//           <div className="bg-white/[0.02] border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-[0_0_60px_rgba(16,185,129,0.08)]">

//             <SymptomPanel
//               onDiagnose={handleDiagnosis}
//               loading={predicting}
//             />

//           </div>

//           {/* Diagnosis Panel */}
//           <div className="bg-white/[0.02] border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-[0_0_60px_rgba(16,185,129,0.08)]">

//             <DiagnosisPanel
//               prediction={prediction}
//               recommendations={recommendations}
//               predicting={predicting}
//               fetchingPlan={fetchingPlan}
//             />

//           </div>

//         </motion.div>

//       </div>
//     </div>
//   );
// }


// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import SymptomPanel from "./SymptomPanel";
// import DiagnosisPanel from "./DiagnosisPanel";
// import { predictDisease, getRecommendations } from "../../services/diseaseService";

// export default function DiseasePrediction() {
//   const [prediction, setPrediction] = useState(null);
//   const [recommendations, setRecommendations] = useState(null);
//   const [predicting, setPredicting] = useState(false);
//   const [fetchingPlan, setFetchingPlan] = useState(false);

//   const handleDiagnosis = async (symptoms) => {
//     try {
//       setPrediction(null);
//       setRecommendations(null);
//       setPredicting(true);
//       const predictionResponse = await predictDisease(symptoms);
//       const diseaseName = predictionResponse.result.disease;
//       setPrediction({
//         disease: diseaseName,
//         description: predictionResponse.result.description,
//       });
//       setPredicting(false);
//       setFetchingPlan(true);
//       const recommendationResponse = await getRecommendations(diseaseName);
//       setRecommendations(recommendationResponse.result);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setPredicting(false);
//       setFetchingPlan(false);
//     }
//   };

//   return (
//     <div className="relative min-h-screen bg-[#020403] text-zinc-300 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      
//       {/* BACKGROUND ELEMENTS - Matching your image's atmosphere */}
//       <div className="fixed inset-0 z-0">
//         {/* Subtle Grid - very faint like your screenshot */}
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        
//         {/* Top Centered Emerald Glow */}
//         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08),transparent_70%)] blur-[100px]"></div>
        
//         {/* Particle/Noise Texture */}
//         <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none"></div>
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        
//         {/* ================= HERO SECTION ================= */}
//         <motion.section 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-24"
//         >
//           {/* Scroll/Status Indicator */}
//           <div className="flex flex-col items-center gap-3 mb-10">
//             <span className="text-[10px] font-mono tracking-[0.4em] text-emerald-500/60 uppercase">
//               System Initialize
//             </span>
//             <div className="w-[1px] h-12 bg-gradient-to-b from-emerald-500/50 to-transparent"></div>
//           </div>

//           <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
//             Core AI <span className="text-emerald-400">Intelligence Services</span>
//           </h1>

//           <p className="max-w-2xl mx-auto text-zinc-500 text-sm md:text-base leading-relaxed uppercase tracking-wider font-light">
//             Production-grade healthcare AI systems engineered for <br/>
//             scalability, explainability, and clinical precision.
//           </p>
//         </motion.section>

//         {/* ================= INTERFACE GRID ================= */}
//         <div className="grid lg:grid-cols-2 gap-8 items-start">
          
//           {/* Input Panel Container */}
//           <motion.div 
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.2 }}
//             className="group relative"
//           >
//             {/* Corner Accents for that "Medical Hardware" look */}
//             <div className="absolute -top-[1px] -left-[1px] w-4 h-4 border-t border-l border-emerald-500/40"></div>
            
//             <div className="bg-emerald-950/5 border border-white/5 backdrop-blur-sm p-8 rounded-sm shadow-2xl transition-all duration-500 group-hover:border-emerald-500/20">
//                <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
//                   <h2 className="text-xs font-mono tracking-widest text-emerald-500 uppercase italic">Analysis_Input.sys</h2>
//                   <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,1)]"></div>
//                </div>

//                <SymptomPanel onDiagnose={handleDiagnosis} loading={predicting} />
//             </div>
//           </motion.div>

//           {/* Output Panel Container */}
//           <motion.div 
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.4 }}
//             className="group relative"
//           >
//             {/* Corner Accents */}
//             <div className="absolute -top-[1px] -right-[1px] w-4 h-4 border-t border-r border-emerald-500/40"></div>

//             <div className="bg-[#050706] border border-white/5 backdrop-blur-md p-8 rounded-sm shadow-2xl min-h-[400px]">
//               <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
//                 <h2 className="text-xs font-mono tracking-widest text-zinc-500 uppercase italic">Diagnostic_Output.log</h2>
//                 {predicting && <span className="text-[10px] text-emerald-500 animate-pulse font-mono">EXECUTING_...</span>}
//               </div>

//               <DiagnosisPanel
//                 prediction={prediction}
//                 recommendations={recommendations}
//                 predicting={predicting}
//                 fetchingPlan={fetchingPlan}
//               />
//             </div>
//           </motion.div>

//         </div>
//       </div>
//     </div>
//   );
// }



// "use client";

// import { useState, useRef } from "react";
// import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
// import SymptomPanel from "./SymptomPanel";
// import DiagnosisPanel from "./DiagnosisPanel";
// import { predictDisease, getRecommendations } from "../../services/diseaseService";

// export default function DiseasePrediction() {
//   const [prediction, setPrediction] = useState(null);
//   const [recommendations, setRecommendations] = useState(null);
//   const [predicting, setPredicting] = useState(false);
//   const [fetchingPlan, setFetchingPlan] = useState(false);

//   // --- 3D PERSPECTIVE LOGIC ---
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);

//   // Smooth out the tilt movement
//   const mouseXSpring = useSpring(x);
//   const mouseYSpring = useSpring(y);

//   const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
//   const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const width = rect.width;
//     const height = rect.height;
//     const mouseX = e.clientX - rect.left;
//     const mouseY = e.clientY - rect.top;
//     const xPct = mouseX / width - 0.5;
//     const yPct = mouseY / height - 0.5;
//     x.set(xPct);
//     y.set(yPct);
//   };

//   const handleMouseLeave = () => {
//     x.set(0);
//     y.set(0);
//   };

//   const handleDiagnosis = async (symptoms) => {
//     try {
//       setPrediction(null);
//       setRecommendations(null);
//       setPredicting(true);
//       const predictionResponse = await predictDisease(symptoms);
//       const diseaseName = predictionResponse.result.disease;
//       setPrediction({
//         disease: diseaseName,
//         description: predictionResponse.result.description,
//       });
//       setPredicting(false);
//       setFetchingPlan(true);
//       const recommendationResponse = await getRecommendations(diseaseName);
//       setRecommendations(recommendationResponse.result);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setPredicting(false);
//       setFetchingPlan(false);
//     }
//   };

//   return (
//     <div 
//       className="relative min-h-screen bg-[#020403] text-zinc-300 font-sans selection:bg-emerald-500/30 overflow-hidden cursor-default"
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//     >
      
//       {/* 1. ATMOSPHERIC BACKGROUND LAYERS */}
//       <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
//         {/* Advanced 3D Floor Grid */}
//         <div 
//           className="absolute inset-0 opacity-[0.1]" 
//           style={{ 
//             backgroundImage: `linear-gradient(#10b981 1px, transparent 1px), linear-gradient(90deg, #10b981 1px, transparent 1px)`,
//             backgroundSize: '40px 40px',
//             maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
//             transform: 'perspective(1000px) rotateX(60deg) translateY(200px) scale(2)',
//           }} 
//         />

//         {/* Dynamic Glow Orbs */}
//         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/20 blur-[120px] rounded-full animate-pulse" />
//         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        
//         {/* ================= HUD HERO SECTION ================= */}
//         <motion.section 
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1, ease: "easeOut" }}
//           className="text-center mb-16"
//         >
//           <div className="flex flex-col items-center gap-4 mb-8">
//             <div className="flex gap-1">
//                 {[...Array(3)].map((_, i) => (
//                     <motion.div 
//                         key={i}
//                         animate={{ opacity: [0.2, 1, 0.2] }}
//                         transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
//                         className="w-12 h-[2px] bg-emerald-500/40"
//                     />
//                 ))}
//             </div>
//             <span className="text-[10px] font-mono tracking-[0.5em] text-emerald-400 uppercase">
//               Neural Link Interface v4.0
//             </span>
//           </div>

//           <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 uppercase">
//             Disease <span className="text-transparent bg-clip-text bg-gradient-to-b from-emerald-300 to-emerald-600">Prediction</span>
//           </h1>

//           <p className="max-w-xl mx-auto text-zinc-500 text-xs font-mono uppercase tracking-[0.2em] leading-relaxed">
//             Biometric analysis engine // Secure clinical diagnostic environment
//           </p>
//         </motion.section>

//         {/* ================= 3D INTERACTIVE INTERFACE ================= */}
//         <motion.div 
//           style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
//           className="grid lg:grid-cols-2 gap-10 perspective-1000"
//         >
          
//           {/* LEFT: Input Panel */}
//           <motion.div 
//             className="group relative"
//             style={{ transformStyle: "preserve-3d" }}
//           >
//             {/* 3D Depth Shadow */}
//             <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-xl" />
            
//             <div className="relative bg-zinc-900/40 border border-emerald-500/20 backdrop-blur-md p-10 rounded-xl shadow-2xl overflow-hidden group-hover:border-emerald-500/40 transition-colors">
//                {/* Internal Scanline Effect */}
//                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none" />
               
//                <div className="flex items-center justify-between mb-10">
//                   <div className="space-y-1">
//                     <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Analysis_Input.sys</h2>
//                     <div className="h-[1px] w-24 bg-gradient-to-r from-emerald-500 to-transparent" />
//                   </div>
//                   <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_#10b981]" />
//                </div>

//                <SymptomPanel onDiagnose={handleDiagnosis} loading={predicting} />
//             </div>
//           </motion.div>

//           {/* RIGHT: Output Panel */}
//           <motion.div 
//             className="group relative"
//             style={{ transformStyle: "preserve-3d" }}
//           >
//             <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-xl" />

//             <div className="relative bg-[#050706]/90 border border-white/5 backdrop-blur-xl p-10 rounded-xl shadow-2xl min-h-[500px]">
//               <div className="flex items-center justify-between mb-10">
//                 <div className="space-y-1">
//                   <h2 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Diagnostic_Output.log</h2>
//                   <div className="h-[1px] w-24 bg-gradient-to-r from-zinc-700 to-transparent" />
//                 </div>
//                 {predicting && (
//                   <span className="text-[10px] text-emerald-400 font-mono tracking-tighter">
//                     [ PROCESSING DATA... ]
//                   </span>
//                 )}
//               </div>

//               <DiagnosisPanel
//                 prediction={prediction}
//                 recommendations={recommendations}
//                 predicting={predicting}
//                 fetchingPlan={fetchingPlan}
//               />
//             </div>
//           </motion.div>

//         </motion.div>

//         {/* Footer Hardware Info */}
//         <div className="mt-16 flex justify-between items-center opacity-30 text-[9px] font-mono uppercase tracking-[0.3em]">
//             <span>Hardware: AI-Accelerated Node</span>
//             <span>Latency: 14ms</span>
//             <span>Encryption: AES-256-GCM</span>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import SymptomPanel from "./SymptomPanel";
import DiagnosisPanel from "./DiagnosisPanel";
import { predictDisease, getRecommendations } from "../../services/diseaseService";

export default function DiseasePrediction() {
  const [prediction, setPrediction] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [predicting, setPredicting] = useState(false);
  const [fetchingPlan, setFetchingPlan] = useState(false);

  // --- 3D PERSPECTIVE LOGIC ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth out the tilt movement
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleDiagnosis = async (symptoms) => {
    try {
      setPrediction(null);
      setRecommendations(null);
      setPredicting(true);
      
      const predictionResponse = await predictDisease(symptoms);
      const diseaseName = predictionResponse.result.disease;
      
      setPrediction({
        disease: diseaseName,
        description: predictionResponse.result.description,
      });
      setPredicting(false);
      
      setFetchingPlan(true);
      const recommendationResponse = await getRecommendations(diseaseName);
      setRecommendations(recommendationResponse.result);
    } catch (error) {
      console.error(error);
    } finally {
      setPredicting(false);
      setFetchingPlan(false);
    }
  };

  return (
    <div 
      className="relative min-h-screen bg-[#020403] text-zinc-300 font-sans selection:bg-emerald-500/30 overflow-hidden cursor-default"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      
      {/* --- ATMOSPHERIC BACKGROUND LAYERS --- */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Standardized 3D Perspective Grid */}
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
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        
        {/* ================= HUD HERO SECTION ================= */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-16"
        >
          {/* Top HUD Text */}
          <div className="flex flex-col items-center gap-4 mb-8">
            <span className="text-[10px] font-mono tracking-[0.5em] text-emerald-500 uppercase">
              Neural Link Interface v4.0
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 uppercase">
            Disease <span className="text-transparent bg-clip-text bg-gradient-to-b from-emerald-400 to-emerald-600">Prediction</span>
          </h1>

          <p className="max-w-xl mx-auto text-zinc-500 text-[10px] font-mono uppercase tracking-[0.2em] leading-relaxed mb-12">
            Biometric analysis engine // Secure clinical diagnostic environment
          </p>

          {/* Terminal-Style Animated Paragraphs */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.2 } },
            }}
            className="max-w-2xl mx-auto text-xs md:text-sm font-mono text-zinc-400 leading-relaxed text-left border-l border-emerald-500/20 pl-6 space-y-4"
          >
            {[
              "> INIT: Symptomatology biometric engine online...",
              "> ANALYZING: Patient physiological markers and systemic symptoms...",
              "> GOAL: Execute diagnostic inference and generate actionable clinical pathways."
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

        {/* ================= 3D INTERACTIVE INTERFACE ================= */}
        <motion.div 
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="grid lg:grid-cols-2 gap-10 perspective-1000"
        >
          
          {/* LEFT: Input Panel */}
          <motion.div className="group relative" style={{ transformStyle: "preserve-3d" }}>
            {/* 3D Depth Shadow */}
            <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-2xl" />
            
            <div className="relative bg-zinc-900/40 border border-emerald-500/20 backdrop-blur-md p-8 md:p-10 rounded-2xl shadow-2xl overflow-hidden hover:border-emerald-500/40 transition-colors h-full">
               {/* Internal Scanline Effect */}
               <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none" />
               
               {/* Panel Header */}
               <div className="flex items-center justify-between mb-10 border-b border-emerald-500/10 pb-4 relative z-10">
                 <div className="space-y-1">
                   <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Analysis_Input.sys</h2>
                   <div className="h-[1px] w-16 bg-gradient-to-r from-emerald-500 to-transparent" />
                 </div>
                 <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5">
                   <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
                   <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest">Ready</span>
                 </div>
               </div>

               <div className="relative z-10">
                 <SymptomPanel onDiagnose={handleDiagnosis} loading={predicting} />
               </div>
            </div>
          </motion.div>

          {/* RIGHT: Output Panel */}
          <motion.div className="group relative" style={{ transformStyle: "preserve-3d" }}>
            <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-2xl" />

            <div className="relative bg-[#050706]/80 border border-emerald-500/20 backdrop-blur-xl p-8 md:p-10 rounded-2xl shadow-2xl min-h-[500px] hover:border-emerald-500/40 transition-colors h-full">
               <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none rounded-2xl" />

              {/* Panel Header */}
              <div className="flex items-center justify-between mb-10 border-b border-emerald-500/10 pb-4 relative z-10">
                <div className="space-y-1">
                  <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Diagnostic_Output.log</h2>
                  <div className="h-[1px] w-16 bg-gradient-to-r from-emerald-500 to-transparent" />
                </div>
                {predicting && (
                  <span className="text-[10px] text-emerald-400 font-mono tracking-tighter animate-pulse">
                    [ PROCESSING DATA... ]
                  </span>
                )}
              </div>

              <div className="relative z-10">
                <DiagnosisPanel
                  prediction={prediction}
                  recommendations={recommendations}
                  predicting={predicting}
                  fetchingPlan={fetchingPlan}
                />
              </div>
            </div>
          </motion.div>

        </motion.div>

        {/* Footer Hardware Info */}
        <div className="mt-20 flex justify-between items-center opacity-40 text-[9px] font-mono uppercase tracking-[0.3em] border-t border-white/5 pt-6">
            <span>Hardware: AI-Accelerated Node</span>
            <span>Latency: 14ms</span>
            <span>Encryption: AES-256-GCM</span>
        </div>
      </div>
    </div>
  );
}