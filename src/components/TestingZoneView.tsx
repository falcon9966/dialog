import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import {
  X,
  Star,
  Languages,
  Send,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Volume2,
  Trophy,
  ArrowRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { playEnglishPronunciation } from '../utils/speech';

interface TestingZoneViewProps {
  questions: QuizQuestion[];
  onExit: () => void;
  onCompleteQuiz: (correctCount: number, total: number) => void;
}

export const TestingZoneView: React.FC<TestingZoneViewProps> = ({
  questions,
  onExit,
  onCompleteQuiz,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedTokens, setSelectedTokens] = useState<string[]>([]);
  const [availableTokens, setAvailableTokens] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [score, setScore] = useState(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [draggedItemIndex, setDraggedItemIndex] = useState<number | null>(null);

  const currentQuestion = questions[currentIndex] || questions[0];

  // Initialize tokens whenever current question changes
  useEffect(() => {
    if (currentQuestion) {
      setAvailableTokens([...currentQuestion.tokens]);
      setSelectedTokens([]);
      setStatus('idle');
    }
  }, [currentIndex, currentQuestion]);

  // Click word tile to move to dropzone
  const handleWordBankClick = (index: number) => {
    if (status !== 'idle') return;
    const token = availableTokens[index];
    const newAvailable = [...availableTokens];
    newAvailable.splice(index, 1);
    setAvailableTokens(newAvailable);
    setSelectedTokens([...selectedTokens, token]);
  };

  // Click dropzone tile to return to word bank
  const handleDropzoneClick = (index: number) => {
    if (status !== 'idle') return;
    const token = selectedTokens[index];
    const newSelected = [...selectedTokens];
    newSelected.splice(index, 1);
    setSelectedTokens(newSelected);
    setAvailableTokens([...availableTokens, token]);
  };

  // Drag & drop handlers
  const handleDragStart = (index: number) => {
    setDraggedItemIndex(index);
  };

  const handleDropzoneDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedItemIndex !== null && status === 'idle') {
      const token = availableTokens[draggedItemIndex];
      const newAvailable = [...availableTokens];
      newAvailable.splice(draggedItemIndex, 1);
      setAvailableTokens(newAvailable);
      setSelectedTokens([...selectedTokens, token]);
      setDraggedItemIndex(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Reset current question attempt
  const handleReset = () => {
    setAvailableTokens([...currentQuestion.tokens]);
    setSelectedTokens([]);
    setStatus('idle');
  };

  // Check answer
  const handleSubmit = () => {
    if (selectedTokens.length === 0) return;

    const userAnswer = selectedTokens.join(' ').trim().toLowerCase();
    const cleanUser = userAnswer.replace(/[,.?!]/g, '').replace(/\s+/g, ' ');
    const cleanCorrect = currentQuestion.correctEnglish
      .toLowerCase()
      .replace(/[,.?!]/g, '')
      .replace(/\s+/g, ' ');

    const isMatch = cleanUser === cleanCorrect;

    if (isMatch) {
      setStatus('correct');
      setScore((prev) => prev + 1);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#a33818', '#dde8ab', '#ffdea5', '#596332'],
      });
      playEnglishPronunciation(currentQuestion.correctEnglish);
    } else {
      setStatus('incorrect');
    }
  };

  // Advance to next question or complete
  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsQuizCompleted(true);
      onCompleteQuiz(score + (status === 'correct' ? 1 : 0), questions.length);
    }
  };

  if (isQuizCompleted) {
    const finalScore = score;
    const percent = Math.round((finalScore / questions.length) * 100);

    return (
      <div className="flex-grow flex items-center justify-center p-6 md:p-12 animate-in zoom-in-95 duration-300">
        <div className="w-full max-w-lg bg-white border-2 border-[#1e1b17] rounded-2xl p-8 hard-shadow text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#dde8ab] text-[#596332] flex items-center justify-center mx-auto border border-[#c1cc91] shadow-xs">
            <Trophy className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#a33818] mb-1">
              Quiz Completed!
            </h2>
            <p className="text-sm text-[#58423c]">
              Great work practicing your sentence construction today.
            </p>
          </div>

          <div className="bg-[#f9f3eb] p-6 rounded-xl border border-[#dfc0b8] space-y-2">
            <div className="text-4xl font-extrabold text-[#1e1b17]">
              {finalScore} / {questions.length}
            </div>
            <p className="text-xs font-bold text-[#596332] uppercase tracking-wider">
              {percent}% Accuracy Rate
            </p>
            <div className="w-full bg-[#eee7e0] h-2.5 rounded-full overflow-hidden mt-3">
              <div
                className="bg-[#a33818] h-full rounded-full"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          <div className="flex gap-4 pt-2">
            <button
              onClick={() => {
                setCurrentIndex(0);
                setScore(0);
                setIsQuizCompleted(false);
              }}
              className="flex-1 py-3 px-4 rounded-xl border border-[#8b716a] text-[#1e1b17] font-bold text-sm hover:bg-[#eee7e0] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Quiz</span>
            </button>
            <button
              onClick={onExit}
              className="flex-1 py-3 px-4 rounded-xl bg-[#a33818] text-white font-bold text-sm hard-shadow hover:bg-[#c44f2e] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Back to Hub</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressPercent = Math.round(
    ((currentIndex + 1) / questions.length) * 100
  );

  return (
    <div className="flex-grow flex flex-col min-h-screen">
      {/* Quiz Header / Progress (Matching Image 1) */}
      <header className="w-full px-6 md:px-12 h-20 flex items-center justify-between border-b border-[#dfc0b8] bg-[#fff8f1] sticky top-0 z-40">
        <div className="flex items-center gap-4 w-full max-w-7xl mx-auto">
          <button
            id="quiz-exit-btn"
            onClick={onExit}
            aria-label="Exit quiz"
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#f3ede5] transition-colors text-[#58423c] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex-grow flex flex-col items-center">
            <span className="text-sm font-semibold text-[#58423c] mb-1.5 font-sans">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <div className="w-full max-w-md bg-[#eee7e0] rounded-full h-2 overflow-hidden border border-[#dfc0b8]/30">
              <div
                className="bg-[#a33818] h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="w-10" />
        </div>
      </header>

      {/* Quiz Content Container */}
      <div className="flex-grow flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-3xl space-y-6">
          {/* Feedback / Mastery Tag */}
          <div className="flex justify-end">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#dde8ab] text-[#5f6938] text-xs font-bold border border-[#596332]/20 shadow-2xs">
              <Star className="w-3.5 h-3.5 fill-current text-[#785600]" />
              <span>Mastery level: {currentQuestion.masteryLevel}</span>
            </div>
          </div>

          {/* Main Question Card */}
          <div className="bg-white border border-[#dfc0b8] rounded-xl p-6 md:p-8 hard-shadow relative">
            {/* Hand-drawn decorative highlight bar */}
            <div className="absolute top-0 left-4 right-4 h-1 bg-[#596332] rounded-t-sm opacity-60" />

            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e1b17] mb-3 flex items-start gap-3 tracking-tight">
              <Languages className="w-7 h-7 text-[#a33818] shrink-0 mt-0.5" />
              <span>Translate to English</span>
            </h2>

            {/* Prompt Sentence in Traditional Chinese */}
            <p className="text-lg md:text-xl text-[#58423c] bg-[#f9f3eb] p-4 rounded-lg border border-[#dfc0b8]/50 font-medium">
              {currentQuestion.chinesePrompt}
            </p>

            {/* Construction Area (Dropzone) */}
            <div className="mt-8">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#58423c]">
                  Build your sentence:
                </label>
                {selectedTokens.length > 0 && status === 'idle' && (
                  <button
                    onClick={handleReset}
                    className="text-xs text-[#a33818] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Clear all</span>
                  </button>
                )}
              </div>

              <div
                id="sentence-builder-dropzone"
                onDrop={handleDropzoneDrop}
                onDragOver={handleDragOver}
                className={`dropzone rounded-lg p-4 flex flex-wrap gap-2.5 items-center transition-colors min-h-[72px] ${
                  status === 'correct'
                    ? 'border-2 border-[#596332] bg-[#f3ede5]'
                    : status === 'incorrect'
                    ? 'border-2 border-[#ba1a1a] bg-[#ffdad6]/20'
                    : 'border-2 border-dashed border-[#dfc0b8]'
                }`}
              >
                {selectedTokens.length === 0 ? (
                  <span className="text-xs text-[#8b716a] italic select-none">
                    Click or drag words here to assemble your translation...
                  </span>
                ) : (
                  selectedTokens.map((token, idx) => (
                    <button
                      key={`selected-${idx}`}
                      onClick={() => handleDropzoneClick(idx)}
                      className={`word-tile px-4 py-2 rounded hard-shadow-outline text-sm font-bold transition-transform cursor-pointer ${
                        status === 'correct'
                          ? 'bg-[#dde8ab] text-[#181e00] border border-[#596332]'
                          : status === 'incorrect'
                          ? 'bg-[#ffdad6] text-[#93000a] border border-[#ba1a1a]'
                          : 'bg-white border border-[#dfc0b8] text-[#1e1b17] hover:-translate-y-0.5'
                      }`}
                      title="Click to remove from sentence"
                    >
                      {token}
                    </button>
                  ))
                )}
              </div>
              <div className="w-full border-b-2 border-dashed border-[#dfc0b8] mt-3 opacity-60" />
            </div>

            {/* Word Bank */}
            <div className="mt-6">
              <div
                id="word-bank-container"
                className="flex flex-wrap gap-3 justify-center p-5 bg-[#f9f3eb] rounded-xl border border-[#dfc0b8]/40 min-h-[72px]"
              >
                {availableTokens.length === 0 && selectedTokens.length > 0 ? (
                  <span className="text-xs text-[#8b716a] font-medium py-2">
                    All words placed! Click 'Submit' to check.
                  </span>
                ) : (
                  availableTokens.map((token, idx) => (
                    <button
                      key={`available-${idx}`}
                      draggable={status === 'idle'}
                      onDragStart={() => handleDragStart(idx)}
                      onClick={() => handleWordBankClick(idx)}
                      className="word-tile bg-white border border-[#dfc0b8] px-4 py-2.5 rounded hard-shadow-outline text-sm font-bold text-[#1e1b17] hover:-translate-y-0.5 active:translate-y-0 transition-transform cursor-pointer"
                    >
                      {token}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Feedback Message if checked */}
            {status === 'correct' && (
              <div className="mt-5 p-4 bg-[#dde8ab]/50 border border-[#596332] rounded-xl flex items-start gap-3 animate-in fade-in">
                <CheckCircle className="w-5 h-5 text-[#596332] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-extrabold text-[#181e00]">
                      Excellent! That's completely correct.
                    </p>
                    <button
                      onClick={() =>
                        playEnglishPronunciation(currentQuestion.correctEnglish)
                      }
                      className="p-1 text-[#596332] hover:text-[#181e00]"
                      title="Listen"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  {currentQuestion.grammarNote && (
                    <p className="text-xs text-[#424b1d] mt-1">
                      💡 {currentQuestion.grammarNote}
                    </p>
                  )}
                </div>
              </div>
            )}

            {status === 'incorrect' && (
              <div className="mt-5 p-4 bg-[#ffdad6]/60 border border-[#ba1a1a] rounded-xl flex items-start gap-3 animate-in fade-in">
                <AlertCircle className="w-5 h-5 text-[#ba1a1a] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-extrabold text-[#93000a]">
                    Not quite right. Let's adjust!
                  </p>
                  <p className="text-xs text-[#58423c] mt-1">
                    Expected:{' '}
                    <span className="font-bold text-[#1e1b17]">
                      {currentQuestion.correctEnglish}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Button Area */}
          <div className="flex justify-end pt-2">
            {status === 'idle' ? (
              <button
                id="submit-answer-btn"
                onClick={handleSubmit}
                disabled={selectedTokens.length === 0}
                className={`px-8 py-3.5 rounded-xl font-extrabold text-sm tracking-wide transition-all flex items-center gap-2 ${
                  selectedTokens.length > 0
                    ? 'bg-[#a33818] text-white hard-shadow hover:-translate-y-0.5 active:translate-y-0 active:shadow-none cursor-pointer'
                    : 'bg-[#eee7e0] text-[#8b716a] border border-[#dfc0b8] cursor-not-allowed'
                }`}
              >
                <span>Submit</span>
                <Send className="w-4 h-4" />
              </button>
            ) : (
              <button
                id="next-question-btn"
                onClick={handleNext}
                className="bg-[#a33818] text-white px-8 py-3.5 rounded-xl font-extrabold text-sm tracking-wide hard-shadow hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'View Results'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
