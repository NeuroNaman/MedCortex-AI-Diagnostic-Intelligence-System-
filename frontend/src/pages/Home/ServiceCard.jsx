// const ServiceCard = ({ service }) => {
//   return (
//     <div className="group relative bg-[#0b0f1c] border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-600/20">

//       {/* Glow Border Effect */}
//       <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

//       {/* Image Section (Top 45%) */}
//       <div className="h-48 overflow-hidden">
//         <img
//           src={service.image}
//           alt={service.title}
//           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//         />
//       </div>

//       {/* Content Section (Bottom 55%) */}
//       <div className="p-6 relative z-10">

//         <h3 className="text-xl font-semibold text-white mb-2">
//           {service.title}
//         </h3>

//         <p className="text-sm text-purple-400 mb-4">
//           {service.tagline}
//         </p>

//         <p className="text-gray-400 text-sm leading-relaxed">
//           {service.description}
//         </p>

//       </div>
//     </div>
//   );
// };

// export default ServiceCard;

// const ServiceCard = ({ service }) => {
//   return (
//     <div className="group relative bg-[#050f0a]/80 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.3)] hover:border-emerald-500/30 h-full flex flex-col">

//       {/* Glow Border Effect */}
//       <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none z-0"></div>

//       {/* Dynamic Header Section (Replaces Images) */}
//       <div className="h-44 relative overflow-hidden bg-gradient-to-b from-[#022c22] to-transparent flex items-center justify-center border-b border-white/5 shrink-0">
        
//         {/* Subtle Tech Grid inside the header */}
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:12px_12px] opacity-30"></div>
        
//         {/* Glowing SVG Icon Container */}
//         <div className="relative z-10 w-20 h-20 rounded-2xl bg-emerald-950/50 border border-emerald-500/20 flex items-center justify-center group-hover:scale-110 group-hover:border-emerald-400/50 transition-all duration-500 shadow-[0_0_20px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_30px_rgba(52,211,153,0.4)]">
//           {service.icon}
//         </div>
//       </div>

//       {/* Content Section */}
//       <div className="p-6 relative z-10 flex-grow">
//         <h3 className="text-xl font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors">
//           {service.title}
//         </h3>
//         <p className="text-xs font-semibold uppercase tracking-wider text-emerald-500/80 mb-4">
//           {service.tagline}
//         </p>
//         <p className="text-gray-400 text-sm leading-relaxed">
//           {service.description}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default ServiceCard;




const ServiceCard = ({ service }) => {
  return (
    // Intense 3D hover effect + deep emerald shadow
    <div className="group relative bg-[#050f0a]/80 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_50px_-15px_rgba(16,185,129,0.35)] hover:border-emerald-500/40 h-full flex flex-col cursor-pointer">

      {/* Internal Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none z-0"></div>

      {/* Header Section holding the Animated SVG */}
      <div className="h-48 relative overflow-hidden bg-gradient-to-b from-[#022c22] to-transparent flex items-center justify-center border-b border-white/5 shrink-0">
        
        {/* Subtle Background Tech Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:12px_12px] opacity-30"></div>
        
        {/* 3D Floating Icon Container - increased size to w-24 h-24 */}
        <div className="relative z-10 w-24 h-24 rounded-2xl bg-[#031f18] border border-emerald-500/30 flex items-center justify-center group-hover:scale-110 group-hover:-translate-y-2 group-hover:border-emerald-400/60 transition-all duration-500 shadow-[0_0_20px_rgba(16,185,129,0.2)] group-hover:shadow-[0_0_40px_rgba(52,211,153,0.5)]">
          {service.icon}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 relative z-10 flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
          {service.title}
        </h3>
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-4 drop-shadow-[0_0_8px_rgba(16,185,129,0.2)]">
          {service.tagline}
        </p>
        <p className="text-gray-400 text-sm leading-relaxed">
          {service.description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;






























































































// const ServiceCard = ({ service }) => {
//   return (
//     <div className="group relative bg-surface border border-primary/10 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-glow">

//       {/* Cyan Glow Border Effect */}
//       <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

//       {/* Image Section */}
//       <div className="h-48 overflow-hidden">
//         <img
//           src={service.image}
//           alt={service.title}
//           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//         />
//       </div>

//       {/* Content Section */}
//       <div className="p-6 relative z-10">

//         <h3 className="text-xl font-semibold text-textPrimary mb-2">
//           {service.title}
//         </h3>

//         <p className="text-sm text-primary mb-4">
//           {service.tagline}
//         </p>

//         <p className="text-textMuted text-sm leading-relaxed">
//           {service.description}
//         </p>

//       </div>
//     </div>
//   );
// };

// export default ServiceCard;