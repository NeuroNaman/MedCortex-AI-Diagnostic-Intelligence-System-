// import { useEffect, useState, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { getAllMedicines } from "../../../services/drugService";

// export default function DrugSearchConsole({ onSearch }) {
//   const [query, setQuery] = useState("");
//   const [medicines, setMedicines] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [activeIndex, setActiveIndex] = useState(-1);
//   const [loading, setLoading] = useState(false);

//   const inputRef = useRef();

//   // 🔹 Fetch medicine list once
//   useEffect(() => {
//     const fetchMedicines = async () => {
//       try {
//         const data = await getAllMedicines();
//         setMedicines(data);
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchMedicines();
//   }, []);

//   // 🔹 Debounced filter
//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       if (!query.trim()) {
//         setFiltered([]);
//         return;
//       }

//       const results = medicines
//         .filter((m) =>
//           m.toLowerCase().includes(query.toLowerCase())
//         )
//         .slice(0, 8);

//       setFiltered(results);
//       setActiveIndex(-1);
//     }, 200);

//     return () => clearTimeout(timeout);
//   }, [query, medicines]);

//   const handleKeyDown = (e) => {
//     if (e.key === "ArrowDown") {
//       setActiveIndex((prev) =>
//         prev < filtered.length - 1 ? prev + 1 : prev
//       );
//     }

//     if (e.key === "ArrowUp") {
//       setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
//     }

//     if (e.key === "Enter") {
//       if (activeIndex >= 0) {
//         handleSelect(filtered[activeIndex]);
//       } else {
//         handleSearch();
//       }
//     }
//   };

//   const handleSelect = (value) => {
//     setQuery(value);
//     setFiltered([]);
//     inputRef.current.blur();
//   };

//   const handleSearch = async () => {
//     if (!query.trim()) return;

//     setLoading(true);
//     await onSearch(query);
//     setLoading(false);
//   };

//   const highlightMatch = (text) => {
//     const index = text
//       .toLowerCase()
//       .indexOf(query.toLowerCase());

//     if (index === -1) return text;

//     return (
//       <>
//         {text.substring(0, index)}
//         <span className="text-indigo-400 font-semibold">
//           {text.substring(index, index + query.length)}
//         </span>
//         {text.substring(index + query.length)}
//       </>
//     );
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl relative"
//     >
//       {/* Engine Status */}
//       <div className="flex justify-between items-center mb-8">
//         <h2 className="text-2xl font-semibold text-indigo-300">
//           Pharmaceutical Search Console
//         </h2>

//         <div className="flex items-center gap-2 text-sm text-gray-400">
//           <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
//           NLP Similarity Engine Active
//         </div>
//       </div>

//       {/* Search Input */}
//       <div className="relative">
//         <input
//           ref={inputRef}
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onKeyDown={handleKeyDown}
//           placeholder="Search medicine (e.g., Paracetamol)"
//           className="w-full bg-[#0b1020] border border-white/10 rounded-xl px-5 py-4 text-lg focus:outline-none focus:border-indigo-500 transition"
//         />

//         {/* Autocomplete Dropdown */}
//         <AnimatePresence>
//           {filtered.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0 }}
//               className="absolute w-full mt-2 bg-[#0b1020] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-20"
//             >
//               {filtered.map((item, index) => (
//                 <div
//                   key={item}
//                   onClick={() => handleSelect(item)}
//                   className={`px-5 py-3 cursor-pointer transition ${
//                     index === activeIndex
//                       ? "bg-indigo-600/20"
//                       : "hover:bg-indigo-600/10"
//                   }`}
//                 >
//                   {highlightMatch(item)}
//                 </div>
//               ))}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Search Button */}
//       <div className="text-center mt-8">
//         <button
//           onClick={handleSearch}
//           disabled={loading}
//           className="bg-gradient-to-r from-indigo-500 to-purple-500 px-10 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
//         >
//           {loading ? "Analyzing Similarity..." : "Find Alternatives"}
//         </button>
//       </div>
//     </motion.div>
//   );
// }



// import { useEffect, useState, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { getAllMedicines } from "../../../services/drugService";

// export default function DrugSearchConsole({ onSearch }) {
//   const [query, setQuery] = useState("");
//   const [medicines, setMedicines] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [activeIndex, setActiveIndex] = useState(-1);
//   const [loading, setLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const [loadingList, setLoadingList] = useState(true);

//   const inputRef = useRef();
//   const containerRef = useRef();

//   // 🔹 Fetch full medicine list (Second API)
//   useEffect(() => {
//     const fetchMedicines = async () => {
//       try {
//         const data = await getAllMedicines();
//         setMedicines(data);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoadingList(false);
//       }
//     };

//     fetchMedicines();
//   }, []);

//   // 🔹 Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (!containerRef.current?.contains(e.target)) {
//         setOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // 🔹 Filter logic
//   useEffect(() => {
//     if (!query.trim()) {
//       setFiltered(medicines.slice(0, 12));
//       return;
//     }

//     const results = medicines
//       .filter((m) =>
//         m.toLowerCase().includes(query.toLowerCase())
//       )
//       .slice(0, 12);

//     setFiltered(results);
//     setActiveIndex(-1);
//   }, [query, medicines]);

//   const handleKeyDown = (e) => {
//     if (!open) return;

//     if (e.key === "ArrowDown") {
//       setActiveIndex((prev) =>
//         prev < filtered.length - 1 ? prev + 1 : prev
//       );
//     }

//     if (e.key === "ArrowUp") {
//       setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
//     }

//     if (e.key === "Enter") {
//       if (activeIndex >= 0) {
//         handleSelect(filtered[activeIndex]);
//       } else {
//         handleSearch();
//       }
//     }
//   };

//   const handleSelect = (value) => {
//     setQuery(value);
//     setOpen(false);
//   };

//   const handleSearch = async () => {
//     if (!query.trim()) return;

//     setLoading(true);
//     await onSearch(query);
//     setLoading(false);
//   };

//   const highlightMatch = (text) => {
//     const index = text
//       .toLowerCase()
//       .indexOf(query.toLowerCase());

//     if (index === -1 || !query) return text;

//     return (
//       <>
//         {text.substring(0, index)}
//         <span className="text-indigo-400 font-semibold">
//           {text.substring(index, index + query.length)}
//         </span>
//         {text.substring(index + query.length)}
//       </>
//     );
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl relative"
//     >
//       {/* Engine Status */}
//       <div className="flex justify-between items-center mb-8">
//         <h2 className="text-2xl font-semibold text-indigo-300">
//           Pharmaceutical Search Console
//         </h2>

//         <div className="flex items-center gap-2 text-sm text-gray-400">
//           <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
//           NLP Similarity Engine Active
//         </div>
//       </div>

//       {/* 🔥 Enterprise Combobox */}
//       <div className="relative" ref={containerRef}>
//         <input
//           ref={inputRef}
//           value={query}
//           onChange={(e) => {
//             setQuery(e.target.value);
//             setOpen(true);
//           }}
//           onKeyDown={handleKeyDown}
//           onFocus={() => setOpen(true)}
//           placeholder="Search or select medicine"
//           className="w-full bg-[#0b1020] border border-white/10 rounded-xl px-5 py-4 text-lg focus:outline-none focus:border-indigo-500 transition pr-12"
//         />

//         {/* Dropdown Arrow */}
//         <button
//           type="button"
//           onClick={() => setOpen((prev) => !prev)}
//           className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
//         >
//           <svg
//             className={`w-5 h-5 transition-transform duration-300 ${
//               open ? "rotate-180" : ""
//             }`}
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path d="M6 9l6 6 6-6" />
//           </svg>
//         </button>

//         {/* Dropdown List */}
//         <AnimatePresence>
//           {open && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0 }}
//               className="absolute w-full mt-2 bg-[#0b1020] border border-white/10 rounded-xl shadow-2xl max-h-64 overflow-y-auto z-20"
//             >
//               {loadingList ? (
//                 <div className="px-5 py-4 text-gray-400">
//                   Loading medicines...
//                 </div>
//               ) : (
//                 filtered.map((item, index) => (
//                   <div
//                     key={item}
//                     onClick={() => handleSelect(item)}
//                     className={`px-5 py-3 cursor-pointer transition ${
//                       index === activeIndex
//                         ? "bg-indigo-600/20"
//                         : "hover:bg-indigo-600/10"
//                     }`}
//                   >
//                     {highlightMatch(item)}
//                   </div>
//                 ))
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Search Button */}
//       <div className="text-center mt-8">
//         <button
//           onClick={handleSearch}
//           disabled={loading}
//           className="bg-gradient-to-r from-indigo-500 to-purple-500 px-10 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
//         >
//           {loading ? "Analyzing Similarity..." : "Find Alternatives"}
//         </button>
//       </div>
//     </motion.div>
//   );
// }



// import { useState, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function DrugSearchConsole({ onSearch }) {
//   const [query, setQuery] = useState("");
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const inputRef = useRef();

//   // 🔹 Static Medicine List (Cleaned Names Only)
//   const medicines = [
//     "ACGEL NANO Gel 15gm",
//     "Aleriz Tablet 500'S",
//     "Neuromin M CT 500/800mg Tablet 10'S",
//     "Emfolic Tablet 10'SEMFOLIC Drops 15ml",
//   ];

//   // 🔹 Filter Based On Query
//   const filtered = medicines.filter((m) =>
//     m.toLowerCase().includes(query.toLowerCase())
//   );

//   const handleSelect = (value) => {
//     setQuery(value);
//     setShowDropdown(false);
//   };

//   const handleSearch = async () => {
//     if (!query.trim()) return;

//     setLoading(true);
//     await onSearch(query);
//     setLoading(false);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl relative"
//     >
//       {/* Header */}
//       <div className="flex justify-between items-center mb-8">
//         <h2 className="text-2xl font-semibold text-indigo-300">
//           Pharmaceutical Search Console
//         </h2>

//         <div className="flex items-center gap-2 text-sm text-gray-400">
//           <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
//           NLP Similarity Engine Active
//         </div>
//       </div>

//       {/* Search Input + Dropdown Button */}
//       <div className="relative">
//         <div className="flex gap-3">
//           <input
//             ref={inputRef}
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             onFocus={() => setShowDropdown(true)}
//             placeholder="Search medicine (e.g., Aleriz Tablet)"
//             className="flex-1 bg-[#0b1020] border border-white/10 rounded-xl px-5 py-4 text-lg focus:outline-none focus:border-indigo-500 transition"
//           />

//           {/* Dropdown Toggle Button */}
//           <button
//             onClick={() => setShowDropdown((prev) => !prev)}
//             className="px-4 bg-[#0b1020] border border-white/10 rounded-xl hover:border-indigo-500 transition"
//           >
//             ▼
//           </button>
//         </div>

//         {/* Dropdown List */}
//         <AnimatePresence>
//           {showDropdown && filtered.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0 }}
//               className="absolute w-full mt-2 bg-[#0b1020] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-20"
//             >
//               {filtered.map((item) => (
//                 <div
//                   key={item}
//                   onClick={() => handleSelect(item)}
//                   className="px-5 py-3 cursor-pointer hover:bg-indigo-600/10 transition"
//                 >
//                   {item}
//                 </div>
//               ))}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Search Button */}
//       <div className="text-center mt-8">
//         <button
//           onClick={handleSearch}
//           disabled={loading}
//           className="bg-gradient-to-r from-indigo-500 to-purple-500 px-10 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
//         >
//           {loading ? "Analyzing Similarity..." : "Find Alternatives"}
//         </button>
//       </div>
//     </motion.div>
//   );
// }


import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DrugSearchConsole({ onSearch }) {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef();

  // 🔹 Static Medicine List (Cleaned Names Only)
  const medicines = [
    "ACGEL NANO Gel 15gm",
    "Aleriz Tablet 500'S",
    "Neuromin M CT 500/800mg Tablet 10'S",
    "Emfolic Tablet 10'SEMFOLIC Drops 15ml",
  ];

  // 🔹 Filter Based On Query
  const filtered = medicines.filter((m) =>
    m.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (value) => {
    setQuery(value);
    setShowDropdown(false);
  };

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    await onSearch(query);
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto relative"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* 3D Depth Shadow */}
      <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-2xl" />

      <div className="relative bg-zinc-900/40 border border-emerald-500/20 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-2xl overflow-visible">
        
        {/* Internal Scanline Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none rounded-2xl" />

        {/* Panel Header */}
        <div className="flex items-center justify-between mb-12 relative z-10 border-b border-emerald-500/10 pb-6">
          <div className="space-y-1">
            <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Query_Input.sys</h2>
            <div className="h-[1px] w-16 bg-gradient-to-r from-emerald-500 to-transparent" />
          </div>
          
          {/* Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
            <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest">NLP Engine Active</span>
          </div>
        </div>

        {/* Search Input + Dropdown Button */}
        <div className="relative z-20">
          <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-3 ml-1">
            Target Pharmaceutical Compound
          </label>
          <div className="flex gap-2">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              placeholder="Enter compound name (e.g., Aleriz Tablet)"
              className="flex-1 bg-[#050706]/80 border border-white/5 rounded-lg px-5 py-4 text-xs md:text-sm font-mono text-emerald-50/90 focus:outline-none focus:border-emerald-500/50 focus:bg-emerald-900/10 transition-all shadow-inner placeholder-zinc-700"
            />

            {/* Dropdown Toggle Button */}
            <button
              onClick={() => setShowDropdown((prev) => !prev)}
              className="px-5 bg-[#050706]/80 border border-white/5 rounded-lg hover:border-emerald-500/50 hover:bg-emerald-900/10 transition-all text-emerald-500/50 text-xs font-mono focus:outline-none"
            >
              ▼
            </button>
          </div>

          {/* Dropdown List */}
          <AnimatePresence>
            {showDropdown && filtered.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10, scaleY: 0.95 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={{ opacity: 0, y: -10, scaleY: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute w-full mt-2 bg-[#050706]/95 border border-emerald-500/30 rounded-lg shadow-[0_15px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(16,185,129,0.1)] overflow-hidden z-30 backdrop-blur-xl origin-top"
              >
                {filtered.map((item) => (
                  <div
                    key={item}
                    onClick={() => handleSelect(item)}
                    className="px-5 py-3 cursor-pointer hover:bg-emerald-500/10 text-xs font-mono text-zinc-400 hover:text-emerald-400 transition border-b border-white/5 last:border-0 flex items-center group"
                  >
                    <span className="text-emerald-500/30 mr-3 group-hover:text-emerald-500 transition-colors">›</span>
                    {item.toUpperCase()}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* CTA BUTTON */}
        <div className="mt-12 pt-8 border-t border-emerald-500/10 flex justify-end relative z-10">
          <button
            onClick={handleSearch}
            disabled={loading}
            className="group relative flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/40 px-8 py-4 rounded-lg hover:bg-emerald-500/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-emerald-500/10"
          >
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-[0.2em] group-hover:text-emerald-300">
              {loading ? "[ Initializing Search ]" : "[ Find Alternatives ]"}
            </span>
            {!loading && <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981] group-hover:animate-ping" />}
          </button>
        </div>

      </div>
    </motion.div>
  );
}