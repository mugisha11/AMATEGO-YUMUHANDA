/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { CalendarCheck2, Flame, Layers, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { CHAPTERS, LEVELS, QUESTIONS_BY_ID } from './data/questions';
import { LevelMap } from './components/LevelMap';
import { DailyChallengeView, MistakesView } from './components/MistakesReview';
import { QuizStage, type QuizSessionConfig } from './components/QuizStage';
import {
  getDailyChallengeQuestionIds,
  getLocalDateKey,
  loadProgress,
  recordLevelResult,
  recordQuestionOutcome,
  saveProgress,
  type PlayerProgress,
} from './lib/storage';

type AppTab = 'levels' | 'daily' | 'mistakes';

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<AppTab>('levels');
  const [selectedChapterId, setSelectedChapterId] = useState<number | null>(null);
  const [session, setSession] = useState<QuizSessionConfig | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

  const updateProgress = useCallback((updater: (prev: PlayerProgress) => PlayerProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveProgress(next);
      return next;
    });
  }, []);

  const startLevel = useCallback((levelId: number) => {
    const level = LEVELS.find((l) => l.id === levelId);
    if (!level) return;
    const chapter = CHAPTERS.find((c) => c.id === level.chapterId);
    const questions = level.questionIds
      .map((id) => QUESTIONS_BY_ID[id])
      .filter((q): q is NonNullable<typeof q> => Boolean(q));

    setSession({
      mode: 'level',
      levelId: level.id,
      title: `Icyiciro cya ${level.id} · ${level.title}`,
      subtitle: chapter ? `Igice cya ${chapter.id}: ${chapter.title}` : '',
      questions,
    });
    setSessionKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startDailyChallenge = useCallback(() => {
    const ids = getDailyChallengeQuestionIds();
    const questions = ids
      .map((id) => QUESTIONS_BY_ID[id])
      .filter((q): q is NonNullable<typeof q> => Boolean(q));

    setSession({
      mode: 'daily',
      title: "Imyitozo y'Umunsi",
      subtitle: `Ibibazo ${questions.length} byatoranyijwe uyu munsi`,
      questions,
    });
    setSessionKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startMistakesDrill = useCallback(() => {
    const questions = progress.wrongIds
      .map((id) => QUESTIONS_BY_ID[id])
      .filter((q): q is NonNullable<typeof q> => Boolean(q));
    if (questions.length === 0) return;

    setSession({
      mode: 'mistakes',
      title: 'Isubiramo ry’ibyo wibeshye',
      subtitle: `Ibibazo ${questions.length} byo kunoza`,
      questions,
    });
    setSessionKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [progress.wrongIds]);

  const handleQuestionAnswered = useCallback(
    (questionId: number, isCorrect: boolean, comboAfter: number, xpEarned: number) => {
      let goalJustMet = false;
      updateProgress((prev) => {
        const res = recordQuestionOutcome(prev, questionId, isCorrect, comboAfter, xpEarned);
        goalJustMet = res.goalJustCompleted;
        return res.next;
      });
      return goalJustMet;
    },
    [updateProgress]
  );

  const handleSessionComplete = useCallback(
    (correctCount: number, total: number) => {
      if (!session) return;
      updateProgress((prev) => {
        if (session.mode === 'level' && session.levelId !== undefined) {
          return recordLevelResult(prev, session.levelId, correctCount, total);
        }
        if (session.mode === 'daily') {
          return {
            ...prev,
            dailyChallengeCompletedDate: getLocalDateKey(),
          };
        }
        return prev;
      });
    },
    [session, updateProgress]
  );

  const handleToggleMute = useCallback(() => {
    updateProgress((prev) => ({ ...prev, muted: !prev.muted }));
  }, [updateProgress]);

  const handleSelectTab = useCallback((tab: AppTab) => {
    setSession(null);
    if (tab === 'levels') {
      setSelectedChapterId(null);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const hasNextLevel = Boolean(
    session?.mode === 'level' &&
      session.levelId !== undefined &&
      LEVELS.some((l) => l.id === (session.levelId ?? 0) + 1)
  );

  const wrongCount = progress.wrongIds.length;

  return (
    <div className="min-h-screen bg-[#F4F7FE] text-slate-900 flex flex-col">
      <main className={`mx-auto w-full max-w-5xl flex-1 px-4 pt-4 sm:px-6 sm:pt-6 ${session ? 'pb-8' : 'pb-24 md:pb-10'}`}>
        {/* In-Canvas Game Status Strip (No sticky top website header) */}
        {!session && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleSelectTab('levels')}
              className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none"
            >
              <span
                aria-hidden="true"
                className="grid h-10 w-10 grid-cols-2 gap-0.5 overflow-hidden rounded-xl bg-white p-1.5 border-2 border-slate-200 border-b-4 shadow-2xs shrink-0"
              >
                <span className="rounded-xs bg-[#4285F4]" />
                <span className="rounded-xs bg-[#EA4335]" />
                <span className="rounded-xs bg-[#FBBC04]" />
                <span className="rounded-xs bg-[#34A853]" />
              </span>
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap">
                Amategeko y&apos;Umuhanda
              </span>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <div
                title="Iminsi ikurikirana"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl border-2 border-[#FBBC04]/60 bg-[#FEF7E0] px-3 py-1.5 text-sm font-extrabold text-[#B06000]"
              >
                <Flame className="h-4 w-4 fill-[#FBBC04] text-[#E37400]" />
                <span className="font-mono tabular-nums">{progress.streakDays}</span>
              </div>

              <div
                title="Amanota ya XP"
                className="inline-flex min-h-[40px] items-center rounded-2xl border-2 border-[#4285F4]/35 bg-[#E8F0FE] px-3 py-1.5 font-mono text-sm font-extrabold text-[#1967D2] tabular-nums"
              >
                {progress.xp} XP
              </div>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={progress.muted ? 'Fungura ijwi' : 'Funga ijwi'}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-2xl border-2 border-slate-200 border-b-4 bg-white text-slate-700 hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 cursor-pointer transition-all"
              >
                {progress.muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
          </div>
        )}

        {/* Desktop In-Canvas Mode Switcher (Hidden on Mobile, replaced by bottom thumb bar) */}
        {!session && (
          <div className="mb-6 hidden md:inline-flex items-center gap-1.5 rounded-2xl border-2 border-slate-200 bg-white p-1.5 shadow-2xs">
            <button
              type="button"
              onClick={() => handleSelectTab('levels')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold whitespace-nowrap cursor-pointer transition-all ${
                activeTab === 'levels'
                  ? 'bg-[#4285F4] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>Ibice &amp; Ibyiciro</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectTab('daily')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold whitespace-nowrap cursor-pointer transition-all ${
                activeTab === 'daily'
                  ? 'bg-[#34A853] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <CalendarCheck2 className="h-4 w-4" />
              <span>Imyitozo y&apos;Umunsi</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectTab('mistakes')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold whitespace-nowrap cursor-pointer transition-all ${
                activeTab === 'mistakes'
                  ? 'bg-[#EA4335] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ibyo wibeshye</span>
              {wrongCount > 0 && (
                <span
                  className={`rounded-lg px-1.5 py-0.5 font-mono text-xs tabular-nums ${
                    activeTab === 'mistakes'
                      ? 'bg-white/25 text-white'
                      : 'bg-[#FCE8E6] text-[#C5221F]'
                  }`}
                >
                  {wrongCount}
                </span>
              )}
            </button>
          </div>
        )}

        {/* Active View */}
        {session ? (
          <QuizStage
            key={sessionKey}
            session={session}
            muted={progress.muted}
            todayAnswered={progress.todayAnswered}
            streakDays={progress.streakDays}
            hasNextLevel={hasNextLevel}
            onToggleMute={handleToggleMute}
            onQuestionAnswered={handleQuestionAnswered}
            onSessionComplete={handleSessionComplete}
            onExit={() => setSession(null)}
            onRestart={() => setSessionKey((k) => k + 1)}
            onNextLevel={() => {
              if (session.levelId !== undefined) {
                startLevel(session.levelId + 1);
              }
            }}
          />
        ) : activeTab === 'levels' ? (
          <LevelMap
            progress={progress}
            selectedChapterId={selectedChapterId}
            onSelectChapter={setSelectedChapterId}
            onStartLevel={startLevel}
            onStartDaily={startDailyChallenge}
          />
        ) : activeTab === 'daily' ? (
          <DailyChallengeView progress={progress} onStartDaily={startDailyChallenge} />
        ) : (
          <MistakesView wrongIds={progress.wrongIds} onStartMistakes={startMistakesDrill} />
        )}
      </main>

      {/* Mobile-First Thumb Bottom Navigation Bar (only on hub screens, hidden during quiz) */}
      {!session && (
        <nav
          aria-label="Ibice by'umukino"
          className="fixed inset-x-0 bottom-0 z-40 grid h-[62px] grid-cols-3 border-t-2 border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
        >
          <button
            type="button"
            onClick={() => handleSelectTab('levels')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-extrabold cursor-pointer transition-colors ${
              activeTab === 'levels' ? 'text-[#1967D2]' : 'text-slate-500'
            }`}
          >
            <Layers className="h-5 w-5" />
            <span>Ibice</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTab('daily')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-extrabold cursor-pointer transition-colors ${
              activeTab === 'daily' ? 'text-[#137333]' : 'text-slate-500'
            }`}
          >
            <CalendarCheck2 className="h-5 w-5" />
            <span>Umunsi</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTab('mistakes')}
            className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-extrabold cursor-pointer transition-colors ${
              activeTab === 'mistakes' ? 'text-[#C5221F]' : 'text-slate-500'
            }`}
          >
            <div className="relative">
              <RotateCcw className="h-5 w-5" />
              {wrongCount > 0 && (
                <span className="absolute -right-3 -top-1 rounded-md bg-[#EA4335] px-1 font-mono text-[10px] font-bold text-white tabular-nums">
                  {wrongCount}
                </span>
              )}
            </div>
            <span>Ibyo wibeshye</span>
          </button>
        </nav>
      )}
    </div>
  );
}
