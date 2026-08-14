import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, Trophy, Flame, Check, Target, Clock } from 'lucide-react';

interface DailyGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateGoalMinutes: (minutes: number) => void;
}

export const DailyGoalModal: React.FC<DailyGoalModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateGoalMinutes,
}) => {
  const [selectedMinutes, setSelectedMinutes] = useState(userProfile.dailyGoalMinutes);

  if (!isOpen) return null;

  const goalOptions = [
    { mins: 10, label: 'Casual', desc: '10 mins / day (Quick review)' },
    { mins: 20, label: 'Standard', desc: '20 mins / day (Steady progress)' },
    { mins: 30, label: 'Intensive', desc: '30 mins / day (Rapid fluency)' },
    { mins: 45, label: 'Immersive', desc: '45 mins / day (Mastery mode)' },
  ];

  const handleSave = () => {
    onUpdateGoalMinutes(selectedMinutes);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white border-2 border-[#1e1b17] rounded-2xl w-full max-w-md p-6 hard-shadow space-y-5 animate-in zoom-in-95">
        <div className="flex justify-between items-center border-b border-[#eee7e0] pb-3">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#a33818]" />
            <h3 className="font-extrabold text-lg text-[#1e1b17]">Daily Learning Goal</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#8b716a] hover:text-[#1e1b17] p-1 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current status */}
        <div className="bg-[#f9f3eb] p-4 rounded-xl border border-[#dfc0b8] space-y-2">
          <div className="flex justify-between text-xs font-bold text-[#58423c]">
            <span>Today's Progress</span>
            <span className="text-[#a33818]">{userProfile.dailyGoalPercent}% Completed</span>
          </div>
          <div className="w-full bg-[#eee7e0] h-3 rounded-full overflow-hidden border border-[#dfc0b8]/40">
            <div
              className="bg-[#a33818] h-full rounded-full transition-all"
              style={{ width: `${userProfile.dailyGoalPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-[#58423c] flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#785600]" />
            <span>
              {userProfile.minutesStudiedToday} of {userProfile.dailyGoalMinutes} mins logged today
            </span>
          </p>
        </div>

        {/* Target selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#58423c] mb-2">
            Adjust Daily Target
          </label>
          <div className="space-y-2">
            {goalOptions.map((opt) => {
              const isSelected = selectedMinutes === opt.mins;
              return (
                <button
                  key={opt.mins}
                  type="button"
                  onClick={() => setSelectedMinutes(opt.mins)}
                  className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'border-2 border-[#a33818] bg-[#ffdea5]/30 hard-shadow-outline'
                      : 'border-[#dfc0b8] bg-white hover:bg-[#f9f3eb]'
                  }`}
                >
                  <div>
                    <span className="text-xs font-extrabold text-[#1e1b17] block">
                      {opt.label} ({opt.mins} mins)
                    </span>
                    <span className="text-[11px] text-[#58423c]">{opt.desc}</span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#a33818] stroke-[3]" />}
                </button>
              );
            })}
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
            Save Target
          </button>
        </div>
      </div>
    </div>
  );
};
