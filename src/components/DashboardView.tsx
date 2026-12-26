import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Plus,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import type { AppState, NavTab } from '../types';
import type { Translations } from '../data/i18n';
import { GROWTH_PACKAGES, IMAGE_ASSETS } from '../data/constants';
import { formatNumber } from '../utils/storage';
import { GrowthChart } from './GrowthChart';

interface DashboardViewProps {
  state: AppState;
  t: Translations;
  onNavigate: (tab: NavTab) => void;
  onLogDailyStats: (gained: number, unfollowed: number, reelsPosted: number) => void;
  onCompleteTask: (taskId: string) => void;
}

export function DashboardView({
  state,
  t,
  onNavigate,
  onLogDailyStats,
  onCompleteTask,
}: DashboardViewProps) {
  const [logOpen, setLogOpen] = useState(false);
  const [gainedInput, setGainedInput] = useState('45');
  const [unfollowInput, setUnfollowInput] = useState('4');
  const [reelsInput, setReelsInput] = useState('1');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const activePackage =
    GROWTH_PACKAGES.find((p) => p.id === state.profile.activePackageId) ?? GROWTH_PACKAGES[1];

  const currentFollowers = state.profile.currentFollowers;
  const targetPct = Math.min(100, (currentFollowers / activePackage.target) * 100);
  const overall100kPct = Math.min(100, (currentFollowers / 100000) * 100);
  const remainingToTarget = Math.max(0, activePackage.target - currentFollowers);
  const remainingTo100k = Math.max(0, 100000 - currentFollowers);

  const last7 = state.growthHistory.slice(-7);
  const gained7d = last7.reduce((sum, d) => sum + d.gained, 0);
  const unfollowed7d = last7.reduce((sum, d) => sum + d.unfollowed, 0);
  const dailyNetAvg = last7.length ? Math.round((gained7d - unfollowed7d) / last7.length) : 0;
  const retentionRate =
    gained7d > 0 ? Math.max(0, Math.min(100, ((gained7d - unfollowed7d) / gained7d) * 100)) : 100;

  const pendingTasks = state.tasks.filter((tk) => !tk.completed).slice(0, 3);
  const isHindi = state.appLanguage === 'hi';

  function handleSaveLog(e: React.FormEvent) {
    e.preventDefault();
    const g = Math.max(0, Math.min(50000, Math.floor(Number(gainedInput) || 0)));
    const u = Math.max(0, Math.min(50000, Math.floor(Number(unfollowInput) || 0)));
    const r = Math.max(0, Math.min(20, Math.floor(Number(reelsInput) || 0)));
    onLogDailyStats(g, u, r);
    setLogOpen(false);
  }

  return (
    <div className="space-y-6 animate-view-enter">
      {/* Page Title & Primary Action */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 [text-wrap:balance]">
            {t.dashboard.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
            {t.dashboard.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setLogOpen(true)}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#E1306C] hover:bg-[#c8255d] active:scale-[0.98] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 shrink-0" />
          {t.dashboard.logFollowersBtn}
        </button>
      </div>

      {/* Hero Split: Progress Anchor + Studio Editorial Photo */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span>{t.dashboard.heroTag}</span>
              <span aria-hidden="true">·</span>
              <span>{state.profile.state}</span>
              <span aria-hidden="true">·</span>
              <span>{state.profile.language}</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono-num text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                {formatNumber(currentFollowers)}
              </span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                {t.dashboard.currentFollowers}
              </span>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-xl">
              {isHindi ? activePackage.focusSummaryHi : activePackage.focusSummary}
            </p>
          </div>

          {/* Dual Progress Bars: Active Target & 100K Milestone */}
          <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm mb-2 gap-2">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {t.dashboard.activeTarget}:{' '}
                  <span className="font-mono-num">
                    {isHindi ? activePackage.labelHi : activePackage.label}
                  </span>
                </span>
                <span className="font-mono-num text-zinc-500 dark:text-zinc-400 shrink-0">
                  {targetPct.toFixed(1)}% · {formatNumber(remainingToTarget)}{' '}
                  {t.dashboard.remainingToTarget}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full ig-progress-gradient transition-all duration-500"
                  style={{ width: `${Math.max(2, targetPct)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm mb-2 gap-2">
                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                  {t.dashboard.overall100k}
                </span>
                <span className="font-mono-num text-zinc-500 dark:text-zinc-400 shrink-0">
                  {overall100kPct.toFixed(2)}% · {formatNumber(remainingTo100k)}{' '}
                  {t.dashboard.remainingTo100k}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-500"
                  style={{ width: `${Math.max(2, overall100kPct)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Studio Photography Panel */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 min-h-[240px] lg:min-h-0 bg-zinc-900">
          {!heroImgFailed ? (
            <img
              src={IMAGE_ASSETS.heroBanner}
              alt="Indian content creator filming a vertical Instagram Reel"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-rose-900 via-zinc-900 to-amber-900 flex items-center justify-center">
              <Users className="w-12 h-12 text-white/40" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
            <p className="text-xs text-white/80">
              {state.profile.handle} · {state.profile.niche}
            </p>
            <p className="font-display text-lg sm:text-xl font-semibold mt-1 leading-snug">
              {t.dashboard.targetReachNote}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('packages')}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-rose-200 transition-colors cursor-pointer min-h-[36px]"
            >
              {isHindi ? activePackage.tierNameHi : activePackage.tierName} ·{' '}
              {isHindi ? activePackage.estimatedDaysHi : activePackage.estimatedDays}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Full-width 4-Column KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>{t.dashboard.currentFollowers}</span>
            <Users className="w-4 h-4 text-zinc-400 dark:text-zinc-500" />
          </div>
          <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-zinc-50 mt-2">
            {formatNumber(currentFollowers)}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            {state.profile.state}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>{t.dashboard.newGained7d}</span>
            <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-emerald-700 dark:text-emerald-400 mt-2">
            +{formatNumber(gained7d)}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-mono-num">
            -{formatNumber(unfollowed7d)} {t.dashboard.unfollowedLabel.toLowerCase()}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>{t.dashboard.dailyAvg}</span>
          </div>
          <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-zinc-50 mt-2">
            {dailyNetAvg >= 0 ? '+' : ''}
            {formatNumber(dailyNetAvg)}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            {activePackage.reelsPerWeek} {t.packages.reelsWeekly.toLowerCase()}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>{t.dashboard.retentionRate}</span>
            <ShieldCheck className="w-4 h-4 text-[#E1306C]" />
          </div>
          <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-zinc-50 mt-2">
            {retentionRate.toFixed(1)}%
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            {retentionRate >= 88
              ? isHindi
                ? 'स्थिर जुड़ाव'
                : 'Stable retention'
              : isHindi
                ? 'ध्यान आवश्यक'
                : 'Monitor churn'}
          </p>
        </div>
      </section>

      {/* Main Analytics + Priority Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8">
          <GrowthChart history={state.growthHistory} t={t} />
        </div>

        <aside className="lg:col-span-4 space-y-5">
          {/* Today's Priority Actions */}
          <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-5">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {t.dashboard.nextActionsTitle}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('tasks')}
                className="text-xs font-medium text-[#E1306C] hover:underline whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
              >
                {t.dashboard.viewAllTasks}
              </button>
            </div>

            {pendingTasks.length === 0 ? (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  {t.tasks.completedLabel}
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {pendingTasks.map((task) => (
                  <li key={task.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-snug">
                          {isHindi ? task.titleHi : task.titleEn}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-mono-num">
                          +{task.points} {t.header.points}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onCompleteTask(task.id)}
                        className="min-h-[36px] px-3 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                      >
                        {isHindi ? 'पूर्ण' : 'Done'}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <button
              type="button"
              onClick={() => onNavigate('exchange')}
              className="mt-4 w-full min-h-[44px] rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer inline-flex items-center justify-center gap-2"
            >
              {t.dashboard.openExchange}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Honest Retention Transparency Note */}
          <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-zinc-700 dark:text-zinc-300 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {t.dashboard.honestyTitle}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                  {t.dashboard.honestyBody}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Log Daily Stats Modal / Bottom Sheet */}
      {logOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="log-stats-title"
          onClick={() => setLogOpen(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full mx-auto mb-4 sm:hidden" />
            <div className="flex items-center justify-between mb-5">
              <h2
                id="log-stats-title"
                className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
              >
                {t.dashboard.logModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setLogOpen(false)}
                aria-label={t.dashboard.cancel}
                className="min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLog} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  {t.dashboard.logGainedInput}
                </label>
                <input
                  type="number"
                  min={0}
                  max={50000}
                  value={gainedInput}
                  onChange={(e) => setGainedInput(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 font-mono-num focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  {t.dashboard.logUnfollowedInput}
                </label>
                <input
                  type="number"
                  min={0}
                  max={50000}
                  value={unfollowInput}
                  onChange={(e) => setUnfollowInput(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 font-mono-num focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                  {t.dashboard.logReelsInput}
                </label>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={reelsInput}
                  onChange={(e) => setReelsInput(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 font-mono-num focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setLogOpen(false)}
                  className="flex-1 min-h-[44px] rounded-xl border border-zinc-200 dark:border-zinc-700 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  {t.dashboard.cancel}
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[44px] rounded-xl bg-[#E1306C] hover:bg-[#c8255d] text-white text-sm font-semibold cursor-pointer"
                >
                  {t.dashboard.saveEntry}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
