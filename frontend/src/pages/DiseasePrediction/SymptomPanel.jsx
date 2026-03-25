// import { useState } from "react";

// export default function SymptomPanel({ onDiagnose, loading }) {
//   const [input, setInput] = useState("");
//   const [symptoms, setSymptoms] = useState([]);

//   const addSymptom = () => {
//     if (!input.trim()) return;
//     setSymptoms([...symptoms, input.trim().toLowerCase()]);
//     setInput("");
//   };

//   const removeSymptom = (index) => {
//     setSymptoms(symptoms.filter((_, i) => i !== index));
//   };

//   return (
//     <div className="bg-[#0b1020] border border-purple-500/20 rounded-3xl p-8 shadow-lg">

//       <h2 className="text-2xl font-semibold mb-6">
//         Symptom Intelligence
//       </h2>

//       <div className="flex gap-3">
//         <input
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Enter symptom..."
//           className="flex-1 bg-[#05060f] border border-purple-500/20 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500"
//         />
//         <button
//           onClick={addSymptom}
//           className="bg-gradient-to-r from-purple-500 to-indigo-500 px-5 py-3 rounded-xl"
//         >
//           Add
//         </button>
//       </div>

//       <div className="flex flex-wrap gap-3 mt-6">
//         {symptoms.map((symptom, index) => (
//           <div
//             key={index}
//             className="bg-purple-500/10 border border-purple-500/30 px-3 py-1 rounded-full text-sm flex items-center gap-2"
//           >
//             {symptom}
//             <button onClick={() => removeSymptom(index)}>✕</button>
//           </div>
//         ))}
//       </div>

//       <button
//         disabled={loading || symptoms.length === 0}
//         onClick={() => onDiagnose(symptoms)}
//         className="mt-8 w-full bg-gradient-to-r from-purple-500 to-indigo-500 py-3 rounded-xl font-medium disabled:opacity-50"
//       >
//         {loading ? "Running AI Diagnosis..." : "Run AI Diagnosis"}
//       </button>

//     </div>
//   );
// }

// import { useState } from "react";

// export default function SymptomPanel({ onDiagnose, loading }) {
//   const [input, setInput] = useState("");
//   const [symptoms, setSymptoms] = useState([]);

//   const addSymptom = () => {
//     if (!input.trim()) return;
    
//     const formattedSymptom = input.trim().toLowerCase();
//     // Prevent duplicates
//     if (!symptoms.includes(formattedSymptom)) {
//       setSymptoms([...symptoms, formattedSymptom]);
//     }
//     setInput("");
//   };

//   // Allows user to press "Enter" to add a symptom quickly
//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       addSymptom();
//     }
//   };

//   const removeSymptom = (index) => {
//     setSymptoms(symptoms.filter((_, i) => i !== index));
//   };

//   return (
//     <div className="bg-[#02180f]/60 backdrop-blur-xl border border-emerald-800/40 rounded-[2rem] p-8 lg:p-12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_15px_40px_-10px_rgba(0,0,0,0.7)] relative overflow-hidden">

//       {/* Subtle Background Glow inside the panel */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.05),transparent_70%)] pointer-events-none"></div>

//       <div className="relative z-10">
        
//         {/* ================= HEADER ================= */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-5 border-b border-emerald-800/50 gap-4">
//           <div>
//             <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-1">
//               Symptom Telemetry
//             </h2>
//             <p className="text-emerald-300/80 font-mono text-[11px] tracking-[0.2em] uppercase">
//               Input patient physiological markers
//             </p>
//           </div>
          
//           {/* Live Radar Indicator */}
//           <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-900/20">
//             <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]"></span>
//             <span className="text-emerald-400 font-mono text-[10px] tracking-widest uppercase">System Ready</span>
//           </div>
//         </div>

//         {/* ================= WIDE INPUT AREA ================= */}
//         <div className="flex flex-col sm:flex-row gap-4">
//           <div className="relative flex-1 group">
//             <span className="absolute left-5 top-1/2 -translate-y-1/2 text-emerald-400 font-mono text-lg font-bold">
//               {'>'}
//             </span>
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={handleKeyDown}
//               disabled={loading}
//               placeholder="e.g., severe headache, high fever, nausea..."
//               className="w-full bg-[#010a06] border border-emerald-800/60 rounded-xl pl-12 pr-6 py-5 text-emerald-100 font-mono text-sm tracking-wide placeholder-zinc-500 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all disabled:opacity-50"
//             />
//           </div>
//           <button
//             onClick={addSymptom}
//             disabled={!input.trim() || loading}
//             className="bg-[#022c22] border border-emerald-500/40 text-emerald-300 font-bold font-mono text-xs tracking-[0.2em] uppercase px-10 py-5 rounded-xl hover:bg-emerald-800 hover:border-emerald-300 hover:text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             Log Marker
//           </button>
//         </div>

//         {/* ================= ACTIVE PARAMETERS DASHBOARD ================= */}
//         <div className="mt-8 min-h-[140px] bg-[#010a06]/80 border border-emerald-900/40 rounded-xl p-6 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
//           <div className="flex justify-between items-center border-b border-emerald-900/50 pb-3 mb-5">
//             <p className="text-zinc-400 font-mono text-[11px] tracking-[0.15em] uppercase">
//               Active Parameters
//             </p>
//             <p className="text-emerald-400 font-mono text-[11px] tracking-widest bg-emerald-900/30 px-3 py-1 rounded-md border border-emerald-800/50">
//               COUNT: [ {symptoms.length} ]
//             </p>
//           </div>
          
//           {symptoms.length === 0 ? (
//             <div className="flex flex-col items-center justify-center h-20">
//                <span className="text-zinc-600 font-mono text-xs tracking-[0.2em] uppercase">
//                 [ NO_MARKERS_LOGGED ]
//               </span>
//             </div>
//           ) : (
//             <div className="flex flex-wrap gap-3">
//               {symptoms.map((symptom, index) => (
//                 <div
//                   key={index}
//                   className="animate-[fadeIn_0.3s_ease-out] group bg-emerald-900/30 border border-emerald-500/30 px-4 py-2 rounded-lg text-emerald-100 font-mono text-xs uppercase tracking-wider flex items-center gap-3 transition-all hover:border-emerald-400 hover:bg-emerald-800 hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]"
//                 >
//                   <span>{symptom}</span>
//                   <button 
//                     onClick={() => removeSymptom(index)}
//                     disabled={loading}
//                     className="text-emerald-500/60 hover:text-red-400 transition-colors focus:outline-none disabled:cursor-not-allowed"
//                     title="Remove parameter"
//                   >
//                     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                     </svg>
//                   </button>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* ================= EXECUTION BUTTON ================= */}
//         <button
//           disabled={loading || symptoms.length === 0}
//           onClick={() => onDiagnose(symptoms)}
//           className="group relative mt-10 w-full bg-emerald-500 text-[#010a06] py-5 rounded-xl font-bold tracking-[0.25em] uppercase text-sm overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:bg-emerald-400 hover:shadow-[0_0_40px_rgba(52,211,153,0.5)] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed disabled:hover:shadow-none"
//         >
//           {loading ? (
//             <span className="relative z-10 flex items-center justify-center gap-4 text-[#010a06]">
//               <span className="w-5 h-5 rounded-full border-2 border-[#010a06] border-t-transparent animate-spin"></span>
//               Executing Neural Analysis...
//             </span>
//           ) : (
//             <>
//               {/* Internal shine sweep effect */}
//               <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12"></div>
//               <span className="relative z-10 flex items-center justify-center gap-3">
//                 Initialize Diagnosis
//                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                 </svg>
//               </span>
//             </>
//           )}
//         </button>

//       </div>
//     </div>
//   );
// }

// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";

// export default function SymptomPanel({ onDiagnose, loading }) {

//   const [input, setInput] = useState("");
//   const [symptoms, setSymptoms] = useState([]);

//   const addSymptom = () => {
//     if (!input.trim()) return;

//     const formatted = input.trim().toLowerCase();

//     if (!symptoms.includes(formatted)) {
//       setSymptoms([...symptoms, formatted]);
//     }

//     setInput("");
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       addSymptom();
//     }
//   };

//   const removeSymptom = (index) => {
//     setSymptoms(symptoms.filter((_, i) => i !== index));
//   };

//   return (

//     <div className="relative bg-white/[0.02] border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-[0_0_60px_rgba(16,185,129,0.08)] overflow-hidden">

//       {/* background glow */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(circle,rgba(16,185,129,0.15),transparent_70%)] blur-2xl pointer-events-none"></div>

//       <div className="relative z-10">

//         {/* HEADER */}
//         <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">

//           <div>
//             <h2 className="text-2xl font-semibold text-white tracking-tight">
//               Symptom Telemetry
//             </h2>

//             <p className="text-emerald-400/80 text-[11px] font-mono tracking-[0.2em] uppercase mt-1">
//               Input patient physiological markers
//             </p>
//           </div>

//           <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5">

//             <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>

//             <span className="text-[10px] font-mono text-emerald-300 tracking-widest uppercase">
//               Ready
//             </span>

//           </div>

//         </div>


//         {/* INPUT */}
//         <div className="flex gap-3 mb-8">

//           <div className="relative flex-1">

//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={handleKeyDown}
//               disabled={loading}
//               placeholder="Enter symptom e.g. fever, fatigue..."
//               className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
//             />

//           </div>

//           <button
//             onClick={addSymptom}
//             disabled={!input.trim() || loading}
//             className="px-6 py-4 rounded-xl bg-emerald-500 text-black font-semibold text-sm hover:bg-emerald-400 transition disabled:opacity-40"
//           >
//             Add
//           </button>

//         </div>


//         {/* SYMPTOM LIST */}

//         <div className="bg-black/40 border border-white/10 rounded-xl p-5 min-h-[110px]">

//           <div className="flex justify-between mb-4">

//             <span className="text-zinc-400 text-xs font-mono uppercase tracking-wider">
//               Active Markers
//             </span>

//             <span className="text-emerald-400 text-xs font-mono">
//               {symptoms.length}
//             </span>

//           </div>

//           {symptoms.length === 0 ? (

//             <div className="text-zinc-500 text-xs font-mono text-center py-6">
//               No symptoms logged
//             </div>

//           ) : (

//             <div className="flex flex-wrap gap-2">

//               {symptoms.map((symptom, index) => (

//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-lg text-xs text-emerald-200"
//                 >

//                   {symptom}

//                   <button
//                     onClick={() => removeSymptom(index)}
//                     disabled={loading}
//                     className="text-red-400 hover:text-red-500"
//                   >
//                     ×
//                   </button>

//                 </motion.div>

//               ))}

//             </div>

//           )}

//         </div>


//         {/* EXECUTE BUTTON */}

//         <button
//           disabled={loading || symptoms.length === 0}
//           onClick={() => onDiagnose(symptoms)}
//           className="mt-8 w-full bg-gradient-to-r from-emerald-400 to-teal-500 text-black font-semibold py-4 rounded-xl tracking-wide hover:shadow-[0_0_40px_rgba(16,185,129,0.5)] transition disabled:opacity-40"
//         >

//           {loading ? (
//             <span className="flex justify-center items-center gap-3">

//               <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>

//               Running AI Analysis...

//             </span>
//           ) : (
//             "Run Diagnosis"
//           )}

//         </button>

//       </div>

//     </div>
//   );
// }



"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SymptomPanel({ onDiagnose, loading }) {
  const [input, setInput] = useState("");
  const [symptoms, setSymptoms] = useState([]);

  const addSymptom = () => {
    if (!input.trim()) return;

    const formatted = input.trim().toLowerCase();

    if (!symptoms.includes(formatted)) {
      setSymptoms([...symptoms, formatted]);
    }

    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSymptom();
    }
  };

  const removeSymptom = (index) => {
    setSymptoms(symptoms.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full flex flex-col relative z-10">

      {/* ================= INPUT FIELD ================= */}
      <div className="mb-8">
        <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-3 ml-1">
          Input_Patient_Symptoms
        </label>
        
        <div className="flex gap-3">
          <div className="relative flex-1">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              placeholder="Enter physiological marker (e.g. fever, fatigue)..."
              className="w-full bg-[#050706]/80 border border-white/5 rounded-lg px-4 py-3 md:py-4 text-xs font-mono text-emerald-50/90 focus:outline-none focus:border-emerald-500/50 focus:bg-emerald-900/10 transition-all shadow-inner placeholder-zinc-700"
            />
          </div>

          <button
            onClick={addSymptom}
            disabled={!input.trim() || loading}
            className="px-6 bg-emerald-500/10 border border-emerald-500/30 rounded-lg hover:bg-emerald-500/20 hover:border-emerald-500/60 transition-all text-emerald-400 text-[10px] font-mono tracking-[0.2em] uppercase focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(16,185,129,0.05)]"
          >
            [ Add ]
          </button>
        </div>
      </div>

      {/* ================= ACTIVE MARKERS ARRAY ================= */}
      <div className="relative bg-[#050706]/60 border border-emerald-500/10 rounded-lg p-5 min-h-[160px] flex flex-col shadow-inner overflow-hidden">
        {/* Subtle Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />

        <div className="flex justify-between items-center mb-4 border-b border-emerald-500/10 pb-3 relative z-10">
          <span className="text-zinc-400 text-[10px] font-mono uppercase tracking-widest">
            Active_Markers.log
          </span>
          <span className="text-emerald-500/80 text-[10px] font-mono bg-emerald-900/30 px-2 py-0.5 rounded border border-emerald-500/20">
            [ COUNT: {String(symptoms.length).padStart(2, '0')} ]
          </span>
        </div>

        <div className="flex-1 relative z-10">
          {symptoms.length === 0 ? (
            /* EMPTY STATE */
            <div className="flex flex-col items-center justify-center h-full py-6 opacity-60">
              <div className="text-emerald-500/50 text-[10px] font-mono tracking-[0.2em] uppercase mb-1">
                NULL_INPUT
              </div>
              <div className="text-zinc-600 text-[9px] font-mono uppercase tracking-widest">
                Awaiting telemetry data
              </div>
            </div>
          ) : (
            /* SYMPTOM CHIPS */
            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {symptoms.map((symptom, index) => (
                  <motion.div
                    key={`${symptom}-${index}`}
                    initial={{ opacity: 0, scale: 0.9, y: 5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="group flex items-center gap-2 bg-emerald-900/20 border border-emerald-500/30 px-3 py-1.5 rounded-md text-[10px] font-mono text-emerald-300 uppercase tracking-wider hover:bg-emerald-900/40 hover:border-emerald-400 transition-colors"
                  >
                    {symptom}
                    <button
                      onClick={() => removeSymptom(index)}
                      disabled={loading}
                      className="text-emerald-500/40 hover:text-rose-400 transition-colors ml-1 focus:outline-none disabled:cursor-not-allowed"
                    >
                      [x]
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* ================= EXECUTE COMMAND ================= */}
      <button
        disabled={loading || symptoms.length === 0}
        onClick={() => onDiagnose(symptoms)}
        className="group mt-10 w-full flex items-center justify-center gap-3 bg-[#050706]/80 border border-emerald-500/40 px-8 py-4 rounded-lg hover:bg-emerald-500/10 hover:border-emerald-500/60 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.05)]"
      >
        <span className="text-xs font-mono text-emerald-400 uppercase tracking-[0.2em] group-hover:text-emerald-300 transition-colors">
          {loading ? "[ Processing_Telemetry... ]" : "[ Run_Diagnostic_Analysis ]"}
        </span>
        
        {!loading && (
          <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981] group-hover:animate-ping" />
        )}
      </button>

    </div>
  );
}