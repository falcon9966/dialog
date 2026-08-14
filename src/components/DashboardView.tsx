import React from 'react';
import { UserProfile, Scenario } from '../types';
import {
  Flame,
  CheckCircle2,
  Brain,
  ArrowRight,
  Plane,
  Sparkles,
  BookOpen,
  Trophy,
} from 'lucide-react';

interface DashboardViewProps {
  userProfile: UserProfile;
  scenarios: Scenario[];
  onSelectScenario: (scenarioId: string) => void;
  onStartTesting: () => void;
  onStartSRS: () => void;
  onOpenDailyGoalModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  userProfile,
  scenarios,
  onSelectScenario,
  onStartTesting,
  onStartSRS,
  onOpenDailyGoalModal,
}) => {
  const airportScenario = scenarios.find((s) => s.id === 'at-the-airport') || scenarios[0];

  return (
    <div className="p-6 md:p-12 max-w-[1200px] mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Greeting Section & Daily Goal */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#a33818] mb-2 tracking-tight">
            Welcome back, {userProfile.name}!
          </h2>
          <p className="text-base md:text-lg text-[#58423c]">
            Ready to continue your{' '}
            <span className="squiggle-underline font-semibold text-[#1e1b17]">
              linguistic journey
            </span>{' '}
            today?
          </p>
        </div>

        {/* Daily Goal Progress Widget */}
        <div
          id="dashboard-daily-goal-card"
          onClick={onOpenDailyGoalModal}
          className="w-full md:w-80 bg-white p-4 rounded-xl border border-[#dfc0b8] hard-shadow-outline hand-drawn-border cursor-pointer hover:border-[#a33818] transition-all"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#58423c] flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-[#785600]" />
              Daily Goal
            </span>
            <span className="text-sm font-extrabold text-[#a33818]">
              {userProfile.dailyGoalPercent}%
            </span>
          </div>
          <div className="w-full bg-[#eee7e0] h-3 rounded-full overflow-hidden border border-[#dfc0b8]/40 p-0.5">
            <div
              className="bg-[#a33818] h-full rounded-full transition-all duration-500"
              style={{ width: `${userProfile.dailyGoalPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-[#8b716a] mt-1.5 text-right font-medium">
            {userProfile.minutesStudiedToday} of {userProfile.dailyGoalMinutes} mins completed
          </p>
        </div>
      </section>

      {/* Main Grid Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Stats & Memory Depth (Span 8) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Top 3 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Streak Card */}
            <div
              id="stat-streak-card"
              className="bg-white p-5 rounded-xl border border-[#dfc0b8] flex flex-col justify-between items-start relative overflow-hidden group hover:border-[#a33818] transition-all shadow-xs"
            >
              <div className="absolute -right-3 -top-3 w-20 h-20 bg-[#ffdea5] rounded-full opacity-30 group-hover:scale-110 transition-transform" />
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-[#976d00] text-white mb-3 hand-drawn-border shadow-xs">
                <Flame className="w-5 h-5 fill-current text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#58423c] uppercase tracking-wider mb-0.5">
                  Current Streak
                </p>
                <p className="text-2xl font-extrabold text-[#1e1b17] flex items-baseline gap-1">
                  {userProfile.streakDays}{' '}
                  <span className="text-sm font-normal text-[#58423c]">Days</span>
                </p>
              </div>
            </div>

            {/* Mastered Sentences Card */}
            <div
              id="stat-mastered-card"
              className="bg-white p-5 rounded-xl border border-[#dfc0b8] flex flex-col justify-between items-start hover:border-[#a33818] transition-all shadow-xs"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-[#dde8ab] text-[#596332] mb-3 border border-[#c1cc91]">
                <CheckCircle2 className="w-5 h-5 text-[#596332]" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#58423c] uppercase tracking-wider mb-0.5">
                  Mastered
                </p>
                <p className="text-2xl font-extrabold text-[#1e1b17] flex items-baseline gap-1">
                  {userProfile.masteredSentences}{' '}
                  <span className="text-sm font-normal text-[#58423c]">Sentences</span>
                </p>
              </div>
            </div>

            {/* To Review Today Card */}
            <div
              id="stat-review-card"
              onClick={onStartSRS}
              className="bg-[#c1cc91]/60 p-5 rounded-xl border border-[#596332] flex flex-col justify-between items-start hard-shadow-secondary relative cursor-pointer hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#596332] mb-3 shadow-xs">
                <Brain className="w-5 h-5 text-[#596332]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#424b1d] uppercase tracking-wider mb-0.5">
                  To Review Today
                </p>
                <p className="text-2xl font-extrabold text-[#181e00] flex items-baseline gap-1">
                  {userProfile.toReviewSentences}{' '}
                  <span className="text-sm font-normal text-[#424b1d]">Sentences</span>
                </p>
              </div>
            </div>
          </div>

          {/* Memory Depth Chart Card */}
          <div
            id="memory-depth-section"
            className="bg-white p-6 rounded-xl border border-[#dfc0b8] flex flex-col sm:flex-row items-center gap-8 shadow-xs"
          >
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="text-lg font-bold text-[#a33818] mb-1 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Memory Depth
                </h3>
                <p className="text-xs text-[#58423c] leading-relaxed">
                  Distribution of your retained knowledge based on Leitner spaced repetition stages.
                </p>
              </div>

              <ul className="space-y-2 text-xs font-semibold pt-1">
                <li className="flex items-center justify-between p-2 rounded-lg bg-[#f9f3eb] border border-[#eee7e0]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full bg-[#fdbb24] border border-[#785600]/40 inline-block" />
                    <span className="text-[#1e1b17]">Short-term Retention</span>
                  </div>
                  <span className="font-bold text-[#785600]">30% (135 items)</span>
                </li>

                <li className="flex items-center justify-between p-2 rounded-lg bg-[#f9f3eb] border border-[#eee7e0]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full bg-[#dde8ab] border border-[#596332]/40 inline-block" />
                    <span className="text-[#1e1b17]">Medium-term Memory</span>
                  </div>
                  <span className="font-bold text-[#596332]">45% (202 items)</span>
                </li>

                <li className="flex items-center justify-between p-2 rounded-lg bg-[#f9f3eb] border border-[#eee7e0]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full bg-[#a33818] border border-[#3b0900]/40 inline-block" />
                    <span className="text-[#1e1b17]">Long-term Mastery</span>
                  </div>
                  <span className="font-bold text-[#a33818]">25% (113 items)</span>
                </li>
              </ul>
            </div>

            {/* Conic Gradient Pie Chart Visualizer */}
            <div className="flex flex-col items-center">
              <div
                className="w-44 h-44 rounded-full border-2 border-[#dfc0b8] relative flex items-center justify-center hand-drawn-border shadow-xs"
                style={{
                  background:
                    'conic-gradient(#fdbb24 0% 30%, #dde8ab 30% 75%, #a33818 75% 100%)',
                }}
              >
                <div className="w-28 h-28 bg-white rounded-full border border-[#dfc0b8] flex flex-col items-center justify-center text-center p-2 shadow-inner">
                  <span className="text-xl font-extrabold text-[#1e1b17] leading-none">
                    {userProfile.totalSentences}
                  </span>
                  <span className="text-[10px] font-semibold text-[#8b716a] uppercase tracking-wider mt-1">
                    Total Items
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Up Next Recommended Lesson Sidebar (Span 4) */}
        <div className="lg:col-span-4 flex flex-col">
          <div
            id="up-next-lesson-card"
            className="bg-[#f9f3eb] p-6 rounded-xl border border-[#dfc0b8] h-full flex flex-col justify-between relative shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="bg-[#ffdea5] text-[#271900] px-3 py-1 rounded-full text-xs font-bold border border-[#dfc0b8] shadow-2xs">
                  Up Next
                </span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#8b716a] border border-[#dfc0b8]">
                  <Plane className="w-4 h-4" />
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-[#1e1b17] mb-2">
                {airportScenario.title}
              </h3>
              <p className="text-xs text-[#58423c] leading-relaxed mb-4">
                {airportScenario.description} Includes 15 new practical phrases with native audio.
              </p>

              {/* Scenario Image Banner */}
              <div className="h-36 rounded-lg mb-5 border border-[#dfc0b8] overflow-hidden relative group">
                <img
                  src={airportScenario.imageUrl}
                  alt={airportScenario.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b17]/70 via-transparent to-transparent flex items-end p-3">
                  <span className="text-white text-xs font-semibold flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    {airportScenario.sentenceCount} Key Sentences
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2 mt-auto">
              <button
                id="start-up-next-btn"
                onClick={() => onSelectScenario(airportScenario.id)}
                className="w-full bg-[#a33818] text-white py-3.5 px-5 rounded-xl font-bold text-sm hard-shadow border border-[#a33818] hover:bg-[#c44f2e] transition-all active:translate-y-0.5 active:shadow-none flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="quick-test-zone-btn"
                onClick={onStartTesting}
                className="w-full bg-white text-[#596332] py-2 px-4 rounded-lg font-semibold text-xs border border-[#596332]/40 hover:bg-[#f3ede5] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Quick Sentence Builder Quiz</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
