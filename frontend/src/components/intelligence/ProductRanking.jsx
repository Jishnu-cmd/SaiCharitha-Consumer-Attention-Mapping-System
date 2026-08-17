import React, { useState } from 'react';
import { Award, Eye, Clock, RotateCcw, Info, SlidersHorizontal, AlertTriangle } from 'lucide-react';

export default function ProductRanking({
  products = [],
  hasProductDetection = true,
  productStatusMessage = null
}) {
  const [showFormulaModal, setShowFormulaModal] = useState(false);

  if (!hasProductDetection) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-3 text-amber-400">
          <AlertTriangle className="w-6 h-6 shrink-0" />
          <h3 className="text-base font-bold text-white">Product Attractiveness Analysis Unavailable</h3>
        </div>
        <p className="text-xs text-zinc-300 bg-amber-950/40 border border-amber-500/20 p-3.5 rounded-xl font-mono leading-relaxed">
          {productStatusMessage || "Product attractiveness analysis unavailable for this video. Reason: No supported product detection results were available for this video."}
        </p>
        <p className="text-xs text-zinc-400">
          Note: Shelf-level dwell time and footfall metrics are available above. Shelf data is never substituted or claimed to represent product-level recognition.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            Product Attractiveness & Shelf Engagement Ranking
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Relative Observed Visual Attractiveness Score based on gaze events, focus duration, and repeat visits
          </p>
        </div>

        <button
          onClick={() => setShowFormulaModal(true)}
          className="px-3 py-1.5 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-semibold text-zinc-300 hover:text-white transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-purple-400" />
          Formula & Weights
        </button>
      </div>

      {/* Product Ranking Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400 font-mono uppercase tracking-wider text-[11px]">
              <th className="py-2.5 px-3">Rank</th>
              <th className="py-2.5 px-3">Product Name</th>
              <th className="py-2.5 px-3">Category</th>
              <th className="py-2.5 px-3 text-center">Attention Events</th>
              <th className="py-2.5 px-3 text-center">Total Focus Time</th>
              <th className="py-2.5 px-3 text-center">Avg Focus</th>
              <th className="py-2.5 px-3 text-center">Repeat Attn</th>
              <th className="py-2.5 px-3 text-right">Attractiveness Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-sans">
            {products.map((p, idx) => {
              const rank = idx + 1;
              const isTop = rank === 1;
              return (
                <tr key={p.id || idx} className="hover:bg-zinc-800/40 transition">
                  <td className="py-3 px-3">
                    <span className={`w-6 h-6 rounded-lg font-bold font-mono text-xs flex items-center justify-center ${
                      isTop
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : rank === 2
                        ? 'bg-zinc-300/10 text-zinc-300 border border-zinc-500/30'
                        : rank === 3
                        ? 'bg-amber-700/20 text-amber-400 border border-amber-600/30'
                        : 'bg-zinc-950 text-zinc-400 border border-zinc-800'
                    }`}>
                      #{rank}
                    </span>
                  </td>

                  <td className="py-3 px-3">
                    <div className="font-semibold text-white">{p.product_name}</div>
                    <div className="text-[10px] font-mono text-zinc-400">{p.product_id}</div>
                  </td>

                  <td className="py-3 px-3 text-zinc-300 font-medium">
                    <span className="px-2 py-0.5 bg-zinc-950 rounded-md border border-zinc-800 text-[11px]">
                      {p.category}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-center font-mono font-semibold text-purple-300">
                    {p.attention_events}
                  </td>

                  <td className="py-3 px-3 text-center font-mono text-zinc-300">
                    {p.attention_duration}s
                  </td>

                  <td className="py-3 px-3 text-center font-mono text-zinc-300">
                    {p.avg_focus_duration || (p.attention_duration / max1(p.attention_events)).toFixed(1)}s
                  </td>

                  <td className="py-3 px-3 text-center font-mono text-amber-300">
                    {p.repeat_events}
                  </td>

                  <td className="py-3 px-3 text-right font-mono">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-bold text-xs">
                      {p.attractiveness_score} / 100
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Formula Explanation Modal */}
      {showFormulaModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-purple-400" />
                Attractiveness Score Formula & Interpretation
              </h3>
              <button
                onClick={() => setShowFormulaModal(false)}
                className="text-zinc-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-zinc-300 font-mono">
              <p className="text-zinc-400 leading-relaxed font-sans">
                The <strong className="text-white">Observed Visual Attractiveness Score</strong> measures relative customer engagement based on verified AI detection outputs:
              </p>

              <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 space-y-1">
                <div className="text-purple-300 font-bold">Attractiveness Score =</div>
                <div className="text-zinc-300">
                  W1 × Attn_Freq + W2 × Attn_Dur + W3 × Visit_Freq + W4 × Repeat_Attn
                </div>
              </div>

              <div className="space-y-1 text-zinc-400 font-sans">
                <div>• <strong className="text-white">W1 = 0.30</strong> (Attention Event Frequency)</div>
                <div>• <strong className="text-white">W2 = 0.30</strong> (Total Attention Duration)</div>
                <div>• <strong className="text-white">W3 = 0.20</strong> (Zone Visit Frequency)</div>
                <div>• <strong className="text-white">W4 = 0.20</strong> (Repeat Attention Events)</div>
              </div>

              <div className="p-3 bg-amber-950/40 border border-amber-500/20 rounded-xl text-amber-200 font-sans leading-relaxed">
                <strong className="text-amber-300 block mb-1">Important Definition:</strong>
                This metric represents strictly <span className="underline">Observed Visual Attractiveness</span> based on gaze data. It is never interpreted as customer preference or purchase probability.
              </div>
            </div>

            <button
              onClick={() => setShowFormulaModal(false)}
              className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl text-xs transition"
            >
              Close Breakdown
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function max1(val) {
  return val > 0 ? val : 1;
}
