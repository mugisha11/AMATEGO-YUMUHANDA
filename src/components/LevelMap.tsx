import { ArrowLeft, ArrowRight, CalendarCheck2, Flame, Play, Star, Trophy } from 'lucide-react';
import { CHAPTERS, LEVELS, QUESTIONS, QUESTIONS_BY_ID } from '../data/questions';
import { CHAPTER_THEMES, DAILY_TROPHY_IMAGE } from '../data/chapterThemes';
import { DAILY_GOAL, getLocalDateKey, getNextRecommendedLevelId, type PlayerProgress } from '../lib/storage';

interface LevelMapProps {
  progress: PlayerProgress;
  selectedChapterId: number | null;
  onSelectChapter: (chapterId: number | null) => void;
  onStartLevel: (levelId: number) => void;
  onStartDaily: () => void;
}

export function LevelMap({
  progress,
  selectedChapterId,
  onSelectChapter,
  onStartLevel,
  onStartDaily,
}: LevelMapProps) {
  const recommendedId = getNextRecommendedLevelId(progress);
  const todayKey = getLocalDateKey();
  const dailyDone = progress.dailyChallengeCompletedDate === todayKey;
  const dailyRatio = Math.min(100, Math.round((progress.todayAnswered / DAILY_GOAL) * 100));
  const goalComplete = progress.todayAnswered >= DAILY_GOAL;

  const totalStars = Object.values(progress.levelStats).reduce((acc, s) => acc + s.stars, 0);
  const maxStars = LEVELS.length * 3;
  const masteredCount = progress.masteredIds.length;
  const totalQuestions = QUESTIONS.length;

  // Chapter Detail Screen (5 tactile level cards inside selected Igice)
  if (selectedChapterId !== null) {
    const chapter = CHAPTERS.find((c) => c.id === selectedChapterId);
    const theme = CHAPTER_THEMES[selectedChapterId] ?? CHAPTER_THEMES[1];
    const chapterLevels = LEVELS.filter((l) => l.chapterId === selectedChapterId);
    const chapterStars = chapterLevels.reduce(
      (sum, l) => sum + (progress.levelStats[l.id]?.stars ?? 0),
      0
    );

    if (chapter) {
      return (
        <div className="animate-pop space-y-5">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectChapter(null)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border-2 border-slate-200 border-b-4 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 whitespace-nowrap cursor-pointer transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Subira ku bice</span>
            </button>

            <div className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-bold ${theme.softBadgeBg} ${theme.softBadgeText} tabular-nums`}>
              <Star className="h-4 w-4 fill-current" />
              <span>{chapterStars} / {chapterLevels.length * 3}</span>
            </div>
          </div>

          {/* Chapter Visual Hero Banner */}
          <div className={`overflow-hidden rounded-3xl border-2 ${theme.cardBorder} bg-white shadow-sm`}>
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="relative h-44 sm:h-52 md:col-span-5 md:h-auto overflow-hidden bg-slate-100">
                <img
                  src={theme.image}
                  alt={chapter.title}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-center gap-3 p-5 sm:p-7 md:col-span-7">
                <div className={`text-xs font-extrabold uppercase tracking-wider ${theme.accentText}`}>
                  Igice cya {chapter.id} · Ibyiciro {chapterLevels.length}
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {chapter.title}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {chapter.subtitle}
                </p>
                <div className="pt-1">
                  <div className={`h-3 w-full overflow-hidden rounded-full ${theme.barTrack}`}>
                    <div
                      className={`h-full rounded-full ${theme.barFill} transition-all duration-300`}
                      style={{ width: `${Math.round((chapterStars / (chapterLevels.length * 3)) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Tactile Game Level Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {chapterLevels.map((lvl) => {
              const stat = progress.levelStats[lvl.id];
              const stars = stat?.stars ?? 0;
              const isRecommended = lvl.id === recommendedId;
              const sampleSign = lvl.questionIds
                .map((id) => QUESTIONS_BY_ID[id]?.image || QUESTIONS_BY_ID[id]?.optionImages?.[0])
                .find((src): src is string => Boolean(src));
              const visualCount = lvl.questionIds.filter((qid) => {
                const q = QUESTIONS_BY_ID[qid];
                return Boolean(q?.image || q?.optionImages);
              }).length;

              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => onStartLevel(lvl.id)}
                  className={`group flex flex-col justify-between rounded-3xl border-2 border-b-[5px] bg-white p-5 text-left transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 ${
                    isRecommended
                      ? 'border-[#34A853] border-b-[#137333] ring-2 ring-[#34A853]/20'
                      : `${theme.cardBorder}`
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5 min-w-0">
                      <span className={`font-mono text-xs font-bold uppercase tracking-wide ${theme.accentText} tabular-nums`}>
                        Icyiciro cya {lvl.id}
                      </span>
                      <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                        {lvl.title}
                      </h2>
                    </div>

                    {sampleSign ? (
                      <img
                        src={sampleSign}
                        alt=""
                        className="h-12 w-12 rounded-xl border border-slate-200 bg-slate-50 object-contain p-1 shrink-0"
                      />
                    ) : (
                      <div className={`flex h-11 w-11 items-center justify-center rounded-2xl font-display text-lg font-bold shrink-0 ${theme.softBadgeBg} ${theme.softBadgeText}`}>
                        {lvl.id}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label={`Inyenyeri ${stars} kuri 3`}>
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className={`h-5 w-5 ${
                            n <= stars
                              ? 'fill-[#FBBC04] text-[#E37400]'
                              : 'fill-slate-100 text-slate-300'
                          }`}
                        />
                      ))}
                    </div>

                    <span className="text-xs font-bold text-slate-500 tabular-nums">
                      {stat ? `${stat.bestScore}/${stat.total}` : `Ibibazo ${lvl.questionIds.length}`}
                      {visualCount > 0 && !stat ? ` · Amashusho ${visualCount}` : ''}
                    </span>
                  </div>

                  <div
                    className={`mt-4 flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-extrabold transition-colors ${theme.buttonBg} ${theme.buttonBorder} ${theme.buttonText}`}
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>{stat ? 'Subiramo' : isRecommended ? 'Kina ubu' : 'Tangira'}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      );
    }
  }

  // Main Screen: Daily Game Card + 4 Rich Imagery Chapter Cards ("mu bice")
  return (
    <div className="space-y-6">
      {/* Playful Google 4-Color Quick-Play & Daily Goal Card */}
      <section className="overflow-hidden rounded-3xl border-2 border-slate-200 border-b-[6px] bg-white shadow-sm">
        {/* Google 4-Color Top Accent Strip */}
        <div className="grid h-2 grid-cols-4">
          <div className="bg-[#4285F4]" />
          <div className="bg-[#EA4335]" />
          <div className="bg-[#FBBC04]" />
          <div className="bg-[#34A853]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-5 p-5 sm:p-6">
          <div className="flex items-center gap-4 md:col-span-7">
            <img
              src={DAILY_TROPHY_IMAGE}
              alt="Igikombe cy'imikino ya buri munsi"
              className="animate-float h-20 w-24 sm:h-24 sm:w-32 rounded-2xl border-2 border-[#FBBC04]/50 object-cover shrink-0 shadow-xs"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-extrabold text-slate-600">
                <span className="inline-flex items-center gap-1 text-[#E37400]">
                  <Flame className="h-4 w-4 fill-[#FBBC04] text-[#E37400]" />
                  <span className="tabular-nums">Iminsi {progress.streakDays}</span>
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-[#1967D2] tabular-nums">
                  {masteredCount}/{totalQuestions} watsinze
                </span>
                <span className="text-slate-300">·</span>
                <span className="inline-flex items-center gap-1 text-[#137333] tabular-nums">
                  <Trophy className="h-3.5 w-3.5" />
                  {totalStars}/{maxStars} ★
                </span>
              </div>

              <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                {goalComplete
                  ? 'Intego y’uyu munsi yuzuye!'
                  : `Komeza Icyiciro cya ${recommendedId}`}
              </h1>

              {/* Daily Goal Meter */}
              <div className="space-y-1 pt-0.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>Intego y&apos;uyu munsi</span>
                  <span className="font-mono tabular-nums text-slate-800">
                    {Math.min(progress.todayAnswered, DAILY_GOAL)}/{DAILY_GOAL}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      goalComplete ? 'bg-[#34A853]' : 'bg-[#FBBC04]'
                    }`}
                    style={{ width: `${dailyRatio}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 md:col-span-5">
            <button
              type="button"
              onClick={() => onStartLevel(recommendedId)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#34A853] border-b-4 border-[#137333] px-5 py-3 text-sm sm:text-base font-extrabold text-white hover:bg-[#1E8E3E] active:translate-y-0.5 active:border-b-2 whitespace-nowrap cursor-pointer transition-all"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Kina Icyiciro cya {recommendedId}</span>
            </button>

            <button
              type="button"
              onClick={onStartDaily}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#4285F4] border-b-4 border-[#1967D2] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-[#3367D6] active:translate-y-0.5 active:border-b-2 whitespace-nowrap cursor-pointer transition-all"
            >
              <CalendarCheck2 className="h-4 w-4" />
              <span>{dailyDone ? "Subiramo imyitozo y'umunsi" : "Imyitozo y'Umunsi (15)"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Imagery Design Chapter Cards ("mu bice") */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2 px-1">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Hitamo Igice cy&apos;Imikino
          </h2>
          <span className="text-xs sm:text-sm font-bold text-slate-500 tabular-nums">
            Ibice 4 · Ibibazo {totalQuestions}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CHAPTERS.map((chapter) => {
            const theme = CHAPTER_THEMES[chapter.id] ?? CHAPTER_THEMES[1];
            const chapterLevels = LEVELS.filter((l) => l.chapterId === chapter.id);
            const chapterStars = chapterLevels.reduce(
              (sum, l) => sum + (progress.levelStats[l.id]?.stars ?? 0),
              0
            );
            const maxChapStars = chapterLevels.length * 3;
            const pct = Math.round((chapterStars / maxChapStars) * 100);
            const totalChapQs = chapterLevels.reduce((sum, l) => sum + l.questionIds.length, 0);

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                className={`group overflow-hidden rounded-3xl border-2 border-b-[6px] ${theme.cardBorder} ${theme.cardBg} text-left shadow-xs transition-all cursor-pointer hover:-translate-y-1 active:translate-y-0.5 active:border-b-2 flex flex-col`}
              >
                {/* Crisp 4:3 Illustrated Game Artwork */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={theme.image}
                    alt={chapter.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />
                  <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2 text-white">
                    <span className="font-display text-sm font-bold tracking-wide drop-shadow-xs">
                      Igice cya {chapter.id}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-xl bg-slate-950/65 px-2.5 py-1 font-mono text-xs font-bold backdrop-blur-xs tabular-nums">
                      <Star className="h-3.5 w-3.5 fill-[#FBBC04] text-[#FBBC04]" />
                      {chapterStars}/{maxChapStars}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                      {chapter.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {chapter.subtitle}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-500 tabular-nums">
                      <span>Ibyiciro {chapterLevels.length} · Ibibazo {totalChapQs}</span>
                      <span className={theme.accentText}>{pct}%</span>
                    </div>

                    <div className={`h-2.5 w-full overflow-hidden rounded-full ${theme.barTrack}`}>
                      <div
                        className={`h-full rounded-full ${theme.barFill} transition-all duration-300`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div
                      className={`flex min-h-[46px] items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold transition-colors ${theme.buttonBg} ${theme.buttonBorder} ${theme.buttonText}`}
                    >
                      <span>Fungura Igice cya {chapter.id}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
