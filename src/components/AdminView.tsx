import React, { useState } from 'react';
import { SentenceItem, Scenario } from '../types';
import {
  Plus,
  Trash2,
  Edit2,
  Sparkles,
  Save,
  Check,
  Languages,
  BookOpen,
} from 'lucide-react';

interface AdminViewProps {
  scenarios: Scenario[];
  sentences: SentenceItem[];
  onAddSentence: (newSentence: Omit<SentenceItem, 'id' | 'masteryCount'>) => void;
  onDeleteSentence: (id: string) => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  scenarios,
  sentences,
  onAddSentence,
  onDeleteSentence,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedScenarioId, setSelectedScenarioId] = useState(scenarios[0].id);
  const [englishText, setEnglishText] = useState('');
  const [chineseText, setChineseText] = useState('');
  const [highlightText, setHighlightText] = useState('');
  const [tag, setTag] = useState('Vocabulary');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!englishText || !chineseText) return;

    onAddSentence({
      scenarioId: selectedScenarioId,
      english: englishText.trim(),
      chinese: chineseText.trim(),
      highlightedText: highlightText.trim() || englishText.split(' ')[0],
      tag: tag || 'Vocabulary',
      srsStage: 'short',
      inReviewPool: true,
      nextReviewDays: 1,
    });

    setEnglishText('');
    setChineseText('');
    setHighlightText('');
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setShowAddForm(false);
    }, 1200);
  };

  return (
    <div className="p-6 md:p-12 max-w-[1200px] mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b border-[#dfc0b8] pb-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#a33818] mb-1 tracking-tight">
            Curriculum & Content Admin
          </h2>
          <p className="text-sm md:text-base text-[#58423c]">
            Manage sentence items, learning scenarios, vocabulary tags, and review decks.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-[#a33818] text-white px-4 py-2.5 rounded-lg font-bold text-xs md:text-sm hard-shadow hover:bg-[#c44f2e] transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{showAddForm ? 'Close Form' : 'Add New Sentence'}</span>
        </button>
      </div>

      {/* Add New Sentence Modal / Card */}
      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border-2 border-[#1e1b17] rounded-xl p-6 hard-shadow space-y-4 animate-in slide-in-from-top-4 duration-200"
        >
          <h3 className="font-bold text-base text-[#1e1b17] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#a33818]" />
            New Sentence Builder Entry
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#58423c] uppercase mb-1">
                Target Scenario
              </label>
              <select
                value={selectedScenarioId}
                onChange={(e) => setSelectedScenarioId(e.target.value)}
                className="w-full bg-[#f9f3eb] border border-[#dfc0b8] rounded-lg p-2.5 text-xs font-semibold text-[#1e1b17] focus:outline-none focus:border-[#a33818]"
              >
                {scenarios.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#58423c] uppercase mb-1">
                Grammar / Concept Tag
              </label>
              <input
                type="text"
                placeholder="e.g. Polite Request, Airport, Phrasal Verb"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                className="w-full bg-[#f9f3eb] border border-[#dfc0b8] rounded-lg p-2.5 text-xs text-[#1e1b17] focus:outline-none focus:border-[#a33818]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#58423c] uppercase mb-1">
                English Sentence
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Could I have an extra napkin, please?"
                value={englishText}
                onChange={(e) => setEnglishText(e.target.value)}
                className="w-full bg-[#f9f3eb] border border-[#dfc0b8] rounded-lg p-2.5 text-xs text-[#1e1b17] focus:outline-none focus:border-[#a33818]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#58423c] uppercase mb-1">
                Traditional Chinese Meaning
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 可以給我一張額外的餐巾紙嗎？"
                value={chineseText}
                onChange={(e) => setChineseText(e.target.value)}
                className="w-full bg-[#f9f3eb] border border-[#dfc0b8] rounded-lg p-2.5 text-xs text-[#1e1b17] focus:outline-none focus:border-[#a33818]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#58423c] uppercase mb-1">
                Key Phrase to Highlight (Hand-drawn marker)
              </label>
              <input
                type="text"
                placeholder="e.g. Could I have"
                value={highlightText}
                onChange={(e) => setHighlightText(e.target.value)}
                className="w-full bg-[#f9f3eb] border border-[#dfc0b8] rounded-lg p-2.5 text-xs text-[#1e1b17] focus:outline-none focus:border-[#a33818]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-xs font-semibold text-[#58423c] hover:bg-[#eee7e0] rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#a33818] text-white px-5 py-2 rounded-lg font-bold text-xs hard-shadow flex items-center gap-1.5 hover:bg-[#c44f2e] cursor-pointer"
            >
              {saveSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Sentence</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* Sentence Inventory Table */}
      <div className="bg-white border border-[#dfc0b8] rounded-xl overflow-hidden shadow-xs">
        <div className="p-4 bg-[#f9f3eb] border-b border-[#dfc0b8] flex justify-between items-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#58423c]">
            Curriculum Database ({sentences.length} items)
          </span>
          <span className="text-xs text-[#8b716a]">
            Active across Learning Hub & Testing Zone
          </span>
        </div>

        <div className="divide-y divide-[#eee7e0]">
          {sentences.map((item) => {
            const scenario = scenarios.find((s) => s.id === item.scenarioId);
            return (
              <div
                key={item.id}
                className="p-4 hover:bg-[#fff8f1] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#785600] bg-[#ffdea5] px-2 py-0.5 rounded">
                      {scenario?.title || 'General'}
                    </span>
                    <span className="text-[11px] font-semibold text-[#596332] bg-[#dde8ab] px-2 py-0.5 rounded">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#1e1b17]">{item.english}</p>
                  <p className="text-xs text-[#58423c]">{item.chinese}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-mono text-[#8b716a]">
                    Stage: {item.srsStage}
                  </span>
                  <button
                    onClick={() => onDeleteSentence(item.id)}
                    className="p-2 text-[#ba1a1a] hover:bg-[#ffdad6] rounded-lg transition-colors cursor-pointer"
                    title="Delete item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
