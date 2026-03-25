// import { useState } from "react";
// import ServiceCard from "./ServiceCard";
// import { services } from "./servicesData";

// const ServicesSection = () => {
//   const [activeService, setActiveService] = useState(null);

//   return (
//     <section className="relative py-28 px-6 bg-[#05060f]">

//       <div className="max-w-7xl mx-auto">

//         {/* Section Heading */}
//         <div className="text-center mb-20">
//           <h2 className="text-4xl md:text-5xl font-bold text-white">
//             Core AI{" "}
//             <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
//               Intelligence Services
//             </span>
//           </h2>

//           <p className="mt-6 text-gray-400 max-w-2xl mx-auto leading-relaxed">
//             Production-grade healthcare AI systems engineered for scalability,
//             explainability, and deployment readiness.
//           </p>
//         </div>

//         {/* Services Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
//           {services.map((service) => (
//             <div
//               key={service.id}
//               onClick={() =>
//                 setActiveService(
//                   activeService?.id === service.id ? null : service
//                 )
//               }
//               className="cursor-pointer"
//             >
//               <ServiceCard service={service} />
//             </div>
//           ))}
//         </div>

//         {/* Expandable Case Study Panel */}
//         {activeService && (
//           <div className="mt-20 bg-[#0b1020] border border-white/5 rounded-2xl p-10 transition-all duration-500">

//             <h3 className="text-3xl font-bold text-white mb-10">
//               {activeService.title} – Technical Deep Dive
//             </h3>

//             <div className="grid md:grid-cols-2 gap-8 text-gray-300 text-sm">

//               {activeService.details?.dataset && (
//                 <div>
//                   <p className="text-purple-400 mb-2">Dataset</p>
//                   <p>{activeService.details.dataset}</p>
//                 </div>
//               )}

//               {activeService.details?.modeling && (
//                 <div>
//                   <p className="text-purple-400 mb-2">Modeling Strategy</p>
//                   <p>{activeService.details.modeling}</p>
//                 </div>
//               )}

//               {activeService.details?.preprocessing && (
//                 <div>
//                   <p className="text-purple-400 mb-2">Preprocessing</p>
//                   <p>{activeService.details.preprocessing}</p>
//                 </div>
//               )}

//               {activeService.details?.performance && (
//                 <div>
//                   <p className="text-purple-400 mb-2">Performance</p>
//                   <p>{activeService.details.performance}</p>
//                 </div>
//               )}

//               {activeService.details?.features && (
//                 <div>
//                   <p className="text-purple-400 mb-2">Key Features</p>
//                   <p>{activeService.details.features}</p>
//                 </div>
//               )}

//               {activeService.details?.deployment && (
//                 <div>
//                   <p className="text-purple-400 mb-2">Deployment</p>
//                   <p>{activeService.details.deployment}</p>
//                 </div>
//               )}

//             </div>
//           </div>
//         )}

//       </div>
//     </section>
//   );
// };

// export default ServicesSection;

import { useState } from "react";
import ServiceCard from "./ServiceCard";
import { services } from "./servicesData";

const ServicesSection = () => {
  const [activeService, setActiveService] = useState(null);

  return (
    <section className="relative py-28 px-6 bg-[#050f0a] border-t border-emerald-900/20">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-20 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Core AI{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-green-300 to-teal-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(52,211,153,0.2)]">
              Intelligence Services
            </span>
          </h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Production-grade healthcare AI systems engineered for scalability,
            explainability, and deployment readiness.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {services.map((service) => (
            <div
              key={service.id}
              onClick={() =>
                setActiveService(
                  activeService?.id === service.id ? null : service
                )
              }
              className="cursor-pointer h-full"
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

        {/* Expandable Case Study Panel */}
        {activeService && (
          <div className="mt-16 bg-[#022c22]/20 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-10 transition-all duration-500 shadow-[0_0_50px_rgba(16,185,129,0.05)] relative overflow-hidden">
            
            {/* Subtle inner glow for the panel */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[80px] pointer-events-none"></div>

            <h3 className="text-3xl font-bold text-white mb-8 relative z-10 flex items-center gap-4">
              <span className="w-2 h-8 bg-emerald-500 rounded-full"></span>
              {activeService.title} 
              <span className="text-emerald-500/50 font-light text-2xl hidden md:inline">| Technical Deep Dive</span>
            </h3>

            <div className="grid md:grid-cols-2 gap-6 text-gray-300 text-sm relative z-10">

              {activeService.details?.dataset && (
                <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                  <p className="text-emerald-400 font-semibold mb-2">Dataset</p>
                  <p>{activeService.details.dataset}</p>
                </div>
              )}

              {activeService.details?.modeling && (
                <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                  <p className="text-emerald-400 font-semibold mb-2">Modeling Strategy</p>
                  <p>{activeService.details.modeling}</p>
                </div>
              )}

              {activeService.details?.preprocessing && (
                <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                  <p className="text-emerald-400 font-semibold mb-2">Preprocessing</p>
                  <p>{activeService.details.preprocessing}</p>
                </div>
              )}

              {activeService.details?.performance && (
                <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                  <p className="text-emerald-400 font-semibold mb-2">Performance</p>
                  <p>{activeService.details.performance}</p>
                </div>
              )}

              {activeService.details?.features && (
                <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                  <p className="text-emerald-400 font-semibold mb-2">Key Features</p>
                  <p>{activeService.details.features}</p>
                </div>
              )}

              {activeService.details?.deployment && (
                <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                  <p className="text-emerald-400 font-semibold mb-2">Deployment</p>
                  <p>{activeService.details.deployment}</p>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default ServicesSection;




// import { useState } from "react";
// import ServiceCard from "./ServiceCard";
// import { services } from "./servicesData";

// const ServicesSection = () => {
//   const [activeService, setActiveService] = useState(null);

//   return (
//     <section className="relative py-28 px-6 bg-base">

//       <div className="max-w-7xl mx-auto">

//         {/* ===== Section Heading ===== */}
//         <div className="text-center mb-20">
//           <h2 className="text-4xl md:text-5xl font-bold text-textPrimary">
//             Core AI{" "}
//             <span className="bg-gradient-ai bg-clip-text text-transparent">
//               Intelligence Services
//             </span>
//           </h2>

//           <p className="mt-6 text-textMuted max-w-2xl mx-auto leading-relaxed">
//             Production-grade healthcare AI systems engineered for scalability,
//             explainability, and deployment readiness.
//           </p>
//         </div>

//         {/* ===== Services Grid ===== */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
//           {services.map((service) => (
//             <div
//               key={service.id}
//               onClick={() =>
//                 setActiveService(
//                   activeService?.id === service.id ? null : service
//                 )
//               }
//               className="cursor-pointer"
//             >
//               <ServiceCard service={service} />
//             </div>
//           ))}
//         </div>

//         {/* ===== Expandable Technical Panel ===== */}
//         {activeService && (
//           <div className="mt-20 bg-surface border border-primary/10 rounded-2xl p-10 transition-all duration-500 shadow-glow">

//             <h3 className="text-3xl font-bold text-textPrimary mb-10">
//               {activeService.title} – Technical Deep Dive
//             </h3>

//             <div className="grid md:grid-cols-2 gap-8 text-textMuted text-sm">

//               {activeService.details?.dataset && (
//                 <div>
//                   <p className="text-primary mb-2 font-medium">Dataset</p>
//                   <p>{activeService.details.dataset}</p>
//                 </div>
//               )}

//               {activeService.details?.modeling && (
//                 <div>
//                   <p className="text-primary mb-2 font-medium">
//                     Modeling Strategy
//                   </p>
//                   <p>{activeService.details.modeling}</p>
//                 </div>
//               )}

//               {activeService.details?.preprocessing && (
//                 <div>
//                   <p className="text-primary mb-2 font-medium">
//                     Preprocessing
//                   </p>
//                   <p>{activeService.details.preprocessing}</p>
//                 </div>
//               )}

//               {activeService.details?.performance && (
//                 <div>
//                   <p className="text-primary mb-2 font-medium">
//                     Performance
//                   </p>
//                   <p>{activeService.details.performance}</p>
//                 </div>
//               )}

//               {activeService.details?.features && (
//                 <div>
//                   <p className="text-primary mb-2 font-medium">
//                     Key Features
//                   </p>
//                   <p>{activeService.details.features}</p>
//                 </div>
//               )}

//               {activeService.details?.deployment && (
//                 <div>
//                   <p className="text-primary mb-2 font-medium">
//                     Deployment
//                   </p>
//                   <p>{activeService.details.deployment}</p>
//                 </div>
//               )}

//             </div>
//           </div>
//         )}

//       </div>
//     </section>
//   );
// };

// export default ServicesSection;