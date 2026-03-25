// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     <footer className="relative bg-[#070914] mt-32 overflow-hidden">

//       {/* Ambient Top Glow */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.08),transparent_70%)] pointer-events-none"></div>

//       {/* Gradient Divider Line */}
//       <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>

//       <div className="relative max-w-7xl mx-auto px-6 py-24">

//         {/* Main Grid */}
//         <div className="grid md:grid-cols-4 gap-14">

//           {/* Brand & Overview */}
//           <div>
//             <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent mb-5">
//               SynapseIQ Health
//             </h3>

//             <p className="text-gray-400 text-sm leading-relaxed">
//               A production-grade healthcare AI platform integrating predictive
//               modeling, retrieval-augmented intelligence, scalable ML pipelines,
//               and explainable decision systems engineered for real-world clinical deployment.
//             </p>
//           </div>

//           {/* Core Modules */}
//           <div>
//             <h4 className="text-white font-semibold mb-5 tracking-wide">
//               Core Modules
//             </h4>
//             <ul className="space-y-3 text-sm text-gray-400">
//               <li>
//                 <Link to="/disease" className="hover:text-purple-400 transition">
//                   Multi-Disease Intelligence
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/heart" className="hover:text-purple-400 transition">
//                   Cardiovascular Risk Engine
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/alzheimer" className="hover:text-purple-400 transition">
//                   Alzheimer’s Prediction
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/drug" className="hover:text-purple-400 transition">
//                   Drug Recommendation
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/medibot" className="hover:text-purple-400 transition">
//                   Medibot (RAG Intelligence)
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Architecture Stack */}
//           <div>
//             <h4 className="text-white font-semibold mb-5 tracking-wide">
//               Architecture
//             </h4>
//             <ul className="space-y-3 text-sm text-gray-400">
//               <li>React + Vite Frontend</li>
//               <li>FastAPI REST Backend</li>
//               <li>ML Microservices Architecture</li>
//               <li>FAISS Vector Database</li>
//               <li>LightGBM / CNN Ensemble</li>
//               <li>SHAP Explainability</li>
//             </ul>
//           </div>

//           {/* Deployment & Developer */}
//           <div>
//             <h4 className="text-white font-semibold mb-5 tracking-wide">
//               Deployment & Developer
//             </h4>

//             <ul className="space-y-3 text-sm text-gray-400 mb-6">
//               <li>Model Serialization (Pickle / Joblib)</li>
//               <li>Optuna Hyperparameter Optimization</li>
//               <li>Imbalance Handling Pipelines</li>
//               <li>Scalable API Integration</li>
//               <li>Production-Ready System Design</li>
//             </ul>

//             <div className="border-t border-purple-500/10 pt-5">
//               <p className="text-sm text-gray-300 font-medium">
//                 Developed by
//               </p>
//               <p className="text-purple-400 font-semibold">
//                 Naman Nanda
//               </p>
//               <p className="text-xs text-gray-400 mt-1">
//                 B.Tech in AI & ML
//               </p>
//               <p className="text-xs text-gray-400">
//                 Lovely Professional University
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* Bottom Strip */}
//         <div className="border-t border-purple-500/10 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">

//           <p>
//             © {new Date().getFullYear()} SynapseIQ Health. All rights reserved.
//           </p>

//           <div className="flex gap-8 mt-4 md:mt-0">
//             <a href="#" className="hover:text-purple-400 transition">
//               GitHub
//             </a>
//             <a href="#" className="hover:text-purple-400 transition">
//               LinkedIn
//             </a>
//             <a href="mailto:your@email.com" className="hover:text-purple-400 transition">
//               Contact
//             </a>
//           </div>

//         </div>

//       </div>
//     </footer>
//   );
// }





// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     <footer className="relative bg-[#020403] mt-32 overflow-hidden border-t border-emerald-900/20">

//       {/* Ambient Top Glow */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.05),transparent_70%)] pointer-events-none"></div>

//       {/* Ultra-subtle tech grid background */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-50"></div>

//       {/* Laser Gradient Divider Line */}
//       <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"></div>

//       <div className="relative max-w-7xl mx-auto px-6 py-24 z-10">

//         {/* Main Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">

//           {/* Brand & Overview (Spans 4 columns) */}
//           <div className="md:col-span-12 lg:col-span-4">
//             <h3 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent mb-6 tracking-tight">
//               SynapseIQ Health
//             </h3>

//             <p className="text-gray-400 text-sm leading-relaxed font-light pr-4">
//               A production-grade healthcare AI platform integrating predictive
//               modeling, retrieval-augmented intelligence, scalable ML pipelines,
//               and explainable decision systems engineered for real-world clinical deployment.
//             </p>
//           </div>

//           {/* Core Modules (Spans 2 columns) */}
//           <div className="md:col-span-4 lg:col-span-2">
//             <h4 className="text-emerald-500 text-xs font-bold uppercase tracking-[0.2em] mb-6">
//               Platform
//             </h4>
//             <ul className="space-y-4 text-sm text-gray-400 font-light">
//               <li>
//                 <Link to="/disease" className="hover:text-emerald-400 transition-colors duration-300">
//                   Multi-Disease Intelligence
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/heart" className="hover:text-emerald-400 transition-colors duration-300">
//                   Cardiovascular Engine
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/alzheimer" className="hover:text-emerald-400 transition-colors duration-300">
//                   Alzheimer’s Prediction
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/drug" className="hover:text-emerald-400 transition-colors duration-300">
//                   Drug Recommendation
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/medibot" className="hover:text-emerald-400 transition-colors duration-300">
//                   Medibot (RAG)
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Architecture Stack (Spans 2 columns) */}
//           <div className="md:col-span-4 lg:col-span-2">
//             <h4 className="text-emerald-500 text-xs font-bold uppercase tracking-[0.2em] mb-6">
//               Architecture
//             </h4>
//             <ul className="space-y-4 text-sm text-gray-400 font-light">
//               <li className="hover:text-emerald-400 transition-colors duration-300 cursor-default">React + Vite Frontend</li>
//               <li className="hover:text-emerald-400 transition-colors duration-300 cursor-default">FastAPI REST Backend</li>
//               <li className="hover:text-emerald-400 transition-colors duration-300 cursor-default">ML Microservices</li>
//               <li className="hover:text-emerald-400 transition-colors duration-300 cursor-default">FAISS Vector DB</li>
//               <li className="hover:text-emerald-400 transition-colors duration-300 cursor-default">LightGBM / CNN Ensemble</li>
//               <li className="hover:text-emerald-400 transition-colors duration-300 cursor-default">SHAP Explainability</li>
//             </ul>
//           </div>

//           {/* Developer Badge Area (Spans 4 columns) */}
//           <div className="md:col-span-4 lg:col-span-4 lg:pl-8 lg:border-l border-white/[0.05]">
//             <h4 className="text-emerald-500 text-xs font-bold uppercase tracking-[0.2em] mb-6">
//               Engineering
//             </h4>

//             <ul className="space-y-3 text-sm text-gray-400 font-light mb-8">
//               <li className="flex items-center gap-2">
//                 <div className="w-1 h-1 rounded-full bg-emerald-500/50"></div>
//                 Model Serialization (Joblib)
//               </li>
//               <li className="flex items-center gap-2">
//                 <div className="w-1 h-1 rounded-full bg-emerald-500/50"></div>
//                 Optuna Optimization
//               </li>
//               <li className="flex items-center gap-2">
//                 <div className="w-1 h-1 rounded-full bg-emerald-500/50"></div>
//                 Imbalance Pipelines
//               </li>
//             </ul>

//             {/* Premium "Creator Badge" */}
//             <div className="group relative p-6 rounded-2xl bg-[#022c22]/20 backdrop-blur-md border border-white/[0.05] hover:border-emerald-500/30 transition-all duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] overflow-hidden cursor-default">
              
//               {/* Highlight bar that glows on hover */}
//               <div className="absolute top-0 left-0 w-1 h-full bg-emerald-900 group-hover:bg-emerald-400 transition-colors duration-500"></div>
              
//               {/* Live status dot */}
//               <div className="absolute top-6 right-6 flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
//               </div>

//               <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-emerald-500/70 mb-2">
//                 Lead Architect
//               </p>
//               <h5 className="text-white text-lg font-medium tracking-tight mb-1">
//                 Naman Nanda
//               </h5>
//               <p className="text-xs text-emerald-400/80 mb-0.5">
//                 B.Tech in AI & ML
//               </p>
//               <p className="text-xs text-gray-500 font-light">
//                 Lovely Professional University
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* Bottom Strip */}
//         <div className="border-t border-white/[0.05] mt-24 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm font-light">

//           <p>
//             © {new Date().getFullYear()} SynapseIQ Health. All rights reserved.
//           </p>

//           <div className="flex gap-8 mt-6 md:mt-0">
//             <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
//               GitHub
//             </a>
//             <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
//               LinkedIn
//             </a>
//             <a href="mailto:your@email.com" className="hover:text-emerald-400 transition-colors duration-300">
//               Contact
//             </a>
//           </div>

//         </div>

//       </div>
//     </footer>
//   );
// }


// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     // Removed mt-32 to fix the gap, added a subtle border glow
//     <footer className="relative bg-[#020403] overflow-hidden border-t border-emerald-900/30">

//       {/* Ambient Top Glow */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.08),transparent_70%)] pointer-events-none"></div>

//       {/* Ultra-subtle tech grid with a fade-out mask so it seamlessly blends down */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none [mask-image:linear-gradient(to_bottom,black_20%,transparent_80%)]"></div>

//       {/* Laser Gradient Divider Line */}
//       <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent"></div>

//       <div className="relative max-w-7xl mx-auto px-6 py-24 z-10">

//         {/* Main Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">

//           {/* Brand & Overview (Spans 4 columns) */}
//           <div className="md:col-span-12 lg:col-span-4">
//             <h3 className="text-3xl font-bold flex items-center gap-3 mb-6 tracking-tight text-white drop-shadow-[0_0_15px_rgba(52,211,153,0.1)]">
//               {/* Luxury Logo Accent */}
//               <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
//                 <span className="text-[#020403] font-black text-sm leading-none">S</span>
//               </div>
//               SynapseIQ <span className="text-emerald-400 font-light">Health</span>
//             </h3>

//             <p className="text-gray-400 text-sm leading-relaxed font-light pr-4">
//               A production-grade healthcare AI platform integrating predictive
//               modeling, retrieval-augmented intelligence, scalable ML pipelines,
//               and explainable decision systems engineered for real-world clinical deployment.
//             </p>
//           </div>

//           {/* Core Modules (Spans 2 columns) */}
//           <div className="md:col-span-4 lg:col-span-2">
//             <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Platform
//             </h4>
//             <ul className="space-y-4 text-sm text-gray-400 font-light">
//               {[
//                 { name: "Multi-Disease Intelligence", path: "/disease" },
//                 { name: "Cardiovascular Engine", path: "/heart" },
//                 { name: "Alzheimer’s Prediction", path: "/alzheimer" },
//                 { name: "Drug Recommendation", path: "/drug" },
//                 { name: "Medibot (RAG)", path: "/medibot" }
//               ].map((link, i) => (
//                 <li key={i}>
//                   {/* Luxury Hover Effect: Animated extending line */}
//                   <Link to={link.path} className="group flex items-center gap-2 hover:text-emerald-400 transition-colors duration-300">
//                     <span className="w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover:w-3"></span>
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Architecture Stack (Spans 2 columns) */}
//           <div className="md:col-span-4 lg:col-span-2">
//             <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Architecture
//             </h4>
//             <ul className="space-y-4 text-sm text-gray-400 font-light">
//               {[
//                 "React + Vite Frontend",
//                 "FastAPI REST Backend",
//                 "ML Microservices",
//                 "FAISS Vector DB",
//                 "LightGBM / CNN Ensemble",
//                 "SHAP Explainability"
//               ].map((item, i) => (
//                 <li key={i} className="flex items-center gap-2 cursor-default hover:text-gray-200 transition-colors duration-300">
//                   <div className="w-1 h-1 rounded-sm bg-emerald-900/50"></div>
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Developer Badge Area (Spans 4 columns) */}
//           <div className="md:col-span-4 lg:col-span-4 lg:pl-10 lg:border-l border-white/[0.03]">
//             <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Engineering
//             </h4>

//             <ul className="space-y-3 text-sm text-gray-400 font-light mb-10">
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
//                 Model Serialization (Joblib)
//               </li>
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
//                 Optuna Optimization
//               </li>
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
//                 Imbalance Pipelines
//               </li>
//             </ul>

//             {/* Premium "Creator Badge" */}
//             <div className="group relative p-6 rounded-2xl bg-[#022c22]/10 backdrop-blur-xl border border-white/[0.04] hover:border-emerald-500/40 transition-all duration-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_10px_30px_-10px_rgba(0,0,0,0.5)] overflow-hidden cursor-default">
              
//               {/* Highlight bar that glows on hover */}
//               <div className="absolute top-0 left-0 w-1 h-full bg-emerald-900/50 group-hover:bg-emerald-400 transition-colors duration-500 shadow-[0_0_10px_rgba(52,211,153,0)] group-hover:shadow-[0_0_15px_rgba(52,211,153,0.5)]"></div>
              
//               {/* Live status dot */}
//               <div className="absolute top-6 right-6 flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
//               </div>

//               <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-emerald-500 mb-2 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
//                 Lead Architect
//               </p>
//               <h5 className="text-white text-xl font-medium tracking-tight mb-1">
//                 Naman Nanda
//               </h5>
//               <p className="text-xs text-emerald-400/80 mb-0.5">
//                 B.Tech in AI & ML
//               </p>
//               <p className="text-xs text-gray-500 font-light">
//                 Lovely Professional University
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* Bottom Strip */}
//         <div className="border-t border-white/[0.03] mt-24 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm font-light">

//           <p className="tracking-wide">
//             © {new Date().getFullYear()} SynapseIQ Health. All rights reserved.
//           </p>

//           <div className="flex gap-8 mt-6 md:mt-0 tracking-wider text-xs font-medium uppercase">
//             <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
//               GitHub
//             </a>
//             <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
//               LinkedIn
//             </a>
//             <a href="mailto:your@email.com" className="hover:text-emerald-400 transition-colors duration-300">
//               Contact
//             </a>
//           </div>

//         </div>

//       </div>
//     </footer>
//   );
// }








// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     // Changed to pure black (#000000) with a crisp, delicate top border to separate it from the Metrics section
//     <footer className="relative bg-[#000000] overflow-hidden border-t border-white/[0.05]">

//       {/* Ambient Top Glow - Adjusted to blend into the pure black */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.06),transparent_60%)] pointer-events-none"></div>

//       {/* NEW BACKGROUND: Microscopic dot-matrix texture instead of the square grid */}
//       <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none [mask-image:linear-gradient(to_bottom,black_30%,transparent_90%)]"></div>

//       {/* Laser Gradient Divider Line */}
//       <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>

//       <div className="relative max-w-7xl mx-auto px-6 py-24 z-10">

//         {/* Main Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">

//           {/* Brand & Overview (Spans 4 columns) */}
//           <div className="md:col-span-12 lg:col-span-4">
//             <h3 className="text-3xl font-bold flex items-center gap-3 mb-6 tracking-tight text-white drop-shadow-[0_0_15px_rgba(52,211,153,0.1)]">
//               {/* Luxury Logo Accent */}
//               <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
//                 <span className="text-[#000000] font-black text-sm leading-none">S</span>
//               </div>
//               SynapseIQ <span className="text-emerald-400 font-light">Health</span>
//             </h3>

//             <p className="text-gray-400 text-sm leading-relaxed font-light pr-4">
//               A production-grade healthcare AI platform integrating predictive
//               modeling, retrieval-augmented intelligence, scalable ML pipelines,
//               and explainable decision systems engineered for real-world clinical deployment.
//             </p>
//           </div>

//           {/* Core Modules (Spans 2 columns) */}
//           <div className="md:col-span-4 lg:col-span-2">
//             <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Platform
//             </h4>
//             <ul className="space-y-4 text-sm text-gray-400 font-light">
//               {[
//                 { name: "Multi-Disease Intelligence", path: "/disease" },
//                 { name: "Cardiovascular Engine", path: "/heart" },
//                 { name: "Alzheimer’s Prediction", path: "/alzheimer" },
//                 { name: "Drug Recommendation", path: "/drug" },
//                 { name: "Medibot (RAG)", path: "/medibot" }
//               ].map((link, i) => (
//                 <li key={i}>
//                   {/* Luxury Hover Effect: Animated extending line */}
//                   <Link to={link.path} className="group flex items-center gap-2 hover:text-emerald-400 transition-colors duration-300">
//                     <span className="w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover:w-3"></span>
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Architecture Stack (Spans 2 columns) */}
//           <div className="md:col-span-4 lg:col-span-2">
//             <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Architecture
//             </h4>
//             <ul className="space-y-4 text-sm text-gray-400 font-light">
//               {[
//                 "React + Vite Frontend",
//                 "FastAPI REST Backend",
//                 "ML Microservices",
//                 "FAISS Vector DB",
//                 "LightGBM / CNN Ensemble",
//                 "SHAP Explainability"
//               ].map((item, i) => (
//                 <li key={i} className="flex items-center gap-2 cursor-default hover:text-gray-200 transition-colors duration-300">
//                   <div className="w-1 h-1 rounded-sm bg-emerald-900/50"></div>
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Developer Badge Area (Spans 4 columns) */}
//           <div className="md:col-span-4 lg:col-span-4 lg:pl-10 lg:border-l border-white/[0.03]">
//             <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Engineering
//             </h4>

//             <ul className="space-y-3 text-sm text-gray-400 font-light mb-10">
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
//                 Model Serialization (Joblib)
//               </li>
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
//                 Optuna Optimization
//               </li>
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
//                 Imbalance Pipelines
//               </li>
//             </ul>

//             {/* Premium "Creator Badge" */}
//             <div className="group relative p-6 rounded-2xl bg-[#022c22]/10 backdrop-blur-xl border border-white/[0.04] hover:border-emerald-500/40 transition-all duration-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_10px_30px_-10px_rgba(0,0,0,0.5)] overflow-hidden cursor-default">
              
//               {/* Highlight bar that glows on hover */}
//               <div className="absolute top-0 left-0 w-1 h-full bg-emerald-900/50 group-hover:bg-emerald-400 transition-colors duration-500 shadow-[0_0_10px_rgba(52,211,153,0)] group-hover:shadow-[0_0_15px_rgba(52,211,153,0.5)]"></div>
              
//               {/* Live status dot */}
//               <div className="absolute top-6 right-6 flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
//               </div>

//               <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-emerald-500 mb-2 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
//                 Lead Architect
//               </p>
//               <h5 className="text-white text-xl font-medium tracking-tight mb-1">
//                 Naman Nanda
//               </h5>
//               <p className="text-xs text-emerald-400/80 mb-0.5">
//                 B.Tech in AI & ML
//               </p>
//               <p className="text-xs text-gray-500 font-light">
//                 Lovely Professional University
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* Bottom Strip */}
//         <div className="border-t border-white/[0.03] mt-24 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm font-light">

//           <p className="tracking-wide">
//             © {new Date().getFullYear()} SynapseIQ Health. All rights reserved.
//           </p>

//           <div className="flex gap-8 mt-6 md:mt-0 tracking-wider text-xs font-medium uppercase">
//             <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
//               GitHub
//             </a>
//             <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
//               LinkedIn
//             </a>
//             <a href="mailto:your@email.com" className="hover:text-emerald-400 transition-colors duration-300">
//               Contact
//             </a>
//           </div>

//         </div>

//       </div>
//     </footer>
//   );
// }




// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     // Changed to pure absolute black with a crisp, minimal top border. No messy laser lines.
//     <footer className="relative bg-black border-t border-white/10">

//       {/* Very faint, centered glow just to highlight the brand name, no grids or textures */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.04),transparent_70%)] pointer-events-none"></div>

//       <div className="relative max-w-7xl mx-auto px-6 py-24 z-10">

//         {/* Main Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">

//           {/* Brand & Overview (Spans 4 columns) */}
//           <div className="md:col-span-12 lg:col-span-4">
//             <h3 className="text-3xl font-bold flex items-center gap-3 mb-6 tracking-tight text-white drop-shadow-[0_0_15px_rgba(52,211,153,0.1)]">
//               {/* Luxury Logo Accent */}
//               <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
//                 <span className="text-black font-black text-sm leading-none">S</span>
//               </div>
//               SynapseIQ <span className="text-emerald-400 font-light">Health</span>
//             </h3>

//             <p className="text-gray-400 text-sm leading-relaxed font-light pr-4">
//               A production-grade healthcare AI platform integrating predictive
//               modeling, retrieval-augmented intelligence, scalable ML pipelines,
//               and explainable decision systems engineered for real-world clinical deployment.
//             </p>
//           </div>

//           {/* Core Modules (Spans 2 columns) */}
//           <div className="md:col-span-4 lg:col-span-2">
//             <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Platform
//             </h4>
//             <ul className="space-y-4 text-sm text-gray-400 font-light">
//               {[
//                 { name: "Multi-Disease Intelligence", path: "/disease" },
//                 { name: "Cardiovascular Engine", path: "/heart" },
//                 { name: "Alzheimer’s Prediction", path: "/alzheimer" },
//                 { name: "Drug Recommendation", path: "/drug" },
//                 { name: "Medibot (RAG)", path: "/medibot" }
//               ].map((link, i) => (
//                 <li key={i}>
//                   {/* Luxury Hover Effect: Animated extending line */}
//                   <Link to={link.path} className="group flex items-center gap-2 hover:text-emerald-400 transition-colors duration-300">
//                     <span className="w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover:w-3"></span>
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Architecture Stack (Spans 2 columns) */}
//           <div className="md:col-span-4 lg:col-span-2">
//             <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Architecture
//             </h4>
//             <ul className="space-y-4 text-sm text-gray-400 font-light">
//               {[
//                 "React + Vite Frontend",
//                 "FastAPI REST Backend",
//                 "ML Microservices",
//                 "FAISS Vector DB",
//                 "LightGBM / CNN Ensemble",
//                 "SHAP Explainability"
//               ].map((item, i) => (
//                 <li key={i} className="flex items-center gap-2 cursor-default hover:text-gray-200 transition-colors duration-300">
//                   <div className="w-1 h-1 rounded-sm bg-emerald-900/50"></div>
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Developer Badge Area (Spans 4 columns) */}
//           <div className="md:col-span-4 lg:col-span-4 lg:pl-10 lg:border-l border-white/[0.05]">
//             <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Engineering
//             </h4>

//             <ul className="space-y-3 text-sm text-gray-400 font-light mb-10">
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
//                 Model Serialization (Joblib)
//               </li>
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
//                 Optuna Optimization
//               </li>
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
//                 Imbalance Pipelines
//               </li>
//             </ul>

//             {/* Premium "Creator Badge" */}
//             <div className="group relative p-6 rounded-2xl bg-[#022c22]/10 backdrop-blur-xl border border-white/[0.04] hover:border-emerald-500/40 transition-all duration-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_10px_30px_-10px_rgba(0,0,0,0.5)] overflow-hidden cursor-default">
              
//               {/* Highlight bar that glows on hover */}
//               <div className="absolute top-0 left-0 w-1 h-full bg-emerald-900/50 group-hover:bg-emerald-400 transition-colors duration-500 shadow-[0_0_10px_rgba(52,211,153,0)] group-hover:shadow-[0_0_15px_rgba(52,211,153,0.5)]"></div>
              
//               {/* Live status dot */}
//               <div className="absolute top-6 right-6 flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
//               </div>

//               <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-emerald-500 mb-2 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
//                 Lead Architect
//               </p>
//               <h5 className="text-white text-xl font-medium tracking-tight mb-1">
//                 Naman Nanda
//               </h5>
//               <p className="text-xs text-emerald-400/80 mb-0.5">
//                 B.Tech in AI & ML
//               </p>
//               <p className="text-xs text-gray-500 font-light">
//                 Lovely Professional University
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* Bottom Strip */}
//         <div className="border-t border-white/[0.05] mt-24 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm font-light">

//           <p className="tracking-wide">
//             © {new Date().getFullYear()} SynapseIQ Health. All rights reserved.
//           </p>

//           <div className="flex gap-8 mt-6 md:mt-0 tracking-wider text-xs font-medium uppercase">
//             <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
//               GitHub
//             </a>
//             <a href="#" className="hover:text-emerald-400 transition-colors duration-300">
//               LinkedIn
//             </a>
//             <a href="mailto:your@email.com" className="hover:text-emerald-400 transition-colors duration-300">
//               Contact
//             </a>
//           </div>

//         </div>

//       </div>
//     </footer>
//   );
// }






// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     // Changed background to a rich, dark emerald green (#042417)
//     <footer className="relative bg-[#042417] overflow-hidden border-t border-emerald-800/50">

//       {/* Ambient Top Glow - Softened to blend with the new green background */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(circle_at_top,rgba(52,211,153,0.15),transparent_70%)] pointer-events-none"></div>

//       <div className="relative max-w-7xl mx-auto px-6 py-24 z-10">

//         {/* Main Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">

//           {/* Brand & Overview (Spans 4 columns) */}
//           <div className="md:col-span-12 lg:col-span-4">
//             <h3 className="text-3xl font-bold flex items-center gap-3 mb-6 tracking-tight text-white drop-shadow-[0_0_15px_rgba(52,211,153,0.1)]">
//               {/* Luxury Logo Accent */}
//               <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
//                 <span className="text-[#042417] font-black text-sm leading-none">S</span>
//               </div>
//               SynapseIQ <span className="text-emerald-400 font-light">Health</span>
//             </h3>

//             <p className="text-emerald-100/70 text-sm leading-relaxed font-light pr-4">
//               A production-grade healthcare AI platform integrating predictive
//               modeling, retrieval-augmented intelligence, scalable ML pipelines,
//               and explainable decision systems engineered for real-world clinical deployment.
//             </p>
//           </div>

//           {/* Core Modules (Spans 2 columns) */}
//           <div className="md:col-span-4 lg:col-span-2">
//             <h4 className="text-emerald-400 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Platform
//             </h4>
//             <ul className="space-y-4 text-sm text-emerald-100/70 font-light">
//               {[
//                 { name: "Multi-Disease Intelligence", path: "/disease" },
//                 { name: "Cardiovascular Engine", path: "/heart" },
//                 { name: "Alzheimer’s Prediction", path: "/alzheimer" },
//                 { name: "Drug Recommendation", path: "/drug" },
//                 { name: "Medibot (RAG)", path: "/medibot" }
//               ].map((link, i) => (
//                 <li key={i}>
//                   {/* Luxury Hover Effect: Animated extending line */}
//                   <Link to={link.path} className="group flex items-center gap-2 hover:text-white transition-colors duration-300">
//                     <span className="w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-3"></span>
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Architecture Stack (Spans 2 columns) */}
//           <div className="md:col-span-4 lg:col-span-2">
//             <h4 className="text-emerald-400 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Architecture
//             </h4>
//             <ul className="space-y-4 text-sm text-emerald-100/70 font-light">
//               {[
//                 "React + Vite Frontend",
//                 "FastAPI REST Backend",
//                 "ML Microservices",
//                 "FAISS Vector DB",
//                 "LightGBM / CNN Ensemble",
//                 "SHAP Explainability"
//               ].map((item, i) => (
//                 <li key={i} className="flex items-center gap-2 cursor-default hover:text-white transition-colors duration-300">
//                   <div className="w-1 h-1 rounded-sm bg-emerald-500/50"></div>
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Developer Badge Area (Spans 4 columns) */}
//           <div className="md:col-span-4 lg:col-span-4 lg:pl-10 lg:border-l border-emerald-800/50">
//             <h4 className="text-emerald-400 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
//               Engineering
//             </h4>

//             <ul className="space-y-3 text-sm text-emerald-100/70 font-light mb-10">
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-400/40"></div>
//                 Model Serialization (Joblib)
//               </li>
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-400/40"></div>
//                 Optuna Optimization
//               </li>
//               <li className="flex items-center gap-3">
//                 <div className="w-1.5 h-1.5 rounded-sm bg-emerald-400/40"></div>
//                 Imbalance Pipelines
//               </li>
//             </ul>

//             {/* Premium "Creator Badge" */}
//             <div className="group relative p-6 rounded-2xl bg-[#02180f]/40 backdrop-blur-xl border border-emerald-600/30 hover:border-emerald-400/50 transition-all duration-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_10px_30px_-10px_rgba(0,0,0,0.5)] overflow-hidden cursor-default">
              
//               {/* Highlight bar that glows on hover */}
//               <div className="absolute top-0 left-0 w-1 h-full bg-emerald-700/50 group-hover:bg-emerald-400 transition-colors duration-500 shadow-[0_0_10px_rgba(52,211,153,0)] group-hover:shadow-[0_0_15px_rgba(52,211,153,0.5)]"></div>
              
//               {/* Live status dot */}
//               <div className="absolute top-6 right-6 flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
//               </div>

//               <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-emerald-400 mb-2 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
//                 Lead Architect
//               </p>
//               <h5 className="text-white text-xl font-medium tracking-tight mb-1">
//                 Naman Nanda
//               </h5>
//               <p className="text-xs text-emerald-300 mb-0.5">
//                 B.Tech in AI & ML
//               </p>
//               <p className="text-xs text-emerald-100/50 font-light">
//                 Lovely Professional University
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* Bottom Strip */}
//         <div className="border-t border-emerald-800/50 mt-24 pt-8 flex flex-col md:flex-row justify-between items-center text-emerald-100/50 text-sm font-light">

//           <p className="tracking-wide">
//             © {new Date().getFullYear()} SynapseIQ Health. All rights reserved.
//           </p>

//           <div className="flex gap-8 mt-6 md:mt-0 tracking-wider text-xs font-medium uppercase">
//             <a href="#" className="hover:text-white transition-colors duration-300">
//               GitHub
//             </a>
//             <a href="#" className="hover:text-white transition-colors duration-300">
//               LinkedIn
//             </a>
//             <a href="mailto:your@email.com" className="hover:text-white transition-colors duration-300">
//               Contact
//             </a>
//           </div>

//         </div>

//       </div>
//     </footer>
//   );
// }


import { Link } from "react-router-dom";

export default function Footer() {
  return (
    // NEW BACKGROUND: Deep Emerald Slate (#041a12) with a crisp top border to separate it from the Metrics section.
    <footer className="relative bg-[#041a12] border-t border-emerald-800/40 overflow-hidden">

      {/* Very soft top glow to blend the border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_70%)] pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 z-10">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">

          {/* Brand & Overview (Spans 4 columns) */}
          <div className="md:col-span-12 lg:col-span-4">
            <h3 className="text-3xl font-bold flex items-center gap-3 mb-6 tracking-tight text-white drop-shadow-[0_0_15px_rgba(52,211,153,0.1)]">
              {/* Luxury Logo Accent */}
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <span className="text-[#041a12] font-black text-sm leading-none">S</span>
              </div>
              SynapseIQ <span className="text-emerald-400 font-light">Health</span>
            </h3>

            {/* Tinted the gray text slightly green to match the new background */}
            <p className="text-emerald-100/60 text-sm leading-relaxed font-light pr-4">
              A production-grade healthcare AI platform integrating predictive
              modeling, retrieval-augmented intelligence, scalable ML pipelines,
              and explainable decision systems engineered for real-world clinical deployment.
            </p>
          </div>

          {/* Core Modules (Spans 2 columns) */}
          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
              Platform
            </h4>
            <ul className="space-y-4 text-sm text-emerald-100/60 font-light">
              {[
                { name: "Multi-Disease Intelligence", path: "/disease" },
                { name: "Cardiovascular Engine", path: "/heart" },
                { name: "Alzheimer’s Prediction", path: "/alzheimer" },
                { name: "Drug Recommendation", path: "/drug" },
                { name: "Medibot (RAG)", path: "/medibot" }
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="group flex items-center gap-2 hover:text-emerald-300 transition-colors duration-300">
                    <span className="w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover:w-3"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture Stack (Spans 2 columns) */}
          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
              Architecture
            </h4>
            <ul className="space-y-4 text-sm text-emerald-100/60 font-light">
              {[
                "React + Vite Frontend",
                "FastAPI REST Backend",
                "ML Microservices",
                "FAISS Vector DB",
                "LightGBM / CNN Ensemble",
                "SHAP Explainability"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 cursor-default hover:text-emerald-100 transition-colors duration-300">
                  <div className="w-1 h-1 rounded-sm bg-emerald-700/50"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Developer Badge Area (Spans 4 columns) */}
          <div className="md:col-span-4 lg:col-span-4 lg:pl-10 lg:border-l border-emerald-800/30">
            <h4 className="text-emerald-500 text-[11px] font-bold uppercase tracking-[0.25em] mb-6">
              Engineering
            </h4>

            <ul className="space-y-3 text-sm text-emerald-100/60 font-light mb-10">
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
                Model Serialization (Joblib)
              </li>
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
                Optuna Optimization
              </li>
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-sm bg-emerald-500/30"></div>
                Imbalance Pipelines
              </li>
            </ul>

            {/* Premium "Creator Badge" - Darkened slightly to pop against the green */}
            <div className="group relative p-6 rounded-2xl bg-[#020d09]/40 backdrop-blur-xl border border-emerald-700/30 hover:border-emerald-500/50 transition-all duration-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_10px_30px_-10px_rgba(0,0,0,0.5)] overflow-hidden cursor-default">
              
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-800/50 group-hover:bg-emerald-400 transition-colors duration-500 shadow-[0_0_10px_rgba(52,211,153,0)] group-hover:shadow-[0_0_15px_rgba(52,211,153,0.5)]"></div>
              
              <div className="absolute top-6 right-6 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>

              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-emerald-500 mb-2 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
                Lead Architect
              </p>
              <h5 className="text-white text-xl font-medium tracking-tight mb-1">
                Naman Nanda
              </h5>
              <p className="text-xs text-emerald-400/80 mb-0.5">
                B.Tech in AI & ML
              </p>
              <p className="text-xs text-emerald-100/40 font-light">
                Lovely Professional University
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="border-t border-emerald-800/40 mt-24 pt-8 flex flex-col md:flex-row justify-between items-center text-emerald-100/50 text-sm font-light">

          <p className="tracking-wide">
            © {new Date().getFullYear()} SynapseIQ Health. All rights reserved.
          </p>

          <div className="flex gap-8 mt-6 md:mt-0 tracking-wider text-xs font-medium uppercase">
            <a href="#" className="hover:text-emerald-300 transition-colors duration-300">
              GitHub
            </a>
            <a href="#" className="hover:text-emerald-300 transition-colors duration-300">
              LinkedIn
            </a>
            <a href="mailto:your@email.com" className="hover:text-emerald-300 transition-colors duration-300">
              Contact
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}