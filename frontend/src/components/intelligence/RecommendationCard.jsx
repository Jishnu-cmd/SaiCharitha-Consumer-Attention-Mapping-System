import React, { useState } from 'react';
import { Sparkles, Layers, Users, ShoppingCart, LayoutGrid, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';

export default function RecommendationCard({ recommendation }) {
  const [status, setStatus] = useState(recommendation.status || 'Active');

  const categoryIcons = {
    'Shelf Optimization': Layers,
    'Workforce Optimization': Users,
    'Checkout Optimization': ShoppingCart,
    'Store Layout': LayoutGrid,
  };

  const Icon = categoryIcons[recommendation.category] || Sparkles;

  const confidenceColors = {
    High: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Low: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
  };

  return (
    <div className={`bg-zinc-900 border rounded-2xl p-5 space-y-4 transition ${
      status === 'Implemented'
        ? 'border-emerald-500/40 bg-emerald-950/10'
        : status === 'Dismissed'
        ? 'border-zinc-800 opacity-60'
        : 'border-zinc-800 hover:border-zinc-700'
    }`}>
      {/* Category Header & Confidence Tag */}
      <div className="flex items-center justify-between gap-3 border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-bold text-white tracking-wide uppercase font-mono">
              {recommendation.category}
            </span>
            <div className="text-[11px] text-zinc-400 font-medium">
              Condition: <span className="text-zinc-200">{recommendation.condition}</span>
            </div>
          </div>
        </div>

        <div className={`px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold flex items-center gap-1 ${
          confidenceColors[recommendation.confidence] || confidenceColors['High']
        }`}>
          <ShieldCheck className="w-3 h-3" />
          <span>{recommendation.confidence} Confidence</span>
        </div>
      </div>

      {/* Actionable Advice Text (Phrased non-presumptuously) */}
      <div className="text-xs text-zinc-200 leading-relaxed font-sans bg-zinc-950/60 p-3.5 rounded-xl border border-zinc-800/80">
        <span className="font-bold text-white block mb-1">Recommendation:</span>
        {recommendation.recommendation}
      </div>

      {/* Supporting Observed Evidence */}
      <div className="bg-purple-950/30 border border-purple-500/20 rounded-xl p-3 text-xs space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-purple-300 font-mono text-[11px]">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          Verified Video Evidence:
        </div>
        <p className="text-zinc-300 text-[11px] font-mono leading-relaxed">
          {recommendation.evidence}
        </p>
      </div>

      {/* Status Controls */}
      <div className="flex items-center justify-between border-t border-zinc-800/80 pt-3 text-xs">
        <div className="text-[11px] text-zinc-400 font-mono">
          Status: <span className={`font-bold ${status === 'Implemented' ? 'text-emerald-400' : 'text-zinc-300'}`}>{status}</span>
        </div>

        <div className="flex items-center gap-2">
          {status !== 'Implemented' && (
            <button
              onClick={() => setStatus('Implemented')}
              className="px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 rounded-lg text-[11px] font-semibold transition flex items-center gap-1"
            >
              <CheckCircle2 className="w-3 h-3" />
              Mark Implemented
            </button>
          )}

          {status !== 'Active' && (
            <button
              onClick={() => setStatus('Active')}
              className="px-2.5 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg text-[11px] font-medium transition"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
