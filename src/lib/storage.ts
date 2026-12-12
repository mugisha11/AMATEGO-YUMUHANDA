import { LEVELS, QUESTIONS } from '../data/questions';

export const DAILY_GOAL = 15;
const STORAGE_KEY = 'amategeko_umuhanda_progress_v1';

export interface LevelProgress {
  bestScore: number;
  total: number;
  stars: 0 | 1 | 2 | 3;
  attempts: number;
}

export interface PlayerProgress {
  xp: number;
  streakDays: number;
  lastGoalDate: string | null;
  todayDate: string;
  todayAnswered: number;
  dailyChallengeCompletedDate: string | null;
  masteredIds: number[];
  wrongIds: number[];
  levelStats: Record<number, LevelProgress>;
  bestCombo: number;
  muted: boolean;
}

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d);
}

function createInitialProgress(): PlayerProgress {
  return {
    xp: 0,
    streakDays: 0,
    lastGoalDate: null,
    todayDate: getLocalDateKey(),
    todayAnswered: 0,
    dailyChallengeCompletedDate: null,
    masteredIds: [],
    wrongIds: [],
    levelStats: {},
    bestCombo: 0,
    muted: false,
  };
}

export function loadProgress(): PlayerProgress {
  const today = getLocalDateKey();
  const yesterday = getYesterdayKey();
  const base = createInitialProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const merged: PlayerProgress = {
      ...base,
      ...parsed,
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
      levelStats: parsed.levelStats && typeof parsed.levelStats === 'object' ? parsed.levelStats : {},
    };

    // Reset daily counter if calendar day changed
    if (merged.todayDate !== today) {
      merged.todayDate = today;
      merged.todayAnswered = 0;
    }

    // Break streak only if last completed goal date was neither today nor yesterday
    if (merged.lastGoalDate && merged.lastGoalDate !== today && merged.lastGoalDate !== yesterday) {
      merged.streakDays = 0;
    }

    return merged;
  } catch {
    return base;
  }
}

export function saveProgress(progress: PlayerProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function computeStars(correct: number, total: number): 0 | 1 | 2 | 3 {
  if (total === 0) return 0;
  const pct = (correct / total) * 100;
  if (pct >= 95) return 3;
  if (pct >= 80) return 2;
  if (pct >= 60) return 1;
  return 0;
}

export function recordQuestionOutcome(
  prev: PlayerProgress,
  questionId: number,
  isCorrect: boolean,
  comboAfter: number,
  xpEarned: number
): { next: PlayerProgress; goalJustCompleted: boolean } {
  const today = getLocalDateKey();
  const yesterday = getYesterdayKey();

  const todayAnswered = (prev.todayDate === today ? prev.todayAnswered : 0) + 1;
  const wasGoalMetToday = prev.lastGoalDate === today;
  let streakDays = prev.streakDays;
  let lastGoalDate = prev.lastGoalDate;
  let goalJustCompleted = false;

  if (!wasGoalMetToday && todayAnswered >= DAILY_GOAL) {
    streakDays = prev.lastGoalDate === yesterday ? prev.streakDays + 1 : 1;
    lastGoalDate = today;
    goalJustCompleted = true;
  }

  const masteredSet = new Set(prev.masteredIds);
  const wrongSet = new Set(prev.wrongIds);

  if (isCorrect) {
    masteredSet.add(questionId);
    wrongSet.delete(questionId);
  } else {
    wrongSet.add(questionId);
  }

  return {
    goalJustCompleted,
    next: {
      ...prev,
      xp: prev.xp + xpEarned,
      todayDate: today,
      todayAnswered,
      streakDays,
      lastGoalDate,
      masteredIds: Array.from(masteredSet),
      wrongIds: Array.from(wrongSet),
      bestCombo: Math.max(prev.bestCombo, comboAfter),
    },
  };
}

export function recordLevelResult(
  prev: PlayerProgress,
  levelId: number,
  correctCount: number,
  total: number
): PlayerProgress {
  const stars = computeStars(correctCount, total);
  const existing = prev.levelStats[levelId];
  const updated: LevelProgress = {
    bestScore: existing ? Math.max(existing.bestScore, correctCount) : correctCount,
    total,
    stars: existing ? (Math.max(existing.stars, stars) as 0 | 1 | 2 | 3) : stars,
    attempts: (existing?.attempts ?? 0) + 1,
  };
  return {
    ...prev,
    levelStats: {
      ...prev.levelStats,
      [levelId]: updated,
    },
  };
}

export function getNextRecommendedLevelId(progress: PlayerProgress): number {
  for (const lvl of LEVELS) {
    const stat = progress.levelStats[lvl.id];
    if (!stat || stat.stars === 0) {
      return lvl.id;
    }
  }
  // If all levels have at least 1 star, suggest first one under 3 stars
  for (const lvl of LEVELS) {
    const stat = progress.levelStats[lvl.id];
    if (!stat || stat.stars < 3) {
      return lvl.id;
    }
  }
  return 1;
}

/**
 * Deterministic daily 15-question challenge seeded by local YYYY-MM-DD date,
 * blending visual sign/scenario questions with core road rules.
 */
export function getDailyChallengeQuestionIds(dateKey = getLocalDateKey()): number[] {
  let seed = 0;
  for (let i = 0; i < dateKey.length; i++) {
    seed = (seed * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const visualIds = QUESTIONS.filter((q) => Boolean(q.image || q.optionImages)).map((q) => q.id);
  const textIds = QUESTIONS.filter((q) => !q.image && !q.optionImages).map((q) => q.id);

  const shuffle = (arr: number[]) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // 8 visual signs/scenarios + 7 traffic rules = 15 questions
  const pickedVisual = shuffle(visualIds).slice(0, 8);
  const pickedText = shuffle(textIds).slice(0, 7);
  return shuffle([...pickedVisual, ...pickedText]);
}
