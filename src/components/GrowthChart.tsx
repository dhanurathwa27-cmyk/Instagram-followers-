import { useMemo, useState } from 'react';
import type { DailyGrowthEntry } from '../types';
import type { Translations } from '../data/i18n';
import { formatNumber, formatShortDate } from '../utils/storage';

interface GrowthChartProps {
  history: DailyGrowthEntry[];
  t: Translations;
}

type RangeKey = 7 | 14 | 30;

export function GrowthChart({ history, t }: GrowthChartProps) {
  const [range, setRange] = useState<RangeKey>(14);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const visibleData = useMemo(() => history.slice(-range), [history, range]);
  const maxGained = useMemo(
    () => Math.max(40, ...visibleData.map((d) => d.gained)),
    [visibleData],
  );

  const activeEntry =
    selectedIdx !== null && visibleData[selectedIdx]
      ? visibleData[selectedIdx]
      : visibleData[visibleData.length - 1];

  const chartHeight = 200;
  const barSlotWidth = 100 / Math.max(visibleData.length, 1);

  return (
    <section className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t.dashboard.growthChartTitle}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            {t.dashboard.growthChartSub}
          </p>
        </div>

        <div
          className="inline-flex items-center p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 self-start"
          role="group"
          aria-label="Chart range"
        >
          {([7, 14, 30] as RangeKey[]).map((days) => (
            <button
              key={days}
              type="button"
              onClick={() => {
                setRange(days);
                setSelectedIdx(null);
              }}
              className={`min-h-[36px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                range === days
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {days}d
            </button>
          ))}
        </div>
      </div>

      {/* Selected Day Readout */}
      {activeEntry && (
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-zinc-100 dark:border-zinc-800/80 text-xs sm:text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {formatShortDate(activeEntry.date)}
          </span>
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            <span className="text-zinc-600 dark:text-zinc-400">
              {t.dashboard.gainedLabel}:{' '}
              <strong className="font-mono-num text-emerald-700 dark:text-emerald-400">
                +{formatNumber(activeEntry.gained)}
              </strong>
            </span>
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
              ·
            </span>
            <span className="text-zinc-600 dark:text-zinc-400">
              {t.dashboard.unfollowedLabel}:{' '}
              <strong className="font-mono-num text-amber-700 dark:text-amber-400">
                -{formatNumber(activeEntry.unfollowed)}
              </strong>
            </span>
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
              ·
            </span>
            <span className="text-zinc-600 dark:text-zinc-400">
              {t.dashboard.netLabel}:{' '}
              <strong className="font-mono-num text-zinc-900 dark:text-zinc-50">
                {activeEntry.gained - activeEntry.unfollowed >= 0 ? '+' : ''}
                {formatNumber(activeEntry.gained - activeEntry.unfollowed)}
              </strong>
            </span>
          </div>
        </div>
      )}

      {/* Interactive SVG Bar Chart */}
      <div className="w-full overflow-hidden">
        <div className="relative h-[220px] w-full flex flex-col justify-end">
          {/* Subtle gridlines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-6">
            {[1, 0.5, 0].map((tick) => (
              <div
                key={tick}
                className="flex items-center gap-2 w-full border-t border-dashed border-zinc-200/80 dark:border-zinc-800/80"
              >
                <span className="text-[11px] font-mono-num text-zinc-400 dark:text-zinc-500 -translate-y-2.5 bg-white dark:bg-[#121215] pr-1.5">
                  {Math.round(maxGained * tick)}
                </span>
              </div>
            ))}
          </div>

          {/* Bars */}
          <div
            className="relative z-10 flex items-end w-full pl-8 pr-1"
            style={{ height: `${chartHeight}px` }}
            onMouseLeave={() => setSelectedIdx(null)}
          >
            {visibleData.map((entry, idx) => {
              const isSelected = activeEntry?.date === entry.date;
              const gainedPct = Math.max(4, (entry.gained / maxGained) * 92);
              const unfollowPct = Math.max(2, (entry.unfollowed / maxGained) * 92);

              return (
                <button
                  key={entry.date}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onFocus={() => setSelectedIdx(idx)}
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`${formatShortDate(entry.date)}: +${entry.gained} gained, -${entry.unfollowed} unfollowed`}
                  style={{ width: `${barSlotWidth}%` }}
                  className="h-full flex flex-col justify-end items-center px-[2px] group cursor-pointer focus:outline-none"
                >
                  <div className="w-full h-full flex items-end justify-center gap-[2px]">
                    <div
                      className={`w-[58%] max-w-[18px] rounded-t-[4px] transition-all duration-200 ${
                        isSelected
                          ? 'bg-[#E1306C]'
                          : 'bg-[#E1306C]/70 dark:bg-[#E1306C]/65 group-hover:bg-[#E1306C]'
                      }`}
                      style={{ height: `${gainedPct}%` }}
                    />
                    <div
                      className={`w-[32%] max-w-[10px] rounded-t-[3px] transition-all duration-200 ${
                        isSelected
                          ? 'bg-zinc-600 dark:bg-zinc-300'
                          : 'bg-zinc-300 dark:bg-zinc-700 group-hover:bg-zinc-500 dark:group-hover:bg-zinc-400'
                      }`}
                      style={{ height: `${unfollowPct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* X-axis endpoints */}
          <div className="flex items-center justify-between pl-8 pr-1 pt-2 text-[11px] font-mono-num text-zinc-400 dark:text-zinc-500">
            <span>{visibleData[0] ? formatShortDate(visibleData[0].date) : ''}</span>
            <span>
              {visibleData[Math.floor(visibleData.length / 2)]
                ? formatShortDate(visibleData[Math.floor(visibleData.length / 2)].date)
                : ''}
            </span>
            <span>
              {visibleData[visibleData.length - 1]
                ? formatShortDate(visibleData[visibleData.length - 1].date)
                : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="inline-flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-[3px] bg-[#E1306C]" aria-hidden="true" />
          {t.dashboard.gainedLabel}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-[3px] bg-zinc-400 dark:bg-zinc-600" aria-hidden="true" />
          {t.dashboard.unfollowedLabel}
        </span>
      </div>
    </section>
  );
}
