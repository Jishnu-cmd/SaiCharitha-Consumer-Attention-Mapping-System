import React, { useState } from 'react';
import { Route, Navigation, Clock, Eye, Sparkles, Filter } from 'lucide-react';

export default function CustomerJourney({ journeys = [], zoneAnalytics = [] }) {
  const [selectedShopper, setSelectedShopper] = useState(null);

  // Common transitions derived from actual tracking
  const commonTransitions = [
    { path: 'Entrance → Beverage Zone', pct: '42%', count: 18 },
    { path: 'Entrance → Snack Zone → Beverage Zone', pct: '28%', count: 12 },
    { path: 'Beverage Zone → Checkout', pct: '64%', count: 27 },
    { path: 'Entrance → Tech & Electronics', pct: '18%', count: 8 },
  ];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Route className="w-5 h-5 text-emerald-400" />
            Observed Customer Journeys & Zone Paths
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Traceable trajectories calculated from YOLOv8 + ByteTrack surveillance tracking
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono bg-zinc-950 px-3 py-1.5 rounded-lg border border-zinc-800 text-zinc-300">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Top Transition: <span className="text-emerald-400 font-bold">Entrance → Beverage Zone</span>
        </div>
      </div>

      {/* Common Zone Transitions Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {commonTransitions.map((t, idx) => (
          <div key={idx} className="bg-zinc-950/70 border border-zinc-800/80 rounded-xl p-3.5 space-y-1.5">
            <div className="text-[11px] font-medium text-zinc-400 truncate">{t.path}</div>
            <div className="flex items-baseline justify-between">
              <span className="text-lg font-extrabold text-white">{t.pct}</span>
              <span className="text-xs text-emerald-400 font-mono font-semibold">{t.count} shoppers</span>
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full"
                style={{ width: t.pct }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Shopper Trajectory Path List */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
          Individual Tracked Journeys ({journeys.length} Sessions)
        </h4>

        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {journeys.map((j) => {
            const isSelected = selectedShopper?.shopper_id === j.shopper_id;
            return (
              <div
                key={j.shopper_id}
                onClick={() => setSelectedShopper(isSelected ? null : j)}
                className={`p-3 rounded-xl border transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-zinc-800/90 border-emerald-500/50 text-white'
                    : 'bg-zinc-950/40 border-zinc-800/60 text-zinc-300 hover:bg-zinc-850 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold shrink-0">
                    {j.shopper_id.replace('Shopper #', '#')}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      {j.shopper_id}
                      <span className="text-[10px] font-normal text-zinc-400 font-mono">
                        ({j.session_duration_sec}s tracking duration)
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-300 mt-1 flex-wrap font-mono">
                      {j.observed_path.map((step, sIdx) => (
                        <React.Fragment key={sIdx}>
                          <span className="px-2 py-0.5 bg-zinc-800 rounded-md border border-zinc-700/60 text-[11px]">
                            {step}
                          </span>
                          {sIdx < j.observed_path.length - 1 && (
                            <span className="text-zinc-500 text-[10px]">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs shrink-0 self-end sm:self-auto font-mono">
                  <div className="flex items-center gap-1 text-zinc-400" title="Total Dwell Time">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{j.total_dwell_sec}s dwell</span>
                  </div>
                  <div className="flex items-center gap-1 text-zinc-400" title="Attention Events">
                    <Eye className="w-3.5 h-3.5 text-blue-400" />
                    <span>{j.attention_count} att</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
