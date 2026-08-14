import React, { useEffect, useState } from 'react';
import { SentenceItem, Scenario, AccessCode } from '../types';
import {
  Plus,
  Trash2,
  Edit2,
  Sparkles,
  Save,
  Check,
  Languages,
  BookOpen,
  KeyRound,
  Download,
  Ban,
  CheckCircle2,
  Copy,
} from 'lucide-react';
import {
  fetchLoginCodes,
  addLoginCode,
  setLoginCodeStatus,
  deleteLoginCode,
} from '../utils/api';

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

  // Access codes state
  const [codes, setCodes] = useState<AccessCode[]>([]);
  const [codesLoading, setCodesLoading] = useState(true);
  const [newCodeInput, setNewCodeInput] = useState('');
  const [newCodeRole, setNewCodeRole] = useState<'admin' | 'user'>('user');
  const [codesNotice, setCodesNotice] = useState('');
  const [showCodeForm, setShowCodeForm] = useState(false);

  useEffect(() => {
    fetchLoginCodes().then((list) => {
      setCodes(list);
      setCodesLoading(false);
    });
  }, []);

  const flashNotice = (msg: string) => {
    setCodesNotice(msg);
    setTimeout(() => setCodesNotice(''), 2000);
  };

  const refreshCodes = async () => {
    setCodes(await fetchLoginCodes());
  };

  const handleAddCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = newCodeInput.trim().toUpperCase();
    if (!value) return;
    const ok = await addLoginCode(value, newCodeRole);
    if (ok) {
      setNewCodeInput('');
      setShowCodeForm(false);
      flashNotice(`已新增登入碼 ${value}`);
      await refreshCodes();
    } else {
      flashNotice('新增失敗，請確認資料庫連線');
    }
  };

  const generateRandomCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let c = '';
    for (let i = 0; i < 8; i++) {
      c += chars[Math.floor(Math.random() * chars.length)];
    }
    setNewCodeInput(`EL-${c.slice(0, 4)}-${c.slice(4)}`);
    setShowCodeForm(true);
  };

  const handleToggleStatus = async (code: AccessCode) => {
    const next = code.status === 'active' ? 'revoked' : 'active';
    const ok = await setLoginCodeStatus(code.code, next);
    if (ok) {
      flashNotice(next === 'revoked' ? `已停用 ${code.code}` : `已啟用 ${code.code}`);
      await refreshCodes();
    }
  };

  const handleDeleteCode = async (code: AccessCode) => {
    if (!window.confirm(`確定刪除登入碼 ${code.code}？此操作無法復原。`)) return;
    const ok = await deleteLoginCode(code.code);
    if (ok) {
      flashNotice(`已刪除 ${code.code}`);
      await refreshCodes();
    }
  };

  const exportCodes = () => {
    const active = codes.filter((c) => c.status === 'active');
    const lines = active.map((c) => c.code);
    const blob = new Blob([lines.join('\n') + '\n'], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'english-lab-login-codes.txt';
    a.click();
    URL.revokeObjectURL(url);
    flashNotice(`已匯出 ${lines.length} 個有效登入碼`);
  };

  const copyCodes = async () => {
    const active = codes.filter((c) => c.status === 'active');
    try {
      await navigator.clipboard.writeText(active.map((c) => c.code).join('\n'));
      flashNotice(`已複製 ${active.length} 個有效登入碼`);
    } catch {
      flashNotice('複製失敗');
    }
  };

  const totalActive = codes.filter((c) => c.status === 'active').length;
  const totalUsed = codes.filter((c) => c.used_at).length;
  const totalRevoked = codes.filter((c) => c.status === 'revoked').length;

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

      {/* Access Codes Management */}
      <div className="border-b border-[#dfc0b8] pb-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#a33818] mb-1 tracking-tight">
            Access Codes
          </h2>
          <p className="text-sm md:text-base text-[#58423c]">
            Manage login codes, revoke access, and export the master list.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportCodes}
            className="bg-[#596332] text-white px-3 py-2.5 rounded-lg font-bold text-xs hard-shadow-secondary hover:bg-[#5f6938] transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export .txt</span>
          </button>
          <button
            onClick={copyCodes}
            className="bg-[#fff8f1] text-[#58423c] border-2 border-[#dfc0b8] px-3 py-2 rounded-lg font-bold text-xs hover:border-[#a33818] transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            <span className="hidden sm:inline">Copy</span>
          </button>
          <button
            onClick={() => {
              generateRandomCode();
            }}
            className="bg-[#a33818] text-white px-3 py-2.5 rounded-lg font-bold text-xs hard-shadow hover:bg-[#c44f2e] transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <KeyRound className="w-4 h-4" />
            <span className="hidden sm:inline">Generate Code</span>
          </button>
        </div>
      </div>

      {codesNotice && (
        <div className="bg-[#dde8ab] border-2 border-[#596332] text-[#424b1d] text-xs font-bold px-4 py-2.5 rounded-lg animate-in fade-in">
          {codesNotice}
        </div>
      )}

      {/* Add code form */}
      {showCodeForm && (
        <form
          onSubmit={handleAddCode}
          className="bg-white border-2 border-[#1e1b17] rounded-xl p-6 hard-shadow space-y-4 animate-in slide-in-from-top-4 duration-200"
        >
          <h3 className="font-bold text-base text-[#1e1b17] flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-[#a33818]" />
            新增登入碼
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newCodeInput}
              onChange={(e) => setNewCodeInput(e.target.value.toUpperCase())}
              placeholder="輸入登入碼，格式例如 EL-AB12-CD34"
              className="flex-1 bg-[#f9f3eb] border-2 border-[#dfc0b8] rounded-lg p-3 font-mono font-bold tracking-widest text-[#1e1b17] focus:outline-none focus:border-[#a33818]"
            />
            <select
              value={newCodeRole}
              onChange={(e) =>
                setNewCodeRole(e.target.value as 'admin' | 'user')
              }
              className="bg-[#f9f3eb] border-2 border-[#dfc0b8] rounded-lg p-3 font-semibold text-[#1e1b17] focus:outline-none focus:border-[#a33818] cursor-pointer"
            >
              <option value="user">一般使用者</option>
              <option value="admin">管理員</option>
            </select>
            <button
              type="submit"
              className="bg-[#a33818] text-white px-5 py-3 rounded-lg font-bold text-sm hard-shadow hover:bg-[#c44f2e] cursor-pointer"
            >
              新增
            </button>
            <button
              type="button"
              onClick={() => setShowCodeForm(false)}
              className="px-4 py-3 text-xs font-semibold text-[#58423c] hover:bg-[#eee7e0] rounded-lg cursor-pointer"
            >
              取消
            </button>
          </div>
        </form>
      )}

      {/* Codes summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-[#1e1b17] rounded-xl p-4 hard-shadow">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b716a]">全部登入碼</p>
          <p className="text-3xl font-extrabold text-[#1e1b17] mt-1">{codes.length}</p>
        </div>
        <div className="bg-white border-2 border-[#1e1b17] rounded-xl p-4 hard-shadow">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b716a]">有效可用</p>
          <p className="text-3xl font-extrabold text-[#596332] mt-1">{totalActive}</p>
        </div>
        <div className="bg-white border-2 border-[#1e1b17] rounded-xl p-4 hard-shadow">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b716a]">已使用</p>
          <p className="text-3xl font-extrabold text-[#785600] mt-1">{totalUsed}</p>
        </div>
        <div className="bg-white border-2 border-[#1e1b17] rounded-xl p-4 hard-shadow">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b716a]">已停用</p>
          <p className="text-3xl font-extrabold text-[#ba1a1a] mt-1">{totalRevoked}</p>
        </div>
      </div>

      {/* Codes table */}
      <div className="bg-white border border-[#dfc0b8] rounded-xl overflow-hidden shadow-xs">
        <div className="p-4 bg-[#f9f3eb] border-b border-[#dfc0b8] flex justify-between items-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#58423c]">
            Login Code Database ({codes.length} codes)
          </span>
          <span className="text-xs text-[#8b716a]">
            Seeded with 500 codes · managed via Neon
          </span>
        </div>

        {codesLoading ? (
          <div className="p-10 text-center text-sm font-semibold text-[#8b716a]">
            載入中…
          </div>
        ) : (
          <div className="divide-y divide-[#eee7e0] max-h-[480px] overflow-y-auto">
            {codes.map((item) => (
              <div
                key={item.code}
                className="p-3.5 hover:bg-[#fff8f1] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3 flex-1">
                  <span className="font-mono font-bold text-sm text-[#1e1b17] tracking-wider">
                    {item.code}
                  </span>
                  {item.role === 'admin' ? (
                    <span className="text-[11px] font-bold text-[#3b0900] bg-[#ffb5a0] px-2 py-0.5 rounded">
                      管理員
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-[#58423c] bg-[#eee7e0] px-2 py-0.5 rounded">
                      使用者
                    </span>
                  )}
                  {item.status === 'active' ? (
                    <span className="text-[11px] font-bold text-[#596332] bg-[#dde8ab] px-2 py-0.5 rounded">
                      有效
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-[#93000a] bg-[#ffdad6] px-2 py-0.5 rounded">
                      已停用
                    </span>
                  )}
                  {item.used_at && (
                    <span className="text-[11px] font-semibold text-[#785600] bg-[#ffdea5] px-2 py-0.5 rounded">
                      已使用 {new Date(item.used_at).toLocaleDateString()}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] text-[#8b716a] font-mono">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                  <button
                    onClick={() => handleToggleStatus(item)}
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      item.status === 'active'
                        ? 'text-[#ba1a1a] hover:bg-[#ffdad6]'
                        : 'text-[#596332] hover:bg-[#dde8ab]'
                    }`}
                    title={item.status === 'active' ? '停用此登入碼' : '重新啟用此登入碼'}
                  >
                    {item.status === 'active' ? (
                      <Ban className="w-4 h-4" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => handleDeleteCode(item)}
                    className="p-2 text-[#ba1a1a] hover:bg-[#ffdad6] rounded-lg transition-colors cursor-pointer"
                    title="刪除此登入碼"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
