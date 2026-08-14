export type TabType =
  | 'dashboard'
  | 'learning_hub'
  | 'testing_zone'
  | 'srs_review'
  | 'analytics'
  | 'admin'
  | 'settings'
  | 'support';

export type SubTabType = 'lessons' | 'flashcards' | 'progress';

export type MasteryLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface UserProfile {
  name: string;
  level: MasteryLevel;
  avatarUrl: string;
  streakDays: number;
  masteredSentences: number;
  toReviewSentences: number;
  totalSentences: number;
  dailyGoalPercent: number;
  dailyGoalMinutes: number;
  minutesStudiedToday: number;
}

export interface SentenceItem {
  id: string;
  scenarioId: string;
  english: string;
  chinese: string;
  highlightedText: string;
  tag: string;
  grammarTipId?: string;
  srsStage: 'short' | 'medium' | 'long';
  masteryCount: number; // 0, 1, 2+
  inReviewPool: boolean;
  nextReviewDays: number;
  lastReviewedDate?: string;
}

export interface GrammarTip {
  id: string;
  scenarioId: string;
  title: string;
  explanation: string;
  structure: string;
  exampleSentence: string;
}

export interface Scenario {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  imageUrl: string;
  sentenceCount: number;
  level: MasteryLevel;
}

export interface QuizQuestion {
  id: string;
  scenarioId: string;
  chinesePrompt: string;
  correctEnglish: string;
  tokens: string[]; // Shuffled word bank tokens
  masteryLevel: string;
  grammarNote?: string;
}

export interface FlashcardItem {
  id: string;
  sentenceId: string;
  front: string;
  back: string;
  grammarTag: string;
  grammarRule: string;
  nextReviewInDays: number;
  stage: 'short' | 'medium' | 'long';
}

export interface AccessCode {
  code: string;
  role: 'admin' | 'user';
  status: 'active' | 'revoked';
  created_at: string;
  used_at: string | null;
  revoked_at: string | null;
}

export interface AnalyticsData {
  weeklyActivity: { day: string; sentences: number; minutes: number }[];
  retentionRate: number;
  shortTermCount: number;
  mediumTermCount: number;
  longTermCount: number;
  totalReviews: number;
}
