import React from 'react';
import { Flame, ShieldAlert } from 'lucide-react';

export default function MovementHeatmap({ coordinates }) {
  const points = coordinates || [
    { x: 15, y: 25, intensity: 0.45 }, { x: 20, y: 30, intensity: 0.65 }, { x: 25, y: 35, intensity: 0.85 }, { x: 30, y: 40, intensity: 0.95 }, { x: 35, y: 45, intensity: 0.70 },
    { x: 45, y: 20, intensity: 0.80 }, { x: 50, y: 25, intensity: 0.90 }, { x: 55, y: 30, intensity: 0.99 }, { x: 60, y: 35, intensity: 0.88 }, { x: 65, y: 40, intensity: 0.75 },
    { x: 70, y: 60, intensity: 0.60 }, { x: 75, y: 65, intensity: 0.82 }, { x: 80, y: 70, intensity: 0.92 }, { x: 85, y: 75, intensity: 0.88 }, { x: 90, y: 80, intensity: 0.50 }
  ];

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Flame className="w-4 h-4 text-orange-400" />
            Shopper Movement Heatmap
          </h3>
          <p className="text-xs text-zinc-400">Spatial coordinate density aggregation of physical shopper trajectories</p>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Low</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Med</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> High</span>
        </div>
      </div>

      {/* Simulated 2D Floor Plan Canvas Container */}
      <div className="relative w-full h-72 bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden flex items-center justify-center">
        {/* Floorplan grid outline */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40"></div>

        {/* Zone Labels */}
        <div className="absolute top-3 left-4 text-[10px] font-mono text-zinc-500 border border-zinc-800 px-2 py-1 rounded bg-zinc-900/60">
          Entrance Zone
        </div>
        <div className="absolute top-3 left-[35%] text-[10px] font-mono text-blue-400/80 border border-blue-500/20 px-2 py-1 rounded bg-blue-950/40">
          Beverage Zone (High Traffic)
        </div>
        <div className="absolute top-3 right-4 text-[10px] font-mono text-emerald-400/80 border border-emerald-500/20 px-2 py-1 rounded bg-emerald-950/40">
          Checkout Zone
        </div>

        {/* Heatmap points overlay */}
        {points.map((p, idx) => {
          const size = Math.max(28, p.intensity * 60);
          const opacity = Math.min(0.85, Math.max(0.25, p.intensity));
          const colorClass = p.intensity > 0.8 ? 'bg-rose-500' : (p.intensity > 0.5 ? 'bg-amber-500' : 'bg-blue-500');

          return (
            <div
              key={idx}
              className={`absolute rounded-full blur-md transition-all ${colorClass}`}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${size}px`,
                height: `${size}px`,
                opacity: opacity,
                transform: 'translate(-50%, -50%)'
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
