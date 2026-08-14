import React, { useState } from 'react';
import { FlashcardItem } from '../types';
import {
  Volume2,
  RotateCw,
  Trophy,
  CheckCircle,
  Clock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { playEnglishPronunciation } from '../utils/speech';

interface SRSReviewViewProps {
  flashcards: FlashcardItem[];
  onFinishReview: (reviewedCount: number) => void;
  onExit: () => void;
}

export const SRSReviewView: React.FC<SRSReviewViewProps> = ({
  flashcards,
  onFinishReview,
  onExit,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentCard = flashcards[currentIndex] || flashcards[0];

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  const handleAssessment = (
    rating: 'forgot' | 'vague' | 'familiar',
    e: React.MouseEvent
  ) => {
    e.stopPropagation();

    // Advance to next card
    setReviewedCount((prev) => prev + 1);
    setIsFlipped(false);

    if (currentIndex + 1 < flashcards.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
      onFinishReview(reviewedCount + 1);
    }
  };

  const handlePlayAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentCard) {
      playEnglishPronunciation(currentCard.front);
    }
  };

  if (isCompleted) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 animate-in zoom-in-95 duration-300">
        <div className="w-full max-w-lg bg-white border-2 border-[#1e1b17] rounded-2xl p-8 hard-shadow text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#ffdea5] text-[#785600] flex items-center justify-center mx-auto border border-[#fdbb24] shadow-xs">
            <Trophy className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#a33818] mb-1">
              SRS Session Completed!
            </h2>
            <p className="text-sm text-[#58423c]">
              You reviewed {flashcards.length} spaced repetition cards today.
            </p>
          </div>

          <div className="bg-[#f9f3eb] p-5 rounded-xl border border-[#dfc0b8] text-xs text-[#58423c] space-y-2">
            <div className="flex justify-between items-center py-1 border-b border-[#eee7e0]">
              <span>Cards Reviewed</span>
              <span className="font-bold text-[#1e1b17]">{flashcards.length} cards</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[#eee7e0]">
              <span>Next Review Batch</span>
              <span className="font-bold text-[#596332]">Tomorrow (24h)</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span>Memory Retention Score</span>
              <span className="font-bold text-[#a33818]">+12% boost</span>
            </div>
          </div>

          <div className="flex gap-4 pt-2">
            <button
              onClick={() => {
                setCurrentIndex(0);
                setIsFlipped(false);
                setIsCompleted(false);
              }}
              className="flex-1 py-3 px-4 rounded-xl border border-[#8b716a] text-[#1e1b17] font-bold text-sm hover:bg-[#eee7e0] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
              <span>Review Again</span>
            </button>
            <button
              onClick={onExit}
              className="flex-1 py-3 px-4 rounded-xl bg-[#a33818] text-white font-bold text-sm hard-shadow hover:bg-[#c44f2e] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Back to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative min-h-[calc(100vh-5rem)]">
      {/* Top Session Progress */}
      <div className="w-full max-w-2xl flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="bg-[#dde8ab] text-[#596332] text-xs font-bold px-2.5 py-1 rounded">
            SRS Card {currentIndex + 1} of {flashcards.length}
          </span>
          <span className="text-xs text-[#8b716a]">
            Stage: {currentCard.stage.toUpperCase()}
          </span>
        </div>

        <button
          onClick={handlePlayAudio}
          className="flex items-center gap-1.5 text-xs font-bold text-[#a33818] hover:text-[#c44f2e] bg-white px-3 py-1.5 rounded-lg border border-[#dfc0b8] hand-drawn-border cursor-pointer shadow-2xs"
        >
          <Volume2 className="w-4 h-4" />
          <span>Pronounce</span>
        </button>
      </div>

      {/* 3D Flashcard Container (Matching Image 2) */}
      <div
        id="srs-flip-card-container"
        onClick={handleCardClick}
        className="w-full max-w-2xl h-[360px] md:h-[400px] flip-container cursor-pointer select-none"
      >
        <div className={`flipper w-full h-full ${isFlipped ? 'flipped' : ''}`}>
          {/* Front of Card */}
          <div
            id="flashcard-front"
            className="front bg-white hand-drawn-card flex flex-col items-center justify-center p-8 text-center relative overflow-hidden"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#8b716a] absolute top-6 left-6">
              Prompt (English)
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e1b17] leading-tight mb-4 max-w-md">
              {currentCard.front}
            </h2>

            <p className="text-sm text-[#8b716a] italic font-medium">
              Tap to flip for answer
            </p>

            <div className="absolute bottom-6 flex items-center gap-2 text-xs text-[#58423c]">
              <RotateCw className="w-3.5 h-3.5 text-[#a33818]" />
              <span>Click anywhere to reveal Chinese & grammar tip</span>
            </div>
          </div>

          {/* Back of Card */}
          <div
            id="flashcard-back"
            className="back bg-white hand-drawn-card flex flex-col items-center justify-center p-8 text-center relative overflow-hidden"
          >
            {/* Subtle decorative vector swirl */}
            <div className="absolute top-4 right-4 text-[#596332] opacity-30">
              <svg
                fill="none"
                height="40"
                viewBox="0 0 100 100"
                width="40"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 50 C 30 10, 70 90, 90 50"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="4"
                />
              </svg>
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-[#8b716a] absolute top-6 left-6">
              Meaning (Traditional Chinese)
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e1b17] mb-6">
              {currentCard.back}
            </h2>

            {/* Grammar explanation note */}
            <div className="mt-2 text-center">
              <span className="text-xs font-bold text-[#58423c] uppercase tracking-widest block mb-2">
                {currentCard.grammarTag}
              </span>
              <p className="text-base text-[#1e1b17] bg-[#ffdea5] px-3.5 py-1.5 inline-block -rotate-1 rounded-sm shadow-xs border border-[#dfc0b8] font-mono font-medium">
                {currentCard.grammarRule}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Assessment Buttons (Revealed when card is flipped) */}
      <div
        id="srs-assessment-controls"
        className={`mt-8 flex gap-4 w-full max-w-2xl justify-center transition-all duration-300 ${
          isFlipped ? 'opacity-100 translate-y-0' : 'opacity-0 pointer-events-none translate-y-2'
        }`}
      >
        {/* Forgot (Red) */}
        <button
          id="srs-rate-forgot"
          onClick={(e) => handleAssessment('forgot', e)}
          className="flex-1 py-3 px-4 border-2 border-[#ba1a1a] text-[#ba1a1a] bg-white rounded-lg font-bold text-xs md:text-sm shadow-[2px_2px_0px_#ba1a1a] hover:bg-[#ffdad6]/40 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
        >
          <span>Forgot</span>
          <span className="block text-[10px] font-normal opacity-80 mt-0.5">&lt; 10 mins</span>
        </button>

        {/* Vague (Yellow) */}
        <button
          id="srs-rate-vague"
          onClick={(e) => handleAssessment('vague', e)}
          className="flex-1 py-3 px-4 bg-[#ffdea5] text-[#271900] border-2 border-[#1e1b17] rounded-lg font-bold text-xs md:text-sm shadow-[2px_2px_0px_#1e1b17] hover:bg-[#fdbb24] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
        >
          <span>Vague</span>
          <span className="block text-[10px] font-normal opacity-80 mt-0.5">1 Day</span>
        </button>

        {/* Familiar (Terracotta Primary) */}
        <button
          id="srs-rate-familiar"
          onClick={(e) => handleAssessment('familiar', e)}
          className="flex-1 py-3 px-4 bg-[#a33818] text-white border-2 border-[#1e1b17] rounded-lg font-bold text-xs md:text-sm shadow-[2px_2px_0px_#1e1b17] hover:bg-[#c44f2e] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
        >
          <span>Familiar</span>
          <span className="block text-[10px] font-normal opacity-80 mt-0.5">3 Days</span>
        </button>
      </div>

      {/* Footer SRS Schedule Info (Matching Image 2) */}
      <div className="mt-8 text-center">
        <p className="text-xs font-semibold text-[#58423c] bg-[#fff8f1] px-4 py-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#dfc0b8] shadow-2xs">
          <Clock className="w-3.5 h-3.5 text-[#8b716a]" />
          <span>Next review in: {currentCard.nextReviewInDays} days</span>
        </p>
      </div>
    </div>
  );
};
