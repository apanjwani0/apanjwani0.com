/**
 * Pure UTC week-year rules for /learnings/yyyy-vs-yyyy-week-year.
 *
 * No DOM access: `scripts/smoke/week-year.mjs` imports these directly and
 * checks every day from 2026-01-01 to 2036-01-05 against an independent
 * week-walking oracle.
 */

export const VIEWS = ['check', 'strip'] as const
export type View = (typeof VIEWS)[number]

export type Rule = 'us' | 'iso'

export interface PrintedDate {
  calendar: string
  week: string
  wrong: boolean
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const

const pad2 = (n: number): string => String(n).padStart(2, '0')
const pad4 = (n: number): string => (n < 0 ? `-${String(-n).padStart(4, '0')}` : String(n).padStart(4, '0'))

/** Construct a UTC midnight Date without JS's 0–99 -> 1900–1999 year coercion. */
export function utcDate(year: number, month: number, day: number): Date {
  const d = new Date(0)
  d.setUTCFullYear(year, month - 1, day)
  return d
}

/** Parse a plain YYYY-MM-DD string as a real UTC calendar date, or null. */
export function parseIsoDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
  if (!m) return null
  const y = Number(m[1])
  const mo = Number(m[2])
  const day = Number(m[3])
  const d = utcDate(y, mo, day)
  if (d.getUTCFullYear() !== y || d.getUTCMonth() !== mo - 1 || d.getUTCDate() !== day) return null
  return d
}

/** Resolve a `data-view` attribute to a known view, falling back to `check`. */
export function resolveView(value: string | null | undefined): View {
  return value && (VIEWS as readonly string[]).includes(value) ? (value as View) : 'check'
}

/**
 * The week-based year (`YYYY`) for UTC date `d`:
 *  - `us`: weeks start Sunday, week 1 holds 1 January (the year of the week's Saturday).
 *  - `iso`: weeks start Monday, week 1 has at least 4 days in the new year (the year of the week's Thursday).
 */
export function weekYear(d: Date, rule: Rule): number {
  const y = d.getUTCFullYear()
  const m = d.getUTCMonth()
  const day = d.getUTCDate()
  const dow = d.getUTCDay()
  if (rule === 'us') {
    const sat = new Date(0)
    sat.setUTCFullYear(y, m, day + (6 - dow))
    return sat.getUTCFullYear()
  }
  const isoDow = dow === 0 ? 7 : dow
  const thu = new Date(0)
  thu.setUTCFullYear(y, m, day + (4 - isoDow))
  return thu.getUTCFullYear()
}

/** Format `d` both ways (`yyyy-MM-DD` and `YYYY-MM-DD`) and flag when they differ. */
export function printed(d: Date, rule: Rule): PrintedDate {
  const calYear = d.getUTCFullYear()
  const wkYear = weekYear(d, rule)
  const rest = `-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`
  return {
    calendar: `${pad4(calYear)}${rest}`,
    week: `${pad4(wkYear)}${rest}`,
    wrong: wkYear !== calYear,
  }
}

/** The first UTC date on or after `d` where `YYYY` disagrees with `yyyy`. */
export function nextWrongDay(d: Date, rule: Rule): Date {
  const cur = utcDate(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate())
  for (let i = 0; i < 1500; i += 1) {
    if (weekYear(cur, rule) !== cur.getUTCFullYear()) return cur
    cur.setUTCDate(cur.getUTCDate() + 1)
  }
  return cur
}

/** Format a UTC date as `27 Dec 2026`, independent of the visitor's locale. */
export function formatShortUtc(d: Date): string {
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

/** The 12 days around New Year 2027: 25 Dec 2026 through 5 Jan 2027. */
export const STRIP: readonly Date[] = Array.from({ length: 12 }, (_, i) => utcDate(2026, 12, 25 + i))
