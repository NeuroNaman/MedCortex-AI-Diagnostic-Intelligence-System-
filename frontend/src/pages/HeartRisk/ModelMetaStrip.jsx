// export default function ModelMetaStrip() {
//   return (
//     <div className="border-t border-white/10 pt-6 text-sm text-gray-500 text-center">
//       Model: EasyEnsembleClassifier ·
//       Imbalance Optimized ·
//       ROC-AUC: 0.8839 ·
//       Minority Recall: 81.3%
//     </div>
//   );
// }



export default function ModelMetaStrip() {
  return (
    <div className="mt-8 pt-6 border-t border-emerald-500/20 flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 transition-opacity duration-300 opacity-50 hover:opacity-100 relative z-10">
      
      <div className="flex items-center gap-2">
        <span className="w-1 h-1 bg-emerald-500/50 rounded-full" />
        <span>Engine: <span className="text-emerald-400">EasyEnsemble</span></span>
      </div>
      
      <span className="text-emerald-500/30">//</span>
      
      <div className="flex items-center gap-2">
        <span className="w-1 h-1 bg-emerald-500/50 rounded-full" />
        <span>Status: <span className="text-emerald-400">Imbalance Optimized</span></span>
      </div>
      
      <span className="text-emerald-500/30">//</span>
      
      <div className="flex items-center gap-2">
        <span className="w-1 h-1 bg-emerald-500/50 rounded-full" />
        <span>ROC-AUC: <span className="text-emerald-400">0.8839</span></span>
      </div>
      
      <span className="text-emerald-500/30">//</span>
      
      <div className="flex items-center gap-2">
        <span className="w-1 h-1 bg-emerald-500/50 rounded-full" />
        <span>Recall: <span className="text-emerald-400">81.3%</span></span>
      </div>

    </div>
  );
}