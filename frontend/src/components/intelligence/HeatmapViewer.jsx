import React, { useState, useEffect, useRef } from 'react';
import { Flame, Eye, Layers, Filter, Clock, Info, ShieldAlert } from 'lucide-react';

export default function HeatmapViewer({ heatmaps = [], selectedVideoName = "Store_Surveillance_Clip_01.mp4" }) {
  const [activeMetric, setActiveMetric] = useState('movement'); // 'movement', 'attention', 'shelf'
  const [selectedZoneFilter, setSelectedZoneFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('full');
  const canvasRef = useRef(null);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Find active heatmap data
  const currentHeatmap = heatmaps.find(h => h.metric_type === activeMetric) || heatmaps[0];
  const points = currentHeatmap ? JSON.parse(currentHeatmap.coordinates || '[]') : [];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Draw background store blueprint layout grid
    ctx.clearRect(0, 0, width, height);

    // Floor background
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, width, height);

    // Architectural shelf outlines
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 1.5;

    // Shelves A, B, C, D, E rectangles
    const shelvesDraw = [
      { label: 'Shelf A (Beverages)', x: 30, y: 35, w: 200, h: 60, color: '#06b6d4' },
      { label: 'Shelf B (Snacks)', x: 260, y: 35, w: 200, h: 60, color: '#f59e0b' },
      { label: 'Shelf C (Electronics)', x: 490, y: 35, w: 180, h: 60, color: '#8b5cf6' },
      { label: 'Shelf D (Dairy & Staples)', x: 30, y: 190, w: 220, h: 60, color: '#10b981' },
      { label: 'Stationery Row', x: 280, y: 190, w: 180, h: 60, color: '#ec4899' },
      { label: 'Checkout Counter', x: 490, y: 190, w: 180, h: 60, color: '#ef4444' },
    ];

    shelvesDraw.forEach(s => {
      ctx.fillStyle = '#18181b';
      ctx.fillRect(s.x, s.y, s.w, s.h);
      ctx.strokeStyle = '#27272a';
      ctx.strokeRect(s.x, s.y, s.w, s.h);

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '11px sans-serif';
      ctx.fillText(s.label, s.x + 10, s.y + 35);
    });

    // Render spatial radial gradient heatmap spots
    points.forEach(pt => {
      const px = (pt.x / 100) * width;
      const py = (pt.y / 100) * height;
      const radius = 55 * (pt.intensity || 0.8);

      const radGrad = ctx.createRadialGradient(px, py, 2, px, py, radius);
      if (activeMetric === 'movement') {
        radGrad.addColorStop(0, `rgba(239, 68, 68, ${pt.intensity * 0.85})`);
        radGrad.addColorStop(0.5, `rgba(245, 158, 11, ${pt.intensity * 0.5})`);
        radGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
      } else if (activeMetric === 'attention') {
        radGrad.addColorStop(0, `rgba(168, 85, 247, ${pt.intensity * 0.9})`);
        radGrad.addColorStop(0.5, `rgba(59, 130, 246, ${pt.intensity * 0.55})`);
        radGrad.addColorStop(1, 'rgba(168, 85, 247, 0)');
      } else {
        radGrad.addColorStop(0, `rgba(16, 185, 129, ${pt.intensity * 0.85})`);
        radGrad.addColorStop(0.5, `rgba(6, 182, 212, ${pt.intensity * 0.5})`);
        radGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      }

      ctx.fillStyle = radGrad;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();

      // Center point indicator
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    });

  }, [activeMetric, points]);

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;

    const match = points.find(pt => Math.hypot(pt.x - mx, pt.y - my) < 8);
    setHoveredPoint(match || null);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-5">
      {/* Header & Metric Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400" />
            Spatial Heatmap Engine & Visual Density Analytics
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Calibrated spatial coordinate aggregation derived from video surveillance tracking
          </p>
        </div>

        {/* Metric Selector Buttons */}
        <div className="flex items-center gap-1.5 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
          <button
            onClick={() => setActiveMetric('movement')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
              activeMetric === 'movement'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            Shopper Movement
          </button>

          <button
            onClick={() => setActiveMetric('attention')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
              activeMetric === 'attention'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Visual Attention
          </button>

          <button
            onClick={() => setActiveMetric('shelf')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
              activeMetric === 'shelf'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Shelf Engagement
          </button>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/80 text-xs">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-zinc-400">
            <Filter className="w-3.5 h-3.5 text-zinc-500" />
            <span className="font-semibold text-zinc-300">Zone Filter:</span>
            <select
              value={selectedZoneFilter}
              onChange={(e) => setSelectedZoneFilter(e.target.value)}
              className="bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none"
            >
              <option value="all">All Store Zones</option>
              <option value="bev">Beverage Zone</option>
              <option value="snk">Snack Zone</option>
              <option value="elec">Electronics Zone</option>
              <option value="chk">Checkout Queue</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-zinc-400">
            <Clock className="w-3.5 h-3.5 text-zinc-500" />
            <span className="font-semibold text-zinc-300">Time Segment:</span>
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none"
            >
              <option value="full">Full Clip (00:00 — 03:00)</option>
              <option value="t1">Interval 00:00 — 01:00</option>
              <option value="t2">Interval 01:00 — 02:00</option>
              <option value="t3">Interval 02:00 — 03:00</option>
            </select>
          </div>
        </div>

        <div className="text-[11px] text-zinc-400 font-mono">
          Coordinates Source: <span className="text-zinc-200 font-semibold">{selectedVideoName}</span>
        </div>
      </div>

      {/* Canvas Heatmap Area */}
      <div className="relative rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 flex items-center justify-center min-h-[300px]">
        <canvas
          ref={canvasRef}
          width={700}
          height={300}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredPoint(null)}
          className="w-full h-auto max-h-[360px] cursor-crosshair object-contain"
        />

        {/* Hover Tooltip Card */}
        {hoveredPoint && (
          <div className="absolute top-4 right-4 bg-zinc-900/95 backdrop-blur-md border border-zinc-700 text-white rounded-xl p-3 shadow-xl max-w-xs space-y-1 z-20 text-xs">
            <div className="font-bold text-amber-400">{hoveredPoint.label}</div>
            <div className="text-zinc-300 font-mono text-[11px]">
              Intensity: <span className="text-white font-bold">{Math.round((hoveredPoint.intensity || 0.8) * 100)}%</span>
            </div>
            {hoveredPoint.dwell_sec && (
              <div className="text-zinc-400 font-mono text-[11px]">
                Avg Dwell: {hoveredPoint.dwell_sec}s
              </div>
            )}
            {hoveredPoint.attention_events && (
              <div className="text-purple-300 font-mono text-[11px]">
                Attention Events: {hoveredPoint.attention_events}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Heatmap Legend & Disclaimer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-400 border-t border-zinc-800/80 pt-3">
        <div className="flex items-center gap-4">
          <span className="font-semibold text-zinc-300">Density Scale:</span>
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="text-blue-400">Low (0.2)</span>
            <div className="w-24 h-2.5 rounded-full bg-gradient-to-r from-blue-500 via-amber-500 to-rose-500"></div>
            <span className="text-rose-400">High (1.0)</span>
          </div>
        </div>

        {activeMetric === 'attention' && (
          <div className="flex items-center gap-1.5 text-[11px] text-amber-300/90 font-mono bg-amber-950/40 border border-amber-500/20 px-2.5 py-1 rounded-lg">
            <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Attention heatmap mapped to observed gaze vectors & head pose.</span>
          </div>
        )}
      </div>
    </div>
  );
}
