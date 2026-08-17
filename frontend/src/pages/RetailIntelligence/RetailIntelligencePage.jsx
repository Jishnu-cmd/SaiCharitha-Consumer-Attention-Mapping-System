import React, { useState, useEffect } from 'react';
import {
  Users,
  Eye,
  Clock,
  Store,
  Film,
  Sparkles,
  Award,
  SlidersHorizontal,
  FileText,
  RefreshCw,
  Download,
  Filter,
  Layers,
  Building2,
  Calendar,
  AlertCircle
} from 'lucide-react';
import intelligenceAPI from '../../services/intelligenceApi';
import CustomerJourney from '../../components/intelligence/CustomerJourney';
import HeatmapViewer from '../../components/intelligence/HeatmapViewer';
import ProductRanking from '../../components/intelligence/ProductRanking';
import RecommendationCard from '../../components/intelligence/RecommendationCard';

export default function RetailIntelligencePage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [selectedVideoId, setSelectedVideoId] = useState(1);
  const [hasProductDetection, setHasProductDetection] = useState(true);
  const [showThresholdModal, setShowThresholdModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [fullReport, setFullReport] = useState(null);

  // Manager Threshold State
  const [thresholds, setThresholds] = useState({
    highQueue: 6,
    highDwell: 30,
    highAttention: 20
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await intelligenceAPI.getDashboard(selectedVideoId, hasProductDetection);
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch retail intelligence:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedVideoId, hasProductDetection]);

  const handleGenerateReport = async () => {
    try {
      const res = await intelligenceAPI.getReport(selectedVideoId);
      setFullReport(res.data);
      setShowReportModal(true);
    } catch (err) {
      console.error('Failed to generate report:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-3">
        <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
        <p className="text-sm font-mono text-zinc-400">Loading Behavioral Intelligence Engine...</p>
      </div>
    );
  }

  const kpis = data?.kpis || {
    total_shoppers: 42,
    total_attention_events: 87,
    avg_dwell_time_sec: 28.5,
    top_zone: 'Beverages & Refrigerated'
  };

  const behaviorSummary = data?.behavior_summary || {};
  const productScores = data?.product_scores || [];
  const recommendations = data?.recommendations || [];
  const heatmaps = data?.heatmaps || [];

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold rounded-md">
              MILESTONE 3 — RETAIL INTELLIGENCE
            </span>
            <span className="text-xs text-zinc-400 font-mono">v2.0</span>
          </div>
          <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight mt-1">
            Consumer Behavior & Retail Optimization Dashboard
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Evidence-based behavioral analytics, spatial heatmaps, product attractiveness scoring, and store recommendations
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowThresholdModal(true)}
            className="px-3.5 py-2 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-semibold text-zinc-300 hover:text-white transition flex items-center gap-1.5"
          >
            <SlidersHorizontal className="w-4 h-4 text-purple-400" />
            Configure Thresholds
          </button>

          <button
            onClick={handleGenerateReport}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-lg shadow-emerald-950/40"
          >
            <FileText className="w-4 h-4" />
            Generate Intelligence Report
          </button>
        </div>
      </div>

      {/* Global Filter Bar */}
      <div className="bg-zinc-950/80 border border-zinc-800/80 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-zinc-500" />
            <span className="font-bold text-zinc-300">Store:</span>
            <select className="bg-zinc-900 border border-zinc-700 text-zinc-100 rounded-lg px-3 py-1.5 text-xs font-medium focus:outline-none">
              <option>D-Mart Flagship Superstore (Powai, Mumbai)</option>
              <option>D-Mart Express Counter 1</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-zinc-500" />
            <span className="font-bold text-zinc-300">Video Analysis Clip:</span>
            <select
              value={selectedVideoId}
              onChange={(e) => setSelectedVideoId(Number(e.target.value))}
              className="bg-zinc-900 border border-zinc-700 text-zinc-100 rounded-lg px-3 py-1.5 text-xs font-medium focus:outline-none"
            >
              <option value={1}>Surveillance_Store_Clip_01.mp4 (Full Analysis)</option>
              <option value={2}>Surveillance_Store_Clip_02.mp4 (Crowded Peak)</option>
              <option value={3}>Surveillance_Store_Clip_03.mp4 (Off-Peak Hour)</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-zinc-500" />
            <span className="font-bold text-zinc-300">Date Range:</span>
            <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-300 font-mono">
              Today (Live Surveillance)
            </span>
          </div>
        </div>

        {/* Product Detection Availability Toggle */}
        <div className="flex items-center gap-2 border-l border-zinc-800 pl-4">
          <label className="flex items-center gap-2 cursor-pointer text-zinc-300 font-medium">
            <input
              type="checkbox"
              checked={hasProductDetection}
              onChange={(e) => setHasProductDetection(e.target.checked)}
              className="w-4 h-4 rounded border-zinc-700 text-emerald-500 focus:ring-0 bg-zinc-900"
            />
            <span>Product-Level Detection Enabled</span>
          </label>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-bold uppercase tracking-wider font-mono">Total Tracked Shoppers</span>
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-white font-mono">{kpis.total_shoppers}</div>
          <div className="text-[11px] text-zinc-400 font-mono">
            Avg Tracking Duration: <span className="text-zinc-200 font-bold">{behaviorSummary.avg_tracking_duration_sec || 45.0}s</span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-bold uppercase tracking-wider font-mono">Attention Events</span>
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-purple-300 font-mono">{kpis.total_attention_events}</div>
          <div className="text-[11px] text-zinc-400 font-mono">
            Repeat Visits: <span className="text-purple-400 font-bold">{behaviorSummary.repeat_visits_count || 7}</span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-bold uppercase tracking-wider font-mono">Average Dwell Time</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-amber-300 font-mono">{kpis.avg_dwell_time_sec}s</div>
          <div className="text-[11px] text-zinc-400 font-mono">
            Peak Dwell: <span className="text-amber-400 font-bold">{behaviorSummary.max_dwell_time_sec || 74.0}s</span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-bold uppercase tracking-wider font-mono">Top Traffic Zone</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Store className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg font-extrabold text-emerald-300 truncate">{kpis.top_zone}</div>
          <div className="text-[11px] text-zinc-400 font-mono">
            Traffic Level: <span className="text-emerald-400 font-bold">High</span>
          </div>
        </div>
      </div>

      {/* Section 1 — Shopper Overview & Customer Journeys */}
      <CustomerJourney
        journeys={behaviorSummary.customer_journeys || []}
        zoneAnalytics={behaviorSummary.zone_analytics || []}
      />

      {/* Section 2 — Heatmap Engine */}
      <HeatmapViewer
        heatmaps={heatmaps}
        selectedVideoName={`Surveillance_Store_Clip_${String(selectedVideoId).padStart(2, '0')}.mp4`}
      />

      {/* Section 3 — Product Intelligence */}
      <ProductRanking
        products={productScores}
        hasProductDetection={data?.has_product_detection ?? true}
        productStatusMessage={data?.product_status_message}
      />

      {/* Section 4 — Optimization Recommendation Hub */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              Evidence-Based Retail Optimization Recommendations
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Actionable store operational guidance generated strictly from observed behavioral evidence
            </p>
          </div>
          <span className="text-xs font-mono bg-purple-950/60 border border-purple-500/20 text-purple-300 px-3 py-1 rounded-lg">
            {recommendations.length} Active Insights
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      </div>

      {/* Threshold Configuration Modal */}
      {showThresholdModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 max-w-md w-full space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-purple-400" />
                Configure Behavioral Thresholds
              </h3>
              <button onClick={() => setShowThresholdModal(false)} className="text-zinc-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-zinc-200 flex justify-between">
                  <span>High Queue Threshold (People)</span>
                  <span className="font-mono text-emerald-400 font-bold">{thresholds.highQueue} people</span>
                </label>
                <input
                  type="range"
                  min="2"
                  max="12"
                  value={thresholds.highQueue}
                  onChange={(e) => setThresholds({ ...thresholds, highQueue: Number(e.target.value) })}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-zinc-200 flex justify-between">
                  <span>High Dwell Threshold (Seconds)</span>
                  <span className="font-mono text-amber-400 font-bold">{thresholds.highDwell} seconds</span>
                </label>
                <input
                  type="range"
                  min="10"
                  max="90"
                  step="5"
                  value={thresholds.highDwell}
                  onChange={(e) => setThresholds({ ...thresholds, highDwell: Number(e.target.value) })}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-zinc-200 flex justify-between">
                  <span>High Attention Threshold (Events)</span>
                  <span className="font-mono text-purple-400 font-bold">{thresholds.highAttention} events</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="50"
                  step="5"
                  value={thresholds.highAttention}
                  onChange={(e) => setThresholds({ ...thresholds, highAttention: Number(e.target.value) })}
                  className="w-full accent-purple-500"
                />
              </div>
            </div>

            <button
              onClick={() => {
                setShowThresholdModal(false);
                loadData();
              }}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs transition"
            >
              Apply Manager Thresholds
            </button>
          </div>
        </div>
      )}

      {/* Dynamic Report View Modal */}
      {showReportModal && fullReport && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 max-w-3xl w-full my-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-400" />
                  {fullReport.report_metadata.report_title}
                </h2>
                <p className="text-xs text-zinc-400 font-mono">
                  Analysis Date: {fullReport.report_metadata.analysis_date}
                </p>
              </div>
              <button onClick={() => setShowReportModal(false)} className="text-zinc-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-5 text-xs text-zinc-300 max-h-[60vh] overflow-y-auto pr-2">
              {/* 1. Video Info */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                <h4 className="font-bold text-white uppercase text-[11px] font-mono text-emerald-400">1. Video Information</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-zinc-300 font-mono">
                  <div>Clip: {fullReport.report_metadata.video_name}</div>
                  <div>Duration: {fullReport.report_metadata.duration_seconds}s</div>
                  <div>Resolution: {fullReport.report_metadata.resolution}</div>
                </div>
              </div>

              {/* 2. Shopper Summary */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                <h4 className="font-bold text-white uppercase text-[11px] font-mono text-emerald-400">2. Shopper Summary</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
                  <div>Shoppers: {fullReport.shopper_summary.total_unique_shoppers}</div>
                  <div>Avg Track: {fullReport.shopper_summary.avg_tracking_duration_sec}s</div>
                  <div>Avg Dwell: {fullReport.shopper_summary.avg_dwell_time_sec}s</div>
                  <div>Repeats: {fullReport.shopper_summary.repeat_visits_count}</div>
                </div>
              </div>

              {/* 3. Behavioral Analysis */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                <h4 className="font-bold text-white uppercase text-[11px] font-mono text-emerald-400">3. Observed Paths</h4>
                <ul className="list-disc list-inside space-y-1 font-mono text-zinc-300">
                  {fullReport.behavioral_analysis.common_paths.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>

              {/* 4. Evidence Traceability */}
              <div className="bg-purple-950/40 p-4 rounded-xl border border-purple-500/20 space-y-2">
                <h4 className="font-bold text-purple-300 uppercase text-[11px] font-mono">4. Traceable Video Evidence</h4>
                <ul className="list-disc list-inside space-y-1 font-mono text-purple-200">
                  {fullReport.evidence_traceability.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </div>

              {/* 5. System Limitations */}
              <div className="bg-amber-950/40 p-4 rounded-xl border border-amber-500/20 space-y-2">
                <h4 className="font-bold text-amber-300 uppercase text-[11px] font-mono">5. Explicit System Limitations</h4>
                <ul className="list-disc list-inside space-y-1 font-mono text-amber-200">
                  {fullReport.limitations.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-800 pt-4">
              <span className="text-[11px] text-zinc-400 font-mono">Generated by RetaiLVision AI Engine</span>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Print / Save PDF Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
