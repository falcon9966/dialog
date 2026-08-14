import React, { useState } from 'react';
import { Scenario, SentenceItem, GrammarTip } from '../types';
import {
  Volume2,
  Plus,
  Check,
  Lightbulb,
  ChevronDown,
  Sparkles,
  BookOpen,
  HelpCircle,
} from 'lucide-react';
import { playEnglishPronunciation } from '../utils/speech';

interface LearningHubViewProps {
  scenarios: Scenario[];
  selectedScenarioId: string;
  onSelectScenario: (scenarioId: string) => void;
  sentences: SentenceItem[];
  grammarTips: Record<string, GrammarTip>;
  onToggleReviewPool: (sentenceId: string) => void;
  onStartQuizForScenario: (scenarioId: string) => void;
}

export const LearningHubView: React.FC<LearningHubViewProps> = ({
  scenarios,
  selectedScenarioId,
  onSelectScenario,
  sentences,
  grammarTips,
  onToggleReviewPool,
  onStartQuizForScenario,
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [aiTipExpanded, setAiTipExpanded] = useState(false);

  const currentScenario =
    scenarios.find((s) => s.id === selectedScenarioId) || scenarios[0];
  const scenarioSentences = sentences.filter(
    (s) => s.scenarioId === currentScenario.id
  );
  const currentGrammarTip =
    grammarTips[currentScenario.id] || grammarTips['ordering-restaurant'];

  const handlePlayAudio = (id: string, text: string) => {
    setPlayingId(id);
    playEnglishPronunciation(text, () => setPlayingId(null));
  };

  return (
    <div className="p-6 md:p-12 max-w-[1200px] mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Scenario Selector & Header */}
      <div className="border-b border-[#dfc0b8] pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#596332] bg-[#dde8ab] px-2.5 py-0.5 rounded">
              Scenario Practice
            </span>
            <span className="text-xs font-semibold text-[#8b716a]">
              {scenarioSentences.length} Core Sentences
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#a33818] mb-1.5 tracking-tight">
            Scenario: {currentScenario.title}
          </h2>
          <p className="text-sm md:text-base text-[#58423c]">
            {currentScenario.description}
          </p>
        </div>

        {/* Scenario Switcher dropdown */}
        <div className="relative shrink-0">
          <label className="block text-[11px] font-bold text-[#8b716a] uppercase tracking-wider mb-1">
            Change Scenario
          </label>
          <div className="relative">
            <select
              id="scenario-select"
              value={currentScenario.id}
              onChange={(e) => onSelectScenario(e.target.value)}
              className="appearance-none bg-white border-2 border-[#1e1b17] text-[#1e1b17] font-bold text-xs md:text-sm rounded-lg px-4 py-2.5 pr-10 hard-shadow-outline cursor-pointer focus:outline-none focus:border-[#a33818]"
            >
              {scenarios.map((sc) => (
                <option key={sc.id} value={sc.id}>
                  {sc.title} ({sc.level})
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#1e1b17] absolute right-3.5 top-3.5 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Bento Layout: Left Sentences (8 Cols), Right Grammar Tip (4 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Sentence Cards (Span 8) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {scenarioSentences.length === 0 ? (
            <div className="bg-white border border-[#dfc0b8] p-8 rounded-xl text-center text-[#58423c]">
              No sentences found for this scenario.
            </div>
          ) : (
            scenarioSentences.map((sentence, idx) => {
              // Highlight the key phrase within the sentence
              const parts = sentence.english.split(sentence.highlightedText);
              const isPlaying = playingId === sentence.id;

              return (
                <div
                  key={sentence.id}
                  id={`sentence-card-${sentence.id}`}
                  className="bg-white border border-[#1e1b17] rounded-xl p-5 relative overflow-hidden group hover:bg-[#fffdf9] transition-all shadow-xs"
                >
                  {/* Top Right Audio Button */}
                  <div className="absolute top-4 right-4">
                    <button
                      id={`play-audio-btn-${sentence.id}`}
                      onClick={() => handlePlayAudio(sentence.id, sentence.english)}
                      className={`w-10 h-10 flex items-center justify-center hand-drawn-circle transition-all cursor-pointer ${
                        isPlaying
                          ? 'bg-[#a33818] text-white scale-110'
                          : 'text-[#a33818] hover:bg-[#a33818] hover:text-white group-hover:scale-105'
                      }`}
                      aria-label="Listen to pronunciation"
                      title="Listen to native pronunciation"
                    >
                      <Volume2
                        className={`w-5 h-5 ${isPlaying ? 'animate-bounce' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Sentence English & Chinese */}
                  <div className="mb-4 pr-12">
                    <p className="text-lg md:text-xl text-[#1e1b17] font-medium leading-relaxed mb-1.5">
                      <span className="text-xs font-mono font-bold text-[#8b716a] mr-2">
                        0{idx + 1}.
                      </span>
                      {parts[0]}
                      <span className="hand-drawn-highlight font-bold text-[#1e1b17]">
                        {sentence.highlightedText}
                      </span>
                      {parts[1]}
                    </p>
                    <p className="text-sm md:text-base text-[#58423c] font-normal pl-6">
                      {sentence.chinese}
                    </p>
                  </div>

                  {/* Bottom Tags and Review Pool Button */}
                  <div className="flex flex-wrap justify-between items-center gap-3 pt-2 border-t border-[#f3ede5]">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#ffdea5] text-[#271900] font-semibold text-xs px-2.5 py-1 rounded border border-[#785600] border-dashed">
                        {sentence.tag}
                      </span>
                      {sentence.srsStage === 'long' && (
                        <span className="bg-[#dde8ab] text-[#181e00] font-bold text-[11px] px-2 py-0.5 rounded">
                          Mastered
                        </span>
                      )}
                    </div>

                    <button
                      id={`toggle-review-pool-${sentence.id}`}
                      onClick={() => onToggleReviewPool(sentence.id)}
                      className={`font-semibold text-xs px-3.5 py-1.5 rounded transition-all active:translate-y-0.5 flex items-center gap-1.5 cursor-pointer ${
                        sentence.inReviewPool
                          ? 'bg-[#596332] text-white border border-[#596332] hard-shadow-secondary'
                          : 'text-[#596332] border border-[#596332] bg-white hover:bg-[#596332] hover:text-white hard-shadow-secondary'
                      }`}
                    >
                      {sentence.inReviewPool ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>In Review Pool</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Review Pool</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })
          )}

          {/* Quick Action to Test this Scenario */}
          <div className="bg-[#f9f3eb] p-5 rounded-xl border border-[#dfc0b8] flex items-center justify-between mt-2">
            <div>
              <h4 className="font-bold text-sm text-[#1e1b17]">
                Ready to test what you learned?
              </h4>
              <p className="text-xs text-[#58423c]">
                Build complete sentences token by token with instant feedback.
              </p>
            </div>
            <button
              onClick={() => onStartQuizForScenario(currentScenario.id)}
              className="bg-[#a33818] text-white text-xs font-bold px-4 py-2.5 rounded-lg hard-shadow flex items-center gap-1.5 hover:bg-[#c44f2e] transition-all cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Practice in Testing Zone</span>
            </button>
          </div>
        </div>

        {/* Right Column: Grammar Tip Sidebar (Span 4) */}
        <div className="lg:col-span-4 sticky top-24 space-y-4">
          <div
            id="grammar-tip-card"
            className="bg-[#dde8ab] border-2 border-[#596332] rounded-xl p-6 shadow-xs relative"
          >
            <div className="flex items-center gap-2 mb-3 text-[#596332] border-b border-[#c1cc91] pb-3">
              <Lightbulb className="w-5 h-5 text-[#596332] shrink-0" />
              <h3 className="text-xl font-extrabold text-[#181e00] tracking-tight">
                {currentGrammarTip.title}
              </h3>
            </div>

            <p className="text-xs md:text-sm text-[#424b1d] leading-relaxed mb-4 font-medium">
              {currentGrammarTip.explanation}
            </p>

            <div className="bg-white p-3.5 rounded-lg border border-[#c1cc91] shadow-2xs mb-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#58423c] mb-1">
                Structure:
              </p>
              <p className="text-sm font-extrabold text-[#1e1b17] font-mono">
                {currentGrammarTip.structure}
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-[#424b1d] italic">
              <div className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-[#596332] mt-1.5 shrink-0" />
                <p>{currentGrammarTip.exampleSentence}</p>
              </div>
            </div>
          </div>

          {/* AI Nuance & Usage Notes */}
          <div className="bg-white border border-[#dfc0b8] rounded-xl p-5 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#785600] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#785600]" />
                Cultural & Etiquette Nuance
              </span>
              <button
                onClick={() => setAiTipExpanded(!aiTipExpanded)}
                className="text-[11px] text-[#8b716a] hover:text-[#1e1b17] underline font-semibold"
              >
                {aiTipExpanded ? 'Less' : 'More'}
              </button>
            </div>
            <p className="text-xs text-[#58423c] leading-relaxed">
              In western restaurant culture, servers check in periodically with questions like{' '}
              <em className="text-[#1e1b17] font-semibold">"How is everything tasting?"</em>. A brief{' '}
              <em className="text-[#1e1b17] font-semibold">"Everything is wonderful, thank you!"</em> is standard polite etiquette.
            </p>
            {aiTipExpanded && (
              <div className="mt-3 pt-3 border-t border-[#f3ede5] text-xs text-[#58423c] space-y-1.5">
                <p>
                  💡 <strong>Pro-Tip:</strong> Never snap your fingers to call a server; simply make brief eye contact and raise an index finger slightly.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
