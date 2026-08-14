import {
  UserProfile,
  Scenario,
  SentenceItem,
  QuizQuestion,
  FlashcardItem,
  AccessCode,
} from '../types';

export interface AppState {
  profile: UserProfile;
  scenarios: Scenario[];
  sentences: SentenceItem[];
  quiz: QuizQuestion[];
  flashcards: FlashcardItem[];
}

export async function fetchState(): Promise<AppState | null> {
  try {
    const res = await fetch('/api/state');
    if (!res.ok) return null;
    return (await res.json()) as AppState;
  } catch (err) {
    console.error('Failed to load state from Neon:', err);
    return null;
  }
}

export async function saveState(state: AppState): Promise<boolean> {
  try {
    const res = await fetch('/api/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to save state to Neon:', err);
    return false;
  }
}

export interface VerifyResult {
  valid: boolean;
  message: string;
  role?: 'admin' | 'user';
}

export async function verifyLoginCode(code: string): Promise<VerifyResult> {
  try {
    const res = await fetch('/api/login-codes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'verify', code }),
    });
    const data = await res.json();
    return {
      valid: Boolean(data.valid),
      message: data.message || '',
      role: data.role || 'user',
    };
  } catch (err) {
    console.error('Failed to verify login code:', err);
    return { valid: false, message: '連線失敗，請稍後再試' };
  }
}

export async function fetchLoginCodes(): Promise<AccessCode[]> {
  try {
    const res = await fetch('/api/login-codes');
    if (!res.ok) return [];
    const data = await res.json();
    return (data.codes as AccessCode[]) || [];
  } catch (err) {
    console.error('Failed to load login codes:', err);
    return [];
  }
}

export async function addLoginCode(
  code: string,
  role: 'admin' | 'user' = 'user'
): Promise<boolean> {
  try {
    const res = await fetch('/api/login-codes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'add', code, role }),
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to add login code:', err);
    return false;
  }
}

export async function setLoginCodeStatus(
  code: string,
  status: 'active' | 'revoked'
): Promise<boolean> {
  try {
    const res = await fetch('/api/login-codes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'setStatus', code, status }),
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to update login code:', err);
    return false;
  }
}

export async function deleteLoginCode(code: string): Promise<boolean> {
  try {
    const res = await fetch(
      `/api/login-codes?code=${encodeURIComponent(code)}`,
      { method: 'DELETE' }
    );
    return res.ok;
  } catch (err) {
    console.error('Failed to delete login code:', err);
    return false;
  }
}
