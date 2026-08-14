import React, { useState } from 'react';
import { SubTabType, UserProfile } from '../types';
import { Menu, Bell, CheckCircle2, Flame, Award, X } from 'lucide-react';

interface TopAppBarProps {
  activeSubTab: SubTabType;
  setActiveSubTab: (subTab: SubTabType) => void;
  userProfile: UserProfile;
  onOpenMobileMenu: () => void;
  onOpenDailyGoalModal: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  activeSubTab,
  setActiveSubTab,
  userProfile,
  onOpenMobileMenu,
  onOpenDailyGoalModal,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 1,
      title: 'SRS Review Ready',
      desc: '45 sentences are waiting for your spaced repetition review today.',
      time: '10m ago',
      icon: Flame,
      color: 'text-[#a33818]',
    },
    {
      id: 2,
      title: 'Daily Goal 80%',
      desc: 'You only need 4 more minutes to complete your streak goal!',
      time: '1h ago',
      icon: Award,
      color: 'text-[#785600]',
    },
    {
      id: 3,
      title: 'Mastery Level Up',
      desc: 'You mastered 5 restaurant ordering sentences today!',
      time: 'Yesterday',
      icon: CheckCircle2,
      color: 'text-[#596332]',
    },
  ];

  return (
    <header
      id="top-app-bar"
      className="bg-[#fff8f1] border-b border-[#dfc0b8] flex justify-between items-center w-full px-6 md:px-12 h-18 sticky top-0 z-30 transition-all"
    >
      {/* Mobile Menu Toggle & App Title (Mobile) */}
      <div className="flex items-center gap-4">
        <button
          id="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 rounded-lg text-[#a33818] hover:bg-[#f3ede5] cursor-pointer"
          aria-label="Open Navigation Menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Sub-tabs for Desktop */}
        <nav className="hidden md:flex gap-7">
          <button
            id="subtab-lessons"
            onClick={() => setActiveSubTab('lessons')}
            className={`font-semibold text-sm pb-1 transition-colors cursor-pointer ${
              activeSubTab === 'lessons'
                ? 'text-[#a33818] border-b-2 border-[#a33818] font-bold'
                : 'text-[#58423c] hover:text-[#a33818]'
            }`}
          >
            Lessons
          </button>
          <button
            id="subtab-flashcards"
            onClick={() => setActiveSubTab('flashcards')}
            className={`font-semibold text-sm pb-1 transition-colors cursor-pointer ${
              activeSubTab === 'flashcards'
                ? 'text-[#a33818] border-b-2 border-[#a33818] font-bold'
                : 'text-[#58423c] hover:text-[#a33818]'
            }`}
          >
            Flashcards
          </button>
          <button
            id="subtab-progress"
            onClick={() => setActiveSubTab('progress')}
            className={`font-semibold text-sm pb-1 transition-colors cursor-pointer ${
              activeSubTab === 'progress'
                ? 'text-[#a33818] border-b-2 border-[#a33818] font-bold'
                : 'text-[#58423c] hover:text-[#a33818]'
            }`}
          >
            Progress
          </button>
        </nav>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4 relative">
        {/* Daily Goal Button */}
        <button
          id="top-daily-goal-btn"
          onClick={onOpenDailyGoalModal}
          className="text-[#a33818] text-xs md:text-sm font-bold flex items-center gap-2 hover:bg-[#f9f3eb] px-3 py-1.5 rounded-lg border border-[#dfc0b8] hand-drawn-border transition-colors cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#a33818] animate-pulse" />
          <span>Daily Goal</span>
          <span className="bg-[#dde8ab] text-[#5f6938] text-xs px-1.5 py-0.5 rounded font-mono font-bold">
            {userProfile.dailyGoalPercent}%
          </span>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            id="notifications-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-[#58423c] hover:text-[#a33818] hover:bg-[#f3ede5] rounded-full transition-colors relative cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#a33818] rounded-full ring-2 ring-[#fff8f1]" />
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div
              id="notifications-popover"
              className="absolute right-0 mt-2 w-80 bg-white border border-[#dfc0b8] rounded-xl shadow-lg p-4 z-50 animate-in fade-in slide-in-from-top-2"
            >
              <div className="flex justify-between items-center border-b border-[#f3ede5] pb-2 mb-3">
                <h3 className="font-bold text-sm text-[#1e1b17]">Notifications</h3>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[#8b716a] hover:text-[#1e1b17]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                {notifications.map((n) => {
                  const Icon = n.icon;
                  return (
                    <div
                      key={n.id}
                      className="flex items-start gap-3 p-2 rounded-lg bg-[#fff8f1] hover:bg-[#f9f3eb] transition-colors border border-[#eee7e0]"
                    >
                      <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${n.color}`} />
                      <div className="flex-1">
                        <div className="flex justify-between items-baseline">
                          <p className="text-xs font-bold text-[#1e1b17]">{n.title}</p>
                          <span className="text-[10px] text-[#8b716a]">{n.time}</span>
                        </div>
                        <p className="text-xs text-[#58423c] mt-0.5">{n.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
