import React from 'react';
import { Users, Video, Film, Activity, ArrowLeftRight } from 'lucide-react';

export default function VideoAnalyticsPanel({ isAnalyzed, analysisData, liveMetrics }) {
  if (!isAnalyzed || !analysisData) return null;

  const { metadata, trackingSummary, shelfInteractions } = analysisData;

  // Real-time dynamic values updating continuously with video playback time
  const framesProcessed = liveMetrics?.liveFramesProcessed ?? metadata.totalFramesProcessed;
  const detectionFrames = liveMetrics?.liveDetectionFrames ?? metadata.framesWithDetections;
  const totalPeople = liveMetrics?.livePeopleCount ?? (trackingSummary?.totalCustomers || 0);
  const entryCount = liveMetrics?.liveEntryCount ?? (trackingSummary?.entryCount || 0);
  const exitCount = liveMetrics?.liveExitCount ?? (trackingSummary?.exitCount || 0);

  return (
    <div className="space-y-6 font-sans">
      {/* Panel Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-[#111827] border border-slate-800 rounded-3xl shadow-xl">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            AI Video Detection & Live Real-Time Analytics
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Continuously updated frame-by-frame with video playback time & ByteTrack detections
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl font-bold flex items-center gap-1.5 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            ● LIVE REAL-TIME UPDATING
          </span>
        </div>
      </div>

      {/* Primary Live Time-Updating Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
        {/* 1. Uploaded Video */}
        <div className="p-5 bg-[#111827] border border-slate-800 rounded-3xl space-y-2">
          <div className="flex items-center gap-2 text-slate-400">
            <Video className="w-4 h-4 text-purple-400" />
            <span>1. Uploaded Video</span>
          </div>
          <div className="text-lg font-bold text-white truncate">{metadata.videoName}</div>
          <div className="text-[11px] text-slate-400">
            Resolution: <strong className="text-purple-300">{metadata.resolution}</strong>
          </div>
        </div>

        {/* 2. Frames Processed (Changes with Time) */}
        <div className="p-5 bg-[#111827] border border-slate-800 rounded-3xl space-y-2">
          <div className="flex items-center gap-2 text-slate-400">
            <Film className="w-4 h-4 text-blue-400" />
            <span>2. Frames Processed</span>
          </div>
          <div className="text-2xl font-extrabold text-blue-400 font-mono transition-all">
            {framesProcessed.toLocaleString()} <span className="text-xs text-slate-400 font-normal">Frames</span>
          </div>
          <div className="text-[11px] text-emerald-400">
            {detectionFrames.toLocaleString()} Detections Processed
          </div>
        </div>

        {/* 3. Total Customers (Changes with Time) */}
        <div className="p-5 bg-[#111827] border border-slate-800 rounded-3xl space-y-2">
          <div className="flex items-center gap-2 text-slate-400">
            <Users className="w-4 h-4 text-emerald-400" />
            <span>3. Total Customers</span>
          </div>
          <div className="text-3xl font-extrabold text-white font-mono transition-all">
            {totalPeople} <span className="text-sm text-slate-400 font-normal">{totalPeople === 1 ? 'Person' : 'People'}</span>
          </div>
          <div className="text-[11px] text-emerald-400">
            Active ByteTrack Trajectories
          </div>
        </div>

        {/* 4. People IN / OUT (Changes with Time) */}
        <div className="p-5 bg-[#111827] border border-slate-800 rounded-3xl space-y-2">
          <div className="flex items-center gap-2 text-slate-400">
            <ArrowLeftRight className="w-4 h-4 text-amber-400" />
            <span>4. People IN / OUT</span>
          </div>
          <div className="text-2xl font-extrabold text-amber-400 font-mono transition-all">
            {entryCount} <span className="text-xs text-slate-300 font-normal">In</span> / {exitCount} <span className="text-xs text-slate-300 font-normal">Out</span>
          </div>
        </div>
      </div>
    </div>
  );
}

