/**
 * Week Year — the interactive figure for /learnings/yyyy-vs-yyyy-week-year.
 *
 * Two views:
 *  - `check` (default): pick any date (or two quick examples) and compare
 *    `yyyy-MM-DD` against `YYYY-MM-DD` under US/India and ISO 8601 rules.
 *  - `strip` (`data-view="strip"`): the 12 days from 25 Dec 2026 to 5 Jan 2027
 *    across both rules, with wrong cells marked by colour and outline.
 *
 * Writes no top-level heading and no header block (`EMBED_NO_CHROME`), and
 * keeps all calendar logic in `./week-year-rules.ts` for smoke testing.
 */

import {
  STRIP,
  formatShortUtc,
  nextWrongDay,
  parseIsoDate,
  printed,
  resolveView,
  utcDate,
  weekYear,
  type Rule,
} from './week-year-rules'

const RULES: readonly { id: Rule; label: string }[] = [
  { id: 'us', label: 'US and India' },
  { id: 'iso', label: 'ISO 8601' },
]

const QUICK_PICKS: readonly { iso: string; label: string }[] = [
  { iso: '2026-12-28', label: '28 Dec 2026' },
  { iso: '2027-01-02', label: '2 Jan 2027' },
]

interface RowEls {
  rule: Rule
  row: HTMLElement
  verdict: HTMLElement
  cal: HTMLElement
  wkYear: HTMLElement
  wkRest: HTMLElement
  next: HTMLElement
}

function verdictFor(d: Date, rule: Rule): { text: string; state: 'same' | 'wrong' } {
  const diff = weekYear(d, rule) - d.getUTCFullYear()
  if (diff > 0) return { text: 'One year ahead', state: 'wrong' }
  if (diff < 0) return { text: 'One year behind', state: 'wrong' }
  return { text: 'Same date', state: 'same' }
}

class WeekYearFigure extends HTMLElement {
  private input: HTMLInputElement | null = null
  private rows: RowEls[] = []
  private quickButtons: HTMLButtonElement[] = []

  connectedCallback() {
    const view = resolveView(this.getAttribute('data-view'))
    if (view === 'strip') this.renderStrip()
    else this.renderCheck()
  }

  disconnectedCallback() {
    this.removeEventListener('click', this.onClick)
    if (this.input) {
      this.input.removeEventListener('input', this.onDateInput)
      this.input.removeEventListener('change', this.onDateInput)
      this.input = null
    }
    this.rows = []
    this.quickButtons = []
  }

  private renderCheck() {
    this.innerHTML = `
      <div data-type="wy-figure" data-view="check" data-controls>
        <div data-type="wy-bar">
          <label data-type="field">
            <span>Date</span>
            <input type="date" data-field="date" />
          </label>
          <div data-type="toolbar" role="group" aria-label="Example dates">
            ${QUICK_PICKS.map(
              p => `<button type="button" data-pick="${p.iso}" aria-pressed="false">${p.label}</button>`,
            ).join('')}
          </div>
        </div>
        <div data-type="wy-results" aria-live="polite">
          ${RULES.map(
            r => `
            <div data-type="wy-row" data-rule="${r.id}">
              <div data-type="wy-row-head">
                <span data-type="wy-rule">${r.label}</span>
                <span data-type="wy-verdict"></span>
              </div>
              <div data-type="wy-pair">
                <p data-type="wy-line">
                  <span data-type="wy-pattern">yyyy</span>
                  <span data-type="wy-arrow" aria-hidden="true">→</span>
                  <span data-type="wy-date" data-out="cal"></span>
                </p>
                <p data-type="wy-line">
                  <span data-type="wy-pattern">YYYY</span>
                  <span data-type="wy-arrow" aria-hidden="true">→</span>
                  <span data-type="wy-date" data-out="wk"><span data-part="year"></span><span data-part="rest"></span></span>
                </p>
              </div>
              <p data-type="wy-next" hidden></p>
            </div>`,
          ).join('')}
        </div>
      </div>`

    this.input = this.querySelector<HTMLInputElement>('input[data-field="date"]')
    this.quickButtons = [...this.querySelectorAll<HTMLButtonElement>('button[data-pick]')]
    this.rows = RULES.map(({ id }) => {
      const row = this.querySelector<HTMLElement>(`[data-type="wy-row"][data-rule="${id}"]`)!
      return {
        rule: id,
        row,
        verdict: row.querySelector<HTMLElement>('[data-type="wy-verdict"]')!,
        cal: row.querySelector<HTMLElement>('[data-out="cal"]')!,
        wkYear: row.querySelector<HTMLElement>('[data-out="wk"] [data-part="year"]')!,
        wkRest: row.querySelector<HTMLElement>('[data-out="wk"] [data-part="rest"]')!,
        next: row.querySelector<HTMLElement>('[data-type="wy-next"]')!,
      }
    })

    this.addEventListener('click', this.onClick)
    if (this.input) {
      this.input.addEventListener('input', this.onDateInput)
      this.input.addEventListener('change', this.onDateInput)
    }

    // Start on today's date in the visitor's own local calendar, then compute in UTC.
    const now = new Date()
    const today = utcDate(now.getFullYear(), now.getMonth() + 1, now.getDate())
    if (this.input) this.input.value = printed(today, 'us').calendar
    this.show(today)
  }

  private renderStrip() {
    const rowsHtml = RULES.map(({ id, label }) => {
      const cells = STRIP.map(d => {
        const res = printed(d, id)
        const wy = weekYear(d, id)
        const v = verdictFor(d, id)
        const dayNum = d.getUTCDate()
        const yearStart = d.getUTCMonth() === 0 && dayNum === 1 ? ' data-year-start="true"' : ''
        const wrongAttr = res.wrong ? ' data-wrong="true"' : ''
        const srVerdict = v.state === 'wrong' ? v.text.toLowerCase() : 'same year'
        const sr = `${formatShortUtc(d)}: YYYY prints ${wy}, ${srVerdict}`
        return (
          `<li data-type="wy-cell"${wrongAttr}${yearStart}>` +
          `<span data-part="day" aria-hidden="true">${dayNum}</span>` +
          `<span data-part="year" aria-hidden="true">${wy}</span>` +
          `<span data-type="wy-sr">${sr}</span>` +
          `</li>`
        )
      }).join('')
      return `
        <div data-type="wy-strip-row">
          <span data-type="wy-strip-label">${label}</span>
          <ol data-type="wy-strip-cells" aria-label="${label}, 25 December 2026 to 5 January 2027">${cells}</ol>
        </div>`
    }).join('')

    this.innerHTML = `
      <div data-type="wy-figure" data-view="strip">
        <div data-type="wy-strip-scroll" tabindex="0" role="region" aria-label="Year printed by YYYY from 25 December 2026 to 5 January 2027">
          <div data-type="wy-strip-board">
            <div data-type="wy-strip-months" aria-hidden="true">
              <span></span>
              <div data-type="wy-month-track">
                <span data-month="dec">Dec 2026</span>
                <span data-month="jan">Jan 2027</span>
              </div>
            </div>
            ${rowsHtml}
          </div>
        </div>
        <p data-type="wy-strip-note">Outlined cells print the wrong year.</p>
      </div>`
  }

  private onClick = (e: Event) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('button[data-pick]')
    if (!btn) return
    const iso = btn.dataset.pick
    if (!iso) return
    const parsed = parseIsoDate(iso)
    if (!parsed) return
    if (this.input) this.input.value = iso
    this.show(parsed)
  }

  private onDateInput = () => {
    if (!this.input) return
    const parsed = parseIsoDate(this.input.value)
    // Empty or invalid date keeps the last good result.
    if (!parsed) return
    this.show(parsed)
  }

  private show(d: Date) {
    const activeIso = printed(d, 'us').calendar
    for (const btn of this.quickButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.pick === activeIso))
    }

    for (const els of this.rows) {
      const res = printed(d, els.rule)
      const v = verdictFor(d, els.rule)
      const splitAt = res.week.length - 6 // before -MM-DD

      els.row.dataset.wrong = String(res.wrong)
      els.verdict.textContent = v.text
      els.verdict.dataset.state = v.state
      els.cal.textContent = res.calendar
      els.wkYear.textContent = res.week.slice(0, splitAt)
      els.wkYear.dataset.wrong = String(res.wrong)
      els.wkRest.textContent = res.week.slice(splitAt)

      if (res.wrong) {
        els.next.hidden = true
        els.next.textContent = ''
      } else {
        els.next.hidden = false
        els.next.textContent = `Next wrong day: ${formatShortUtc(nextWrongDay(d, els.rule))}`
      }
    }
  }
}

if (!customElements.get('week-year-figure')) {
  customElements.define('week-year-figure', WeekYearFigure)
}

export {}
