

// export default function MetricsSection() {
//   return (
//     // Changed py-32 to pt-32 pb-10 to remove the huge gap before the footer
//     <section className="pt-32 pb-10 bg-[#020403] relative overflow-hidden border-t border-emerald-900/20">
      
//       {/* PERFECT MATCH BACKGROUND: Fine tech grid from your image */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none z-0"></div>

//       <div className="max-w-7xl mx-auto px-6 relative z-10">

//         {/* Header Area */}
//         <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
//           <div>
//             <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4 drop-shadow-[0_0_15px_rgba(52,211,153,0.1)]">
//               Platform <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-600">Telemetry</span>
//             </h2>
//             <p className="text-gray-400 max-w-xl text-lg font-light tracking-wide">
//               Real-time performance metrics and benchmark data for our production-grade healthcare intelligence modules.
//             </p>
//           </div>
//           <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
//             <span className="relative flex h-2.5 w-2.5">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//               <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
//             </span>
//             Systems Operational
//           </div>
//         </div>

//         {/* BENTO BOX GRID */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">

//           {/* 1. WIDE HERO CARD (Spans 2 columns) - Multi-Disease */}
//           <div className="group md:col-span-2 relative p-8 rounded-[2rem] bg-[#022c22]/20 backdrop-blur-xl border border-white/[0.05] overflow-hidden hover:border-emerald-500/30 transition-all duration-700 hover:shadow-[0_0_50px_rgba(16,185,129,0.1)] flex flex-col justify-between">
//             {/* Animated Line Chart Background */}
//             <svg className="absolute bottom-0 left-0 w-full h-48 opacity-30 group-hover:opacity-100 transition-opacity duration-700" preserveAspectRatio="none" viewBox="0 0 100 100">
//               <defs>
//                 <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="0%" stopColor="#34d399" stopOpacity="0.5"/>
//                   <stop offset="100%" stopColor="#047857" stopOpacity="0"/>
//                 </linearGradient>
//               </defs>
//               <path d="M0 100 V 60 Q 15 70 25 50 T 50 40 T 75 20 T 100 10 V 100 z" fill="url(#chartGrad)" />
//               <path d="M0 60 Q 15 70 25 50 T 50 40 T 75 20 T 100 10" fill="none" stroke="#34d399" strokeWidth="1.5" strokeDasharray="300" strokeDashoffset="300" className="group-hover:animate-[drawChart_2s_ease-out_forwards]" />
//               <style>{`@keyframes drawChart { to { stroke-dashoffset: 0; filter: drop-shadow(0 0 8px #34d399); } }`}</style>
//             </svg>
            
//             <div className="relative z-10">
//               <p className="text-emerald-500 text-sm font-bold tracking-[0.2em] uppercase mb-2">Multi-Disease Intelligence</p>
//               <h3 className="text-gray-300 text-lg font-medium">Diagnostic Accuracy Rate</h3>
//             </div>
//             <div className="relative z-10 flex items-baseline gap-2">
//               <span className="text-7xl lg:text-8xl font-black text-white tracking-tighter">100</span>
//               <span className="text-4xl text-emerald-400 font-bold">%</span>
//             </div>
//           </div>

//           {/* 2. TALL DIAL CARD (Spans 1 col) - Cardio */}
//           <div className="group relative p-8 rounded-[2rem] bg-[#022c22]/20 backdrop-blur-xl border border-white/[0.05] overflow-hidden hover:border-emerald-500/30 transition-all duration-700 flex flex-col items-center justify-center text-center">
//             {/* Precision Radar/Dial */}
//             <div className="relative w-40 h-40 mb-6">
//               <svg className="absolute inset-0 w-full h-full -rotate-90 group-hover:rotate-0 transition-transform duration-1000 ease-in-out" viewBox="0 0 100 100">
//                 <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(16,185,129,0.1)" strokeWidth="1" />
//                 <circle cx="50" cy="50" r="46" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="250" strokeDashoffset="200" className="group-hover:stroke-dashoffset-[30] transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
//                 <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2 4" />
//               </svg>
//               <div className="absolute inset-0 flex flex-col items-center justify-center">
//                 <span className="text-3xl font-bold text-white tracking-tight">0.88</span>
//                 <span className="text-emerald-500 text-xs font-bold">AUC</span>
//               </div>
//             </div>
//             <p className="text-emerald-500 text-xs font-bold tracking-[0.2em] uppercase mb-1">Cardiovascular Risk</p>
//             <h3 className="text-gray-300 text-sm font-medium">Predictive Engine</h3>
//           </div>

//           {/* 3. STANDARD SQUARE - Drugs Indexed */}
//           <div className="group relative p-8 rounded-[2rem] bg-[#022c22]/20 backdrop-blur-xl border border-white/[0.05] overflow-hidden hover:border-emerald-500/30 transition-all duration-700 flex flex-col justify-between">
//             <div className="relative z-10">
//               <p className="text-emerald-500 text-xs font-bold tracking-[0.2em] uppercase mb-1">Drug Recommendation</p>
//               <h3 className="text-gray-300 text-sm font-medium">Compounds Indexed</h3>
//             </div>
//             <div className="relative z-10">
//               <span className="text-5xl font-black text-white tracking-tighter">9,700<span className="text-emerald-400">+</span></span>
//             </div>
//             {/* Data Bar Visual */}
//             <div className="absolute bottom-0 right-0 w-32 h-32 flex items-end gap-2 p-6 opacity-20 group-hover:opacity-60 transition-opacity duration-500">
//                {[40, 70, 50, 90, 60].map((h, i) => (
//                  <div key={i} className="w-4 bg-emerald-400 rounded-t-sm" style={{ height: `${h}%`, animation: `pulse 2s infinite ${i * 0.2}s` }}></div>
//                ))}
//             </div>
//           </div>

//           {/* 4. STANDARD SQUARE - Alzheimer's */}
//           <div className="group relative p-8 rounded-[2rem] bg-[#022c22]/20 backdrop-blur-xl border border-white/[0.05] overflow-hidden hover:border-emerald-500/30 transition-all duration-700 flex flex-col justify-between">
//             <div className="relative z-10">
//               <p className="text-emerald-500 text-xs font-bold tracking-[0.2em] uppercase mb-1">Alzheimer's Prediction</p>
//               <h3 className="text-gray-300 text-sm font-medium">Test Accuracy Rate</h3>
//             </div>
//             <div className="relative z-10">
//               <span className="text-5xl font-black text-white tracking-tighter">73.02<span className="text-emerald-400 text-3xl">%</span></span>
//             </div>
//             {/* Scatter Plot Visual */}
//             <svg className="absolute bottom-4 right-4 w-24 h-24 opacity-30 group-hover:opacity-80 transition-opacity" viewBox="0 0 100 100">
//                <circle cx="20" cy="80" r="3" fill="#34d399" />
//                <circle cx="40" cy="60" r="4" fill="#6ee7b7" />
//                <circle cx="60" cy="30" r="3" fill="#10b981" />
//                <circle cx="80" cy="20" r="5" fill="#34d399" filter="drop-shadow(0 0 4px #34d399)" />
//                <path d="M 10 90 L 90 10" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 4" />
//             </svg>
//           </div>

//           {/* 5. STANDARD SQUARE - Dermatology */}
//           <div className="group relative p-8 rounded-[2rem] bg-[#022c22]/20 backdrop-blur-xl border border-white/[0.05] overflow-hidden hover:border-emerald-500/30 transition-all duration-700 flex flex-col justify-between">
//             <div className="relative z-10">
//               <p className="text-emerald-500 text-xs font-bold tracking-[0.2em] uppercase mb-1">Dermatology Vision</p>
//               <h3 className="text-gray-300 text-sm font-medium">Ensemble Architecture</h3>
//             </div>
//             <div className="relative z-10">
//               <span className="text-5xl font-black text-white tracking-tighter">CNN</span>
//             </div>
//             {/* Viewfinder Target Visual */}
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-emerald-500/10 rounded-full group-hover:scale-110 transition-transform duration-700 flex items-center justify-center">
//               <div className="w-16 h-16 border-2 border-dashed border-emerald-500/30 rounded-lg group-hover:border-emerald-400 group-hover:rotate-90 transition-all duration-1000"></div>
//             </div>
//           </div>

//           {/* 6. FULL WIDTH ROW (Spans 3 cols) - Medibot */}
//           <div className="group md:col-span-3 relative p-8 rounded-[2rem] bg-[#022c22]/20 backdrop-blur-xl border border-white/[0.05] overflow-hidden hover:border-emerald-500/30 transition-all duration-700 flex flex-col md:flex-row items-center justify-between gap-8">
//             <div className="relative z-10 md:w-1/3">
//               <p className="text-emerald-500 text-sm font-bold tracking-[0.2em] uppercase mb-2">Medibot Intelligence</p>
//               <h3 className="text-white text-3xl font-bold tracking-tight mb-2">RAG Infrastructure</h3>
//               <p className="text-gray-400 text-sm leading-relaxed">Retrieval-Augmented Generation pipeline dynamically grounding LLM responses in verified medical literature.</p>
//             </div>
            
//             {/* Horizontal Data Flow Visual */}
//             <div className="relative z-10 flex-grow w-full h-24 flex items-center justify-between px-4">
//               {/* Database Node */}
//               <div className="w-16 h-16 rounded-xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.2)]">
//                 <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>
//               </div>
              
//               {/* Flow Lines */}
//               <div className="flex-grow h-[2px] bg-emerald-900/50 relative mx-4 overflow-hidden">
//                 <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-[flowRight_2s_linear_infinite]"></div>
//                 <style>{`@keyframes flowRight { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }`}</style>
//               </div>
              
//               {/* Processor Node */}
//               <div className="w-20 h-20 rounded-full bg-[#022c22] border border-emerald-400/50 flex items-center justify-center relative group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(52,211,153,0.3)]">
//                 <div className="absolute inset-0 rounded-full border border-emerald-400/30 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
//                 <span className="font-bold text-emerald-300">LLM</span>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }






import { useEffect, useRef } from "react";

const metrics = [
  { tag: "Multi-Disease Intelligence", label: "Diagnostic Accuracy Rate", value: "98.4", suffix: "%", type: "hero", prog: 0.984, color: "cyan" },
  { tag: "Cardiovascular Risk", label: "Predictive Engine", value: "0.88", suffix: "AUC", type: "dial", prog: 0.88, color: "cyan" },
  { tag: "Drug Recommendation", label: "Compounds Indexed", value: "9,700", suffix: "+", type: "bars", prog: 0.75, color: "teal" },
  { tag: "Alzheimer's Prediction", label: "Test Accuracy Rate", value: "73.02", suffix: "%", type: "scatter", prog: 0.73, color: "purple" },
  { tag: "Dermatology Vision", label: "Ensemble Architecture", value: "CNN", suffix: "", type: "cnn", prog: 0.91, color: "amber" },
];

export default function MetricsSection() {
  const sectionRef = useRef(null);
  const barsTriggered = useRef(false);

  // ── Animated counter util ──────────────────────────────────
  const countUp = (el, target, dec = 0, dur = 1600) => {
    const start = Date.now();
    const step = () => {
      const t = Math.min((Date.now() - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const val = target * ease;
      if (el) el.textContent = dec > 0 ? val.toFixed(dec) : Math.round(val).toLocaleString();
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || barsTriggered.current) return;
          barsTriggered.current = true;

          // Reveal cards
          entry.target.querySelectorAll(".m-reveal").forEach((el, i) => {
            setTimeout(() => el.classList.add("visible"), i * 70);
          });

          // Progress bars
          setTimeout(() => {
            entry.target.querySelectorAll(".prog-fill").forEach((el) => {
              el.style.transform = `scaleX(${el.dataset.w})`;
            });
          }, 300);

          // Bar charts
          setTimeout(() => {
            entry.target.querySelectorAll(".bar-col").forEach((b, i) => {
              setTimeout(() => {
                b.style.transform = "scaleY(1)";
              }, i * 60);
            });
          }, 400);

          // Dial ring
          const dial = entry.target.querySelector("#dial-arc");
          if (dial) {
            setTimeout(() => {
              const circ = 2 * Math.PI * 60;
              dial.style.strokeDashoffset = String(circ * (1 - 0.88));
            }, 400);
          }

          // Chart line
          const chartLine = entry.target.querySelector("#accuracy-line");
          if (chartLine) {
            setTimeout(() => {
              chartLine.style.transition = "stroke-dashoffset 2s ease-out";
              chartLine.style.strokeDashoffset = "0";
            }, 500);
          }

          // Counters
          entry.target.querySelectorAll("[data-count]").forEach((el) => {
            const val = parseFloat(el.dataset.count);
            const dec = parseInt(el.dataset.dec || "0");
            countUp(el, val, dec);
          });
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-28 pb-24 border-t border-white/[0.04]"
      style={{ background: "#020c1b" }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,0.02) 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      {/* Ambient glows */}
      <div className="absolute -top-24 left-1/4 w-[500px] h-[400px] rounded-full pointer-events-none"
           style={{ background: "radial-gradient(circle,rgba(14,165,233,0.05),transparent 70%)", filter: "blur(80px)" }} />
      <div className="absolute -bottom-20 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
           style={{ background: "radial-gradient(circle,rgba(20,184,166,0.04),transparent 70%)", filter: "blur(80px)" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ── Header ── */}
        <div className="flex items-end justify-between mb-14 gap-6 flex-wrap m-reveal">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                            bg-cyan-400/5 border border-cyan-400/18 mb-3
                            font-mono text-[10px] tracking-[0.15em] uppercase text-cyan-400">
              <span className="relative w-1.5 h-1.5 flex-shrink-0">
                <span className="absolute inset-0 bg-cyan-400 rounded-full animate-ping opacity-75" />
                <span className="absolute inset-0 bg-cyan-400 rounded-full" />
              </span>
              Live Telemetry
            </div>
            <h2 className="font-display font-extrabold text-[clamp(32px,4vw,56px)]
                           tracking-[-0.03em] text-white leading-[1.05]">
              Platform <span className="bg-gradient-to-br from-cyan-300 via-sky-400 to-teal-400
                                        bg-clip-text text-transparent">Intelligence</span><br />
              at Scale
            </h2>
            <p className="text-slate-300/45 text-[15px] leading-[1.7] mt-3 max-w-[440px]">
              Real-time performance benchmarks across all SynapseIQ production modules.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full
                          bg-emerald-500/8 border border-emerald-500/20
                          text-[13px] font-medium text-emerald-400 whitespace-nowrap">
            <span className="relative w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
              <span className="absolute inset-0 rounded-full bg-emerald-400" />
            </span>
            All Systems Operational
          </div>
        </div>

        {/* ── BENTO GRID ── */}
        <div className="grid grid-cols-3 gap-4 auto-rows-auto">

          {/* 1. HERO ACCURACY — col-span-2 */}
          <div className="col-span-2 relative rounded-3xl overflow-hidden p-8
                          bg-white/[0.02] border border-white/[0.06]
                          flex flex-col justify-between min-h-[280px]
                          hover:border-cyan-400/20 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)]
                          transition-all duration-500 cursor-pointer group m-reveal"
               style={{ transitionDelay: "0.05s" }}>
            <div className="relative z-10">
              <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-cyan-400 opacity-80 mb-1">
                Multi-Disease Intelligence
              </div>
              <div className="text-white/45 text-sm">Diagnostic Accuracy Rate</div>
            </div>
            <div className="relative z-10 flex items-baseline gap-2">
              <div className="font-display font-extrabold text-[clamp(72px,8vw,108px)]
                              tracking-[-0.05em] leading-none
                              bg-gradient-to-br from-white to-white/55
                              bg-clip-text text-transparent">
                <span data-count="98.4" data-dec="1">0</span>
              </div>
              <div className="font-display font-bold text-[48px] text-cyan-400">%</div>
            </div>
            {/* Progress */}
            <div className="relative z-10 mt-4">
              <div className="h-[2px] bg-white/[0.07] rounded-full overflow-hidden mb-1">
                <div className="prog-fill h-full rounded-full
                                bg-gradient-to-r from-sky-500 to-teal-500
                                transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                     data-w="0.984" style={{ transform: "scaleX(0)", transformOrigin: "left" }} />
              </div>
              <div className="flex justify-between font-mono text-[10px] text-white/30">
                <span>Sensitivity</span><span>98.4%</span>
              </div>
            </div>
            {/* Chart bg */}
            <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none z-0">
              <svg width="100%" height="100%" viewBox="0 0 800 112" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="cg1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,112 L0,85 C100,80 160,90 230,62 C300,34 360,50 430,30 C510,10 580,18 660,12 C720,8 760,10 800,6 L800,112 Z"
                      fill="url(#cg1)" />
                <path id="accuracy-line"
                      d="M0,85 C100,80 160,90 230,62 C300,34 360,50 430,30 C510,10 580,18 660,12 C720,8 760,10 800,6"
                      fill="none" stroke="rgba(0,229,255,0.45)" strokeWidth="1.5"
                      strokeDasharray="1400" strokeDashoffset="1400" />
              </svg>
            </div>
          </div>

          {/* 2. AUC DIAL */}
          <div className="relative rounded-3xl overflow-hidden p-6
                          bg-white/[0.02] border border-white/[0.06] min-h-[280px]
                          flex flex-col items-center justify-center text-center
                          hover:border-cyan-400/20 transition-all duration-500 cursor-pointer m-reveal"
               style={{ transitionDelay: "0.1s" }}>
            <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-cyan-400 opacity-80 mb-4">
              Cardiovascular Risk
            </div>
            {/* SVG dial */}
            <div className="relative w-36 h-36 mb-5">
              <svg className="absolute inset-0" width="144" height="144" viewBox="0 0 144 144">
                <circle cx="72" cy="72" r="60" fill="none" stroke="rgba(0,229,255,0.06)" strokeWidth="1.5" />
                <circle cx="72" cy="72" r="52" fill="none" stroke="rgba(255,255,255,0.04)"
                        strokeWidth="1" strokeDasharray="3 6" />
                <circle id="dial-arc" cx="72" cy="72" r="60" fill="none"
                        stroke="rgba(0,229,255,0.85)" strokeWidth="2" strokeLinecap="round"
                        strokeDasharray={String(2 * Math.PI * 60)}
                        strokeDashoffset={String(2 * Math.PI * 60)}
                        transform="rotate(-90 72 72)"
                        style={{
                          filter: "drop-shadow(0 0 6px rgba(0,229,255,0.5))",
                          transition: "stroke-dashoffset 1.6s cubic-bezier(0.16,1,0.3,1)",
                        }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="font-display font-extrabold text-[26px] text-white">
                  <span data-count="0.88" data-dec="2">0</span>
                </div>
                <div className="font-mono text-[10px] text-cyan-400 tracking-[0.1em] mt-1">AUC Score</div>
              </div>
            </div>
            <div className="text-white/45 text-[13px]">Predictive Engine</div>
            <div className="w-full max-w-[160px] mt-3">
              <div className="h-[2px] bg-white/[0.07] rounded-full overflow-hidden">
                <div className="prog-fill h-full rounded-full bg-gradient-to-r from-sky-500 to-teal-500
                                transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                     data-w="0.88" style={{ transform: "scaleX(0)", transformOrigin: "left", transitionDelay: "0.5s" }} />
              </div>
            </div>
          </div>

          {/* 3. DRUGS */}
          <div className="relative rounded-3xl overflow-hidden p-8
                          bg-white/[0.02] border border-white/[0.06] min-h-[220px]
                          flex flex-col justify-between
                          hover:border-cyan-400/20 transition-all duration-500 cursor-pointer m-reveal"
               style={{ transitionDelay: "0.15s" }}>
            <div>
              <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-teal-400 opacity-80 mb-1">
                Drug Recommendation
              </div>
              <div className="text-white/45 text-sm">Compounds Indexed</div>
            </div>
            <div className="font-display font-extrabold text-[52px] tracking-[-0.04em] text-white leading-none">
              <span data-count="9700" data-dec="0">0</span>
              <span className="text-cyan-400">+</span>
            </div>
            {/* Mini bars */}
            <div className="flex items-end gap-1 h-12 mt-4 opacity-40">
              {[0.4,0.7,0.5,0.9,0.6,0.8].map((h, i) => (
                <div key={i}
                     className="bar-col flex-1 rounded-t-sm bg-gradient-to-t from-sky-500 to-teal-400
                                transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                     style={{
                       height: `${h * 100}%`,
                       transform: "scaleY(0)",
                       transformOrigin: "bottom",
                       transitionDelay: `${0.6 + i * 0.06}s`,
                     }} />
              ))}
            </div>
          </div>

          {/* 4. ALZHEIMER'S */}
          <div className="relative rounded-3xl overflow-hidden p-8
                          bg-white/[0.02] border border-white/[0.06] min-h-[220px]
                          flex flex-col justify-between
                          hover:border-purple-400/20 transition-all duration-500 cursor-pointer m-reveal"
               style={{ transitionDelay: "0.2s" }}>
            <div>
              <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-purple-400 opacity-80 mb-1">
                Alzheimer's Prediction
              </div>
              <div className="text-white/45 text-sm">Test Accuracy Rate</div>
            </div>
            <div className="font-display font-extrabold text-[52px] tracking-[-0.04em] text-white leading-none">
              <span data-count="73.02" data-dec="2">0</span>
              <span className="text-purple-400 text-[28px]">%</span>
            </div>
            {/* Scatter */}
            <div className="absolute bottom-5 right-5 opacity-35 hover:opacity-90 transition-opacity duration-400">
              <svg width="80" height="80" viewBox="0 0 100 100">
                <path d="M10,90 L90,10" stroke="rgba(167,139,250,0.15)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                <circle cx="18" cy="82" r="3.5" fill="rgba(167,139,250,0.6)" />
                <circle cx="35" cy="66" r="4.5" fill="rgba(139,92,246,0.7)" />
                <circle cx="52" cy="46" r="3" fill="rgba(167,139,250,0.5)" />
                <circle cx="68" cy="30" r="5" fill="rgba(139,92,246,0.9)" style={{ filter: "drop-shadow(0 0 5px rgba(139,92,246,0.8))" }} />
                <circle cx="82" cy="16" r="3" fill="rgba(167,139,250,0.6)" />
              </svg>
            </div>
            <div className="mt-3">
              <div className="h-[2px] bg-white/[0.07] rounded-full overflow-hidden">
                <div className="prog-fill h-full rounded-full transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                     data-w="0.73"
                     style={{ transform: "scaleX(0)", transformOrigin: "left",
                              background: "linear-gradient(90deg,#8b5cf6,#a78bfa)", transitionDelay: "0.6s" }} />
              </div>
            </div>
          </div>

          {/* 5. CNN */}
          <div className="relative rounded-3xl overflow-hidden p-8
                          bg-white/[0.02] border border-white/[0.06] min-h-[220px]
                          flex flex-col justify-between
                          hover:border-amber-400/20 transition-all duration-500 cursor-pointer group m-reveal"
               style={{ transitionDelay: "0.25s" }}>
            <div className="relative z-10">
              <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-amber-400 opacity-80 mb-1">
                Dermatology Vision
              </div>
              <div className="text-white/45 text-sm">Ensemble Architecture</div>
            </div>
            <div className="font-display font-extrabold text-[52px] tracking-[-0.04em] text-white leading-none relative z-10">
              CNN
            </div>
            {/* Viewfinder */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-28 h-28 border border-amber-400/10 rounded-full flex items-center justify-center
                              transition-transform duration-700 group-hover:scale-110">
                <div className="w-12 h-12 border-[1.5px] border-dashed border-amber-400/25 rounded-lg
                                transition-all duration-1000 group-hover:rotate-90 group-hover:border-amber-400/70" />
              </div>
            </div>
            <div className="relative z-10 mt-3">
              <div className="h-[2px] bg-white/[0.07] rounded-full overflow-hidden mb-1">
                <div className="prog-fill h-full rounded-full transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                     data-w="0.91"
                     style={{ transform: "scaleX(0)", transformOrigin: "left",
                              background: "linear-gradient(90deg,#f59e0b,#fbbf24)", transitionDelay: "0.65s" }} />
              </div>
              <div className="flex justify-between font-mono text-[10px] text-white/30">
                <span>ViT + CNN Fusion</span><span>91%</span>
              </div>
            </div>
          </div>

          {/* 6. RAG PIPELINE — full width */}
          <div className="col-span-3 relative rounded-3xl overflow-hidden p-8
                          bg-white/[0.02] border border-white/[0.06]
                          flex items-center gap-8 flex-wrap
                          hover:border-cyan-400/20 transition-all duration-500 cursor-pointer m-reveal"
               style={{ transitionDelay: "0.3s" }}>
            <div className="flex-shrink-0 min-w-[200px]">
              <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-cyan-400 opacity-80 mb-2">
                Medibot Intelligence
              </div>
              <div className="font-display font-extrabold text-[28px] tracking-[-0.02em] text-white mb-2">
                RAG Infrastructure
              </div>
              <div className="text-[13px] text-slate-300/45 leading-[1.65] max-w-[260px]">
                Retrieval-Augmented Generation grounding every LLM response in verified clinical literature.
              </div>
            </div>

            {/* Flow nodes */}
            <div className="flex-grow flex items-center min-w-[280px]">
              {[
                { icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4", label: "Vector DB" },
                null, // pipe
                { icon: "M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z", label: "Retriever" },
                null,
                { icon: null, label: "LLM", isCenter: true },
                null,
                { icon: "M22 12h-4l-3 9L9 3l-3 9H2", label: "Re-Ranker" },
                null,
                { icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", label: "Response", color: "#14b8a6" },
              ].map((item, i) => {
                if (item === null) return (
                  <div key={i} className="flex-1 h-[1.5px] bg-cyan-400/10 relative overflow-hidden mx-1">
                    <div className="absolute top-0 left-[-40%] w-[40%] h-full
                                    bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                         style={{ animation: `flowR 2.2s linear ${Math.floor(i / 2) * 0.55}s infinite` }} />
                  </div>
                );
                if (item.isCenter) return (
                  <div key={i} className="w-16 h-16 rounded-full flex-shrink-0 relative
                                          flex items-center justify-center
                                          bg-cyan-400/6 border border-cyan-400/30">
                    <div className="absolute inset-0 rounded-full border border-cyan-400/15
                                    animate-[ripple_3s_ease_infinite]" />
                    <span className="font-mono text-[11px] font-medium text-cyan-400 tracking-wide">LLM</span>
                  </div>
                );
                return (
                  <div key={i} className="flex flex-col items-center gap-1.5 flex-shrink-0">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center
                                    bg-cyan-400/6 border border-cyan-400/15">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                           stroke={item.color || "rgba(0,229,255,0.7)"} strokeWidth="1.5"
                           strokeLinecap="round" strokeLinejoin="round">
                        <path d={item.icon} />
                      </svg>
                    </div>
                    <span className="font-mono text-[9px] text-cyan-400/50 tracking-[0.1em] uppercase">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Stat pills */}
            <div className="flex flex-col gap-2.5 flex-shrink-0">
              <div className="px-4 py-2.5 rounded-xl bg-cyan-400/5 border border-cyan-400/12 text-center">
                <div className="font-display font-extrabold text-[22px] text-white">
                  14B<span className="text-cyan-400 text-sm">+</span>
                </div>
                <div className="font-mono text-[9px] text-white/35 tracking-[0.1em] uppercase mt-1">
                  Medical tokens
                </div>
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-teal-400/5 border border-teal-400/12 text-center">
                <div className="font-display font-extrabold text-[22px] text-white">
                  47<span className="text-teal-400 text-sm">ms</span>
                </div>
                <div className="font-mono text-[9px] text-white/35 tracking-[0.1em] uppercase mt-1">
                  P99 latency
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes flowR { 0%{left:-40%} 100%{left:140%} }
        @keyframes ripple { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(1.5);opacity:0} }
        .m-reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .m-reveal.visible { opacity: 1; transform: translateY(0); }
      `}</style>
    </section>
  );
}