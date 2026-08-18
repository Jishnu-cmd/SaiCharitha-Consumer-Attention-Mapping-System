import React from 'react';
import { Sparkles, CheckCircle, AlertTriangle, Layers, Users, ShoppingCart, Store } from 'lucide-react';

export default function RecommendationCard({ recommendations }) {
  const recs = recommendations || [
    { id: 1, category: 'Shelf Optimization', condition: 'Highest observed shelf engagement (34 attention events, 420s total dwell)', evidence: 'Shelf B (Beverage Zone) recorded 34 visual attention events and 7 repeated customer visits.', recommendation: 'Consider maintaining prominent eye-level placement on Shelf B and monitoring stock availability during peak hours.', confidence: 'High', status: 'Active' },
    { id: 2, category: 'Workforce Optimization', condition: 'Sustained high customer dwell in Beverage Aisle', evidence: 'Average dwell time in Beverage Aisle exceeded 26.2 seconds across 16 unique shoppers.', recommendation: 'Consider assigning dedicated worker coverage to Beverage Aisle during afternoon traffic spikes to assist customers and accelerate restock.', confidence: 'High', status: 'Active' },
    { id: 3, category: 'Checkout Optimization', condition: 'Checkout queue congestion threshold exceeded (5 shoppers waiting)', evidence: 'Checkout Zone experienced queue spikes exceeding 4.2 minutes wait time between frames 450 and 900.', recommendation: 'Review checkout staffing allocations and consider opening an auxiliary register when queue length reaches 4 shoppers.', confidence: 'Medium', status: 'Active' },
    { id: 4, category: 'Store Layout', condition: 'Low engagement detected in Dairy & Cold Zone (14 attention events)', evidence: 'Dairy Zone received 42% lower attention frequency compared to adjacent Beverage Zone despite equal foot traffic.', recommendation: 'Investigate lighting and signage visibility around Dairy Zone to improve visual engagement and product discovery.', confidence: 'Medium', status: 'Active' }
  ];

  const getIcon = (cat) => {
    switch (cat) {
      case 'Shelf Optimization': return Layers;
      case 'Workforce Optimization': return Users;
      case 'Checkout Optimization': return ShoppingCart;
      default: return Store;
    }
  };

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            Evidence-Based Optimization Recommendations
          </h3>
          <p className="text-xs text-zinc-400">Actionable operational insights generated from verified computer vision behavior data</p>
        </div>
        <span className="text-xs font-mono text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded-lg">
          {recs.length} Active Insights
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recs.map((r) => {
          const Icon = getIcon(r.category);
          return (
            <div key={r.id} className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-3 flex flex-col justify-between hover:border-zinc-700 transition">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5" />
                    {r.category}
                  </span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    r.confidence === 'High' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    {r.confidence} Confidence
                  </span>
                </div>

                <div className="text-xs font-semibold text-white font-sans">
                  {r.recommendation}
                </div>
              </div>

              {/* Supporting Evidence Traceability Block */}
              <div className="p-2.5 bg-zinc-900/80 border border-zinc-800/80 rounded-lg text-[11px] space-y-1">
                <div className="font-mono text-zinc-400 font-semibold uppercase text-[9px] tracking-wider">
                  Supporting Evidence & Condition
                </div>
                <div className="text-zinc-300 font-sans">{r.evidence}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
