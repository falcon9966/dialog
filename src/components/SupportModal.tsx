import React from 'react';
import { X, HelpCircle, BookOpen, MessageCircle, Mail } from 'lucide-react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white border-2 border-[#1e1b17] rounded-2xl w-full max-w-md p-6 hard-shadow space-y-5 animate-in zoom-in-95">
        <div className="flex justify-between items-center border-b border-[#eee7e0] pb-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#a33818]" />
            <h3 className="font-extrabold text-lg text-[#1e1b17]">Learning Support</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#8b716a] hover:text-[#1e1b17] p-1 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-xs text-[#58423c]">
          <div className="p-3.5 bg-[#f9f3eb] rounded-xl border border-[#dfc0b8]">
            <h4 className="font-bold text-[#1e1b17] mb-1 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#a33818]" />
              How does Spaced Repetition (SRS) work?
            </h4>
            <p className="leading-relaxed">
              When you mark a card as "Familiar", the interval before its next review doubles. Marking "Forgot" resets the interval so you re-encounter tricky phrases sooner.
            </p>
          </div>

          <div className="p-3.5 bg-[#f9f3eb] rounded-xl border border-[#dfc0b8]">
            <h4 className="font-bold text-[#1e1b17] mb-1 flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-[#596332]" />
              Sentence Builder Tip
            </h4>
            <p className="leading-relaxed">
              You can click tiles directly or drag-and-drop them into the sentence builder zone. Click any placed tile to remove it back to the word bank.
            </p>
          </div>

          <div className="p-3.5 bg-[#f9f3eb] rounded-xl border border-[#dfc0b8]">
            <h4 className="font-bold text-[#1e1b17] mb-1 flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-[#785600]" />
              Contact Instructor Team
            </h4>
            <p className="leading-relaxed">
              Email inquiries: <span className="font-mono text-[#a33818]">academic@englishlab.io</span>
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="bg-[#a33818] text-white px-5 py-2 rounded-lg font-bold text-xs hard-shadow hover:bg-[#c44f2e] cursor-pointer"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};
