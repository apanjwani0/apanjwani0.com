/**
 * The week-year figure and the /learnings/yyyy-vs-yyyy-week-year article.
 *
 * 1. An independent day-by-day week-walking oracle (no formula shared with
 *    `weekYear`) computes every day from 2026-01-01 to 2036-01-05 under both
 *    rules (`us` and `iso`) and agrees with `weekYear()` and `printed()` on all
 *    3,657 days.
 * 2. The exact wrong days over that span match the known list for both rules,
 *    `nextWrongDay()` finds the first wrong day on or after its input, and
 *    `STRIP` covers the 12 days 2026-12-25 to 2027-01-05.
 * 3. Every row of the article's "Every wrong date to 2035" table, plus its
 *    summary and metaDescription dates, matches what the component computes.
 * 4. Every `{{embed:view}}` marker in the article names a real view in `VIEWS`,
 *    an unknown view falls back to `check`, the element writes no heading or
 *    header block (`EMBED_NO_CHROME`), uses `textContent` for input-derived
 *    dates, and removes its listeners on disconnect.
 * 5. Under ISO 8601, 2026 has 53 weeks and week 53 is Monday 28 Dec 2026 to
 *    Sunday 3 Jan 2027 (with 1 Jan 2027 as 2026-W53-5).
 *
 * Mutations: shift `weekYear`'s Thursday offset by 1 -> 1, 2, 3 fail; drop
 * 2031-12-28 from the article's table -> 3 fails; add `{{embed:bogus}}` to the
 * article -> 4 fails; write an `<h1>` in WeekYear.ts -> 4 fails; change
 * `metaDescription` to say "1 to 4 January 2027" -> 3 fails; shift ISO week 1's
 * threshold from 4 days to 3 -> 1, 5 fail.
 */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import {
  STRIP,
  VIEWS,
  formatShortUtc,
  nextWrongDay,
  parseIsoDate,
  printed,
  resolveView,
  utcDate,
  weekYear,
} from '../../src/components/games/week-year/week-year-rules.ts'
import { learnings } from '../../src/config/learnings.ts'
import { EMBED_MODULES, EMBED_NO_CHROME, EMBED_STYLES, EMBED_TAGS } from '../../src/lib/embeds.ts'
import { splitOnEmbeds } from '../../src/lib/markdown.ts'

const root = new URL('../../', import.meta.url)
const read = rel => readFile(new URL(rel, root), 'utf-8')
const stripComments = src => src.replace(/\/\*[\s\S]*?\*\//g, '').split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n')

const pad2 = n => String(n).padStart(2, '0')
const isoOf = d => `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`

/**
 * Independent oracle: walk day by day in 7-day weeks from late Dec 2025 through
 * early Jan 2036 and assign each week's week-year and week number from the
 * calendar definitions alone (no Thursday/Saturday shortcut).
 */
function walkWeeks(rule) {
  // 2025-12-21 is Sunday (us week start); 2025-12-22 is Monday (iso week start).
  const start = rule === 'us' ? utcDate(2025, 12, 21) : utcDate(2025, 12, 22)
  assert.equal(start.getUTCDay(), rule === 'us' ? 0 : 1, `oracle start day for ${rule}`)

  const byDay = new Map()
  const cur = new Date(start.getTime())
  let curYear = 2025
  let curWeek = 51

  while (isoOf(cur) <= '2036-01-12') {
    const chunk = []
    for (let i = 0; i < 7; i += 1) {
      chunk.push(new Date(cur.getTime()))
      cur.setUTCDate(cur.getUTCDate() + 1)
    }

    if (rule === 'us') {
      const jan1 = chunk.find(d => d.getUTCMonth() === 0 && d.getUTCDate() === 1)
      if (jan1) {
        curYear = jan1.getUTCFullYear()
        curWeek = 1
      } else {
        curWeek += 1
      }
    } else {
      const counts = new Map()
      for (const d of chunk) {
        const y = d.getUTCFullYear()
        counts.set(y, (counts.get(y) ?? 0) + 1)
      }
      const winner = [...counts.entries()].find(([, n]) => n >= 4)?.[0]
      assert.ok(winner !== undefined, 'every 7-day week has at least 4 days in one calendar year')
      if (winner !== curYear) {
        curYear = winner
        curWeek = 1
      } else {
        curWeek += 1
      }
    }

    for (let i = 0; i < chunk.length; i += 1) {
      byDay.set(isoOf(chunk[i]), { weekYear: curYear, week: curWeek, dayInWeek: i + 1 })
    }
  }
  return byDay
}

const oracle = { us: walkWeeks('us'), iso: walkWeeks('iso') }

/* ── 1. Every day 2026-01-01 to 2036-01-05 agrees with the independent oracle ── */
const actualWrong = { us: [], iso: [] }
{
  const cur = utcDate(2026, 1, 1)
  let checked = 0
  while (isoOf(cur) <= '2036-01-05') {
    const iso = isoOf(cur)
    checked += 1
    for (const rule of ['us', 'iso']) {
      const expected = oracle[rule].get(iso)
      assert.ok(expected, `oracle covers ${iso} (${rule})`)
      const got = weekYear(cur, rule)
      assert.equal(got, expected.weekYear, `${iso} (${rule}): weekYear returned ${got}, oracle got ${expected.weekYear}`)

      const out = printed(cur, rule)
      assert.equal(out.calendar, iso)
      assert.equal(out.week, `${expected.weekYear}${iso.slice(4)}`)
      assert.equal(out.wrong, expected.weekYear !== cur.getUTCFullYear())
      if (out.wrong) actualWrong[rule].push(iso)
    }
    cur.setUTCDate(cur.getUTCDate() + 1)
  }
  assert.equal(checked, 3657, 'checked every day from 2026-01-01 to 2036-01-05 (10 years + 2 leap days + 5 days)')
  console.log(`week-year: weekYear() and printed() match the independent week-walking oracle on all ${checked} days under both rules`)
}

/* ── 2. Exact wrong days, nextWrongDay, and STRIP ── */
{
  const range = (y, m, from, to) =>
    Array.from({ length: to - from + 1 }, (_, i) => `${y}-${pad2(m)}-${pad2(from + i)}`)

  const expectedUs = [
    ...range(2026, 12, 27, 31),
    ...range(2027, 12, 26, 31),
    ...range(2028, 12, 31, 31),
    ...range(2029, 12, 30, 31),
    ...range(2030, 12, 29, 31),
    ...range(2031, 12, 28, 31),
    ...range(2032, 12, 26, 31),
    ...range(2034, 12, 31, 31),
    ...range(2035, 12, 30, 31),
  ]
  const expectedIso = [
    ...range(2027, 1, 1, 3),
    ...range(2028, 1, 1, 2),
    ...range(2029, 12, 31, 31),
    ...range(2030, 12, 30, 31),
    ...range(2031, 12, 29, 31),
    ...range(2033, 1, 1, 2),
    ...range(2034, 1, 1, 1),
    ...range(2035, 12, 31, 31),
  ]

  assert.deepEqual(actualWrong.us, expectedUs, 'exact US/India wrong days 2026-01-01..2036-01-05')
  assert.deepEqual(actualWrong.iso, expectedIso, 'exact ISO 8601 wrong days 2026-01-01..2036-01-05')

  assert.equal(isoOf(nextWrongDay(utcDate(2026, 6, 15), 'us')), '2026-12-27')
  assert.equal(isoOf(nextWrongDay(utcDate(2026, 12, 27), 'us')), '2026-12-27', 'nextWrongDay is inclusive of a wrong day')
  assert.equal(isoOf(nextWrongDay(utcDate(2026, 6, 15), 'iso')), '2027-01-01')
  assert.equal(isoOf(nextWrongDay(utcDate(2027, 1, 2), 'iso')), '2027-01-02')
  assert.equal(isoOf(nextWrongDay(utcDate(2033, 6, 1), 'us')), '2034-12-31', 'skips New Year 2034 (no US wrong day)')
  assert.equal(isoOf(nextWrongDay(utcDate(2028, 6, 1), 'iso')), '2029-12-31', 'skips New Year 2029 (no ISO wrong day)')
  assert.equal(formatShortUtc(utcDate(2026, 12, 27)), '27 Dec 2026')
  assert.equal(parseIsoDate('2026-02-30'), null, 'parseIsoDate rejects impossible calendar dates')
  assert.equal(parseIsoDate(''), null)

  assert.equal(STRIP.length, 12, 'STRIP has 12 days')
  assert.deepEqual(
    STRIP.map(isoOf),
    [...range(2026, 12, 25, 31), ...range(2027, 1, 1, 5)],
    'STRIP runs from 25 Dec 2026 to 5 Jan 2027',
  )
  console.log(`week-year: exact wrong days match (${expectedUs.length} US, ${expectedIso.length} ISO), nextWrongDay and STRIP verified`)
}

/* ── 3. Article table, summary, and metaDescription match the component ── */
const article = learnings.find(l => l.slug === 'yyyy-vs-yyyy-week-year')
assert.ok(article, 'article yyyy-vs-yyyy-week-year exists in src/config/learnings.ts')
{
  const MONTH_NUM = { Jan: 1, January: 1, Dec: 12, December: 12 }

  const parseClaim = raw => {
    const text = raw.trim()
    if (text === 'none') return []
    const m = /^(\d{1,2})(?:\s+(to|and)\s+(\d{1,2}))?\s+(Jan|January|Dec|December)\s+(\d{4})\s+as\s+(\d{4})$/.exec(text)
    assert.ok(m, `could not parse table/meta date claim: "${text}"`)
    const from = Number(m[1])
    const joiner = m[2]
    const to = m[3] ? Number(m[3]) : from
    const mo = MONTH_NUM[m[4]]
    const calY = Number(m[5])
    const prY = Number(m[6])
    assert.ok(to >= from, `reversed day range in "${text}"`)
    if (joiner === 'and') assert.equal(to, from + 1, `"and" connects two adjacent days in "${text}"`)
    const out = []
    for (let day = from; day <= to; day += 1) {
      out.push(`${calY}-${pad2(mo)}-${pad2(day)}->${prY}`)
    }
    return out
  }

  const wrongAroundNewYear = (ny, rule) => {
    const out = []
    const cur = utcDate(ny - 1, 12, 20)
    const end = `${ny}-01-10`
    while (isoOf(cur) <= end) {
      const res = printed(cur, rule)
      if (res.wrong) out.push(`${res.calendar}->${weekYear(cur, rule)}`)
      cur.setUTCDate(cur.getUTCDate() + 1)
    }
    return out
  }

  const sectionMatch = article.content.match(/## Every wrong date to (\d{4})\n\n([\s\S]*?)(?:\n\n(?!\|)|$)/)
  assert.ok(sectionMatch, 'article has the "Every wrong date to YYYY" table')
  const tableEndYear = Number(sectionMatch[1])
  const lines = sectionMatch[2].trim().split('\n').filter(l => l.trim().startsWith('|'))
  assert.ok(lines.length >= 3, 'table has header, separator, and data rows')

  const dataRows = lines.slice(2).map(line => line.split('|').slice(1, -1).map(c => c.trim()))
  assert.equal(dataRows.length, 9, 'table covers New Years 2027 to 2035 (9 rows)')
  const tableYears = []
  for (const [nyStr, usCell, isoCell] of dataRows) {
    const ny = Number(nyStr)
    assert.ok(Number.isInteger(ny), `table New Year column is an integer: "${nyStr}"`)
    tableYears.push(ny)
    assert.deepEqual(parseClaim(usCell), wrongAroundNewYear(ny, 'us'), `table row ${ny} US cell matches component`)
    assert.deepEqual(parseClaim(isoCell), wrongAroundNewYear(ny, 'iso'), `table row ${ny} ISO cell matches component`)
  }
  assert.deepEqual(tableYears, [2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035])
  assert.equal(tableEndYear, tableYears.at(-1), 'table heading end year matches the last row')

  const sumYear = article.summary.match(/\bto (\d{4})\b/)
  assert.ok(sumYear && Number(sumYear[1]) === tableEndYear, `summary year (${sumYear?.[1]}) matches table end year (${tableEndYear})`)

  const meta = article.metaDescription ?? ''
  const metaUs = meta.match(/US and India rules,\s*([^.]+?)\s+print as (\d{4})\./)
  const metaIso = meta.match(/ISO rules,\s*([^.]+?)\s+print as (\d{4})\./)
  assert.ok(metaUs && metaIso, 'metaDescription quotes both US and ISO wrong dates for New Year 2027')
  assert.deepEqual(parseClaim(`${metaUs[1]} as ${metaUs[2]}`), wrongAroundNewYear(2027, 'us'), 'metaDescription US dates match component')
  assert.deepEqual(parseClaim(`${metaIso[1]} as ${metaIso[2]}`), wrongAroundNewYear(2027, 'iso'), 'metaDescription ISO dates match component')

  console.log(`week-year: all ${dataRows.length} rows of the article's table, plus summary and metaDescription, match the component`)
}

/* ── 4. Embed markers, wiring, no heading/header, safe DOM ── */
{
  assert.equal(article.embed, 'week-year')
  assert.equal(EMBED_TAGS['week-year'], 'week-year-figure')
  assert.equal(EMBED_MODULES['week-year'], 'components/games/week-year/WeekYear.ts')
  assert.ok(EMBED_NO_CHROME.has('week-year'), 'week-year is in EMBED_NO_CHROME')
  assert.deepEqual(EMBED_STYLES['week-year'], [
    'components/games/games-common.css',
    'components/games/week-year/week-year.css',
  ])

  const markers = splitOnEmbeds(article.content).filter(s => s.view !== undefined).map(s => s.view)
  assert.ok(markers.includes('') && markers.includes('strip'), 'article embeds both the default view and the strip view')
  for (const view of markers) {
    if (view) assert.ok(VIEWS.includes(view), `article marker {{embed:${view}}} is in VIEWS (${VIEWS.join(', ')})`)
  }
  assert.equal(resolveView('check'), 'check')
  assert.equal(resolveView('strip'), 'strip')
  assert.equal(resolveView('unknown-view'), 'check', 'unknown data-view falls back to check')
  assert.equal(resolveView(undefined), 'check')

  const src = stripComments(await read('src/components/games/week-year/WeekYear.ts'))
  assert.equal(/<h1[\s>]/i.test(src), false, 'WeekYear.ts writes no <h1>')
  assert.equal(/data-type=["'][^"']*-header["']/.test(src), false, 'WeekYear.ts writes no *-header block')
  assert.ok(/aria-live="polite"/.test(src), 'results sit in an aria-live="polite" region')
  assert.ok(/tabindex="0"/.test(src) && /role="region"/.test(src) && /aria-label=/.test(src), 'strip scroll container is a focusable labelled region')
  assert.ok(/data-controls/.test(src), 'check view opts into the control kit via data-controls')
  assert.ok(/\.textContent\s*=/.test(src), 'input-derived text is written via textContent')
  assert.ok(/disconnectedCallback\([\s\S]*removeEventListener/.test(src), 'listeners are removed in disconnectedCallback')

  const css = stripComments(await read('src/components/games/week-year/week-year.css'))
  assert.equal(/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(css), false, 'week-year.css names no literal colour')
  assert.ok(css.includes('var(--color-warning)') && css.includes('var(--color-warning-soft)'), 'week-year.css uses the warning tokens')
  console.log('week-year: embed markers, wiring, no-chrome contract, a11y attributes and token-only CSS verified')
}

/* ── 5. ISO 2026 has 53 weeks and week 53 is 28 Dec 2026 to 3 Jan 2027 ── */
{
  const iso2026 = [...oracle.iso.entries()].filter(([, v]) => v.weekYear === 2026)
  const weeks = new Set(iso2026.map(([, v]) => v.week))
  assert.equal(weeks.size, 53, 'ISO 2026 has 53 weeks')
  assert.equal(Math.max(...weeks), 53)

  const w53 = iso2026.filter(([, v]) => v.week === 53).map(([iso]) => iso)
  assert.deepEqual(
    w53,
    ['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03'],
    'ISO 2026 week 53 runs from Monday 28 Dec 2026 to Sunday 3 Jan 2027',
  )
  assert.equal(utcDate(2026, 12, 28).getUTCDay(), 1, '2026-12-28 is Monday')
  assert.equal(utcDate(2027, 1, 3).getUTCDay(), 0, '2027-01-03 is Sunday')
  assert.deepEqual(oracle.iso.get('2027-01-01'), { weekYear: 2026, week: 53, dayInWeek: 5 }, '1 Jan 2027 is 2026-W53-5')
  console.log('week-year: ISO 2026 has 53 weeks, week 53 is Mon 28 Dec 2026 to Sun 3 Jan 2027')
}
