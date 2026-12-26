import type { AppState } from '../types';
import { createInitialState } from '../data/constants';

const STORAGE_KEY = 'india_followers_booster_100k_v1';

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const fallback = createInitialState();
    if (!parsed || !parsed.profile || !Array.isArray(parsed.growthHistory)) {
      return fallback;
    }
    return {
      ...fallback,
      ...parsed,
      profile: {
        ...fallback.profile,
        ...parsed.profile,
      },
    };
  } catch {
    return createInitialState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function clearAppState(): AppState {
  const initial = createInitialState();
  saveAppState(initial);
  return initial;
}

export function formatNumber(num: number): string {
  return num.toLocaleString('en-IN');
}

export function formatShortDate(isoDate: string): string {
  const d = new Date(isoDate + 'T12:00:00Z');
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function formatNowTimestamp(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d} ${hh}:${mm}`;
}

export function sanitizeHandle(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(/^@+/, '');
  return cleaned ? `@${cleaned}` : '@creator.india';
}
