// import { useState, useEffect } from "react";
// import RecommendationTabs from "./RecommendationTabs";
// import { getRecommendations } from "../../services/diseaseService";

// export default function DiagnosisPanel({
//   prediction,
//   predicting,
// }) {
//   const [activeTab, setActiveTab] = useState("diagnosis");
//   const [exploreInput, setExploreInput] = useState("");
//   const [exploreData, setExploreData] = useState(null);
//   const [exploreLoading, setExploreLoading] = useState(false);
//   const [cache, setCache] = useState({});
//   const [showSuggestions, setShowSuggestions] = useState(false);

//   // 🔹 Auto-fill Explorer input (but do NOT auto-fetch)
//   useEffect(() => {
//     if (prediction?.disease) {
//       setExploreInput(prediction.disease);
//     }
//   }, [prediction]);

//   const diseaseSuggestions = [
//     "GERD",
//     "Hepatitis C",
//     "Diabetes",
//     "Hypertension",
//     "Malaria",
//     "Migraine",
//   ];

//   const handleExplore = async () => {
//     const disease = exploreInput.trim();
//     if (!disease) return;

//     // 🔹 Check cache first
//     if (cache[disease]) {
//       setExploreData(cache[disease]);
//       return;
//     }

//     try {
//       setExploreLoading(true);
//       setExploreData(null);

//       const response = await getRecommendations(disease);

//       // Save in cache
//       setCache(prev => ({
//         ...prev,
//         [disease]: response.result,
//       }));

//       setExploreData(response.result);

//     } catch (error) {
//       console.error(error);
//     } finally {
//       setExploreLoading(false);
//     }
//   };

//   return (
//     <div className="bg-[#0b1020] border border-purple-500/20 rounded-3xl p-8 shadow-lg relative">

//       {/* ================= TAB HEADER ================= */}
//       <div className="flex gap-6 mb-8">
//         <button
//           onClick={() => setActiveTab("diagnosis")}
//           className={`px-4 py-2 rounded-lg transition ${
//             activeTab === "diagnosis"
//               ? "bg-purple-500 text-white"
//               : "bg-purple-500/10 text-purple-300 hover:bg-purple-500/20"
//           }`}
//         >
//           AI Diagnosis
//         </button>

//         <button
//           onClick={() => setActiveTab("explorer")}
//           className={`px-4 py-2 rounded-lg transition ${
//             activeTab === "explorer"
//               ? "bg-purple-500 text-white"
//               : "bg-purple-500/10 text-purple-300 hover:bg-purple-500/20"
//           }`}
//         >
//           Disease Explorer
//         </button>
//       </div>

//       {/* ================= DIAGNOSIS TAB ================= */}
//       {activeTab === "diagnosis" && (
//         <div className="animate-fadeIn">

//           {predicting && (
//             <p className="text-purple-400 animate-pulse">
//               AI Engine analyzing symptoms...
//             </p>
//           )}

//           {!predicting && prediction && (
//             <>
//               <h3 className="text-3xl font-bold text-purple-400 mb-4">
//                 {prediction.disease}
//               </h3>

//               {prediction.description && (
//                 <p className="text-gray-400 mb-6">
//                   {prediction.description}
//                 </p>
//               )}
//             </>
//           )}

//           {!prediction && !predicting && (
//             <p className="text-gray-500">
//               Diagnosis results will appear here.
//             </p>
//           )}
//         </div>
//       )}

//       {/* ================= EXPLORER TAB ================= */}
//       {activeTab === "explorer" && (
//         <div className="animate-fadeIn relative">

//           {/* Search Input */}
//           <div className="flex gap-3 mb-4 relative">
//             <input
//               value={exploreInput}
//               onChange={(e) => {
//                 setExploreInput(e.target.value);
//                 setShowSuggestions(true);
//               }}
//               placeholder="Enter disease name..."
//               className="flex-1 bg-[#05060f] border border-purple-500/20 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500"
//             />

//             <button
//               onClick={handleExplore}
//               className="bg-gradient-to-r from-purple-500 to-indigo-500 px-5 py-3 rounded-xl hover:opacity-90 transition"
//             >
//               Fetch
//             </button>
//           </div>

//           {/* Autocomplete Suggestions */}
//           {showSuggestions && exploreInput && (
//             <div className="bg-[#111827] border border-purple-500/20 rounded-xl max-h-40 overflow-y-auto mb-4">
//               {diseaseSuggestions
//                 .filter(d =>
//                   d.toLowerCase().includes(exploreInput.toLowerCase())
//                 )
//                 .map((suggestion, index) => (
//                   <div
//                     key={index}
//                     onClick={() => {
//                       setExploreInput(suggestion);
//                       setShowSuggestions(false);
//                     }}
//                     className="px-4 py-2 hover:bg-purple-500/10 cursor-pointer text-sm"
//                   >
//                     {suggestion}
//                   </div>
//                 ))}
//             </div>
//           )}

//           {/* Skeleton Loader */}
//           {exploreLoading && (
//             <div className="space-y-3">
//               {[...Array(6)].map((_, i) => (
//                 <div
//                   key={i}
//                   className="h-4 bg-purple-500/10 rounded-md animate-pulse"
//                 />
//               ))}
//             </div>
//           )}

//           {/* Cached Badge */}
//           {exploreData && cache[exploreInput] && !exploreLoading && (
//             <div className="text-xs text-purple-400 mb-2">
//               Loaded from cache
//             </div>
//           )}

//           {/* Result */}
//           {exploreData && !exploreLoading && (
//             <>
//               <h3 className="text-3xl font-bold text-purple-400 mb-4">
//                 {exploreData.disease}
//               </h3>

//               {exploreData.description && (
//                 <p className="text-gray-400 mb-6">
//                   {exploreData.description}
//                 </p>
//               )}

//               <RecommendationTabs result={exploreData} />
//             </>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import RecommendationTabs from "./RecommendationTabs";
// import { getRecommendations } from "../../services/diseaseService";

// export default function DiagnosisPanel({
//   prediction,
//   predicting,
// }) {
//   const [activeTab, setActiveTab] = useState("diagnosis");
//   const [exploreInput, setExploreInput] = useState("");
//   const [exploreData, setExploreData] = useState(null);
//   const [exploreLoading, setExploreLoading] = useState(false);
//   const [cache, setCache] = useState({});
//   const [showSuggestions, setShowSuggestions] = useState(false);

//   // Auto-fill Explorer input (but do NOT auto-fetch)
//   useEffect(() => {
//     if (prediction?.disease) {
//       setExploreInput(prediction.disease);
//     }
//   }, [prediction]);

//   const diseaseSuggestions = [
//     "GERD",
//     "Hepatitis C",
//     "Diabetes",
//     "Hypertension",
//     "Malaria",
//     "Migraine",
//   ];

//   const handleExplore = async () => {
//     const disease = exploreInput.trim();
//     if (!disease) return;

//     // Check cache first
//     if (cache[disease]) {
//       setExploreData(cache[disease]);
//       return;
//     }

//     try {
//       setExploreLoading(true);
//       setExploreData(null);

//       const response = await getRecommendations(disease);

//       // Save in cache
//       setCache(prev => ({
//         ...prev,
//         [disease]: response.result,
//       }));

//       setExploreData(response.result);

//     } catch (error) {
//       console.error(error);
//     } finally {
//       setExploreLoading(false);
//     }
//   };

//   return (
//     <div className="bg-[#02180f]/60 backdrop-blur-xl border border-emerald-800/40 rounded-[2rem] p-8 lg:p-12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_15px_40px_-10px_rgba(0,0,0,0.7)] relative overflow-hidden min-h-[500px]">

//       {/* Subtle Background Glow inside the panel */}
//       <div className="absolute bottom-0 right-0 w-full h-1/2 bg-[radial-gradient(ellipse_at_bottom_right,rgba(52,211,153,0.05),transparent_70%)] pointer-events-none"></div>

//       <div className="relative z-10">
        
//         {/* ================= TAB HEADER ================= */}
//         <div className="flex gap-8 mb-10 border-b border-emerald-800/50">
//           <button
//             onClick={() => setActiveTab("diagnosis")}
//             className={`pb-4 text-[11px] font-mono tracking-[0.2em] uppercase transition-all duration-300 relative ${
//               activeTab === "diagnosis"
//                 ? "text-emerald-400"
//                 : "text-zinc-500 hover:text-emerald-200"
//             }`}
//           >
//             Telemetry Output
//             {activeTab === "diagnosis" && (
//               <div className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-400 shadow-[0_0_10px_#34d399]"></div>
//             )}
//           </button>

//           <button
//             onClick={() => setActiveTab("explorer")}
//             className={`pb-4 text-[11px] font-mono tracking-[0.2em] uppercase transition-all duration-300 relative ${
//               activeTab === "explorer"
//                 ? "text-emerald-400"
//                 : "text-zinc-500 hover:text-emerald-200"
//             }`}
//           >
//             Database Query
//             {activeTab === "explorer" && (
//               <div className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-400 shadow-[0_0_10px_#34d399]"></div>
//             )}
//           </button>
//         </div>

//         {/* ================= DIAGNOSIS TAB ================= */}
//         {activeTab === "diagnosis" && (
//           <div className="animate-[fadeIn_0.5s_ease-out]">

//             {/* PREDICTING / SCANNING STATE */}
//             {predicting && (
//               <div className="flex flex-col items-center justify-center py-24">
//                 <div className="relative w-24 h-24 flex items-center justify-center mb-6">
//                   <div className="absolute inset-0 border border-emerald-500/20 rounded-full animate-[spin_3s_linear_infinite]"></div>
//                   <div className="absolute inset-2 border-t-2 border-emerald-400 rounded-full animate-[spin_1.5s_linear_infinite_reverse]"></div>
//                   <div className="absolute inset-6 border border-dashed border-emerald-500/40 rounded-full animate-[spin_4s_linear_infinite]"></div>
//                   <span className="text-emerald-400 font-mono text-[10px] animate-pulse tracking-[0.3em]">SCAN</span>
//                 </div>
//                 <p className="text-emerald-500/70 font-mono text-[11px] tracking-[0.2em] uppercase animate-pulse">
//                   Correlating Physiological Markers...
//                 </p>
//               </div>
//             )}

//             {/* RESULT STATE */}
//             {!predicting && prediction && (
//               <div className="animate-[fadeIn_0.4s_ease-out]">
//                 {/* Security / Confidence Badge */}
//                 <div className="inline-flex items-center gap-3 px-3 py-1.5 mb-6 border border-emerald-500/30 bg-emerald-900/30 rounded shadow-[0_0_10px_rgba(16,185,129,0.1)]">
//                   <span className="relative flex h-2 w-2">
//                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//                     <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
//                   </span>
//                   <span className="text-emerald-300 font-mono text-[10px] tracking-[0.2em] uppercase">
//                     Primary Diagnosis Locked
//                   </span>
//                 </div>

//                 <h3 className="text-4xl lg:text-5xl font-semibold text-white tracking-tight mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
//                   {prediction.disease}
//                 </h3>

//                 {prediction.description && (
//                   <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-8 font-light">
//                     {prediction.description}
//                   </p>
//                 )}

//                 <RecommendationTabs result={prediction} />
//               </div>
//             )}

//             {/* EMPTY STATE */}
//             {!prediction && !predicting && (
//               <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-emerald-900/50 rounded-xl bg-[#010a06]/40">
//                 <svg className="w-8 h-8 text-emerald-900 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                 </svg>
//                 <p className="text-zinc-600 font-mono text-[11px] tracking-[0.2em] uppercase">
//                   [ Awaiting System Input ]
//                 </p>
//               </div>
//             )}
//           </div>
//         )}

//         {/* ================= EXPLORER TAB ================= */}
//         {activeTab === "explorer" && (
//           <div className="animate-[fadeIn_0.5s_ease-out] relative">

//             {/* Search Input - Terminal Style */}
//             <div className="flex flex-col sm:flex-row gap-4 mb-6 relative">
//               <div className="relative flex-1">
//                 <span className="absolute left-5 top-1/2 -translate-y-1/2 text-emerald-500 font-mono text-lg font-bold">
//                   {'>'}
//                 </span>
//                 <input
//                   value={exploreInput}
//                   onChange={(e) => {
//                     setExploreInput(e.target.value);
//                     setShowSuggestions(true);
//                   }}
//                   placeholder="QUERY_DISEASE_DATABASE..."
//                   className="w-full bg-[#010a06] border border-emerald-800/60 rounded-xl pl-12 pr-6 py-5 text-emerald-100 font-mono text-sm tracking-wide placeholder-zinc-600 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all"
//                 />
//               </div>

//               <button
//                 onClick={handleExplore}
//                 className="bg-[#022c22] border border-emerald-500/40 text-emerald-300 font-bold font-mono text-xs tracking-[0.2em] uppercase px-10 py-5 rounded-xl hover:bg-emerald-800 hover:border-emerald-300 hover:text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300"
//               >
//                 Execute
//               </button>
//             </div>

//             {/* Autocomplete Suggestions */}
//             {showSuggestions && exploreInput && (
//               <div className="absolute top-[80px] left-0 w-full sm:w-[calc(100%-140px)] bg-[#010a06]/95 backdrop-blur-xl border border-emerald-800/50 rounded-xl max-h-48 overflow-y-auto z-50 shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
//                 {diseaseSuggestions
//                   .filter(d =>
//                     d.toLowerCase().includes(exploreInput.toLowerCase())
//                   )
//                   .map((suggestion, index) => (
//                     <div
//                       key={index}
//                       onClick={() => {
//                         setExploreInput(suggestion);
//                         setShowSuggestions(false);
//                       }}
//                       className="px-6 py-4 hover:bg-emerald-900/40 border-b border-emerald-900/30 last:border-0 cursor-pointer text-sm text-emerald-100/70 hover:text-emerald-300 transition-colors font-mono tracking-wider"
//                     >
//                       {suggestion}
//                     </div>
//                   ))}
//               </div>
//             )}

//             {/* Skeleton Loader - High Tech Shimmer */}
//             {exploreLoading && (
//               <div className="space-y-4 mt-10">
//                 {[...Array(4)].map((_, i) => (
//                   <div key={i} className="relative overflow-hidden h-8 bg-emerald-950/20 rounded-md border border-emerald-900/20">
//                     <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent"></div>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* Cached Badge */}
//             {exploreData && cache[exploreInput] && !exploreLoading && (
//               <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-emerald-950/30 border border-emerald-800/50 mb-4 mt-2">
//                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
//                 <span className="text-[9px] text-emerald-400 font-mono tracking-[0.2em] uppercase">
//                   SYS_CACHE_HIT
//                 </span>
//               </div>
//             )}

//             {/* Result Output */}
//             {exploreData && !exploreLoading && (
//               <div className="mt-8 animate-[fadeIn_0.4s_ease-out]">
//                 <h3 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4 border-b border-emerald-800/50 pb-6">
//                   {exploreData.disease}
//                 </h3>

//                 {exploreData.description && (
//                   <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-10 font-light">
//                     {exploreData.description}
//                   </p>
//                 )}

//                 <RecommendationTabs result={exploreData} />
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       <style dangerouslySetInnerHTML={{__html: `
//         @keyframes shimmer {
//           100% { transform: translateX(100%); }
//         }
//       `}} />
//     </div>
//   );
// }

// "use client";

// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import RecommendationTabs from "./RecommendationTabs";
// import { getRecommendations } from "../../services/diseaseService";

// export default function DiagnosisPanel({ prediction, predicting }) {

//   const [activeTab, setActiveTab] = useState("diagnosis");
//   const [exploreInput, setExploreInput] = useState("");
//   const [exploreData, setExploreData] = useState(null);
//   const [exploreLoading, setExploreLoading] = useState(false);
//   const [cache, setCache] = useState({});
//   const [showSuggestions, setShowSuggestions] = useState(false);

//   useEffect(() => {
//     if (prediction?.disease) {
//       setExploreInput(prediction.disease);
//     }
//   }, [prediction]);

//   const diseaseSuggestions = [
//     "GERD",
//     "Hepatitis C",
//     "Diabetes",
//     "Hypertension",
//     "Malaria",
//     "Migraine",
//   ];

//   const handleExplore = async () => {
//     const disease = exploreInput.trim();
//     if (!disease) return;

//     if (cache[disease]) {
//       setExploreData(cache[disease]);
//       return;
//     }

//     try {
//       setExploreLoading(true);
//       setExploreData(null);

//       const response = await getRecommendations(disease);

//       setCache(prev => ({
//         ...prev,
//         [disease]: response.result,
//       }));

//       setExploreData(response.result);

//     } catch (error) {
//       console.error(error);
//     } finally {
//       setExploreLoading(false);
//     }
//   };

//   return (

//     <div className="relative bg-white/[0.02] border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-[0_0_60px_rgba(16,185,129,0.08)] min-h-[520px] overflow-hidden">

//       {/* Glow */}
//       <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-[radial-gradient(circle,rgba(16,185,129,0.18),transparent_70%)] blur-3xl pointer-events-none"></div>

//       <div className="relative z-10">

//         {/* Tabs */}
//         <div className="flex gap-8 mb-10 border-b border-white/10">

//           {["diagnosis","explorer"].map(tab => (

//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`pb-4 text-xs font-mono tracking-[0.2em] uppercase transition ${
//                 activeTab === tab
//                   ? "text-emerald-400"
//                   : "text-zinc-500 hover:text-emerald-200"
//               }`}
//             >

//               {tab === "diagnosis"
//                 ? "Telemetry Output"
//                 : "Database Query"}

//             </button>

//           ))}

//         </div>

//         {/* DIAGNOSIS TAB */}

//         {activeTab === "diagnosis" && (

//           <motion.div
//             initial={{opacity:0}}
//             animate={{opacity:1}}
//           >

//             {/* AI SCAN */}

//             {predicting && (

//               <div className="flex flex-col items-center justify-center py-24">

//                 <div className="w-20 h-20 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mb-6"></div>

//                 <p className="text-emerald-400 text-xs font-mono tracking-[0.2em] uppercase animate-pulse">
//                   Running Neural Diagnosis...
//                 </p>

//               </div>

//             )}

//             {/* RESULT */}

//             {!predicting && prediction && (

//               <motion.div
//                 initial={{opacity:0,y:20}}
//                 animate={{opacity:1,y:0}}
//               >

//                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 mb-6">

//                   <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>

//                   <span className="text-emerald-400 text-[10px] font-mono tracking-widest uppercase">
//                     Diagnosis Complete
//                   </span>

//                 </div>

//                 <h3 className="text-4xl font-semibold text-white tracking-tight mb-4">

//                   {prediction.disease}

//                 </h3>

//                 {prediction.description && (

//                   <p className="text-zinc-400 text-sm leading-relaxed mb-8">

//                     {prediction.description}

//                   </p>

//                 )}

//                 <RecommendationTabs result={prediction} />

//               </motion.div>

//             )}

//             {/* EMPTY */}

//             {!prediction && !predicting && (

//               <div className="flex flex-col items-center justify-center py-24 border border-dashed border-white/10 rounded-xl text-center">

//                 <p className="text-zinc-500 text-xs font-mono tracking-[0.2em] uppercase">
//                   Awaiting Diagnosis Input
//                 </p>

//               </div>

//             )}

//           </motion.div>

//         )}

//         {/* EXPLORER TAB */}

//         {activeTab === "explorer" && (

//           <motion.div
//             initial={{opacity:0}}
//             animate={{opacity:1}}
//             className="relative"
//           >

//             {/* SEARCH */}

//             <div className="flex gap-3 mb-6">

//               <input
//                 value={exploreInput}
//                 onChange={(e) => {
//                   setExploreInput(e.target.value);
//                   setShowSuggestions(true);
//                 }}
//                 placeholder="Search disease database..."
//                 className="flex-1 bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-400 transition"
//               />

//               <button
//                 onClick={handleExplore}
//                 className="px-6 py-4 rounded-xl bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition"
//               >
//                 Search
//               </button>

//             </div>

//             {/* Suggestions */}

//             {showSuggestions && exploreInput && (

//               <div className="absolute top-[70px] left-0 w-full bg-black/80 border border-white/10 rounded-xl z-40">

//                 {diseaseSuggestions
//                   .filter(d =>
//                     d.toLowerCase().includes(exploreInput.toLowerCase())
//                   )
//                   .map((s,index) => (

//                     <div
//                       key={index}
//                       onClick={()=>{
//                         setExploreInput(s)
//                         setShowSuggestions(false)
//                       }}
//                       className="px-5 py-3 text-sm text-zinc-300 hover:bg-emerald-500/10 cursor-pointer"
//                     >

//                       {s}

//                     </div>

//                   ))}

//               </div>

//             )}

//             {/* LOADING */}

//             {exploreLoading && (

//               <div className="text-zinc-500 text-sm mt-10 font-mono">
//                 Loading clinical data...
//               </div>

//             )}

//             {/* RESULT */}

//             {exploreData && !exploreLoading && (

//               <motion.div
//                 initial={{opacity:0,y:20}}
//                 animate={{opacity:1,y:0}}
//                 className="mt-8"
//               >

//                 <h3 className="text-3xl font-semibold text-white mb-4">

//                   {exploreData.disease}

//                 </h3>

//                 {exploreData.description && (

//                   <p className="text-zinc-400 text-sm leading-relaxed mb-8">

//                     {exploreData.description}

//                   </p>

//                 )}

//                 <RecommendationTabs result={exploreData} />

//               </motion.div>

//             )}

//           </motion.div>

//         )}

//       </div>

//     </div>

//   );
// }

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RecommendationTabs from "./RecommendationTabs";
import { getRecommendations } from "../../services/diseaseService";

export default function DiagnosisPanel({ prediction, predicting }) {
  const [activeTab, setActiveTab] = useState("diagnosis");
  const [exploreInput, setExploreInput] = useState("");
  const [exploreData, setExploreData] = useState(null);
  const [exploreLoading, setExploreLoading] = useState(false);
  const [cache, setCache] = useState({});
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (prediction?.disease) {
      setExploreInput(prediction.disease);
    }
  }, [prediction]);

  const diseaseSuggestions = [
    "GERD",
    "Hepatitis C",
    "Diabetes",
    "Hypertension",
    "Malaria",
    "Migraine",
  ];

  const handleExplore = async () => {
    const disease = exploreInput.trim();
    if (!disease) return;

    if (cache[disease]) {
      setExploreData(cache[disease]);
      return;
    }

    try {
      setExploreLoading(true);
      setExploreData(null);

      const response = await getRecommendations(disease);

      setCache(prev => ({
        ...prev,
        [disease]: response.result,
      }));

      setExploreData(response.result);
    } catch (error) {
      console.error(error);
    } finally {
      setExploreLoading(false);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[520px] flex flex-col">

      {/* Background Ambient Glow */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-emerald-500/5 blur-[100px] pointer-events-none z-0" />

      <div className="relative z-10 flex-grow flex flex-col">

        {/* ================= TERMINAL TABS ================= */}
        <div className="flex gap-6 mb-8 border-b border-emerald-500/10 pb-4">
          {[
            { id: "diagnosis", label: "Telemetry_Output" },
            { id: "explorer", label: "Database_Query" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-[10px] font-mono tracking-[0.2em] uppercase transition-all duration-300 relative ${
                activeTab === tab.id
                  ? "text-emerald-400"
                  : "text-zinc-600 hover:text-emerald-500/50"
              }`}
            >
              [ {tab.label} ]
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute -bottom-[17px] left-0 right-0 h-[2px] bg-emerald-500 shadow-[0_0_8px_#10b981]"
                />
              )}
            </button>
          ))}
        </div>

        {/* ================= DIAGNOSIS TAB ================= */}
        {activeTab === "diagnosis" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-grow flex flex-col"
          >
            {/* AI SCANNING ANIMATION */}
            {predicting && (
              <div className="flex flex-col items-center justify-center flex-grow py-20">
                <div className="relative w-24 h-24 flex items-center justify-center mb-8">
                  <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-[spin_4s_linear_infinite]" />
                  <div className="absolute inset-2 rounded-full border-t-2 border-r-2 border-emerald-500 animate-[spin_1.5s_linear_infinite]" />
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_15px_#10b981]" />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-emerald-500/60 text-sm font-mono">&gt;</span>
                  <p className="text-emerald-400 text-[10px] font-mono tracking-[0.2em] uppercase">
                    Running Neural Diagnosis
                  </p>
                  <motion.div 
                    animate={{ opacity: [1, 0, 1] }} 
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="w-1.5 h-3 bg-emerald-500/80"
                  />
                </div>
              </div>
            )}

            {/* DIAGNOSIS RESULT */}
            {!predicting && prediction && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col flex-grow"
              >
                {/* Status Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-emerald-500/20 bg-emerald-500/5 mb-6 self-start shadow-[0_0_10px_rgba(16,185,129,0.05)]">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-sm animate-pulse shadow-[0_0_5px_#10b981]" />
                  <span className="text-emerald-400 text-[9px] font-mono tracking-widest uppercase">
                    Status: Analysis_Complete
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-mono font-bold text-zinc-100 tracking-widest uppercase mb-6">
                  {prediction.disease}
                </h3>

                {prediction.description && (
                  <div className="bg-emerald-900/10 border-l-2 border-emerald-500/50 p-4 rounded-r-md mb-8">
                    <p className="text-zinc-400 text-[11px] font-mono leading-relaxed">
                      <span className="text-emerald-500/50 mr-2">›</span>
                      {prediction.description}
                    </p>
                  </div>
                )}

                <div className="flex-grow">
                  <RecommendationTabs result={prediction} />
                </div>
              </motion.div>
            )}

            {/* EMPTY STATE */}
            {!prediction && !predicting && (
              <div className="flex flex-col items-center justify-center flex-grow py-20 border border-dashed border-emerald-500/20 bg-emerald-500/5 rounded-xl text-center">
                <p className="text-emerald-500/50 text-[10px] font-mono tracking-[0.3em] uppercase">
                  [ Awaiting Telemetry Input ]
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* ================= EXPLORER TAB ================= */}
        {activeTab === "explorer" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative flex flex-col flex-grow"
          >
            {/* SEARCH CONSOLE */}
            <div className="flex gap-3 mb-8 relative z-20">
              <div className="relative flex-1">
                <input
                  value={exploreInput}
                  onChange={(e) => {
                    setExploreInput(e.target.value);
                    setShowSuggestions(true);
                  }}
                  placeholder="Enter disease protocol..."
                  className="w-full bg-[#050706]/80 border border-white/5 rounded-lg px-5 py-4 text-xs font-mono text-emerald-50/90 focus:outline-none focus:border-emerald-500/50 focus:bg-emerald-900/10 transition-all shadow-inner placeholder-zinc-700"
                />

                {/* Suggestions Dropdown */}
                <AnimatePresence>
                  {showSuggestions && exploreInput && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10, scaleY: 0.95 }}
                      animate={{ opacity: 1, y: 0, scaleY: 1 }}
                      exit={{ opacity: 0, y: -10, scaleY: 0.95 }}
                      className="absolute top-full left-0 w-full mt-2 bg-[#050706]/95 border border-emerald-500/30 rounded-lg shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(16,185,129,0.1)] overflow-hidden z-40 backdrop-blur-xl origin-top"
                    >
                      {diseaseSuggestions
                        .filter(d => d.toLowerCase().includes(exploreInput.toLowerCase()))
                        .map((s, index) => (
                          <div
                            key={index}
                            onClick={() => {
                              setExploreInput(s);
                              setShowSuggestions(false);
                            }}
                            className="px-5 py-3 text-xs font-mono text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 cursor-pointer transition flex items-center group border-b border-white/5 last:border-0"
                          >
                            <span className="text-emerald-500/30 mr-3 group-hover:text-emerald-500 transition-colors">›</span>
                            {s.toUpperCase()}
                          </div>
                        ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={handleExplore}
                className="px-6 bg-[#050706]/80 border border-emerald-500/30 rounded-lg text-emerald-400 text-[10px] font-mono uppercase tracking-[0.2em] hover:bg-emerald-500/10 hover:border-emerald-500/60 transition-all shadow-[0_0_15px_rgba(16,185,129,0.05)]"
              >
                [ Query ]
              </button>
            </div>

            {/* EXPLORER LOADING */}
            {exploreLoading && (
              <div className="flex items-center gap-3 mt-4">
                <span className="text-emerald-500/60 text-sm font-mono">&gt;</span>
                <div className="text-emerald-400 text-[10px] uppercase tracking-widest font-mono animate-pulse">
                  Querying clinical database...
                </div>
              </div>
            )}

            {/* EXPLORER RESULT */}
            {exploreData && !exploreLoading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col flex-grow"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-emerald-500/20 bg-emerald-500/5 mb-6 self-start">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-sm shadow-[0_0_5px_#10b981]" />
                  <span className="text-emerald-400 text-[9px] font-mono tracking-widest uppercase">
                    Database_Match_Found
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-mono font-bold text-zinc-100 tracking-widest uppercase mb-6">
                  {exploreData.disease}
                </h3>

                {exploreData.description && (
                  <div className="bg-emerald-900/10 border-l-2 border-emerald-500/50 p-4 rounded-r-md mb-8">
                    <p className="text-zinc-400 text-[11px] font-mono leading-relaxed">
                      <span className="text-emerald-500/50 mr-2">›</span>
                      {exploreData.description}
                    </p>
                  </div>
                )}

                <div className="flex-grow">
                  <RecommendationTabs result={exploreData} />
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

      </div>
    </div>
  );
}