import React from 'react';
import { UserProfile } from '../types';
import {
  TrendingUp,
  Award,
  Clock,
  Brain,
  CheckCircle,
  Calendar,
  Layers,
  Sparkles,
} from 'lucide-react';

interface AnalyticsViewProps {
  userProfile: UserProfile;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ userProfile }) => {
  const weeklyData = [
    { day: 'Mon', sentences: 14, mins: 18 },
    { day: 'Tue', sentences: 22, mins: 25 },
    { day: 'Wed', sentences: 18, mins: 20 },
    { day: 'Thu', sentences: 30, mins: 32 },
    { day: 'Fri', sentences: 25, mins: 28 },
    { day: 'Sat', sentences: 12, mins: 15 },
    { day: 'Sun (Today)', sentences: 20, mins: 16 },
  ];

  const maxSentences = Math.max(...weeklyData.map((d) => d.sentences));

  const masteryCategories = [
    { name: 'Restaurant & Dining', mastered: 24, total: 28, pct: 86 },
    { name: 'Airports & Transit', mastered: 19, total: 25, pct: 76 },
    { name: 'Hotel & Hospitality', mastered: 22, total: 30, pct: 73 },
    { name: 'City Navigation & Directions', mastered: 15, total: 18, pct: 83 },
    { name: 'Business Communication', mastered: 12, total: 22, pct: 55 },
  ];

  return (
    <div className="p-6 md:p-12 max-w-[1200px] mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b border-[#dfc0b8] pb-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#a33818] mb-1 tracking-tight">
          Learning Analytics & Retention
        </h2>
        <p className="text-sm md:text-base text-[#58423c]">
          Track your spaced repetition curve, sentence mastery, and study consistency.
        </p>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-[#dfc0b8] shadow-xs">
          <div className="flex items-center justify-between text-[#8b716a] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">
              Retention Rate
            </span>
            <TrendingUp className="w-4 h-4 text-[#596332]" />
          </div>
          <p className="text-3xl font-extrabold text-[#1e1b17]">91.4%</p>
          <p className="text-[11px] text-[#596332] font-semibold mt-1">
            +3.2% from last week
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#dfc0b8] shadow-xs">
          <div className="flex items-center justify-between text-[#8b716a] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">
              Total Studied
            </span>
            <Layers className="w-4 h-4 text-[#a33818]" />
          </div>
          <p className="text-3xl font-extrabold text-[#1e1b17]">141</p>
          <p className="text-[11px] text-[#58423c] mt-1">Sentences reviewed this week</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#dfc0b8] shadow-xs">
          <div className="flex items-center justify-between text-[#8b716a] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">
              Time Invested
            </span>
            <Clock className="w-4 h-4 text-[#785600]" />
          </div>
          <p className="text-3xl font-extrabold text-[#1e1b17]">2h 34m</p>
          <p className="text-[11px] text-[#58423c] mt-1">Avg 22 mins / session</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#dfc0b8] shadow-xs">
          <div className="flex items-center justify-between text-[#8b716a] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">
              Streak Health
            </span>
            <Award className="w-4 h-4 text-[#a33818]" />
          </div>
          <p className="text-3xl font-extrabold text-[#a33818]">15 Days</p>
          <p className="text-[11px] text-[#596332] font-semibold mt-1">
            Top 5% consistency
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Weekly Activity Bar Chart (Span 7) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-[#dfc0b8] shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-[#1e1b17] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#a33818]" />
              Weekly Practice Output
            </h3>
            <span className="text-xs text-[#8b716a]">Sentences per day</span>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2 border-b border-[#eee7e0]">
            {weeklyData.map((d, i) => {
              const heightPercent = Math.round((d.sentences / maxSentences) * 100);
              const isToday = i === weeklyData.length - 1;

              return (
                <div
                  key={d.day}
                  className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
                >
                  <span className="text-[11px] font-bold text-[#1e1b17] opacity-0 group-hover:opacity-100 transition-opacity">
                    {d.sentences}
                  </span>
                  <div
                    className={`w-full max-w-[36px] rounded-t-md transition-all duration-300 ${
                      isToday
                        ? 'bg-[#a33818] border border-[#a33818]'
                        : 'bg-[#dde8ab] hover:bg-[#c1cc91] border border-[#596332]/20'
                    }`}
                    style={{ height: `${Math.max(heightPercent, 12)}%` }}
                  />
                  <span
                    className={`text-[10px] truncate max-w-[45px] ${
                      isToday ? 'font-bold text-[#a33818]' : 'text-[#8b716a]'
                    }`}
                  >
                    {d.day.slice(0, 3)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between text-xs text-[#58423c] pt-1">
            <span>🔥 Daily study goal: 20 mins</span>
            <span className="font-bold text-[#596332]">Target reached 6/7 days</span>
          </div>
        </div>

        {/* Category Mastery Breakdown (Span 5) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-[#dfc0b8] shadow-xs space-y-4">
          <h3 className="font-bold text-base text-[#1e1b17] flex items-center gap-2">
            <Brain className="w-4 h-4 text-[#596332]" />
            Category Mastery Level
          </h3>

          <div className="space-y-3.5 pt-1">
            {masteryCategories.map((cat) => (
              <div key={cat.name} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-[#1e1b17]">{cat.name}</span>
                  <span className="text-[#8b716a]">
                    {cat.mastered}/{cat.total} ({cat.pct}%)
                  </span>
                </div>
                <div className="w-full bg-[#f3ede5] h-2 rounded-full overflow-hidden border border-[#dfc0b8]/30">
                  <div
                    className={`h-full rounded-full ${
                      cat.pct >= 80
                        ? 'bg-[#596332]'
                        : cat.pct >= 65
                        ? 'bg-[#a33818]'
                        : 'bg-[#785600]'
                    }`}
                    style={{ width: `${cat.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-[#f9f3eb] rounded-lg border border-[#dfc0b8] text-xs text-[#58423c] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#785600] shrink-0" />
            <span>Recommended focus: Business Communication review cards.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
