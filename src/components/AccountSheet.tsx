import { useState } from 'react';
import {
  Check,
  Languages,
  Lock,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import type { AppLanguage, AppState, ThemeMode } from '../types';
import type { Translations } from '../data/i18n';
import { sanitizeHandle } from '../utils/storage';

interface AccountSheetProps {
  open: boolean;
  state: AppState;
  t: Translations;
  onClose: () => void;
  onSaveProfile: (handle: string, displayName: string, bio: string) => void;
  onToggleLanguage: (lang: AppLanguage) => void;
  onToggleTheme: (theme: ThemeMode) => void;
  onResetAllData: () => void;
}

export function AccountSheet({
  open,
  state,
  t,
  onClose,
  onSaveProfile,
  onToggleLanguage,
  onToggleTheme,
  onResetAllData,
}: AccountSheetProps) {
  const [handle, setHandle] = useState(state.profile.handle);
  const [displayName, setDisplayName] = useState(state.profile.displayName);
  const [bio, setBio] = useState(state.profile.bio);
  const [saved, setSaved] = useState(false);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSaveProfile(
      sanitizeHandle(handle),
      displayName.trim().slice(0, 50) || state.profile.displayName,
      bio.trim().slice(0, 160),
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md px-6 pt-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
          <div className="w-10 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full mx-auto mb-3 sm:hidden" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="account-sheet-title"
                className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
              >
                {t.account.title}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                {t.account.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.account.close}
              className="min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Quick Theme & Language Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2 flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5" />
                {t.account.appLanguage}
              </p>
              <div className="flex items-center p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => onToggleLanguage('en')}
                  className={`flex-1 min-h-[38px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    state.appLanguage === 'en'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLanguage('hi')}
                  className={`flex-1 min-h-[38px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    state.appLanguage === 'hi'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  हिंदी
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2 flex items-center gap-1.5">
                {state.theme === 'dark' ? (
                  <Moon className="w-3.5 h-3.5" />
                ) : (
                  <Sun className="w-3.5 h-3.5" />
                )}
                {t.account.appearance}
              </p>
              <div className="flex items-center p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => onToggleTheme('light')}
                  className={`flex-1 min-h-[38px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    state.theme === 'light'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {t.header.lightMode}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleTheme('dark')}
                  className={`flex-1 min-h-[38px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    state.theme === 'dark'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {t.header.darkMode}
                </button>
              </div>
            </div>
          </div>

          {/* Zero-Password Safety Banner */}
          <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/60 p-4 flex items-start gap-3">
            <Lock className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-emerald-950 dark:text-emerald-200">
                {t.account.zeroPasswordTitle}
              </h3>
              <p className="text-xs text-emerald-900/80 dark:text-emerald-300/80 mt-1 leading-relaxed">
                {t.account.zeroPasswordBody}
              </p>
            </div>
          </div>

          {/* Public Profile Form (Zero password) */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                {t.account.handleLabel}
              </label>
              <input
                type="text"
                maxLength={40}
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                {t.account.nameLabel}
              </label>
              <input
                type="text"
                maxLength={50}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                {t.account.bioLabel}
              </label>
              <textarea
                rows={3}
                maxLength={160}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C] resize-none"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="submit"
                className="min-h-[44px] px-5 rounded-xl bg-[#E1306C] hover:bg-[#c8255d] text-white text-sm font-semibold cursor-pointer inline-flex items-center gap-2"
              >
                {saved && <Check className="w-4 h-4" />}
                {saved ? t.account.saved : t.account.saveProfile}
              </button>

              <button
                type="button"
                onClick={onResetAllData}
                className="min-h-[44px] px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t.account.resetAllData}
              </button>
            </div>
          </form>

          {/* Official Instagram API & Policy Checklist */}
          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {t.account.apiModeTitle}
            </h3>
            <div className="space-y-2.5 text-xs">
              <div className="rounded-xl border border-[#E1306C]/40 bg-rose-50/40 dark:bg-rose-950/20 p-3.5">
                <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {t.account.apiModeHandle}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                  {t.account.apiModeHandleDesc}
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-3.5">
                <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {t.account.apiModeOauth}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                  {t.account.apiModeOauthDesc}
                </p>
              </div>
            </div>

            <ul className="space-y-2 pt-2">
              {t.account.policyChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
