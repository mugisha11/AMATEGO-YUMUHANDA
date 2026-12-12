import { ArrowRight, CalendarCheck2, CheckCircle2, Flame, RotateCcw } from 'lucide-react';
import { QUESTIONS_BY_ID } from '../data/questions';
import { DAILY_TROPHY_IMAGE } from '../data/chapterThemes';
import { DAILY_GOAL, getDailyChallengeQuestionIds, getLocalDateKey, type PlayerProgress } from '../lib/storage';

interface DailyViewProps {
  progress: PlayerProgress;
  onStartDaily: () => void;
}

export function DailyChallengeView({ progress, onStartDaily }: DailyViewProps) {
  const todayKey = getLocalDateKey();
  const dailyIds = getDailyChallengeQuestionIds(todayKey);
  const visualCount = dailyIds.filter((id) => {
    const q = QUESTIONS_BY_ID[id];
    return Boolean(q?.image || q?.optionImages);
  }).length;
  const completedToday = progress.dailyChallengeCompletedDate === todayKey;

  return (
    <div className="animate-pop mx-auto max-w-2xl space-y-6">
      <div className="overflow-hidden rounded-3xl border-2 border-[#4285F4]/35 border-b-[6px] border-b-[#1967D2] bg-white shadow-sm">
        <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-[#E8F0FE]">
          <img
            src={DAILY_TROPHY_IMAGE}
            alt="Imyitozo y'umunsi"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />
          <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2 font-display text-sm font-bold">
              <Flame className="h-5 w-5 fill-[#FBBC04] text-[#FBBC04]" />
              <span className="tabular-nums">Iminsi ikurikirana: {progress.streakDays}</span>
            </div>
            {completedToday && (
              <span className="inline-flex items-center gap-1 rounded-xl bg-[#34A853] px-3 py-1 text-xs font-extrabold text-white">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Byarangiye uyu munsi
              </span>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            <div className="font-mono text-xs font-bold text-[#1967D2] tabular-nums">
              {todayKey}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Imyitozo y&apos;Umunsi
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Buri munsi hatoranywa ibibazo {dailyIds.length} bivanzemo ibyapa bigaragara, amashusho yo mu muhanda n&apos;amategeko rusange kugira ngo wuzuze intego yawe.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#F4F7FE] p-4 text-center">
            <div>
              <div className="text-xs font-bold text-slate-500">Ibibazo</div>
              <div className="mt-1 font-display text-2xl font-bold text-[#1967D2] tabular-nums">
                {dailyIds.length}
              </div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">Amashusho</div>
              <div className="mt-1 font-display text-2xl font-bold text-[#C5221F] tabular-nums">
                {visualCount}
              </div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">Intego</div>
              <div className="mt-1 font-display text-2xl font-bold text-[#137333] tabular-nums">
                {Math.min(progress.todayAnswered, DAILY_GOAL)}/{DAILY_GOAL}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onStartDaily}
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#34A853] border-b-4 border-[#137333] px-6 py-3.5 text-base font-extrabold text-white hover:bg-[#1E8E3E] active:translate-y-0.5 active:border-b-2 cursor-pointer transition-all"
          >
            <CalendarCheck2 className="h-5 w-5" />
            <span>{completedToday ? 'Subiramo imyitozo y’uyu munsi' : 'Tangira imyitozo y’uyu munsi'}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface MistakesViewProps {
  wrongIds: number[];
  onStartMistakes: () => void;
}

export function MistakesView({ wrongIds, onStartMistakes }: MistakesViewProps) {
  const wrongQuestions = wrongIds
    .map((id) => QUESTIONS_BY_ID[id])
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  return (
    <div className="animate-pop mx-auto max-w-2xl space-y-5">
      <div className="rounded-3xl border-2 border-[#EA4335]/30 border-b-[6px] border-b-[#B31412] bg-white p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Ibyo wibeshye
            </h1>
            <p className="text-sm text-slate-600">
              {wrongQuestions.length === 0
                ? 'Nta kibazo wibeshye kibitswe ubu. Komeza imyitozo!'
                : `Ufite ibibazo ${wrongQuestions.length} byo gusubiramo. Iyo ugisubije neza kirava hano.`}
            </p>
          </div>

          {wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={onStartMistakes}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#EA4335] border-b-4 border-[#B31412] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#D93025] active:translate-y-0.5 active:border-b-2 whitespace-nowrap shrink-0 cursor-pointer transition-all"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Subiramo byose ({wrongQuestions.length})</span>
            </button>
          )}
        </div>

        {wrongQuestions.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-[#34A853]/40 bg-[#E6F4EA]/50 px-6 py-10 text-center space-y-2">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#34A853]" />
            <p className="font-display text-lg font-bold text-slate-900">
              Byose bimeze neza!
            </p>
            <p className="text-sm text-slate-600">
              Ibibazo uzibeshaho mu mikino bizajya hano kugira ngo ubyitoze neza.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 border-t border-slate-100">
            {wrongQuestions.map((q) => (
              <li key={q.id} className="flex items-start gap-3.5 py-3.5">
                {q.image && (
                  <img
                    src={q.image}
                    alt=""
                    className="h-14 w-14 rounded-xl border border-slate-200 bg-slate-50 object-contain p-1 shrink-0"
                  />
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="font-mono text-xs font-bold text-[#C5221F] tabular-nums">
                    Ikibazo #{q.pdfNum}
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-slate-800 line-clamp-2">
                    {q.prompt}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
