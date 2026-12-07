import type { JobVacancyItem } from '../types';

/** Kampala (EAT) is UTC+3 all year, no daylight saving. */
const KAMPALA_OFFSET_MS = 3 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Today's calendar date in Kampala as `YYYY-MM-DD`. */
export function todayInKampala(now: Date = new Date()): string {
  return new Date(now.getTime() + KAMPALA_OFFSET_MS).toISOString().slice(0, 10);
}

/** Parses a Sanity `date` string (`YYYY-MM-DD`) as a UTC calendar date, free of timezone shifts. */
function parseDateOnly(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return null;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Formats a Sanity `date` string without shifting the day in any browser timezone.
 * Returns `null` for a missing or invalid value.
 */
export function formatVacancyDate(
  value: string | undefined,
  options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' }
): string | null {
  if (!value) return null;
  const date = parseDateOnly(value);
  if (!date) return null;
  return date.toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });
}

/**
 * A vacancy is open when it is marked "Open" and its closing date has not passed.
 * The closing day is inclusive. A vacancy without a closing date (legacy data) stays open.
 */
export function isVacancyOpen(vacancy: JobVacancyItem, today: string = todayInKampala()): boolean {
  if (vacancy.status !== 'Open') return false;
  if (!vacancy.deadline) return true;
  return vacancy.deadline.slice(0, 10) >= today;
}

/** Whole days from `today` until the closing date; `null` when there is no closing date. */
export function daysUntilClose(vacancy: JobVacancyItem, today: string = todayInKampala()): number | null {
  if (!vacancy.deadline) return null;
  const close = parseDateOnly(vacancy.deadline);
  const now = parseDateOnly(today);
  if (!close || !now) return null;
  return Math.round((close.getTime() - now.getTime()) / DAY_MS);
}

export interface ClosingLabel {
  /** Human-readable text, e.g. "Closing today", "Closes tomorrow" or "Closes Dec 12". */
  text: string;
  /** True when the role closes today or tomorrow, so the UI can draw attention to it. */
  urgent: boolean;
}

/**
 * Friendly closing-date label: "Closing today", "Closes tomorrow", otherwise the date
 * (with the year only when it is not the current year). `null` without a closing date.
 */
export function closingLabel(vacancy: JobVacancyItem, today: string = todayInKampala()): ClosingLabel | null {
  const days = daysUntilClose(vacancy, today);
  if (days === null) return null;
  if (days <= 0) return { text: 'Closing today', urgent: true };
  if (days === 1) return { text: 'Closes tomorrow', urgent: true };
  const sameYear = vacancy.deadline?.slice(0, 4) === today.slice(0, 4);
  const date = formatVacancyDate(
    vacancy.deadline,
    sameYear ? { month: 'short', day: 'numeric' } : { year: 'numeric', month: 'short', day: 'numeric' }
  );
  return date ? { text: `Closes ${date}`, urgent: false } : null;
}
