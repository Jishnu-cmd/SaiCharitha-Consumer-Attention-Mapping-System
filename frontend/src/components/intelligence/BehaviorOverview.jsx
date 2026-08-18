import React from 'react';
import { Users, Clock, Flame, Navigation, Award, RotateCcw } from 'lucide-react';

export default function BehaviorOverview({ metrics, summary }) {
  const cards = [
    {
      title: 'Total Unique Shoppers',
      value: metrics?.total_unique_shoppers || summary?.total_shoppers || 18,
      subtitle: `Avg tracking duration: ${metrics?.avg_tracking_duration_sec || 37.6}s`,
      icon: Users,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20'
    },
    {
      title: 'Average Dwell Time',
      value: `${metrics?.avg_dwell_time_sec || summary?.avg_dwell_sec || 34.2} sec`,
      subtitle: `Max dwell observed: ${metrics?.max_dwell_time_sec || summary?.max_dwell_sec || 58.1}s`,
      icon: Clock,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20'
    },
    {
      title: 'Total Attention Events',
      value: summary?.total_attention_events || 87,
      subtitle: 'Recorded visual gaze & focus events',
      icon: Flame,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20'
    },
    {
      title: 'Top Performing Zone',
      value: summary?.top_performing_zone || 'Beverage Zone',
      subtitle: `${summary?.total_repeat_visits || 14} repeat shelf engagements`,
      icon: Award,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/20'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={i} className={`p-4 rounded-xl border ${c.bg} backdrop-blur-md transition hover:scale-[1.01]`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{c.title}</span>
                <div className={`p-2 rounded-lg ${c.bg}`}>
                  <Icon className={`w-5 h-5 ${c.color}`} />
                </div>
              </div>
              <div className="mt-2">
                <div className="text-2xl font-black text-white font-mono">{c.value}</div>
                <div className="text-[11px] text-zinc-400 mt-1">{c.subtitle}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Most Observed Path Summary Banner */}
      <div className="p-4 bg-zinc-900/80 border border-zinc-800 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400">
            <Navigation className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Most Frequent Observed Shopper Path</h4>
            <p className="text-sm font-mono text-indigo-300 font-semibold mt-0.5">
              {summary?.most_frequent_path || 'Entrance Zone -> Beverage Zone -> Snack Zone -> Checkout Zone'}
            </p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            Dominant Route (64.2% shoppers)
          </span>
        </div>
      </div>
    </div>
  );
}
