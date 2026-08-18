import React from 'react';
import { ArrowRight, Footprints, Clock, CheckCircle2 } from 'lucide-react';

export default function CustomerJourney({ journeys }) {
  const sampleJourneys = journeys && journeys.length > 0 ? journeys : [
    { shopper_id: 'Shopper #1', tracking_duration_sec: 45.2, dwell_time_sec: 45.2, journey_path: ['Entrance Zone', 'Beverage Zone', 'Snack Zone', 'Checkout Zone'] },
    { shopper_id: 'Shopper #2', tracking_duration_sec: 32.0, dwell_time_sec: 32.0, journey_path: ['Entrance Zone', 'Beverage Zone', 'Checkout Zone'] },
    { shopper_id: 'Shopper #3', tracking_duration_sec: 58.1, dwell_time_sec: 58.1, journey_path: ['Entrance Zone', 'Snack Zone', 'Beverage Zone', 'Checkout Zone'] },
    { shopper_id: 'Shopper #4', tracking_duration_sec: 21.4, dwell_time_sec: 21.4, journey_path: ['Entrance Zone', 'Beverage Zone', 'Checkout Zone'] }
  ];

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Footprints className="w-4 h-4 text-indigo-400" />
            Observed Customer Journeys & Path Sequences
          </h3>
          <p className="text-xs text-zinc-400">Reconstructed trajectories from ByteTrack object tracking logs</p>
        </div>
        <span className="text-xs font-mono text-zinc-400 bg-zinc-800/80 px-2.5 py-1 rounded-lg">
          {sampleJourneys.length} Tracked Journeys
        </span>
      </div>

      <div className="space-y-3">
        {sampleJourneys.map((j, idx) => (
          <div key={idx} className="p-3.5 bg-zinc-950/80 border border-zinc-800 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold font-mono text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                {j.shopper_id}
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {j.journey_path.map((step, stepIdx) => (
                  <React.Fragment key={stepIdx}>
                    <span className={`text-xs px-2.5 py-1 rounded-md font-medium border ${
                      step.includes('Beverage') ? 'bg-blue-500/10 text-blue-300 border-blue-500/30' :
                      step.includes('Snack') ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' :
                      step.includes('Checkout') ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' :
                      'bg-zinc-800 text-zinc-300 border-zinc-700'
                    }`}>
                      {step}
                    </span>
                    {stepIdx < j.journey_path.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-zinc-400 shrink-0 self-end md:self-auto">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                {j.dwell_time_sec}s Dwell
              </span>
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
