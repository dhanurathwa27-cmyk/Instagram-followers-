import { useMemo, useState } from 'react';
import { Check, Film, Play, ShieldCheck, UserPlus, Users } from 'lucide-react';
import type {
  AppState,
  CreatorNiche,
  ExchangeSubTab,
  IndianLanguage,
} from '../types';
import type { Translations } from '../data/i18n';
import { CREATOR_NICHES, INDIAN_LANGUAGES, INDIAN_STATES } from '../data/constants';
import { formatNumber } from '../utils/storage';

interface ExchangeViewProps {
  state: AppState;
  t: Translations;
  onFollowCreator: (creatorId: string) => void;
  onSupportReel: (reelId: string) => void;
  onPromoteReel: (payload: {
    title: string;
    hookTag: string;
    targetViews: number;
    state: string;
    language: IndianLanguage;
    niche: CreatorNiche;
  }) => boolean;
  onPromoteProfile: () => boolean;
}

function CreatorAvatar({
  avatarUrl,
  displayName,
  monogram,
  accentGradient,
}: {
  avatarUrl?: string;
  displayName: string;
  monogram: string;
  accentGradient: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="p-[2px] rounded-full ig-gradient-ring shrink-0">
      <div className="w-12 h-12 rounded-full overflow-hidden bg-white dark:bg-[#121215] p-[2px]">
        {avatarUrl && !failed ? (
          <img
            src={avatarUrl}
            alt={displayName}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover rounded-full"
          />
        ) : (
          <div
            className={`w-full h-full rounded-full bg-gradient-to-br ${accentGradient} flex items-center justify-center text-white text-sm font-semibold`}
          >
            {monogram}
          </div>
        )}
      </div>
    </div>
  );
}

export function ExchangeView({
  state,
  t,
  onFollowCreator,
  onSupportReel,
  onPromoteReel,
  onPromoteProfile,
}: ExchangeViewProps) {
  const [subTab, setSubTab] = useState<ExchangeSubTab>('community');
  const [filterState, setFilterState] = useState<string>('All');
  const [filterLang, setFilterLang] = useState<string>('All');
  const [filterNiche, setFilterNiche] = useState<string>('All');
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});

  // Promote Reel form state
  const [reelTitle, setReelTitle] = useState('');
  const [reelHook, setReelHook] = useState('Storytelling hook');
  const [reelTargetViews, setReelTargetViews] = useState('15000');
  const [reelState, setReelState] = useState(state.profile.state);
  const [reelLang, setReelLang] = useState<IndianLanguage>(state.profile.language);
  const [reelNiche, setReelNiche] = useState<CreatorNiche>(state.profile.niche);
  const [promoMsg, setPromoMsg] = useState<string | null>(null);

  const isHindi = state.appLanguage === 'hi';
  const limitReached = state.dailyOrganicActionsUsed >= state.dailyOrganicActionLimit;
  const userAlreadyListed = state.creators.some((c) => c.isUserListing);

  const filteredCreators = useMemo(() => {
    return state.creators.filter((c) => {
      if (filterState !== 'All' && c.state !== filterState) return false;
      if (filterLang !== 'All' && c.language !== filterLang) return false;
      if (filterNiche !== 'All' && c.niche !== filterNiche) return false;
      return true;
    });
  }, [state.creators, filterState, filterLang, filterNiche]);

  const filteredReels = useMemo(() => {
    return state.reels.filter((r) => {
      if (filterState !== 'All' && r.state !== filterState) return false;
      if (filterLang !== 'All' && r.language !== filterLang) return false;
      if (filterNiche !== 'All' && r.niche !== filterNiche) return false;
      return true;
    });
  }, [state.reels, filterState, filterLang, filterNiche]);

  function handleSubmitReel(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = reelTitle.trim();
    if (!cleaned) return;
    const ok = onPromoteReel({
      title: cleaned.slice(0, 90),
      hookTag: reelHook.trim().slice(0, 36) || 'Organic hook',
      targetViews: Math.max(1000, Math.min(250000, Number(reelTargetViews) || 15000)),
      state: reelState,
      language: reelLang,
      niche: reelNiche,
    });
    if (ok) {
      setReelTitle('');
      setPromoMsg(isHindi ? 'आपकी रील कम्युनिटी फीड में जुड़ गई।' : 'Reel added to the community feed.');
      setSubTab('reels');
      setTimeout(() => setPromoMsg(null), 3000);
    } else {
      setPromoMsg(t.exchange.insufficientPoints);
    }
  }

  function handlePromoteProfileClick() {
    const ok = onPromoteProfile();
    if (ok) {
      setPromoMsg(
        isHindi ? 'आपकी प्रोफ़ाइल कम्युनिटी फीड में लिस्ट हो गई।' : 'Profile listed in the community feed.',
      );
      setSubTab('community');
      setTimeout(() => setPromoMsg(null), 3000);
    } else {
      setPromoMsg(userAlreadyListed ? t.exchange.alreadyListed : t.exchange.insufficientPoints);
    }
  }

  return (
    <div className="space-y-6 animate-view-enter">
      {/* Header + Safe Daily Limit */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 [text-wrap:balance]">
            {t.exchange.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
            {t.exchange.subtitle}
          </p>
        </div>

        <div className="text-left sm:text-right shrink-0">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {t.exchange.dailyLimitLabel}
          </p>
          <p className="font-mono-num text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {state.dailyOrganicActionsUsed} / {state.dailyOrganicActionLimit}
          </p>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 max-w-full overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'community', label: t.exchange.tabCommunity, icon: Users },
              { id: 'reels', label: t.exchange.tabReels, icon: Film },
              { id: 'promote', label: t.exchange.tabPromote, icon: UserPlus },
            ] as Array<{ id: ExchangeSubTab; label: string; icon: typeof Users }>
          ).map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSubTab(tab.id);
                  setPromoMsg(null);
                }}
                className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-sm font-mono-num text-zinc-600 dark:text-zinc-300">
          {t.tasks.rewardBalance}:{' '}
          <strong className="text-[#E1306C]">{formatNumber(state.points)}</strong>{' '}
          {t.header.points}
        </p>
      </div>

      {promoMsg && (
        <div className="rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-3 text-sm text-zinc-800 dark:text-zinc-100">
          {promoMsg}
        </div>
      )}

      {/* Filters for Community & Reels */}
      {subTab !== 'promote' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            aria-label={t.exchange.allStates}
            value={filterState}
            onChange={(e) => setFilterState(e.target.value)}
            className="min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
          >
            <option value="All">{t.exchange.allStates}</option>
            {INDIAN_STATES.filter((s) => s !== 'All India').map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            aria-label={t.exchange.allLanguages}
            value={filterLang}
            onChange={(e) => setFilterLang(e.target.value)}
            className="min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
          >
            <option value="All">{t.exchange.allLanguages}</option>
            {INDIAN_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>

          <select
            aria-label={t.exchange.allNiches}
            value={filterNiche}
            onChange={(e) => setFilterNiche(e.target.value)}
            className="min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
          >
            <option value="All">{t.exchange.allNiches}</option>
            {CREATOR_NICHES.map((niche) => (
              <option key={niche} value={niche}>
                {niche}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Sub-view 1: Creator Exchange */}
      {subTab === 'community' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-zinc-100/80 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 px-4 py-3 flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-400">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-zinc-500" />
            <span>{t.exchange.demoNote}</span>
          </div>

          {filteredCreators.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 py-12 px-6 text-center">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {isHindi ? 'इस फ़िल्टर में कोई क्रिएटर नहीं मिला।' : 'No creators match these filters yet.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilterState('All');
                  setFilterLang('All');
                  setFilterNiche('All');
                }}
                className="mt-3 min-h-[40px] px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer"
              >
                {isHindi ? 'फ़िल्टर हटाएं' : 'Clear filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredCreators.map((creator) => (
                <article
                  key={creator.id}
                  className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <CreatorAvatar
                      avatarUrl={creator.avatarUrl}
                      displayName={creator.displayName}
                      monogram={creator.monogram}
                      accentGradient={creator.accentGradient}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 truncate">
                          {creator.displayName}
                        </h3>
                        <span className="font-mono-num text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
                          {formatNumber(creator.followers)}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                        {creator.handle}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                        {creator.city}, {creator.state} · {creator.language} · {creator.niche}
                      </p>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-2.5 leading-relaxed">
                        {creator.bio}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                    <span className="font-mono-num text-xs text-zinc-500 dark:text-zinc-400">
                      {creator.isUserListing
                        ? isHindi
                          ? 'आपकी लिस्टिंग'
                          : 'Your listing'
                        : `+${creator.rewardPoints} ${t.header.points}`}
                    </span>

                    {creator.isUserListing ? (
                      <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        {isHindi ? 'सक्रिय' : 'Active'}
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={creator.isMutual || limitReached}
                        onClick={() => onFollowCreator(creator.id)}
                        className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                          creator.isMutual
                            ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 cursor-default'
                            : limitReached
                              ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
                              : 'bg-[#E1306C] hover:bg-[#c8255d] text-white cursor-pointer'
                        }`}
                      >
                        {creator.isMutual && <Check className="w-3.5 h-3.5" />}
                        {creator.isMutual
                          ? t.exchange.following
                          : limitReached
                            ? t.exchange.limitReached
                            : t.exchange.followEarn}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sub-view 2: Reels Promotion Feed */}
      {subTab === 'reels' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {filteredReels.map((reel) => {
            const pct = Math.min(100, (reel.currentViews / reel.targetViews) * 100);
            const coverFailed = failedCovers[reel.id];

            return (
              <article
                key={reel.id}
                className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col justify-between"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-900">
                  {reel.coverUrl && !coverFailed ? (
                    <img
                      src={reel.coverUrl}
                      alt={reel.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedCovers((prev) => ({ ...prev, [reel.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${reel.gradientClass} flex items-center justify-center p-6 text-center`}
                    >
                      <Play className="w-10 h-10 text-white/60" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="text-[11px] text-white/80">
                      {reel.state} · {reel.language}
                    </p>
                    <h3 className="text-sm font-semibold leading-snug mt-1 line-clamp-2">
                      {reel.title}
                    </h3>
                    <p className="text-xs text-white/75 mt-1">{reel.creatorHandle}</p>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 font-mono-num mb-1.5">
                      <span>{formatNumber(reel.currentViews)}</span>
                      <span>{formatNumber(reel.targetViews)} views</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full ig-progress-gradient"
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {reel.hookTag} · +{reel.pointsReward} {t.header.points}
                  </p>

                  <button
                    type="button"
                    disabled={reel.engaged || limitReached}
                    onClick={() => onSupportReel(reel.id)}
                    className={`w-full min-h-[40px] rounded-xl text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 ${
                      reel.engaged
                        ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 cursor-default'
                        : limitReached
                          ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
                          : 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:opacity-90 cursor-pointer'
                    }`}
                  >
                    {reel.engaged && <Check className="w-3.5 h-3.5" />}
                    {reel.engaged ? t.exchange.engaged : t.exchange.watchEngage}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Sub-view 3: Promote Reel & Promote Profile */}
      {subTab === 'promote' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {/* Promote Reel Form */}
          <form
            onSubmit={handleSubmitReel}
            className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-6 space-y-4"
          >
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {t.exchange.promoteReelTitle}
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                {t.exchange.promoteReelSub}
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                {t.exchange.reelTitleLabel}
              </label>
              <input
                type="text"
                required
                maxLength={90}
                value={reelTitle}
                onChange={(e) => setReelTitle(e.target.value)}
                placeholder={
                  isHindi
                    ? 'जैसे: जयपुर सुबह 6 बजे की ट्रैवल रील गाइड'
                    : 'e.g. 5 budget cafe spots in Ahmedabad'
                }
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                  {t.exchange.reelHookLabel}
                </label>
                <input
                  type="text"
                  maxLength={36}
                  value={reelHook}
                  onChange={(e) => setReelHook(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                  {t.exchange.reelViewsLabel}
                </label>
                <input
                  type="number"
                  min={1000}
                  max={250000}
                  step={500}
                  value={reelTargetViews}
                  onChange={(e) => setReelTargetViews(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm font-mono-num text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={reelState}
                onChange={(e) => setReelState(e.target.value)}
                className="min-h-[44px] px-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              <select
                value={reelLang}
                onChange={(e) => setReelLang(e.target.value as IndianLanguage)}
                className="min-h-[44px] px-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
              >
                {INDIAN_LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>

              <select
                value={reelNiche}
                onChange={(e) => setReelNiche(e.target.value as CreatorNiche)}
                className="min-h-[44px] px-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
              >
                {CREATOR_NICHES.map((niche) => (
                  <option key={niche} value={niche}>
                    {niche}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={state.points < 120}
              className={`w-full min-h-[44px] rounded-xl text-sm font-semibold transition-colors ${
                state.points < 120
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
                  : 'bg-[#E1306C] hover:bg-[#c8255d] text-white cursor-pointer'
              }`}
            >
              {t.exchange.promoteReelBtn}
            </button>
          </form>

          {/* Promote Public Profile Card */}
          <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {t.exchange.promoteProfileTitle}
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                {t.exchange.promoteProfileSub}
              </p>
            </div>

            <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 flex items-center gap-3.5">
              <CreatorAvatar
                avatarUrl={state.profile.avatarUrl}
                displayName={state.profile.displayName}
                monogram={state.profile.displayName.slice(0, 2).toUpperCase()}
                accentGradient="from-rose-500 to-amber-500"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 truncate">
                  {state.profile.displayName}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  {state.profile.handle} · {state.profile.state} · {state.profile.language}
                </p>
                <p className="text-xs font-mono-num text-zinc-600 dark:text-zinc-300 mt-1">
                  {formatNumber(state.profile.currentFollowers)}{' '}
                  {t.dashboard.currentFollowers.toLowerCase()}
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={userAlreadyListed || state.points < 150}
              onClick={handlePromoteProfileClick}
              className={`w-full min-h-[44px] rounded-xl text-sm font-semibold transition-colors ${
                userAlreadyListed || state.points < 150
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
                  : 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:opacity-90 cursor-pointer'
              }`}
            >
              {userAlreadyListed ? t.exchange.alreadyListed : t.exchange.promoteProfileBtn}
            </button>

            <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              {t.account.zeroPasswordTitle}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
