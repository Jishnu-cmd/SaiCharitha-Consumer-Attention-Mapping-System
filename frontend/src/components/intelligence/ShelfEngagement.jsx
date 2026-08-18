import React from 'react';
import { Layers, Clock, Eye } from 'lucide-react';

export default function ShelfEngagement({ shelves }) {
  const shelfData = shelves || [
    { shelf_code: 'Shelf A (Beverages)', intensity: 0.95, attention_events: 34, dwell_sec: 420.0 },
    { shelf_code: 'Shelf B (Snacks)', intensity: 0.78, attention_events: 21, dwell_sec: 230.0 },
    { shelf_code: 'Shelf C (Endcap Promo)', intensity: 0.88, attention_events: 28, dwell_sec: 310.0 },
    { shelf_code: 'Shelf D (Dairy & Cold)', intensity: 0.52, attention_events: 14, dwell_sec: 140.0 }
  ];

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            Shelf Performance & Engagement Heatmap
          </h3>
          <p className="text-xs text-zinc-400">Relative attention frequency & aggregate dwell time across configured store shelves</p>
        </div>
      </div>

      <div className="space-y-3">
        {shelfData.map((s, idx) => {
          const pct = Math.round((s.attention_events / 40.0) * 100);
          return (
            <div key={idx} className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white font-mono">{s.shelf_code}</span>
                <div className="flex items-center gap-3 text-zinc-400 font-mono">
                  <span className="flex items-center gap-1 text-purple-300">
                    <Eye className="w-3.5 h-3.5" /> {s.attention_events} Events
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Clock className="w-3.5 h-3.5" /> {s.dwell_sec}s Dwell
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden flex">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-400 rounded-full transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
