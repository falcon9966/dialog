import React, { useState } from 'react';
import { KeyRound, BookOpen, LogIn, ShieldCheck, Sparkles } from 'lucide-react';
import { verifyLoginCode } from '../utils/api';

interface LoginViewProps {
  onLogin: (code: string, role: 'admin' | 'user') => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      setError('請輸入登入碼');
      return;
    }
    setLoading(true);
    setError('');
    const result = await verifyLoginCode(trimmed);
    setLoading(false);
    if (result.valid) {
      onLogin(trimmed, result.role || 'user');
    } else {
      setError(result.message || '登入碼無效');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-[#2a0e05]">
      {/* Monochromatic terracotta backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#a33818_0%,#7a2a10_38%,#4a1608_72%,#2a0e05_100%)]" />
      <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(circle_at_20%_20%,#ffdea5_0%,transparent_45%),radial-gradient(circle_at_80%_70%,#ffb5a0_0%,transparent_40%)]" />
      {/* Hand-drawn circle accents */}
      <div className="absolute top-16 left-10 w-40 h-40 rounded-full border-2 border-[#ffdea5]/25" />
      <div className="absolute bottom-20 right-8 w-56 h-56 rounded-full border-2 border-[#ffb5a0]/15" />
      <div className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-[#c44f2e]/20 blur-2xl" />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand mark */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#ffdea5] border-2 border-[#1e1b17] hard-shadow-dark mb-4">
            <BookOpen className="w-8 h-8 text-[#7a2a10]" />
          </div>
          <h1 className="font-extrabold text-4xl tracking-tight text-[#fffbff] font-serif">
            English Lab
          </h1>
          <p className="text-[#ffb5a0] font-semibold mt-1 tracking-wide">
            溫潤手感 · 情境式英語學習
          </p>
        </div>

        {/* Login card */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#fff8f1] border-2 border-[#1e1b17] rounded-2xl hand-drawn-card p-8 shadow-[6px_6px_0px_#1e1b17]"
        >
          <div className="flex items-center gap-2 mb-1">
            <KeyRound className="w-5 h-5 text-[#a33818]" />
            <h2 className="font-bold text-lg text-[#1e1b17]">登入</h2>
          </div>
          <p className="text-sm text-[#58423c] mb-6">
            輸入你的專屬登入碼以繼續，每個登入碼僅供一位使用者使用。
          </p>

          <label className="block text-xs font-bold text-[#58423c] uppercase tracking-wider mb-1.5">
            登入碼 Login Code
          </label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="例如：EL-AB12-CD34"
            autoComplete="off"
            autoFocus
            className="w-full bg-[#f9f3eb] border-2 border-[#dfc0b8] rounded-xl p-3.5 text-center font-mono font-bold text-lg text-[#1e1b17] tracking-widest focus:outline-none focus:border-[#a33818] focus:ring-2 focus:ring-[#ffb5a0]/50 transition-colors"
          />

          {error && (
            <p className="mt-2 text-sm font-semibold text-[#ba1a1a] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-[#a33818] text-white py-3.5 rounded-xl font-bold text-base hard-shadow flex items-center justify-center gap-2 hover:bg-[#c44f2e] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
          >
            {loading ? (
              <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <LogIn className="w-5 h-5" />
            )}
            <span>{loading ? '驗證中…' : '進入學習空間'}</span>
          </button>

          <div className="mt-6 pt-4 border-t border-[#dfc0b8] flex items-center justify-center gap-1.5 text-xs font-semibold text-[#8b716a]">
            <ShieldCheck className="w-4 h-4" />
            <span>登入碼由系統管理員發放，請妥善保管</span>
          </div>
        </form>

        <p className="text-center mt-6 text-xs text-[#ffb5a0]/70">
          © {new Date().getFullYear()} English Lab · All rights reserved
        </p>
      </div>
    </div>
  );
};