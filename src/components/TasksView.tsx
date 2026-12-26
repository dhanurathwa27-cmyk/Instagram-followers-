import { Award, CheckCircle2, Flame, RotateCcw } from 'lucide-react';
import type { AppState } from '../types';
import type { Translations } from '../data/i18n';
import { formatNumber } from '../utils/storage';

interface TasksViewProps {
  state: AppState;
  t: Translations;
  onCompleteTask: (taskId: string) => void;
  onStartNextDay: () => void;
}

export function TasksView({
  state,
  t,
  onCompleteTask,
  onStartNextDay,
}: TasksViewProps) {
  const isHindi = state.appLanguage === 'hi';
  const completedCount = state.tasks.filter((tk) => tk.completed).length;
  const totalCount = state.tasks.length;
  const completionPct = totalCount ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="space-y-6 animate-view-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 [text-wrap:balance]">
            {t.tasks.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
            {t.tasks.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onStartNextDay}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#121215] text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          {t.tasks.resetDayBtn}
        </button>
      </div>

      {/* Summary Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-5">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>{t.tasks.rewardBalance}</span>
            <Award className="w-4 h-4 text-[#E1306C]" />
          </div>
          <p className="font-mono-num text-3xl font-semibold text-zinc-900 dark:text-zinc-50 mt-2">
            {formatNumber(state.points)}
            <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400 ml-1.5">
              {t.header.points}
            </span>
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-5">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>{t.tasks.streakLabel}</span>
            <Flame className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <p className="font-mono-num text-3xl font-semibold text-zinc-900 dark:text-zinc-50 mt-2">
            {state.streakDays}
            <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400 ml-1.5">
              {t.tasks.days}
            </span>
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-5">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>{t.tasks.completedOf}</span>
            <span className="font-mono-num font-medium text-zinc-700 dark:text-zinc-300">
              {completedCount}/{totalCount}
            </span>
          </div>
          <p className="font-mono-num text-3xl font-semibold text-zinc-900 dark:text-zinc-50 mt-2">
            {completionPct.toFixed(0)}%
          </p>
          <div className="h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden mt-3">
            <div
              className="h-full rounded-full ig-progress-gradient transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Daily Tasks Checklist */}
      <section className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-100 dark:divide-zinc-800">
        {state.tasks.map((task) => (
          <div
            key={task.id}
            className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 capitalize">
                <span>{task.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num font-medium text-[#E1306C]">
                  +{task.points} {t.header.points}
                </span>
              </div>
              <h3
                className={`text-sm sm:text-base font-semibold ${
                  task.completed
                    ? 'text-zinc-400 dark:text-zinc-500 line-through'
                    : 'text-zinc-900 dark:text-zinc-50'
                }`}
              >
                {isHindi ? task.titleHi : task.titleEn}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {isHindi ? task.descriptionHi : task.descriptionEn}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-500">
                {isHindi ? task.safetyNoteHi : task.safetyNoteEn}
              </p>
            </div>

            <button
              type="button"
              disabled={task.completed}
              onClick={() => onCompleteTask(task.id)}
              className={`min-h-[44px] px-5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 transition-colors ${
                task.completed
                  ? 'bg-zinc-100 dark:bg-zinc-800/80 text-emerald-700 dark:text-emerald-400 cursor-default'
                  : 'bg-[#E1306C] hover:bg-[#c8255d] text-white cursor-pointer'
              }`}
            >
              {task.completed && <CheckCircle2 className="w-4 h-4" />}
              {task.completed ? t.tasks.completedLabel : t.tasks.claimBtn}
            </button>
          </div>
        ))}
      </section>

      {/* Points Ledger Table */}
      <section className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            {t.tasks.ledgerTitle}
          </h2>
        </div>

        {state.transactions.length === 0 ? (
          <p className="p-6 text-sm text-zinc-500 dark:text-zinc-400 text-center">
            {t.tasks.ledgerEmpty}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
                  <th className="py-3 px-5 font-medium">{t.tasks.colActivity}</th>
                  <th className="py-3 px-5 font-medium whitespace-nowrap">{t.tasks.colDate}</th>
                  <th className="py-3 px-5 font-medium text-right whitespace-nowrap">
                    {t.tasks.colPoints}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80 text-sm">
                {state.transactions.slice(0, 12).map((tx) => (
                  <tr
                    key={tx.id}
                    className="hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors"
                  >
                    <td className="py-3 px-5 text-zinc-800 dark:text-zinc-200">
                      {isHindi ? tx.labelHi : tx.labelEn}
                    </td>
                    <td className="py-3 px-5 font-mono-num text-xs text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                      {tx.timestamp}
                    </td>
                    <td
                      className={`py-3 px-5 font-mono-num text-right font-semibold whitespace-nowrap ${
                        tx.amount >= 0
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {tx.amount >= 0 ? '+' : ''}
                      {formatNumber(tx.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
