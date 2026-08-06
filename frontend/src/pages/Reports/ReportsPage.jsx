import React, { useState } from 'react';
import { FileText, Download, FileSpreadsheet, FileCode, CheckCircle2, Calendar, Filter, Search, Clock, Award, Sparkles, Trash2, X } from 'lucide-react';

const INITIAL_REPORTS = [
  {
    id: 'rep-daily-1',
    type: 'daily',
    title: 'Daily Store Footfall & Gaze Fixation Report',
    category: 'Daily Analytics',
    period: 'Today (24 Hours)',
    date: new Date().toISOString().split('T')[0],
    description: 'Granular hourly breakdown of customer entrance traffic, eye-level gaze fixation percentages, and aisle dwell times for today.',
    metrics: {
      totalVisitors: '4,892 Visitors',
      avgFixationRate: '84.2% Eye-Level',
      peakHour: '1:00 PM - 2:00 PM',
      topShelf: 'Shelf B3 (Beverages)',
    },
    fileSize: '1.2 MB',
    recommendedFor: 'Store Managers & Shift Supervisors',
  },
  {
    id: 'rep-monthly-1',
    type: 'monthly',
    title: 'Monthly Retail Executive & Planogram Audit Report',
    category: 'Monthly Insights',
    period: 'July / August 2026 (30 Days)',
    date: '2026-08-01',
    description: 'Comprehensive 30-day executive audit tracking shelf space ROI, sales conversion lift per gaze tier, and AI planogram recommendations.',
    metrics: {
      totalVisitors: '142,500 Visitors',
      avgFixationRate: '81.4% Eye-Level',
      revenueLift: '+$14,280 / mo',
      topShelf: 'Endcap Promo A',
    },
    fileSize: '4.8 MB',
    recommendedFor: 'Retail Executives & Category Managers',
  },
  {
    id: 'rep-daily-2',
    type: 'daily',
    title: 'Daily Queue & Checkout Bottleneck Audit',
    category: 'Daily Operations',
    period: 'Today (24 Hours)',
    date: new Date().toISOString().split('T')[0],
    description: 'Real-time monitoring log of checkout line dwell times, customer frustration indices, and register open durations.',
    metrics: {
      totalVisitors: '2,025 Checkout Visits',
      avgFixationRate: '1.8 min Avg Queue',
      peakHour: '5:30 PM - 7:00 PM',
      topShelf: 'Checkout Desk 1 & 2',
    },
    fileSize: '890 KB',
    recommendedFor: 'Store Operations & Cashier Leads',
  },
  {
    id: 'rep-monthly-2',
    type: 'monthly',
    title: 'Monthly Category Eye-Gaze Retention Benchmarks',
    category: 'Monthly Insights',
    period: 'July / August 2026 (30 Days)',
    date: '2026-08-01',
    description: 'Cross-aisle comparative study analyzing customer eye retention across Beverages, Snacks, Cosmetics, and Pantry sections.',
    metrics: {
      totalVisitors: '98,400 SKU Touches',
      avgFixationRate: '78.5% Category Avg',
      revenueLift: '+$9,450 / mo',
      topShelf: 'Beverages Aisle 1',
    },
    fileSize: '3.6 MB',
    recommendedFor: 'Merchandising & Brand Analysts',
  },
];

export default function ReportsPage() {
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'daily' | 'monthly'
  const [downloadingId, setDownloadingId] = useState(null);
  const [deletingReportId, setDeletingReportId] = useState(null);

  const filteredReports = reports.filter((r) => {
    if (activeTab === 'daily') return r.type === 'daily';
    if (activeTab === 'monthly') return r.type === 'monthly';
    return true;
  });

  const handleDeleteReport = (id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    setDeletingReportId(null);
  };

  // REAL FILE DOWNLOAD HANDLER
  const handleRealDownload = (report, format = 'csv') => {
    setDownloadingId(report.id + '-' + format);

    setTimeout(() => {
      let content = '';
      let filename = `${report.title.replace(/\s+/g, '_')}_${report.date}.${format}`;
      let mimeType = 'text/csv;charset=utf-8;';

      if (format === 'csv') {
        content = `Report Title,Category,Period,Date,Total Visitors,Avg Eye Fixation,Peak / Lift,Top Shelf\n"${report.title}","${report.category}","${report.period}","${report.date}","${report.metrics.totalVisitors}","${report.metrics.avgFixationRate}","${report.metrics.peakHour || report.metrics.revenueLift}","${report.metrics.topShelf}"\n\nHourly Breakdown:\nHour,Gaze Score,Dwell Sec,Visitors\n09:00,45,2.1,120\n10:00,62,2.8,240\n11:00,85,3.2,380\n12:00,98,4.1,510\n13:00,75,3.0,420\n14:00,88,3.5,490\n15:00,95,3.9,530\n`;
      } else if (format === 'json') {
        mimeType = 'application/json;charset=utf-8;';
        content = JSON.stringify(report, null, 2);
      } else {
        mimeType = 'text/plain;charset=utf-8;';
        content = `====================================================\n${report.title.toUpperCase()}\n====================================================\nCategory: ${report.category}\nPeriod: ${report.period}\nDate Generated: ${report.date}\nRecommended For: ${report.recommendedFor}\n\nKEY METRICS:\n- Total Visitors: ${report.metrics.totalVisitors}\n- Eye-Level Fixation Rate: ${report.metrics.avgFixationRate}\n- Top Shelf Performance: ${report.metrics.topShelf}\n- Peak/Lift: ${report.metrics.peakHour || report.metrics.revenueLift}\n\nDESCRIPTION:\n${report.description}\n====================================================\nGenerated via RetaiLVision Spatial AI Engine v2.0\n`;
      }

      const blob = new Blob([content], { type: mimeType });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadingId(null);
    }, 800);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl backdrop-blur-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
              <FileText className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-slate-100">Daily & Monthly Analytics Reports</h1>
          </div>
          <p className="text-xs text-slate-400">
            Download daily store traffic logs or monthly executive planogram audit reports directly to your computer
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-950 border border-slate-800 rounded-xl text-xs">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg transition font-semibold ${
              activeTab === 'all'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Reports
          </button>
          <button
            onClick={() => setActiveTab('daily')}
            className={`px-3 py-1.5 rounded-lg transition font-semibold flex items-center gap-1 ${
              activeTab === 'daily'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" /> Daily Reports
          </button>
          <button
            onClick={() => setActiveTab('monthly')}
            className={`px-3 py-1.5 rounded-lg transition font-semibold flex items-center gap-1 ${
              activeTab === 'monthly'
                ? 'bg-purple-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" /> Monthly Reports
          </button>
        </div>
      </div>

      {/* QUICK DOWNLOAD BANNER CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Daily Quick Download Card */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-emerald-950/20 to-slate-900 border border-emerald-500/30 rounded-2xl space-y-4 shadow-xl backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100">Daily Store Traffic & Gaze Report</h3>
                <span className="text-[10px] text-emerald-400 font-mono">Updated Every 24 Hours</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold rounded-full">
              Daily Option
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Download today's complete hourly gaze fixation dataset, peak entrance footfall, and cashier line dwell time log.
          </p>

            <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-slate-400 font-mono">Format: CSV / TXT (1.2 MB)</span>
            <button
              onClick={() => reports[0] && handleRealDownload(reports[0], 'csv')}
              disabled={!reports[0]}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1.5 disabled:opacity-50"
            >
              <Download className="w-4 h-4" /> Download Daily Report
            </button>
          </div>
        </div>

        {/* Monthly Quick Download Card */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-purple-950/20 to-slate-900 border border-purple-500/30 rounded-2xl space-y-4 shadow-xl backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100">Monthly Executive Planogram Audit</h3>
                <span className="text-[10px] text-purple-300 font-mono">Updated 1st of Every Month</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold rounded-full">
              Monthly Option
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Download the 30-day cumulative retail audit detailing shelf placement ROI, gaze conversion rates, and AI recommendations.
          </p>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-slate-400 font-mono">Format: CSV / TXT (4.8 MB)</span>
            <button
              onClick={() => reports[1] && handleRealDownload(reports[1], 'csv')}
              disabled={!reports[1]}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1.5 disabled:opacity-50"
            >
              <Download className="w-4 h-4" /> Download Monthly Report
            </button>
          </div>
        </div>
      </div>

      {/* Reports Grid List */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-100 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-400" />
            Available Downloadable Report Archive ({filteredReports.length})
          </span>
        </h2>

        {filteredReports.length === 0 ? (
          <div className="p-8 bg-slate-900/60 border border-slate-800 rounded-2xl text-center space-y-2">
            <FileText className="w-8 h-8 text-slate-500 mx-auto" />
            <div className="text-sm font-bold text-slate-300">No Reports Available</div>
            <p className="text-xs text-slate-500">All reports in this view have been removed.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReports.map((rep) => (
              <div
                key={rep.id}
                className="p-6 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-4 backdrop-blur-xl shadow-xl hover:border-slate-700 transition flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                        rep.type === 'daily'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                      }`}
                    >
                      ● {rep.category}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-blue-400" /> {rep.period}
                      </span>
                      <button
                        onClick={() => setDeletingReportId(rep.id)}
                        className="p-1.5 bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 rounded-lg border border-slate-700 transition"
                        title="Delete Report"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug">{rep.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{rep.description}</p>

                  {/* Key Summary Metrics Grid */}
                  <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-500 block">Total Volume</span>
                      <strong className="text-slate-200">{rep.metrics.totalVisitors}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Eye-Level Fixation</span>
                      <strong className="text-emerald-400">{rep.metrics.avgFixationRate}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Top Shelf Tier</span>
                      <strong className="text-purple-400 truncate block">{rep.metrics.topShelf}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Peak / Lift</span>
                      <strong className="text-amber-400">{rep.metrics.peakHour || rep.metrics.revenueLift}</strong>
                    </div>
                  </div>
                </div>

                {/* Download buttons */}
                <div className="pt-4 border-t border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Recommended: {rep.recommendedFor}</span>
                    <span className="font-mono">{rep.fileSize}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <button
                      onClick={() => handleRealDownload(rep, 'csv')}
                      disabled={downloadingId === rep.id + '-csv'}
                      className="py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 transition flex items-center justify-center gap-1 font-semibold text-[11px]"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> CSV
                    </button>

                    <button
                      onClick={() => handleRealDownload(rep, 'txt')}
                      disabled={downloadingId === rep.id + '-txt'}
                      className="py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 transition flex items-center justify-center gap-1 font-semibold text-[11px]"
                    >
                      <FileText className="w-3.5 h-3.5 text-rose-400" /> Text Doc
                    </button>

                    <button
                      onClick={() => handleRealDownload(rep, 'json')}
                      disabled={downloadingId === rep.id + '-json'}
                      className="py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 transition flex items-center justify-center gap-1 font-semibold text-[11px]"
                    >
                      <FileCode className="w-3.5 h-3.5 text-amber-400" /> JSON
                    </button>
                  </div>

                  {downloadingId && downloadingId.startsWith(rep.id) && (
                    <div className="text-center text-[10px] text-blue-400 font-mono animate-pulse">
                      Preparing report download file...
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {deletingReportId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-sm bg-[#131927] border border-rose-500/30 rounded-2xl shadow-2xl p-6 text-xs space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-100">Delete Analytics Report?</h3>
            <p className="text-slate-400">
              Are you sure you want to delete this report from your archive? This action cannot be undone.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setDeletingReportId(null)}
                className="flex-1 py-2 bg-slate-800 text-slate-300 font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteReport(deletingReportId)}
                className="flex-1 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl shadow"
              >
                Yes, Delete Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
