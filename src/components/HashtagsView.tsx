import { useMemo, useState } from 'react';
import { BookmarkPlus, Check, Copy, Search, Trash2, X } from 'lucide-react';
import type { AppState } from '../types';
import type { Translations } from '../data/i18n';
import { HASHTAG_PACKS } from '../data/constants';

interface HashtagsViewProps {
  state: AppState;
  t: Translations;
  onSaveHashtagSet: (name: string, tags: string[]) => void;
  onDeleteHashtagSet: (id: string) => void;
}

export function HashtagsView({
  state,
  t,
  onSaveHashtagSet,
  onDeleteHashtagSet,
}: HashtagsViewProps) {
  const [query, setQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([
    '#IndiaReels',
    '#IndianCreators',
    '#ExploreIndia',
    '#HindiReels',
  ]);
  const [copied, setCopied] = useState(false);
  const [setName, setSetName] = useState('');

  const isHindi = state.appLanguage === 'hi';

  const filteredPacks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HASHTAG_PACKS;
    return HASHTAG_PACKS.filter(
      (pack) =>
        pack.title.toLowerCase().includes(q) ||
        pack.titleHi.toLowerCase().includes(q) ||
        pack.state.toLowerCase().includes(q) ||
        pack.language.toLowerCase().includes(q) ||
        pack.niche.toLowerCase().includes(q) ||
        pack.tags.some((tg) => tg.toLowerCase().includes(q)),
    );
  }, [query]);

  function toggleTag(tag: string) {
    setSelectedTags((prev) => {
      if (prev.includes(tag)) return prev.filter((item) => item !== tag);
      if (prev.length >= 30) return prev;
      return [...prev, tag];
    });
  }

  function addPack(tags: string[]) {
    setSelectedTags((prev) => {
      const merged = [...prev];
      for (const tg of tags) {
        if (!merged.includes(tg) && merged.length < 30) {
          merged.push(tg);
        }
      }
      return merged;
    });
  }

  async function handleCopy() {
    if (!selectedTags.length) return;
    try {
      await navigator.clipboard.writeText(selectedTags.join(' '));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedTags.length) return;
    const name = setName.trim().slice(0, 40) || `Pack (${selectedTags.length})`;
    onSaveHashtagSet(name, selectedTags);
    setSetName('');
  }

  const optimalStatus =
    selectedTags.length === 0
      ? 'empty'
      : selectedTags.length <= 15
        ? 'good'
        : 'high';

  return (
    <div className="space-y-6 animate-view-enter">
      <div className="max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 [text-wrap:balance]">
          {t.hashtags.title}
        </h1>
        <p className="text-sm sm:text-[15px] text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
          {t.hashtags.subtitle}
        </p>
      </div>

      {/* Search + Composer Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.hashtags.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#E1306C]"
            />
          </div>

          {filteredPacks.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
              {t.hashtags.noResults}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPacks.map((pack) => (
                <article
                  key={pack.id}
                  className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-5 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                        {isHindi ? pack.titleHi : pack.title}
                      </h2>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {pack.state} · {pack.language} · {pack.niche} · {pack.estimatedPosts}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addPack(pack.tags)}
                      className="min-h-[36px] px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
                    >
                      {t.hashtags.addAllPack}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {pack.tags.map((tag) => {
                      const active = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`min-h-[34px] px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#E1306C] text-white'
                              : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/80 dark:hover:bg-zinc-800'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Composer Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-5">
          <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {t.hashtags.composerTitle}
              </h2>
              <span
                className={`font-mono-num text-xs font-semibold ${
                  optimalStatus === 'good'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : optimalStatus === 'high'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-zinc-500'
                }`}
              >
                {selectedTags.length} / 30
              </span>
            </div>

            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t.hashtags.optimalNote}
            </p>

            {selectedTags.length === 0 ? (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 py-6 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
                {t.hashtags.composerEmpty}
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 max-h-[220px] overflow-y-auto">
                {selectedTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-800 dark:text-zinc-200 hover:border-rose-400 cursor-pointer"
                  >
                    {tag}
                    <X className="w-3 h-3 text-zinc-400" />
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!selectedTags.length}
                onClick={handleCopy}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#E1306C] hover:bg-[#c8255d] disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? t.hashtags.copied : t.hashtags.copyBtn}
              </button>
              <button
                type="button"
                onClick={() => setSelectedTags([])}
                className="min-h-[44px] px-3.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
              >
                {t.hashtags.clearBtn}
              </button>
            </div>

            <form onSubmit={handleSave} className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex gap-2">
              <input
                type="text"
                maxLength={40}
                value={setName}
                onChange={(e) => setSetName(e.target.value)}
                placeholder={t.hashtags.setNamePlaceholder}
                className="min-w-0 flex-1 min-h-[40px] px-3 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100"
              />
              <button
                type="submit"
                disabled={!selectedTags.length}
                aria-label={t.hashtags.saveSetBtn}
                className="min-h-[40px] px-3 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer shrink-0"
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                {t.hashtags.saveSetBtn}
              </button>
            </form>
          </div>

          {/* Saved Sets */}
          {state.savedHashtagSets.length > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-5 space-y-3">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                {t.hashtags.savedSetsTitle}
              </h3>
              <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {state.savedHashtagSets.map((set) => (
                  <li key={set.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {set.name}
                      </p>
                      <p className="text-[11px] font-mono-num text-zinc-500 dark:text-zinc-400">
                        {set.tags.length} tags · {set.createdAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedTags(set.tags)}
                        className="min-h-[34px] px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer"
                      >
                        {t.hashtags.loadSet}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteHashtagSet(set.id)}
                        aria-label={t.hashtags.deleteSet}
                        className="min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-zinc-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
