/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  TabType,
  SubTabType,
  UserProfile,
  Scenario,
  SentenceItem,
  GrammarTip,
  QuizQuestion,
  FlashcardItem,
} from './types';
import {
  INITIAL_USER_PROFILE,
  INITIAL_SCENARIOS,
  INITIAL_SENTENCES,
  INITIAL_GRAMMAR_TIPS,
  INITIAL_QUIZ_QUESTIONS,
  INITIAL_FLASHCARDS,
} from './data/initialData';
import { fetchState, saveState } from './utils/api';
import { Sidebar } from './components/Sidebar';
import { TopAppBar } from './components/TopAppBar';
import { LoginView } from './components/LoginView';
import { DashboardView } from './components/DashboardView';
import { LearningHubView } from './components/LearningHubView';
import { TestingZoneView } from './components/TestingZoneView';
import { SRSReviewView } from './components/SRSReviewView';
import { AnalyticsView } from './components/AnalyticsView';
import { AdminView } from './components/AdminView';
import { DailyGoalModal } from './components/DailyGoalModal';
import { SettingsModal } from './components/SettingsModal';
import { SupportModal } from './components/SupportModal';

export default function App() {
  // Login gate state
  const [loginCode, setLoginCode] = useState<string | null>(() =>
    localStorage.getItem('english-lab-login-code')
  );
  const [loginRole, setLoginRole] = useState<'admin' | 'user'>(
    () => (localStorage.getItem('english-lab-login-role') as 'admin' | 'user') || 'user'
  );

  // Local persistence states
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [activeSubTab, setActiveSubTab] = useState<SubTabType>('lessons');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Modals
  const [isDailyGoalOpen, setIsDailyGoalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  // App Data (seeded from Neon on mount)
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [scenarios, setScenarios] = useState<Scenario[]>(INITIAL_SCENARIOS);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    INITIAL_SCENARIOS[0].id
  );
  const [sentences, setSentences] = useState<SentenceItem[]>(INITIAL_SENTENCES);
  const [grammarTips] = useState<Record<string, GrammarTip>>(INITIAL_GRAMMAR_TIPS);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>(
    INITIAL_QUIZ_QUESTIONS
  );
  const [flashcards, setFlashcards] = useState<FlashcardItem[]>(INITIAL_FLASHCARDS);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load persisted state from Neon on mount
  useEffect(() => {
    let cancelled = false;
    fetchState().then((state) => {
      if (cancelled || !state) {
        setIsHydrated(true);
        return;
      }
      setUserProfile(state.profile);
      setScenarios(state.scenarios);
      setSentences(state.sentences);
      setQuizQuestions(state.quiz);
      setFlashcards(state.flashcards);
      setIsHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Debounced sync to Neon whenever app data changes
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!isHydrated) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveState({
        profile: userProfile,
        scenarios,
        sentences,
        quiz: quizQuestions,
        flashcards,
      });
    }, 500);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [userProfile, scenarios, sentences, quizQuestions, flashcards, isHydrated]);

  // Handle Sub-tab changes from TopAppBar
  const handleSubTabChange = (subTab: SubTabType) => {
    setActiveSubTab(subTab);
    if (subTab === 'lessons') {
      setActiveTab('learning_hub');
    } else if (subTab === 'flashcards') {
      setActiveTab('srs_review');
    } else if (subTab === 'progress') {
      setActiveTab('analytics');
    }
  };

  // Toggle Review Pool for a sentence
  const handleToggleReviewPool = (sentenceId: string) => {
    setSentences((prev) =>
      prev.map((s) => {
        if (s.id === sentenceId) {
          const inPool = !s.inReviewPool;
          return { ...s, inReviewPool: inPool };
        }
        return s;
      })
    );

    // Update toReview count in user profile
    setUserProfile((prev) => {
      const sentence = sentences.find((s) => s.id === sentenceId);
      const isNowInPool = sentence ? !sentence.inReviewPool : false;
      return {
        ...prev,
        toReviewSentences: Math.max(
          0,
          prev.toReviewSentences + (isNowInPool ? 1 : -1)
        ),
      };
    });
  };

  // Add new sentence via Admin
  const handleAddSentence = (
    newSentenceData: Omit<SentenceItem, 'id' | 'masteryCount'>
  ) => {
    const newId = `s-${Date.now()}`;
    const newSentence: SentenceItem = {
      ...newSentenceData,
      id: newId,
      masteryCount: 0,
    };
    setSentences((prev) => [newSentence, ...prev]);

    // Also add a corresponding quiz question
    const words = newSentence.english
      .replace(/[,.?!]/g, '')
      .split(' ')
      .filter(Boolean);
    const shuffled = [...words].sort(() => 0.5 - Math.random());

    const newQ: QuizQuestion = {
      id: `q-${Date.now()}`,
      scenarioId: newSentence.scenarioId,
      chinesePrompt: newSentence.chinese,
      correctEnglish: newSentence.english,
      tokens: shuffled,
      masteryLevel: '1/2',
      grammarNote: `Practicing: ${newSentence.highlightedText}`,
    };
    setQuizQuestions((prev) => [newQ, ...prev]);
  };

  // Delete sentence
  const handleDeleteSentence = (id: string) => {
    setSentences((prev) => prev.filter((s) => s.id !== id));
  };

  // Complete Quiz handler
  const handleCompleteQuiz = (score: number, total: number) => {
    setUserProfile((prev) => ({
      ...prev,
      masteredSentences: prev.masteredSentences + score,
      minutesStudiedToday: prev.minutesStudiedToday + 4,
      dailyGoalPercent: Math.min(
        100,
        Math.round(((prev.minutesStudiedToday + 4) / prev.dailyGoalMinutes) * 100)
      ),
    }));
  };

  // Complete SRS handler
  const handleCompleteSRS = (reviewedCount: number) => {
    setUserProfile((prev) => ({
      ...prev,
      toReviewSentences: Math.max(0, prev.toReviewSentences - reviewedCount),
      minutesStudiedToday: prev.minutesStudiedToday + 5,
      dailyGoalPercent: Math.min(
        100,
        Math.round(((prev.minutesStudiedToday + 5) / prev.dailyGoalMinutes) * 100)
      ),
    }));
  };

  // Reset to default
  const handleResetData = () => {
    localStorage.clear();
    setUserProfile(INITIAL_USER_PROFILE);
    setScenarios(INITIAL_SCENARIOS);
    setSentences(INITIAL_SENTENCES);
    setQuizQuestions(INITIAL_QUIZ_QUESTIONS);
    setFlashcards(INITIAL_FLASHCARDS);
    setActiveTab('dashboard');
    // Force immediate sync back to Neon defaults
    saveState({
      profile: INITIAL_USER_PROFILE,
      scenarios: INITIAL_SCENARIOS,
      sentences: INITIAL_SENTENCES,
      quiz: INITIAL_QUIZ_QUESTIONS,
      flashcards: INITIAL_FLASHCARDS,
    });
  };

  const handleLogin = (code: string, role: 'admin' | 'user' = 'user') => {
    localStorage.setItem('english-lab-login-code', code);
    localStorage.setItem('english-lab-login-role', role);
    setLoginCode(code);
    setLoginRole(role);
  };

  const handleLogout = () => {
    localStorage.removeItem('english-lab-login-code');
    localStorage.removeItem('english-lab-login-role');
    setLoginCode(null);
    setLoginRole('user');
    setActiveTab('dashboard');
  };

  if (!loginCode) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="bg-[#fff8f1] text-[#1e1b17] min-h-screen flex font-sans antialiased overflow-x-hidden">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab === 'settings') {
            setIsSettingsOpen(true);
          } else if (tab === 'support') {
            setIsSupportOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        userProfile={userProfile}
        onStartReview={() => setActiveTab('srs_review')}
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
        isAdmin={loginRole === 'admin'}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 bg-[#fff8f1] min-h-screen flex flex-col">
        {/* Top App Bar (Hidden during full-screen quiz testing or active SRS flip session) */}
        {activeTab !== 'testing_zone' && (
          <TopAppBar
            activeSubTab={activeSubTab}
            setActiveSubTab={handleSubTabChange}
            userProfile={userProfile}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
            onOpenDailyGoalModal={() => setIsDailyGoalOpen(true)}
          />
        )}

        {/* Dynamic View Switcher */}
        <div className="flex-1 flex flex-col">
          {activeTab === 'dashboard' && (
            <DashboardView
              userProfile={userProfile}
              scenarios={scenarios}
              onSelectScenario={(scenarioId) => {
                setSelectedScenarioId(scenarioId);
                setActiveTab('learning_hub');
              }}
              onStartTesting={() => setActiveTab('testing_zone')}
              onStartSRS={() => setActiveTab('srs_review')}
              onOpenDailyGoalModal={() => setIsDailyGoalOpen(true)}
            />
          )}

          {activeTab === 'learning_hub' && (
            <LearningHubView
              scenarios={scenarios}
              selectedScenarioId={selectedScenarioId}
              onSelectScenario={(id) => setSelectedScenarioId(id)}
              sentences={sentences}
              grammarTips={grammarTips}
              onToggleReviewPool={handleToggleReviewPool}
              onStartQuizForScenario={(id) => {
                setSelectedScenarioId(id);
                setActiveTab('testing_zone');
              }}
            />
          )}

          {activeTab === 'testing_zone' && (
            <TestingZoneView
              questions={quizQuestions}
              onExit={() => setActiveTab('dashboard')}
              onCompleteQuiz={handleCompleteQuiz}
            />
          )}

          {activeTab === 'srs_review' && (
            <SRSReviewView
              flashcards={flashcards}
              onFinishReview={handleCompleteSRS}
              onExit={() => setActiveTab('dashboard')}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView userProfile={userProfile} />
          )}

          {activeTab === 'admin' && loginRole === 'admin' && (
            <AdminView
              scenarios={scenarios}
              sentences={sentences}
              onAddSentence={handleAddSentence}
              onDeleteSentence={handleDeleteSentence}
            />
          )}
        </div>
      </main>

      {/* Global Modals */}
      <DailyGoalModal
        isOpen={isDailyGoalOpen}
        onClose={() => setIsDailyGoalOpen(false)}
        userProfile={userProfile}
        onUpdateGoalMinutes={(mins) => {
          setUserProfile((prev) => ({
            ...prev,
            dailyGoalMinutes: mins,
            dailyGoalPercent: Math.min(
              100,
              Math.round((prev.minutesStudiedToday / mins) * 100)
            ),
          }));
        }}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        userProfile={userProfile}
        onUpdateProfile={(updated) =>
          setUserProfile((prev) => ({ ...prev, ...updated }))
        }
        onResetData={handleResetData}
        onLogout={handleLogout}
      />

      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />
    </div>
  );
}
