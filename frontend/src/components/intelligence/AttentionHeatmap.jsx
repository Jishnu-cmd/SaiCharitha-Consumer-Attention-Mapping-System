import React from 'react';
import { Eye, Info } from 'lucide-react';

export default function AttentionHeatmap({ coordinates }) {
  const points = coordinates || [
    { x: 20, y: 15, intensity: 0.41 }, { x: 25, y: 20, intensity: 0.58 }, { x: 30, y: 25, intensity: 0.76 }, { x: 35, y: 30, intensity: 0.86 },
    { x: 50, y: 10, intensity: 0.72 }, { x: 55, y: 15, intensity: 0.81 }, { x: 60, y: 20, intensity: 0.89 }, { x: 65, y: 25, intensity: 0.79 }
  ];

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Eye className="w-4 h-4 text-purple-400" />
            Visual Attention & Focal Point Heatmap
          </h3>
          <p className="text-xs text-zinc-400">Concentration of observed visual attention events derived from gaze estimation vectors</p>
        </div>
        <span className="text-xs font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-lg">
          Gaze Vector AI v2.0
        </span>
      </div>

      <div className="relative w-full h-64 bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-30"></div>

        {points.map((p, idx) => {
          const size = Math.max(30, p.intensity * 65);
          const opacity = Math.min(0.8, Math.max(0.3, p.intensity));
          return (
            <div
              key={idx}
              className="absolute rounded-full bg-purple-500 blur-lg transition-all"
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

      {/* PRD Section 16 Evidence Disclaimer */}
      <div className="p-3 bg-purple-950/30 border border-purple-500/20 rounded-lg flex items-start gap-2 text-xs text-purple-200">
        <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
        <span>
          <strong>Evidence Note:</strong> Visual attention heatmaps represent detected head orientation and gaze projection vectors. This heatmap does not make unverified claims regarding confirmed eye tracking unless calibrated sensors are deployed.
        </span>
      </div>
    </div>
  );
}
