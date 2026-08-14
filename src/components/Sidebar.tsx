import React from 'react';
import { TabType, UserProfile } from '../types';
import {
  LayoutDashboard,
  GraduationCap,
  HelpCircle,
  Brain,
  BarChart3,
  ShieldCheck,
  Play,
  Settings,
  LifeBuoy,
  User,
  LogOut,
} from 'lucide-react';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  userProfile: UserProfile;
  onStartReview: () => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  isAdmin: boolean;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  userProfile,
  onStartReview,
  isMobileOpen,
  setIsMobileOpen,
  isAdmin,
  onLogout,
}) => {
  const navItems = [
    {
      id: 'dashboard' as TabType,
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'learning_hub' as TabType,
      label: 'Learning Hub',
      icon: GraduationCap,
    },
    {
      id: 'testing_zone' as TabType,
      label: 'Testing Zone',
      icon: HelpCircle,
    },
    {
      id: 'srs_review' as TabType,
      label: 'SRS Review',
      icon: Brain,
    },
    {
      id: 'analytics' as TabType,
      label: 'Analytics',
      icon: BarChart3,
    },
    ...(isAdmin
      ? [
          {
            id: 'admin' as TabType,
            label: 'Admin',
            icon: ShieldCheck,
          },
        ]
      : []),
  ];

  const handleNavClick = (tabId: TabType) => {
    setActiveTab(tabId);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-xs transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        id="app-sidebar"
        className={`fixed top-0 left-0 h-screen w-64 bg-[#fff8f1] border-r border-[#dfc0b8] flex flex-col py-6 px-5 z-50 transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* User Info & App Title Header */}
        <div className="mb-8 flex items-center gap-3.5 px-2">
          <div className="w-10 h-10 rounded-full bg-[#c44f2e] text-[#fffbff] shrink-0 flex items-center justify-center font-bold shadow-xs">
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-extrabold text-2xl text-[#a33818] leading-tight tracking-tight">
              English Lab
            </h1>
            <p className="text-xs font-semibold text-[#58423c]">
              Level: {userProfile.level}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex flex-col gap-1.5 flex-grow min-h-0 overflow-y-auto pr-0.5 scrollbar-thin">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 text-left ${
                  isActive
                    ? 'bg-[#f9f3eb] text-[#a33818] font-bold border-r-4 border-[#a33818] shadow-xs translate-x-1'
                    : 'text-[#58423c] hover:bg-[#eee7e0] hover:text-[#1e1b17]'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    isActive ? 'text-[#a33818]' : 'text-[#8b716a]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Start Review CTA Button */}
        <div className="mt-auto mb-5 px-1">
          <button
            id="sidebar-start-review-btn"
            onClick={() => {
              onStartReview();
              setIsMobileOpen(false);
            }}
            className="w-full bg-[#a33818] text-white py-2.5 px-4 rounded font-bold text-sm hard-shadow flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start Review</span>
          </button>
        </div>

        {/* Footer Links */}
        <div className="flex flex-col gap-1 border-t border-[#dfc0b8] pt-3.5">
          <button
            id="nav-settings"
            onClick={() => handleNavClick('settings')}
            className={`flex items-center gap-3.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors text-left ${
              activeTab === 'settings'
                ? 'text-[#a33818] font-bold bg-[#f9f3eb]'
                : 'text-[#58423c] hover:bg-[#eee7e0]'
            }`}
          >
            <Settings className="w-4 h-4 text-[#8b716a]" />
            <span>Settings</span>
          </button>
          <button
            id="nav-logout"
            onClick={() => {
              if (window.confirm('確定要登出嗎？登出後需重新輸入登入碼。')) {
                onLogout();
              }
            }}
            className="flex items-center gap-3.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors text-left text-[#a33818] hover:bg-[#ffdad6]"
          >
            <LogOut className="w-4 h-4 text-[#a33818]" />
            <span>登出 / Log Out</span>
          </button>
          <button
            id="nav-support"
            onClick={() => handleNavClick('support')}
            className={`flex items-center gap-3.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors text-left ${
              activeTab === 'support'
                ? 'text-[#a33818] font-bold bg-[#f9f3eb]'
                : 'text-[#58423c] hover:bg-[#eee7e0]'
            }`}
          >
            <LifeBuoy className="w-4 h-4 text-[#8b716a]" />
            <span>Support</span>
          </button>
        </div>
      </aside>
    </>
  );
};
