






// import { useState } from "react";
// import { motion } from "framer-motion";

// export default function NeuroIntakeForm({ onSubmit }) {
//   const [formData, setFormData] = useState({
//     age: 78,
//     education: 10,
//     mmse: 18,
//     race: "White",
//     apoe_genotype: "3,4",
//     ethnicity: "Not Hisp/Latino",
//     apoe4: "APOE4_1",
//     gender: "Female",
//     imputed_genotype: "True",
//   });

//   const handleChange = (key, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [key]: value,
//     }));
//   };

//   const renderSelect = (label, key, options) => (
//     <div className="mb-6">
//       <label className="block text-sm text-slate-400 mb-2">
//         {label}
//       </label>
//       <select
//         value={formData[key]}
//         onChange={(e) => handleChange(key, e.target.value)}
//         className="w-full bg-[#0e1a2b] text-white border border-cyan-500/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400 transition"
//       >
//         {options.map((opt) => (
//           <option key={opt} value={opt} className="bg-[#0e1a2b]">
//             {opt}
//           </option>
//         ))}
//       </select>
//     </div>
//   );

//   const renderNumber = (label, key, highlight = false) => (
//     <div className="mb-6">
//       <label className="block text-sm text-slate-400 mb-2">
//         {label}
//       </label>
//       <input
//         type="number"
//         value={formData[key]}
//         onChange={(e) => handleChange(key, Number(e.target.value))}
//         className={`w-full bg-[#0e1a2b] text-white border ${
//           highlight
//             ? "border-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.15)]"
//             : "border-cyan-500/10"
//         } rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400 transition`}
//       />
//       {highlight && (
//         <p className="text-xs text-cyan-400 mt-2">
//           MMSE is a critical cognitive assessment indicator.
//         </p>
//       )}
//     </div>
//   );

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="bg-[#0b1625] border border-cyan-500/10 rounded-3xl p-12 shadow-[0_0_40px_rgba(34,211,238,0.08)]"
//     >
//       <h2 className="text-2xl font-semibold mb-12 text-center bg-gradient-to-r from-white via-cyan-300 to-blue-400 bg-clip-text text-transparent">
//         Cognitive & Genetic Intake
//       </h2>

//       <div className="grid md:grid-cols-2 gap-16">

//         {/* LEFT COLUMN — 5 Fields */}
//         <div>
//           {renderNumber("Age", "age")}
//           {renderNumber("Education (Years)", "education")}
//           {renderNumber("MMSE Score", "mmse", true)}
//           {renderSelect("Gender", "gender", ["Male", "Female"])}
//           {renderSelect("Race", "race", ["Asian", "Black", "White"])}
//         </div>

//         {/* RIGHT COLUMN — 4 Fields */}
//         <div>
//           {renderSelect("Ethnicity", "ethnicity", [
//             "Hisp/Latino",
//             "Not Hisp/Latino",
//             "Unknown",
//           ])}

//           {renderSelect("APOE Genotype", "apoe_genotype", [
//             "2,2",
//             "2,3",
//             "2,4",
//             "3,3",
//             "3,4",
//             "4,4",
//           ])}

//           {renderSelect("APOE4 Status", "apoe4", [
//             "APOE4_0",
//             "APOE4_1",
//             "APOE4_2",
//           ])}

//           {renderSelect("Imputed Genotype", "imputed_genotype", [
//             "True",
//             "False",
//           ])}
//         </div>
//       </div>

//       <div className="text-center mt-14">
//         <button
//           onClick={() => onSubmit(formData)}
//           className="bg-gradient-to-r from-cyan-500 to-blue-500 px-12 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition shadow-[0_0_30px_rgba(34,211,238,0.25)]"
//         >
//           Run Neuro Classification
//         </button>
//       </div>
//     </motion.div>
//   );
// }



import { useState } from "react";
import { motion } from "framer-motion";

export default function NeuroIntakeForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    age: 78,
    education: 10,
    mmse: 18,
    race: "White",
    apoe_genotype: "3,4",
    ethnicity: "Not Hisp/Latino",
    apoe4: "APOE4_1",
    gender: "Female",
    imputed_genotype: "True",
  });

  const handleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const renderSelect = (label, key, options) => (
    <div className="mb-5 group relative z-20">
      <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2 group-hover:text-emerald-500/70 transition-colors">
        {label}
      </label>
      <div className="relative">
        <select
          value={formData[key]}
          onChange={(e) => handleChange(key, e.target.value)}
          className="w-full bg-[#050706]/80 border border-white/5 rounded-lg px-4 py-3 text-xs font-mono text-emerald-50/80 appearance-none focus:outline-none focus:border-emerald-500/50 focus:bg-emerald-900/10 transition-all cursor-pointer shadow-inner"
        >
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-[#050706] text-zinc-300">
              {opt.toUpperCase()}
            </option>
          ))}
        </select>
        {/* Custom Terminal-Style Arrow */}
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
          <span className="text-emerald-500/50 text-[10px]">▼</span>
        </div>
      </div>
    </div>
  );

  const renderNumber = (label, key, highlight = false) => (
    <div className="mb-5 group relative z-20">
      <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2 group-hover:text-emerald-500/70 transition-colors">
        {label}
      </label>
      <input
        type="number"
        value={formData[key]}
        onChange={(e) => handleChange(key, Number(e.target.value))}
        className={`w-full bg-[#050706]/80 border ${
          highlight
            ? "border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.15)] focus:border-emerald-400"
            : "border-white/5 focus:border-emerald-500/50"
        } rounded-lg px-4 py-3 text-xs font-mono text-emerald-50/80 focus:outline-none focus:bg-emerald-900/10 transition-all shadow-inner`}
      />
      {highlight && (
        <div className="flex items-start gap-2 mt-2">
          <span className="text-emerald-500 text-[9px] mt-[1px]">›</span>
          <p className="text-[9px] font-mono text-emerald-500/80 uppercase tracking-widest leading-relaxed">
            Critical Indicator: MMSE (Mini-Mental State Exam) score heavily weights model prediction.
          </p>
        </div>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto relative"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* 3D Depth Shadow matching the reference */}
      <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-2xl" />

      <div className="relative bg-zinc-900/40 border border-emerald-500/20 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Internal Scanline Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none" />

        {/* Panel Header */}
        <div className="flex items-center justify-between mb-12 relative z-10 border-b border-emerald-500/10 pb-6">
          <div className="space-y-1">
            <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Cognitive_Intake.sys</h2>
            <div className="h-[1px] w-16 bg-gradient-to-r from-emerald-500 to-transparent" />
          </div>
          
          {/* Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
            <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest">Ready</span>
          </div>
        </div>

        {/* ================= TWO COLUMN GRID ================= */}
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-4 relative z-10">

          {/* LEFT COLUMN */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-1 bg-zinc-600 rounded-full" />
              <h3 className="text-[11px] font-mono text-zinc-300 uppercase tracking-[0.2em]">
                Demographics & Clinical
              </h3>
            </div>

            <div className="pl-4 border-l border-white/5">
              {renderNumber("Age", "age")}
              {renderNumber("Education (Years)", "education")}
              {renderSelect("Gender", "gender", ["Male", "Female"])}
              {renderSelect("Race", "race", ["Asian", "Black", "White"])}
              {renderNumber("MMSE Score", "mmse", true)}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-1 bg-zinc-600 rounded-full" />
              <h3 className="text-[11px] font-mono text-zinc-300 uppercase tracking-[0.2em]">
                Genetic & Ethnic Markers
              </h3>
            </div>

            <div className="pl-4 border-l border-white/5">
              {renderSelect("Ethnicity", "ethnicity", [
                "Hisp/Latino",
                "Not Hisp/Latino",
                "Unknown",
              ])}

              {renderSelect("APOE Genotype", "apoe_genotype", [
                "2,2", "2,3", "2,4", "3,3", "3,4", "4,4",
              ])}

              {renderSelect("APOE4 Status", "apoe4", [
                "APOE4_0", "APOE4_1", "APOE4_2",
              ])}

              {renderSelect("Imputed Genotype", "imputed_genotype", [
                "True", "False",
              ])}
            </div>
          </div>
        </div>

        {/* CTA BUTTON */}
        <div className="mt-16 pt-8 border-t border-emerald-500/10 flex justify-end relative z-10">
          <button
            onClick={() => onSubmit(formData)}
            className="group relative flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/40 px-8 py-4 rounded-lg hover:bg-emerald-500/20 transition-all duration-300"
          >
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-[0.2em] group-hover:text-emerald-300">
              Run Neuro Classification
            </span>
            <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981]" />
          </button>
        </div>

      </div>
    </motion.div>
  );
}