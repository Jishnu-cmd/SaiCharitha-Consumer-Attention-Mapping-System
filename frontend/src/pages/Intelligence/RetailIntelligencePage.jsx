import React, { useState, useEffect } from 'react';
import {
  BrainCircuit,
  Filter,
  Download,
  RefreshCw,
  Video,
  Layers,
  Sparkles,
  BarChart3,
  FileText,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { intelligenceApi } from '../../services/intelligenceApi';

import BehaviorOverview from '../../components/intelligence/BehaviorOverview';
import CustomerJourney from '../../components/intelligence/CustomerJourney';
import MovementHeatmap from '../../components/intelligence/Heatmap';
import AttentionHeatmap from '../../components/intelligence/AttentionHeatmap';
import ShelfEngagement from '../../components/intelligence/ShelfEngagement';
import ProductRanking from '../../components/intelligence/ProductRanking';
import AttractivenessScore from '../../components/intelligence/AttractivenessScore';
import RecommendationCard from '../../components/intelligence/RecommendationCard';

import TrafficChart from '../../components/charts/TrafficChart';
import DwellChart from '../../components/charts/DwellChart';
import AttentionChart from '../../components/charts/AttentionChart';

export default function RetailIntelligencePage() {
  const [selectedVideo, setSelectedVideo] = useState(1);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // all, behavior, heatmaps, products, recommendations
  const [weights, setWeights] = useState({ w1: 0.3, w2: 0.3, w3: 0.2, w4: 0.2 });
  const [exportingReport, setExportingReport] = useState(false);

  const loadData = async (videoId = selectedVideo) => {
    setLoading(true);
    try {
      const summary = await intelligenceApi.getIntelligenceSummary(videoId);
      setData(summary);
    } catch (err) {
      console.error('Error loading intelligence data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(selectedVideo);
  }, [selectedVideo]);

  const handleExportReport = async () => {
    setExportingReport(true);
    try {
      const report = await intelligenceApi.getFullReport(selectedVideo);
      const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Milestone3_Intelligence_Report_Video_${selectedVideo}.json`;
      a.click();
    } catch (err) {
      console.error('Error exporting report:', err);
    } finally {
      setExportingReport(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              RETAIL INTELLIGENCE
              <span className="text-xs font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
                Milestone 3
              </span>
            </h1>
            <p className="text-xs text-zinc-400">
              Consumer Behavior Intelligence, Spatial Heatmaps, Product Attractiveness & Evidence-Based Optimization
            </p>
          </div>
        </div>

        {/* Top Controls & Video Filter */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs font-mono text-zinc-300">
            <Video className="w-4 h-4 text-purple-400 shrink-0" />
            <select
              value={selectedVideo}
              onChange={(e) => setSelectedVideo(Number(e.target.value))}
              className="bg-transparent text-white focus:outline-none cursor-pointer"
            >
              <option value={1} className="bg-zinc-900">Video Feed #1 (Store Floor Aisle 1-4)</option>
              <option value={2} className="bg-zinc-900">Video Feed #2 (Beverage & Promo)</option>
              <option value={3} className="bg-zinc-900">Video Feed #3 (Checkout & Queue Zone)</option>
            </select>
          </div>

          <button
            onClick={() => loadData(selectedVideo)}
            disabled={loading}
            className="p-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 rounded-xl text-xs transition"
            title="Refresh Analysis"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={handleExportReport}
            disabled={exportingReport}
            className="flex items-center gap-2 px-3.5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs transition shadow-lg shadow-purple-600/20"
          >
            <Download className="w-4 h-4" />
            {exportingReport ? 'Generating Report...' : 'Export Intelligence Report'}
          </button>
        </div>
      </div>

      {/* Navigation Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800 pb-2 overflow-x-auto">
        {[
          { id: 'all', label: 'All Intelligence', icon: Sparkles },
          { id: 'behavior', label: 'Shopper Behavior & Journeys', icon: BarChart3 },
          { id: 'heatmaps', label: 'Heatmaps & Spatial Density', icon: Layers },
          { id: 'products', label: 'Product Attractiveness', icon: FileText },
          { id: 'recommendations', label: 'Optimization Recommendations', icon: CheckCircle2 }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition shrink-0 ${
                isActive
                  ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content Sections */}
      {loading ? (
        <div className="p-12 text-center text-zinc-400 space-y-3 bg-zinc-900/40 rounded-xl border border-zinc-800">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto text-purple-400" />
          <p className="text-xs font-mono">Running Milestone 3 Behavioral Intelligence Analysis...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Section 1: Shopper Overview KPIs */}
          {(activeTab === 'all' || activeTab === 'behavior') && (
            <div className="space-y-6">
              <BehaviorOverview metrics={data?.shopper_metrics} summary={data} />
              <CustomerJourney journeys={data?.customer_journeys} />
              
              {/* Analytics Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <TrafficChart zoneAnalytics={data?.zone_analytics} />
                <DwellChart zoneAnalytics={data?.zone_analytics} />
                <AttentionChart zoneAnalytics={data?.zone_analytics} />
              </div>
            </div>
          )}

          {/* Section 2: Spatial Heatmaps */}
          {(activeTab === 'all' || activeTab === 'heatmaps') && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <MovementHeatmap coordinates={data?.heatmaps?.movement_heatmap} />
                <AttentionHeatmap coordinates={data?.heatmaps?.attention_heatmap} />
              </div>
              <ShelfEngagement shelves={data?.heatmaps?.shelf_engagement_heatmap} />
            </div>
          )}

          {/* Section 3: Product Attractiveness & Scoring */}
          {(activeTab === 'all' || activeTab === 'products') && (
            <div className="space-y-6">
              <AttractivenessScore weights={weights} onWeightsChange={setWeights} />
              <ProductRanking rankings={data?.product_rankings} />
            </div>
          )}

          {/* Section 4: Optimization Recommendations */}
          {(activeTab === 'all' || activeTab === 'recommendations') && (
            <div className="space-y-6">
              <RecommendationCard recommendations={data?.recommendations} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
