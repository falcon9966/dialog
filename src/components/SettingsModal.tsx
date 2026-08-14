import React, { useState } from 'react';
import { UserProfile, MasteryLevel } from '../types';
import { X, Settings, Volume2, Globe, Shield, RefreshCw, LogOut } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onResetData: () => void;
  onLogout: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateProfile,
  onResetData,
  onLogout,
}) => {
  const [name, setName] = useState(userProfile.name);
  const [level, setLevel] = useState<MasteryLevel>(userProfile.level);
  const [soundEnabled, setSoundEnabled] = useState(true);

  if (!isOpen) return null;

  const handleSave = () => {
    onUpdateProfile({ name, level });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white border-2 border-[#1e1b17] rounded-2xl w-full max-w-md p-6 hard-shadow space-y-5 animate-in zoom-in-95">
        <div className="flex justify-between items-center border-b border-[#eee7e0] pb-3">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#a33818]" />
            <h3 className="font-extrabold text-lg text-[#1e1b17]">Settings</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#8b716a] hover:text-[#1e1b17] p-1 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#58423c] mb-1">
              Learner Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#f9f3eb] border border-[#dfc0b8] rounded-lg p-2.5 text-xs font-semibold text-[#1e1b17] focus:outline-none focus:border-[#a33818]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#58423c] mb-1">
              Proficiency Level
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as MasteryLevel)}
              className="w-full bg-[#f9f3eb] border border-[#dfc0b8] rounded-lg p-2.5 text-xs font-semibold text-[#1e1b17] focus:outline-none focus:border-[#a33818]"
            >
              <option value="Beginner">Beginner (Foundational Phrases)</option>
              <option value="Intermediate">Intermediate (Real Scenarios & Nuances)</option>
              <option value="Advanced">Advanced (Idiomatic & Professional Fluency)</option>
            </select>
          </div>

          <div className="pt-2 border-t border-[#eee7e0]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#1e1b17] flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#8b716a]" />
                Audio TTS Pronunciation
              </span>
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(e) => setSoundEnabled(e.target.checked)}
                className="rounded text-[#a33818] focus:ring-[#a33818]"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-[#eee7e0]">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Reset all learned progress to initial state?')) {
                  onResetData();
                  onClose();
                }
              }}
              className="text-xs text-[#ba1a1a] hover:underline flex items-center gap-1.5 font-semibold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Curriculum to Default Data</span>
            </button>
          </div>

          <div className="pt-2 border-t border-[#eee7e0]">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('確定要登出嗎？登出後需重新輸入登入碼。')) {
                  onLogout();
                  onClose();
                }
              }}
              className="text-xs text-[#a33818] hover:underline flex items-center gap-1.5 font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>登出 / Log Out</span>
            </button>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#58423c] hover:bg-[#eee7e0] rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-[#a33818] text-white px-5 py-2 rounded-lg font-bold text-xs hard-shadow hover:bg-[#c44f2e] cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};
