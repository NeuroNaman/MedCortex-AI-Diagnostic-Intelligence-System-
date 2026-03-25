// import { motion } from "framer-motion";
// import RiskGauge from "./RiskGauge";
// import RiskDonutChart from "./RiskDonutChart";
// import RiskDriversPanel from "./RiskDriversPanel";
// import ModelMetaStrip from "./ModelMetaStrip";

// export default function RiskDashboard({ data, onRecalculate }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 30 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="max-w-7xl mx-auto"
//     >
//       {/* Header */}
//       <div className="flex justify-between items-center mb-12">
//         <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-purple-300 to-indigo-500 bg-clip-text text-transparent">
//           Cardiovascular Risk Intelligence
//         </h2>

//         <button
//           onClick={onRecalculate}
//           className="border border-purple-500/30 px-5 py-2 rounded-lg hover:bg-purple-500/10 transition"
//         >
//           Recalculate
//         </button>
//       </div>

//       {/* Top Analytics Grid */}
//       <div className="grid md:grid-cols-2 gap-12 mb-16">

//         <RiskGauge
//           percentage={data.risk_percentage}
//           level={data.risk_level}
//         />

//         <RiskDonutChart chartData={data.chart} />

//       </div>

//       {/* Explainability */}
//       <RiskDriversPanel explanations={data.explanations} />

//       {/* Model Intelligence */}
//       <ModelMetaStrip />

//     </motion.div>
//   );
// }



import { motion } from "framer-motion";
import RiskGauge from "./RiskGauge";
import RiskDonutChart from "./RiskDonutChart";
import RiskDriversPanel from "./RiskDriversPanel";
import ModelMetaStrip from "./ModelMetaStrip";

export default function RiskDashboard({ data, onRecalculate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto relative z-10"
    >
      {/* ================= HUD HEADER ================= */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-emerald-500/20 pb-6 gap-6 relative">
        
        {/* Top Left Title Area */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-sm animate-pulse shadow-[0_0_10px_#10b981]" />
            <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.3em]">
              Diagnostic_Output.log
            </h2>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white uppercase tracking-widest">
            Cardiovascular <span className="text-emerald-500 font-light">//</span> Intelligence
          </h1>
        </div>

        {/* Recalculate / Reset Button */}
        <button
          onClick={onRecalculate}
          className="group relative flex items-center gap-3 bg-[#050706]/80 border border-emerald-500/30 px-6 py-3 rounded-lg hover:bg-emerald-500/10 hover:border-emerald-500/60 transition-all duration-300 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.05)]"
        >
          <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-[0.2em] group-hover:text-emerald-300">
            [ Initialize New Scan ]
          </span>
        </button>
      </div>

      {/* ================= TELEMETRY GRID ================= */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        
        {/* Left Panel: Risk Gauge */}
        <div className="relative group">
          <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-10px] blur-lg rounded-2xl" />
          <div className="relative bg-zinc-900/40 border border-emerald-500/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl h-full flex flex-col">
            <div className="flex items-center gap-2 mb-6 opacity-60">
              <span className="text-emerald-500 text-xs">■</span>
              <h3 className="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">Risk_Assessment_Score</h3>
            </div>
            
            <div className="flex-grow flex items-center justify-center">
              <RiskGauge
                percentage={data.risk_percentage}
                level={data.risk_level}
              />
            </div>
          </div>
        </div>

        {/* Right Panel: Donut Chart */}
        <div className="relative group">
          <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-10px] blur-lg rounded-2xl" />
          <div className="relative bg-zinc-900/40 border border-emerald-500/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl h-full flex flex-col">
            <div className="flex items-center gap-2 mb-6 opacity-60">
              <span className="text-emerald-500 text-xs">■</span>
              <h3 className="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">Feature_Importance_Map</h3>
            </div>
            
            <div className="flex-grow flex items-center justify-center">
              <RiskDonutChart chartData={data.chart} />
            </div>
          </div>
        </div>

      </div>

      {/* ================= EXPLAINABILITY PANEL ================= */}
      <div className="relative group mb-8">
        <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-10px] blur-lg rounded-2xl" />
        <div className="relative bg-zinc-900/40 border border-emerald-500/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl">
          <div className="flex items-center gap-2 mb-6 opacity-60">
            <span className="text-emerald-500 text-xs">■</span>
            <h3 className="text-[10px] font-mono text-zinc-300 uppercase tracking-widest">SHAP_Driver_Analysis</h3>
          </div>
          
          <RiskDriversPanel explanations={data.explanations} />
        </div>
      </div>

      {/* ================= MODEL METADATA ================= */}
      <ModelMetaStrip />

    </motion.div>
  );
}