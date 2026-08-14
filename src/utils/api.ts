import {
  UserProfile,
  Scenario,
  SentenceItem,
  QuizQuestion,
  FlashcardItem,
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
