import { useState } from 'react';
import { Check, MapPin, ShieldCheck } from 'lucide-react';
import type { AppState, CreatorNiche, IndianLanguage } from '../types';
import type { Translations } from '../data/i18n';
import {
  CREATOR_NICHES,
  GROWTH_PACKAGES,
  INDIAN_LANGUAGES,
  INDIAN_STATES,
} from '../data/constants';
import { formatNumber } from '../utils/storage';

interface PackagesViewProps {
  state: AppState;
  t: Translations;
  onSelectPackage: (packageId: string) => void;
  onUpdateTargeting: (nextState: string, nextLang: IndianLanguage, nextNiche: CreatorNiche) => void;
}

export function PackagesView({
  state,
  t,
  onSelectPackage,
  onUpdateTargeting,
}: PackagesViewProps) {
  const [selectedState, setSelectedState] = useState(state.profile.state);
  const [selectedLanguage, setSelectedLanguage] = useState<IndianLanguage>(state.profile.language);
  const [selectedNiche, setSelectedNiche] = useState<CreatorNiche>(state.profile.niche);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const isHindi = state.appLanguage === 'hi';
  const currentFollowers = state.profile.currentFollowers;

  function handleSaveTargeting(e: React.FormEvent) {
    e.preventDefault();
    onUpdateTargeting(selectedState, selectedLanguage, selectedNiche);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2200);
  }

  return (
    <div className="space-y-6 animate-view-enter">
      <div className="max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 [text-wrap:balance]">
          {t.packages.title}
        </h1>
        <p className="text-sm sm:text-[15px] text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
          {t.packages.subtitle}
        </p>
      </div>

      {/* Regional Audience Targeting Form */}
      <section className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#E1306C]" />
              {t.packages.regionalTitle}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {t.packages.regionalSub}
            </p>
          </div>
          {savedFeedback && (
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1 whitespace-nowrap shrink-0">
              <Check className="w-3.5 h-3.5" />
              {t.packages.savedToast}
            </span>
          )}
        </div>

        <form onSubmit={handleSaveTargeting} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
              {t.packages.selectState}
            </label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
            >
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
              {t.packages.selectLanguage}
            </label>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value as IndianLanguage)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
            >
              {INDIAN_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
              {t.packages.selectNiche}
            </label>
            <select
              value={selectedNiche}
              onChange={(e) => setSelectedNiche(e.target.value as CreatorNiche)}
              className="w-full min-h-[44px] px-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
            >
              {CREATOR_NICHES.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="min-h-[44px] px-5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
          >
            {t.packages.saveTargeting}
          </button>
        </form>
      </section>

      {/* 6 Follower Growth Packages */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {GROWTH_PACKAGES.map((pkg) => {
          const isActive = state.profile.activePackageId === pkg.id;
          const isReached = currentFollowers >= pkg.target;
          const pct = Math.min(100, (currentFollowers / pkg.target) * 100);

          return (
            <article
              key={pkg.id}
              className={`rounded-2xl p-6 border flex flex-col justify-between gap-5 transition-colors ${
                isActive
                  ? 'bg-white dark:bg-[#121215] border-[#E1306C] ring-1 ring-[#E1306C]/30'
                  : 'bg-white dark:bg-[#121215] border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{isHindi ? pkg.tierNameHi : pkg.tierName}</span>
                  {isActive ? (
                    <span className="font-semibold text-[#E1306C]">
                      {t.packages.activeLabel}
                    </span>
                  ) : isReached ? (
                    <span className="font-medium text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      {t.packages.reachedLabel}
                    </span>
                  ) : null}
                </div>

                <div>
                  <h3 className="font-mono-num text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                    {formatNumber(pkg.target)}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {isHindi ? pkg.labelHi : pkg.label}
                  </p>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {isHindi ? pkg.focusSummaryHi : pkg.focusSummary}
                </p>

                {/* Progress Bar inside Card */}
                <div className="pt-1">
                  <div className="flex items-center justify-between text-xs mb-1.5 font-mono-num text-zinc-500 dark:text-zinc-400">
                    <span>{pct.toFixed(0)}%</span>
                    <span>
                      {formatNumber(Math.min(currentFollowers, pkg.target))} /{' '}
                      {formatNumber(pkg.target)}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isReached ? 'bg-emerald-600' : 'ig-progress-gradient'
                      }`}
                      style={{ width: `${Math.max(2, pct)}%` }}
                    />
                  </div>
                </div>

                {/* Spec Rows */}
                <dl className="divide-y divide-zinc-100 dark:divide-zinc-800/80 text-xs pt-2">
                  <div className="flex justify-between py-2">
                    <dt className="text-zinc-500 dark:text-zinc-400">{t.packages.estTimeline}</dt>
                    <dd className="font-medium text-zinc-900 dark:text-zinc-100">
                      {isHindi ? pkg.estimatedDaysHi : pkg.estimatedDays}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-zinc-500 dark:text-zinc-400">{t.packages.dailyPace}</dt>
                    <dd className="font-mono-num font-medium text-zinc-900 dark:text-zinc-100">
                      {isHindi ? pkg.dailyPaceHi : pkg.dailyPace}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-zinc-500 dark:text-zinc-400">{t.packages.reelsWeekly}</dt>
                    <dd className="font-mono-num font-medium text-zinc-900 dark:text-zinc-100">
                      {pkg.reelsPerWeek}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-zinc-500 dark:text-zinc-400">{t.packages.bonusPoints}</dt>
                    <dd className="font-mono-num font-semibold text-emerald-700 dark:text-emerald-400">
                      +{formatNumber(pkg.bonusPoints)} {t.header.points}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg.id)}
                disabled={isActive}
                className={`w-full min-h-[44px] rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 cursor-default'
                    : 'bg-[#E1306C] hover:bg-[#c8255d] text-white'
                }`}
              >
                {isActive ? t.packages.activeLabel : t.packages.activateBtn}
              </button>
            </article>
          );
        })}
      </section>

      <div className="rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-zinc-600 dark:text-zinc-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
          {t.packages.retentionDisclaimer}
        </p>
      </div>
    </div>
  );
}
