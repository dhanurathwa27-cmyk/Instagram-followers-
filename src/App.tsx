/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  CheckSquare,
  Hash,
  LayoutDashboard,
  Moon,
  ShieldCheck,
  Sun,
  Target,
  Users,
} from 'lucide-react';
import type {
  AppLanguage,
  AppState,
  CreatorNiche,
  IndianLanguage,
  NavTab,
  ThemeMode,
} from './types';
import { TRANSLATIONS } from './data/i18n';
import { INITIAL_TASKS } from './data/constants';
import {
  clearAppState,
  formatNowTimestamp,
  formatNumber,
  loadAppState,
  saveAppState,
} from './utils/storage';
import { DashboardView } from './components/DashboardView';
import { PackagesView } from './components/PackagesView';
import { ExchangeView } from './components/ExchangeView';
import { TasksView } from './components/TasksView';
import { HashtagsView } from './components/HashtagsView';
import { AccountSheet } from './components/AccountSheet';

const NAV_ITEMS: Array<{ id: NavTab; icon: typeof LayoutDashboard }> = [
  { id: 'dashboard', icon: LayoutDashboard },
  { id: 'packages', icon: Target },
  { id: 'exchange', icon: Users },
  { id: 'tasks', icon: CheckSquare },
  { id: 'hashtags', icon: Hash },
];

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [accountOpen, setAccountOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const t = TRANSLATIONS[state.appLanguage];

  // Sync Tailwind v4 dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  // Persist all user changes locally
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  function handleToggleTheme(next?: ThemeMode) {
    setState((prev) => ({
      ...prev,
      theme: next ?? (prev.theme === 'light' ? 'dark' : 'light'),
    }));
  }

  function handleToggleLanguage(next?: AppLanguage) {
    setState((prev) => ({
      ...prev,
      appLanguage: next ?? (prev.appLanguage === 'en' ? 'hi' : 'en'),
    }));
  }

  function handleLogDailyStats(gained: number, unfollowed: number, reelsPosted: number) {
    setState((prev) => {
      const history = [...prev.growthHistory];
      const latest = history[history.length - 1];
      const nextTotal = Math.max(0, latest.totalFollowers + gained - unfollowed);
      const nextDateObj = new Date(latest.date + 'T12:00:00Z');
      nextDateObj.setUTCDate(nextDateObj.getUTCDate() + 1);
      const nextDate = nextDateObj.toISOString().slice(0, 10);

      history.push({
        date: nextDate,
        totalFollowers: nextTotal,
        gained,
        unfollowed,
        reelsPosted,
      });

      return {
        ...prev,
        profile: {
          ...prev.profile,
          currentFollowers: nextTotal,
        },
        points: prev.points + 15,
        growthHistory: history.slice(-60),
        transactions: [
          {
            id: `tx-${Date.now()}`,
            labelEn: `Logged daily stats (+${gained} / -${unfollowed})`,
            labelHi: `दैनिक डेटा दर्ज (+${gained} / -${unfollowed})`,
            amount: 15,
            timestamp: formatNowTimestamp(),
          },
          ...prev.transactions,
        ],
      };
    });
  }

  function handleSelectPackage(packageId: string) {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        activePackageId: packageId,
      },
    }));
  }

  function handleUpdateTargeting(
    nextState: string,
    nextLang: IndianLanguage,
    nextNiche: CreatorNiche,
  ) {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        state: nextState,
        language: nextLang,
        niche: nextNiche,
      },
    }));
  }

  function handleCompleteTask(taskId: string) {
    setState((prev) => {
      const target = prev.tasks.find((tk) => tk.id === taskId);
      if (!target || target.completed) return prev;
      return {
        ...prev,
        points: prev.points + target.points,
        tasks: prev.tasks.map((tk) =>
          tk.id === taskId ? { ...tk, completed: true } : tk,
        ),
        transactions: [
          {
            id: `tx-${Date.now()}`,
            labelEn: `Completed: ${target.titleEn}`,
            labelHi: `पूर्ण: ${target.titleHi}`,
            amount: target.points,
            timestamp: formatNowTimestamp(),
          },
          ...prev.transactions,
        ],
      };
    });
  }

  function handleStartNextDay() {
    setState((prev) => {
      const hadCompleted = prev.tasks.some((tk) => tk.completed);
      return {
        ...prev,
        streakDays: hadCompleted ? prev.streakDays + 1 : prev.streakDays,
        dailyOrganicActionsUsed: 0,
        tasks: INITIAL_TASKS.map((tk) => ({ ...tk, completed: false })),
      };
    });
  }

  function handleFollowCreator(creatorId: string) {
    setState((prev) => {
      if (prev.dailyOrganicActionsUsed >= prev.dailyOrganicActionLimit) return prev;
      const target = prev.creators.find((c) => c.id === creatorId);
      if (!target || target.isMutual || target.isUserListing) return prev;

      return {
        ...prev,
        points: prev.points + target.rewardPoints,
        dailyOrganicActionsUsed: prev.dailyOrganicActionsUsed + 1,
        creators: prev.creators.map((c) =>
          c.id === creatorId
            ? { ...c, isMutual: true, followers: c.followers + 1 }
            : c,
        ),
        transactions: [
          {
            id: `tx-${Date.now()}`,
            labelEn: `Voluntary follow: ${target.handle}`,
            labelHi: `स्वैच्छिक फॉलो: ${target.handle}`,
            amount: target.rewardPoints,
            timestamp: formatNowTimestamp(),
          },
          ...prev.transactions,
        ],
      };
    });
  }

  function handleSupportReel(reelId: string) {
    setState((prev) => {
      if (prev.dailyOrganicActionsUsed >= prev.dailyOrganicActionLimit) return prev;
      const target = prev.reels.find((r) => r.id === reelId);
      if (!target || target.engaged) return prev;

      return {
        ...prev,
        points: prev.points + target.pointsReward,
        dailyOrganicActionsUsed: prev.dailyOrganicActionsUsed + 1,
        reels: prev.reels.map((r) =>
          r.id === reelId ? { ...r, engaged: true, currentViews: r.currentViews + 1 } : r,
        ),
        transactions: [
          {
            id: `tx-${Date.now()}`,
            labelEn: `Supported Reel by ${target.creatorHandle}`,
            labelHi: `रील सपोर्ट: ${target.creatorHandle}`,
            amount: target.pointsReward,
            timestamp: formatNowTimestamp(),
          },
          ...prev.transactions,
        ],
      };
    });
  }

  function handlePromoteReel(payload: {
    title: string;
    hookTag: string;
    targetViews: number;
    state: string;
    language: IndianLanguage;
    niche: CreatorNiche;
  }): boolean {
    const cost = 120;
    if (state.points < cost) return false;

    setState((prev) => ({
      ...prev,
      points: prev.points - cost,
      reels: [
        {
          id: `rl-user-${Date.now()}`,
          creatorHandle: prev.profile.handle,
          creatorName: prev.profile.displayName,
          title: payload.title,
          state: payload.state,
          language: payload.language,
          niche: payload.niche,
          hookTag: payload.hookTag,
          targetViews: payload.targetViews,
          currentViews: 120,
          pointsReward: 25,
          pointsCost: cost,
          gradientClass: 'from-rose-600 via-pink-600 to-amber-500',
          engaged: false,
          isUserCampaign: true,
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.reels,
      ],
      transactions: [
        {
          id: `tx-${Date.now()}`,
          labelEn: `Promoted Reel: ${payload.title}`,
          labelHi: `प्रमोटेड रील: ${payload.title}`,
          amount: -cost,
          timestamp: formatNowTimestamp(),
        },
        ...prev.transactions,
      ],
    }));
    return true;
  }

  function handlePromoteProfile(): boolean {
    const cost = 150;
    const alreadyListed = state.creators.some((c) => c.isUserListing);
    if (alreadyListed || state.points < cost) return false;

    setState((prev) => ({
      ...prev,
      points: prev.points - cost,
      creators: [
        {
          id: `cr-user-${Date.now()}`,
          handle: prev.profile.handle,
          displayName: prev.profile.displayName,
          state: prev.profile.state === 'All India' ? 'Gujarat' : prev.profile.state,
          city: prev.profile.state === 'All India' ? 'India' : prev.profile.state,
          language: prev.profile.language,
          niche: prev.profile.niche,
          followers: prev.profile.currentFollowers,
          bio: prev.profile.bio,
          avatarUrl: prev.profile.avatarUrl,
          monogram: prev.profile.displayName.slice(0, 2).toUpperCase(),
          accentGradient: 'from-rose-500 to-amber-500',
          rewardPoints: 25,
          isMutual: false,
          isUserListing: true,
        },
        ...prev.creators,
      ],
      transactions: [
        {
          id: `tx-${Date.now()}`,
          labelEn: `Promoted profile: ${prev.profile.handle}`,
          labelHi: `प्रमोटेड प्रोफ़ाइल: ${prev.profile.handle}`,
          amount: -cost,
          timestamp: formatNowTimestamp(),
        },
        ...prev.transactions,
      ],
    }));
    return true;
  }

  function handleSaveHashtagSet(name: string, tags: string[]) {
    setState((prev) => ({
      ...prev,
      savedHashtagSets: [
        {
          id: `saved-${Date.now()}`,
          name,
          tags,
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.savedHashtagSets,
      ],
    }));
  }

  function handleDeleteHashtagSet(id: string) {
    setState((prev) => ({
      ...prev,
      savedHashtagSets: prev.savedHashtagSets.filter((s) => s.id !== id),
    }));
  }

  function handleSaveProfile(handle: string, displayName: string, bio: string) {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        handle,
        displayName,
        bio,
      },
      creators: prev.creators.map((c) =>
        c.isUserListing ? { ...c, handle, displayName, bio } : c,
      ),
    }));
  }

  function handleResetAllData() {
    const fresh = clearAppState();
    setState(fresh);
    setAccountOpen(false);
    setActiveTab('dashboard');
  }

  const userInitials = state.profile.displayName.slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-50 flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-white dark:bg-[#121215] border-r border-zinc-200 dark:border-zinc-800 z-30">
        <div className="px-6 py-6">
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="text-left font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 whitespace-nowrap cursor-pointer"
          >
            {t.appName}
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-3 min-h-[44px] px-3.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-rose-50 dark:bg-rose-950/30 text-[#E1306C]'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="truncate">{t.nav[id]}</span>
              </button>
            );
          })}
        </nav>

        {/* Desktop Sidebar Footer: Controls + Profile Trigger */}
        <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleToggleLanguage()}
              className="flex-1 min-h-[38px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer whitespace-nowrap"
            >
              {t.header.switchLang}
            </button>
            <button
              type="button"
              onClick={() => handleToggleTheme()}
              aria-label={state.theme === 'dark' ? t.header.lightMode : t.header.darkMode}
              className="min-h-[38px] min-w-[38px] rounded-lg border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
            >
              {state.theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAccountOpen(true)}
            className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer text-left"
          >
            <div className="p-[2px] rounded-full ig-gradient-ring shrink-0">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-white dark:bg-[#121215]">
                {!avatarFailed ? (
                  <img
                    src={state.profile.avatarUrl}
                    alt={state.profile.displayName}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-zinc-900 text-white text-xs font-semibold flex items-center justify-center">
                    {userInitials}
                  </div>
                )}
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                {state.profile.handle}
              </p>
              <p className="font-mono-num text-[11px] text-zinc-500 dark:text-zinc-400">
                {formatNumber(state.points)} {t.header.points}
              </p>
            </div>
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          </button>
        </div>
      </aside>

      {/* Mobile Compact Sticky Top Bar (52px — keeps combined mobile sticky < 15%) */}
      <header className="lg:hidden sticky top-0 z-30 h-[52px] bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 px-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setActiveTab('dashboard')}
          className="font-display text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.appName}
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono-num text-xs font-medium text-zinc-600 dark:text-zinc-300 whitespace-nowrap">
            {formatNumber(state.points)} {t.header.points}
          </span>
          <button
            type="button"
            onClick={() => setAccountOpen(true)}
            aria-label={t.header.safetySettings}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full cursor-pointer"
          >
            <div className="p-[2px] rounded-full ig-gradient-ring">
              <div className="w-7 h-7 rounded-full overflow-hidden bg-white dark:bg-[#121215]">
                {!avatarFailed ? (
                  <img
                    src={state.profile.avatarUrl}
                    alt={state.profile.displayName}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-zinc-900 text-white text-[10px] font-semibold flex items-center justify-center">
                    {userInitials}
                  </div>
                )}
              </div>
            </div>
          </button>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-1 lg:pl-64 pb-24 lg:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-8">
          {activeTab === 'dashboard' && (
            <DashboardView
              state={state}
              t={t}
              onNavigate={setActiveTab}
              onLogDailyStats={handleLogDailyStats}
              onCompleteTask={handleCompleteTask}
            />
          )}

          {activeTab === 'packages' && (
            <PackagesView
              state={state}
              t={t}
              onSelectPackage={handleSelectPackage}
              onUpdateTargeting={handleUpdateTargeting}
            />
          )}

          {activeTab === 'exchange' && (
            <ExchangeView
              state={state}
              t={t}
              onFollowCreator={handleFollowCreator}
              onSupportReel={handleSupportReel}
              onPromoteReel={handlePromoteReel}
              onPromoteProfile={handlePromoteProfile}
            />
          )}

          {activeTab === 'tasks' && (
            <TasksView
              state={state}
              t={t}
              onCompleteTask={handleCompleteTask}
              onStartNextDay={handleStartNextDay}
            />
          )}

          {activeTab === 'hashtags' && (
            <HashtagsView
              state={state}
              t={t}
              onSaveHashtagSet={handleSaveHashtagSet}
              onDeleteHashtagSet={handleDeleteHashtagSet}
            />
          )}
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (64px) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-16 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-5 items-center"
      >
        {NAV_ITEMS.map(({ id, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                active
                  ? 'text-[#E1306C]'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.25 : 1.75} />
              <span className="text-[10px] font-medium tracking-tight leading-none truncate max-w-[68px]">
                {t.nav[id]}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Profile & Security Center Sheet */}
      <AccountSheet
        open={accountOpen}
        state={state}
        t={t}
        onClose={() => setAccountOpen(false)}
        onSaveProfile={handleSaveProfile}
        onToggleLanguage={handleToggleLanguage}
        onToggleTheme={handleToggleTheme}
        onResetAllData={handleResetAllData}
      />
    </div>
  );
}
