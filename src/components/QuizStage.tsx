import { useEffect, useState, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Maximize2,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import type { Question } from '../data/questions';
import { playCorrectSound, playLevelCompleteSound, playWrongSound } from '../lib/audio';
import { computeStars, DAILY_GOAL } from '../lib/storage';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;
const OPTION_KEYCAP_COLORS = [
  'bg-[#E8F0FE] text-[#1967D2] border-[#4285F4]/35',
  'bg-[#FEF7E0] text-[#B06000] border-[#FBBC04]/50',
  'bg-[#FCE8E6] text-[#C5221F] border-[#EA4335]/35',
  'bg-[#E6F4EA] text-[#137333] border-[#34A853]/35',
] as const;

const CONFETTI_PIECES = [
  { left: '12%', color: 'bg-[#4285F4]', delay: '0ms' },
  { left: '24%', color: 'bg-[#EA4335]', delay: '90ms' },
  { left: '38%', color: 'bg-[#FBBC04]', delay: '40ms' },
  { left: '52%', color: 'bg-[#34A853]', delay: '130ms' },
  { left: '66%', color: 'bg-[#4285F4]', delay: '60ms' },
  { left: '78%', color: 'bg-[#FBBC04]', delay: '150ms' },
  { left: '88%', color: 'bg-[#EA4335]', delay: '30ms' },
];

export interface QuizSessionConfig {
  mode: 'level' | 'daily' | 'mistakes';
  levelId?: number;
  title: string;
  subtitle: string;
  questions: Question[];
}

interface QuizStageProps {
  session: QuizSessionConfig;
  muted: boolean;
  todayAnswered: number;
  streakDays: number;
  hasNextLevel: boolean;
  onToggleMute: () => void;
  onQuestionAnswered: (questionId: number, isCorrect: boolean, comboAfter: number, xpEarned: number) => boolean;
  onSessionComplete: (correctCount: number, total: number) => void;
  onExit: () => void;
  onRestart: () => void;
  onNextLevel: () => void;
}

export function QuizStage({
  session,
  muted,
  todayAnswered,
  streakDays,
  hasNextLevel,
  onToggleMute,
  onQuestionAnswered,
  onSessionComplete,
  onExit,
  onRestart,
  onNextLevel,
}: QuizStageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [lastXpGain, setLastXpGain] = useState(0);
  const [goalReachedBanner, setGoalReachedBanner] = useState(false);
  const [finished, setFinished] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [shakeWrong, setShakeWrong] = useState(false);

  const questions = session.questions;
  const total = questions.length;
  const question = questions[currentIndex];
  const isAnswered = selectedIndex !== null;

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      if (finished || selectedIndex !== null || !question) return;

      const isCorrect = optionIdx === question.correctIndex;
      const nextCombo = isCorrect ? combo + 1 : 0;
      const multiplier = isCorrect ? Math.min(3, 1 + Math.floor(combo / 3)) : 1;
      const xpGain = isCorrect ? 10 * multiplier : 2;

      setSelectedIndex(optionIdx);
      setCombo(nextCombo);
      setMaxCombo((prev) => Math.max(prev, nextCombo));
      setSessionXp((prev) => prev + xpGain);
      setLastXpGain(xpGain);

      if (isCorrect) {
        setCorrectCount((prev) => prev + 1);
        playCorrectSound(nextCombo, muted);
      } else {
        setShakeWrong(true);
        playWrongSound(muted);
      }

      const goalJustMet = onQuestionAnswered(question.id, isCorrect, nextCombo, xpGain);
      if (goalJustMet) {
        setGoalReachedBanner(true);
      }
    },
    [combo, finished, muted, onQuestionAnswered, question, selectedIndex]
  );

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    setShakeWrong(false);
    setZoomedImage(null);
    if (currentIndex + 1 >= total) {
      const stars = computeStars(correctCount, total);
      playLevelCompleteSound(stars, muted);
      onSessionComplete(correctCount, total);
      setFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      setLastXpGain(0);
    }
  }, [correctCount, currentIndex, muted, onSessionComplete, selectedIndex, total]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (zoomedImage) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setZoomedImage(null);
        }
        return;
      }
      if (finished) return;

      const key = e.key.toLowerCase();
      if (selectedIndex === null) {
        if (key === '1' || key === 'a') handleSelectOption(0);
        else if (key === '2' || key === 'b') handleSelectOption(1);
        else if (key === '3' || key === 'c') handleSelectOption(2);
        else if (key === '4' || key === 'd') handleSelectOption(3);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, handleNext, handleSelectOption, selectedIndex, zoomedImage]);

  if (!question && !finished) {
    return null;
  }

  if (finished) {
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const stars = computeStars(correctCount, total);

    return (
      <div className="mx-auto max-w-xl py-4 sm:py-8">
        <div className="relative overflow-hidden animate-spring rounded-3xl border-2 border-slate-200 border-b-[6px] bg-white p-6 sm:p-9 shadow-sm text-center space-y-6">
          {/* Google 4-color top bar */}
          <div className="absolute inset-x-0 top-0 grid h-2 grid-cols-4">
            <div className="bg-[#4285F4]" />
            <div className="bg-[#EA4335]" />
            <div className="bg-[#FBBC04]" />
            <div className="bg-[#34A853]" />
          </div>

          {/* Confetti burst when stars >= 1 */}
          {stars >= 1 && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-3 h-16 overflow-hidden">
              {CONFETTI_PIECES.map((p, idx) => (
                <span
                  key={idx}
                  className={`animate-confetti absolute top-0 h-2.5 w-2.5 rounded-sm ${p.color}`}
                  style={{ left: p.left, animationDelay: p.delay }}
                />
              ))}
            </div>
          )}

          <div className="flex justify-center gap-3 pt-2" aria-label={`Inyenyeri ${stars} kuri 3`}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`h-11 w-11 sm:h-12 sm:w-12 transition-transform ${
                  n <= stars
                    ? 'animate-spring fill-[#FBBC04] text-[#E37400] drop-shadow-xs'
                    : 'fill-slate-100 text-slate-300'
                }`}
              />
            ))}
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#1967D2]">
              {session.title}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {stars === 3
                ? 'Watsinze bihebuje!'
                : stars === 2
                ? 'Wakoze neza cyane!'
                : stars === 1
                ? 'Wagerageje neza!'
                : 'Komeza witoze!'}
            </h1>
            <p className="text-sm text-slate-600">{session.subtitle}</p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 rounded-2xl bg-[#F4F7FE] p-4">
            <div>
              <div className="text-xs font-bold text-slate-500">Amanota</div>
              <div className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                {correctCount}/{total}
              </div>
              <div className="text-xs font-mono font-bold text-[#1967D2] tabular-nums">
                {accuracy}%
              </div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">XP Wabonye</div>
              <div className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#137333] tabular-nums">
                +{sessionXp}
              </div>
              <div className="text-xs text-slate-500">Amanota</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">Urukurikirane</div>
              <div className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#E37400] tabular-nums">
                ×{maxCombo}
              </div>
              <div className="text-xs text-slate-500">Ibisubizo neza</div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            {session.mode === 'level' && hasNextLevel && (
              <button
                type="button"
                onClick={onNextLevel}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#34A853] border-b-4 border-[#137333] px-6 py-3 text-base font-extrabold text-white hover:bg-[#1E8E3E] active:translate-y-0.5 active:border-b-2 cursor-pointer transition-all"
              >
                <span>Komeza icyiciro gikurikira</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onRestart}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 border-b-4 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-700 hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 cursor-pointer transition-all"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Subiramo</span>
              </button>

              <button
                type="button"
                onClick={onExit}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#4285F4] border-b-4 border-[#1967D2] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#3367D6] active:translate-y-0.5 active:border-b-2 cursor-pointer transition-all"
              >
                <span>Subira ku bice</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((currentIndex + (isAnswered ? 1 : 0)) / total) * 100);
  const hasImageOptions = Boolean(question.optionImages && question.optionImages.length === 4);

  return (
    <div className="mx-auto max-w-3xl space-y-4 pb-6">
      {/* Compact In-Game Progress & Combo HUD */}
      <div className="flex items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onExit}
          aria-label="Vamo mu mukino"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-slate-200 border-b-4 bg-white px-3.5 py-2 text-sm font-extrabold text-slate-700 hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 whitespace-nowrap shrink-0 cursor-pointer transition-all"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Vamo</span>
        </button>

        <div className="flex-1 max-w-md space-y-1">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-600">
            <span className="truncate">{session.title}</span>
            <span className="font-mono tabular-nums text-[#1967D2] shrink-0 ml-2">
              {currentIndex + 1}/{total}
            </span>
          </div>
          <div className="h-3.5 w-full overflow-hidden rounded-full bg-white border border-slate-200 p-0.5">
            <div
              className="h-full rounded-full bg-[#34A853] transition-all duration-300"
              style={{ width: `${Math.max(4, progressPct)}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {combo >= 2 && (
            <div
              title="Ibisubizo bikurikirana neza"
              className="animate-spring inline-flex min-h-[44px] items-center gap-1 rounded-2xl bg-[#FEF7E0] border-2 border-[#FBBC04] px-3 py-1.5 text-sm font-extrabold text-[#B06000] font-mono tabular-nums"
            >
              <Zap className="h-4 w-4 fill-[#FBBC04] text-[#E37400]" />
              <span>×{combo}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Fungura ijwi' : 'Funga ijwi'}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-2xl border-2 border-slate-200 border-b-4 bg-white text-slate-700 hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 cursor-pointer transition-all"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Daily Goal Celebration Banner */}
      {goalReachedBanner && (
        <div className="animate-spring flex items-center justify-between gap-3 rounded-2xl border-2 border-[#FBBC04] bg-[#FEF7E0] px-4 py-3 text-sm font-extrabold text-[#7A4100]">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 fill-[#FBBC04] text-[#E37400] shrink-0" />
            <span>
              Intego y&apos;uyu munsi ({DAILY_GOAL}/{DAILY_GOAL}) yagezweho! Iminsi: {streakDays}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setGoalReachedBanner(false)}
            aria-label="Funga ubutumwa"
            className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-xl text-[#B06000] hover:bg-[#FBBC04]/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Main Game Question Card */}
      <div
        key={question.id}
        className={`animate-pop overflow-hidden rounded-3xl border-2 border-slate-200 border-b-[6px] bg-white shadow-sm ${
          shakeWrong ? 'animate-shake' : ''
        }`}
      >
        <div className="grid h-1.5 grid-cols-4">
          <div className="bg-[#4285F4]" />
          <div className="bg-[#EA4335]" />
          <div className="bg-[#FBBC04]" />
          <div className="bg-[#34A853]" />
        </div>

        <div className="p-4 sm:p-7 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span className="font-mono tabular-nums">Ikibazo #{question.pdfNum}</span>
              <span className="font-mono tabular-nums text-[#1967D2]">
                Uyu munsi {Math.min(todayAnswered, DAILY_GOAL)}/{DAILY_GOAL} · +{sessionXp} XP
              </span>
            </div>

            <h2 className="font-display text-lg sm:text-2xl font-bold leading-snug text-slate-900">
              {question.prompt}
            </h2>
          </div>

          {/* Visual Road Sign or Driving Scenario Photo */}
          {question.image && (
            <div className="relative flex items-center justify-center rounded-2xl border-2 border-slate-200 bg-[#F8FAFF] p-3 sm:p-5">
              <img
                src={question.image}
                alt="Ishusho y'ikibazo"
                className="max-h-52 sm:max-h-68 w-auto rounded-xl bg-white object-contain p-1.5 shadow-2xs"
              />
              <button
                type="button"
                onClick={() => setZoomedImage(question.image ?? null)}
                aria-label="Kwagura ishusho"
                className="absolute right-2.5 bottom-2.5 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border-2 border-slate-200 border-b-3 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-700 shadow-xs hover:bg-slate-50 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Reba neza</span>
              </button>
            </div>
          )}

          {/* Answer Tiles: 2x2 Visual Sign Grid OR 4 Tactile 3D Buttons */}
          {hasImageOptions && question.optionImages ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {question.optionImages.map((imgSrc, idx) => {
                const isSelected = selectedIndex === idx;
                const isCorrect = question.correctIndex === idx;

                let cardClasses =
                  'border-slate-200 border-b-[5px] bg-white hover:border-[#4285F4] hover:border-b-[#1967D2] active:translate-y-0.5 active:border-b-2';
                let labelClasses: string = OPTION_KEYCAP_COLORS[idx];

                if (isAnswered) {
                  if (isCorrect) {
                    cardClasses =
                      'border-[#34A853] border-b-[5px] border-b-[#137333] bg-[#E6F4EA] ring-2 ring-[#34A853]/25';
                    labelClasses = 'border-[#137333] bg-[#34A853] text-white';
                  } else if (isSelected) {
                    cardClasses =
                      'border-[#EA4335] border-b-[5px] border-b-[#B31412] bg-[#FCE8E6] ring-2 ring-[#EA4335]/25';
                    labelClasses = 'border-[#B31412] bg-[#EA4335] text-white';
                  } else {
                    cardClasses = 'border-slate-200 border-b-4 bg-white opacity-50';
                  }
                }

                return (
                  <button
                    key={imgSrc + idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`relative flex flex-col items-center justify-center rounded-2xl border-2 p-4 min-h-[136px] sm:min-h-[164px] transition-all cursor-pointer disabled:cursor-default ${cardClasses}`}
                  >
                    <span
                      className={`absolute left-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-xl border font-mono text-xs font-extrabold ${labelClasses}`}
                    >
                      {OPTION_LABELS[idx]}
                    </span>
                    <img
                      src={imgSrc}
                      alt={`Igisubizo ${OPTION_LABELS[idx]}`}
                      className="max-h-24 sm:max-h-32 w-auto object-contain"
                    />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2.5">
              {question.options.map((optText, idx) => {
                const isSelected = selectedIndex === idx;
                const isCorrect = question.correctIndex === idx;

                let rowClasses =
                  'border-slate-200 border-b-4 bg-white text-slate-800 hover:border-[#4285F4] hover:border-b-[#1967D2] active:translate-y-0.5 active:border-b-2';
                let keyClasses: string = OPTION_KEYCAP_COLORS[idx];

                if (isAnswered) {
                  if (isCorrect) {
                    rowClasses =
                      'border-[#34A853] border-b-4 border-b-[#137333] bg-[#E6F4EA] text-[#0D5322]';
                    keyClasses = 'border-[#137333] bg-[#34A853] text-white';
                  } else if (isSelected) {
                    rowClasses =
                      'border-[#EA4335] border-b-4 border-b-[#B31412] bg-[#FCE8E6] text-[#8C1D18]';
                    keyClasses = 'border-[#B31412] bg-[#EA4335] text-white';
                  } else {
                    rowClasses = 'border-slate-200 border-b-2 bg-white text-slate-400 opacity-60';
                    keyClasses = 'border-slate-200 bg-slate-100 text-slate-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex min-h-[54px] w-full items-center gap-3.5 rounded-2xl border-2 px-3.5 py-3 text-left transition-all cursor-pointer disabled:cursor-default ${rowClasses}`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl border font-mono text-xs font-extrabold shrink-0 ${keyClasses}`}
                    >
                      {OPTION_LABELS[idx]}
                    </span>
                    <span className="flex-1 text-sm sm:text-base font-bold leading-snug">
                      {optText}
                    </span>
                    {isAnswered && isCorrect && (
                      <CheckCircle2 className="h-5 w-5 text-[#34A853] shrink-0" />
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <XCircle className="h-5 w-5 text-[#EA4335] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Thumb-Friendly Instant Feedback & Next Button */}
          <div className="pt-1">
            {!isAnswered ? (
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 px-1">
                <span>Kanda igisubizo cy&apos;ukuri</span>
                <span className="hidden sm:inline font-mono">A–D / 1–4</span>
              </div>
            ) : (
              <div
                className={`animate-spring flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border-2 p-3.5 sm:px-4 ${
                  selectedIndex === question.correctIndex
                    ? 'border-[#34A853] bg-[#E6F4EA] text-[#0D5322]'
                    : 'border-[#EA4335] bg-[#FCE8E6] text-[#8C1D18]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {selectedIndex === question.correctIndex ? (
                    <>
                      <CheckCircle2 className="h-6 w-6 text-[#34A853] shrink-0" />
                      <div className="flex items-center gap-2">
                        <span className="font-display text-base font-bold">Byagenze neza!</span>
                        <span className="animate-xp rounded-lg bg-[#34A853] px-2 py-0.5 font-mono text-xs font-extrabold text-white tabular-nums">
                          +{lastXpGain} XP
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-6 w-6 text-[#EA4335] shrink-0" />
                      <div className="text-sm sm:text-base font-extrabold">
                        Igisubizo nyacyo ni{' '}
                        <span className="font-mono underline">
                          {OPTION_LABELS[question.correctIndex]}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className={`flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl px-6 py-2.5 text-sm sm:text-base font-extrabold text-white whitespace-nowrap shrink-0 cursor-pointer transition-all active:translate-y-0.5 active:border-b-2 ${
                    selectedIndex === question.correctIndex
                      ? 'bg-[#34A853] border-b-4 border-[#137333] hover:bg-[#1E8E3E]'
                      : 'bg-[#4285F4] border-b-4 border-[#1967D2] hover:bg-[#3367D6]'
                  }`}
                >
                  <span>
                    {currentIndex + 1 >= total ? 'Reba ibyavuyemo' : 'Ikibazo gikurikira'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Zoom Modal */}
      {zoomedImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl rounded-3xl bg-white p-3 shadow-xl"
          >
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              aria-label="Funga ishusho"
              className="absolute -right-2 -top-2 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-slate-900 text-white shadow-md hover:bg-slate-800 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomedImage}
              alt="Ishusho yaguwe"
              className="max-h-[82vh] w-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
