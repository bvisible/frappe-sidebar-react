//// Neoffice — added file (no upstream equivalent): the menu's row « To validate » (neoffice-maintenance#4082).
//
// Several people can be asked for their yes on a document (neoffice_theme `approvals`). The row of the menu tells the person
// that something waits for them and opens the queue: the first three lines and « See all ». This file holds the pure parts,
// which the tests run in Node: whether the row exists at all, what it reads and when, what it says. SpaPanels.tsx draws the panel
// and reads the queue (`useApprovals`, `fetchApprovals`), NeoCockpit.tsx draws the row, cockpit.css gives it its look.
//
// The row costs nothing where there is nothing to ask. The theme puts `frappe.boot.neo_approvals` in the boot of a desk account
// and nowhere else (not in a portal account's, nor an app that has no `frappe.boot`): without it nothing here asks, listens or
// draws - and `get_queue` is never called to find out whether there is something to ask. With it, the queue is read
// once at the start and again when the theme says an approval changed (`nf-approvals-changed`, `frappe.neo_approvals.changed()`
// of approval_form.js: after every request and answer, and on the realtime event the server publishes) - no timer, no observer
// over the desk (rule I11 of the interface).
//
// That event is the desk's own: a Vue app (Mint, Raven, LMS, Drive) loads the cockpit but not the theme's approval_notice.js, so
// its open page kept the count it read at load. It reads again, still without a timer, when the page is shown again, when its window
// gets the focus and when the panel is opened (`shouldReread` decides: never while a reading is on its way, nor within 2 s of the
// last answer, so that the focus and the visibility that come together with a tab make one reading). Those re-reads fire when the network
// is flaky (a wake from sleep, a tab restored): one that fails leaves the row as it was, and only a refusal (401, 403: the ledger of
// refused polls) takes it away; the theme's own event keeps its word, a reading that fails shows nothing.
//
// What a person typed (a title, a name) is only ever text: this file never builds markup, and React writes what it hands over.

/** The theme's event: an approval was asked, answered, refused or recalled (`document`, bubbling to `window`). */
export const APPROVALS_EVENT = 'nf-approvals-changed'
/** The queue's page, in the cockpit's own spelling of a desk address (`navigate` and `deskPath` put it right for the running Frappe). */
export const APPROVALS_PAGE = '/app/approvals'
/** The lines the panel shows before « See all ». */
export const PANEL_ROWS = 3
/** The badge never says more than this: above, « 99+ ». */
export const BADGE_MAX = 99
/** The window's own event: the cockpit is in front of the reader again. */
export const FOCUS_EVENT = 'focus'
/** The page's event: it was hidden or shown (`visibilityState` says which). */
export const VISIBILITY_EVENT = 'visibilitychange'
/** A re-read that the page asks for itself waits at least this long (ms) after the last answer. */
export const REREAD_GAP_MS = 2000
/** The theme's method that answers the reader's queue (neoffice_theme approvals/queue.py): what is read, and the key of its poll in the ledger of refusals. */
export const QUEUE_METHOD = 'neoffice_theme.approvals.queue.get_queue'

/** A line of the queue's `awaiting_me`, as far as the menu reads it (neoffice_theme approvals/queue.py `_row`). */
export interface QueueRow {
    /** `request` (a document's approval) or `nora_card` (a proposal of Nora's). */
    source: string
    id: string
    title: string
    amount: number | null
    currency: string
    by: string
    since: string
    /** A desk address of the document, or '' (a proposal of Nora's may have none). */
    route: string
}

export interface ApprovalQueue {
    /** How many lines wait for the reader's yes: the server's own number. */
    count: number
    rows: QueueRow[]
}

/** A line of the panel: words ready to be written as text. */
export interface ApprovalLine {
    id: string
    source: string
    title: string
    by: string
    since: string
    amount: string
    route: string
}

/** Whether the menu has a row at all: the boot's flag, put there by the theme for a desk account. */
export function approvalsOn(boot: unknown): boolean {
    return Boolean(boot && typeof boot === 'object' && (boot as { neo_approvals?: unknown }).neo_approvals)
}

const text = (value: unknown): string => (value == null ? '' : String(value))

function cleanRow(raw: Record<string, unknown>): QueueRow {
    const amount = raw.amount == null || raw.amount === '' ? NaN : Number(raw.amount)
    return {
        source: text(raw.source),
        id: text(raw.id),
        title: text(raw.title),
        amount: Number.isFinite(amount) ? amount : null,
        currency: text(raw.currency),
        by: text(raw.by),
        since: text(raw.since),
        route: text(raw.route),
    }
}

/** What `get_queue` answered, in the shape the menu uses; null when it is not a queue (a refusal, an error, nothing). */
export function readQueue(message: unknown): ApprovalQueue | null {
    if (!message || typeof message !== 'object') return null
    const { awaiting_me, count } = message as { awaiting_me?: unknown; count?: unknown }
    if (!Array.isArray(awaiting_me)) return null
    const rows = awaiting_me.filter((r): r is Record<string, unknown> => Boolean(r) && typeof r === 'object').map(cleanRow)
    const said = count == null ? NaN : Number(count)
    return { count: Number.isFinite(said) && said >= 0 ? Math.floor(said) : rows.length, rows }
}

/** The row is there only while something waits for the reader's yes. A reading that failed leaves nothing to show. */
export function rowShown(queue: ApprovalQueue | null): boolean {
    return Boolean(queue && queue.count > 0)
}

/** The number on the row: what waits, « 99+ » above 99, nothing for nothing. */
export function badgeText(count: number): string {
    if (!(count > 0)) return ''
    return count > BADGE_MAX ? `${BADGE_MAX}+` : String(Math.floor(count))
}

export interface LineOptions {
    /** The clock, in milliseconds (a test's, or `Date.now()`). */
    now?: number
    /** The reader's language, for the browser's own words and numbers. */
    locale?: string
    /** The desk's own way of writing an amount (`format_currency`: the number format of the site); the browser's where it has none. */
    formatMoney?: (amount: number, currency?: string) => string
    /** The desk's own « 2 hours ago » (`frappe.datetime.prettyDate`, which reads the stamp in the reader's time zone). */
    pretty?: (stamp: string) => string
    /** A desk address in the cockpit's spelling (`deskPath`: Frappe 16 writes /desk where Frappe 15 writes /app). */
    spell?: (route: string) => string
}

/** The page a line opens: its own, or the queue when it has none or when what it has is not an address of this desk. */
function routeOf(raw: string, spell?: (route: string) => string): string {
    const route = raw.trim()
    const spelt = route && spell ? spell(route) : route
    // one slash and then a path: never a scheme (javascript:, https:), never `//host`, never nothing
    return /^\/(?!\/)/.test(spelt) ? spelt : APPROVALS_PAGE
}

function plainMoney(amount: number, currency: string, locale?: string): string {
    try {
        if (/^[A-Za-z]{3}$/.test(currency)) return new Intl.NumberFormat(locale, { style: 'currency', currency: currency.toUpperCase() }).format(amount)
    } catch { /* a code the browser does not know: written as it comes */ }
    return `${amount.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`.trim()
}

/** An amount as a person reads it; nothing for a line that has none (a zero is not worth a line). */
function amountText(amount: number | null, currency: string, o: LineOptions): string {
    if (amount === null || !Number.isFinite(amount) || amount === 0) return ''
    if (o.formatMoney) {
        try {
            const written = o.formatMoney(amount, currency || undefined)
            if (typeof written === 'string' && written.trim()) return written
        } catch { /* the desk's formatter failed: the browser's */ }
    }
    return plainMoney(amount, currency, o.locale)
}

/** « 2 hours ago »: the desk's words when it has them, the browser's otherwise; '' for a stamp that cannot be read. */
function sinceText(stamp: string, o: LineOptions): string {
    if (!stamp.trim()) return ''
    if (o.pretty) {
        try {
            const written = o.pretty(stamp)
            if (typeof written === 'string' && written.trim()) return written
        } catch { /* the desk could not say: the browser's */ }
    }
    // « 2026-12-14 08:00:00.123456 », the server's own spelling: Date wants a T, and at most three decimals
    const at = Date.parse(stamp.trim().replace(' ', 'T').replace(/(\.\d{3})\d+/, '$1'))
    if (Number.isNaN(at)) return ''
    const seconds = Math.max(0, ((o.now ?? Date.now()) - at) / 1000)
    try {
        const said = new Intl.RelativeTimeFormat(o.locale, { numeric: 'auto' })
        if (seconds < 45) return said.format(0, 'second')
        const minutes = Math.round(seconds / 60)
        if (minutes < 60) return said.format(-minutes, 'minute')
        const hours = Math.round(seconds / 3600)
        if (hours < 24) return said.format(-hours, 'hour')
        const days = Math.round(seconds / 86400)
        if (days < 30) return said.format(-days, 'day')
    } catch { /* no relative words: the date */ }
    return new Date(at).toLocaleDateString(o.locale, { day: 'numeric', month: 'short' })
}

/** The first lines of the panel, in the server's order (the latest first). */
export function panelLines(queue: ApprovalQueue | null, o: LineOptions = {}): ApprovalLine[] {
    if (!queue) return []
    return queue.rows.slice(0, PANEL_ROWS).map(row => ({
        id: row.id,
        source: row.source,
        title: row.title || row.id,
        by: row.by,
        since: sinceText(row.since, o),
        amount: amountText(row.amount, row.currency, o),
        route: routeOf(row.route, o.spell),
    }))
}

/** Who asked and since when, under the title: « Asked by … · 2 hours ago » (the words the theme's own page uses). */
export function metaLine(line: ApprovalLine, tr: (text: string, args?: (string | number)[]) => string): string {
    const who = line.source === 'nora_card' ? tr('Prepared by Nora') : line.by ? tr('Asked by {0}', [line.by]) : ''
    return [who, line.since].filter(Boolean).join(' · ')
}

/** What the decision to read again looks at: whether a reading is on its way, and when the last one was answered (the clock's
 *  milliseconds; null before the first answer). A reading that failed was answered too. */
export interface ReadingState {
    reading: boolean
    lastAnswerAt: number | null
}

/** Whether a re-read that the page asks for itself (shown again, focused, panel opened) is worth a request now: not while a
 *  reading is on its way, not within 2 s of the last answer, otherwise yes. A clock that went back cannot say it is too soon. */
export function shouldReread(state: ReadingState, now: number, gap: number = REREAD_GAP_MS): boolean {
    if (state.reading) return false
    if (state.lastAnswerAt === null) return true
    const elapsed = now - state.lastAnswerAt
    return elapsed < 0 || elapsed >= gap
}

/** The page whose visibility is heard (`document`). */
export type PageLike = Pick<EventTarget, 'addEventListener' | 'removeEventListener'> & { readonly visibilityState: string }

export interface WatchOptions {
    /** `frappe.boot`, or what stands in for it. */
    boot: unknown
    /** The reading of the queue: a queue, or null when it was refused or failed. */
    read: () => Promise<ApprovalQueue | null>
    /** Whether the server refused the reading (401 or 403: the ledger of refused polls says it), asked when a reading failed. */
    refused?: () => boolean
    /** Where the theme's event and the focus are heard: the window (the theme's event is sent on `document` and bubbles up to it). */
    target: Pick<EventTarget, 'addEventListener' | 'removeEventListener'>
    /** Where the page's coming back into view is heard: the document. Without it only the window's events read again. */
    page?: PageLike
    /** The clock, in milliseconds; `Date.now` when not given (a test gives its own). */
    now?: () => number
    onQueue: (queue: ApprovalQueue | null) => void
}

export interface ApprovalsWatch {
    /** Stops listening; an answer that is still on its way is told to nobody. */
    stop: () => void
    /** Asks for a re-read the way the page does (the panel was opened): taken or skipped by `shouldReread`. */
    reread: () => void
}

const NOTHING: ApprovalsWatch = { stop: () => {}, reread: () => {} }

/** Reads the queue once, then again each time the theme says an approval changed, and each time the page is shown again, gets the
 *  focus or opens the panel (`reread`; skipped by `shouldReread`). Returns what stops it and the handle that reads again. With the
 *  boot's flag absent it does nothing at all: no reading, no listener. A change the theme tells while a reading is on its way
 *  makes one more reading after it (the last word of the server is the one shown), never one in parallel; a re-read the page asks
 *  for in the same moment is simply skipped. A reading the theme's word asked for (and the first one) that fails tells null. A
 *  re-read the page asked for (focus, shown again, panel opened) fires just when the network is flaky (a wake from sleep, a tab
 *  restored): when it fails the row keeps the queue it showed, unless the server refused it (`refused`: the ledger's word, 401 or
 *  403 - rights lost, session over), which still hides the row. */
export function watchApprovals(o: WatchOptions): ApprovalsWatch {
    return approvalsOn(o.boot) ? watchRow<ApprovalQueue>({ ...o, event: APPROVALS_EVENT, onRead: o.onQueue }) : NOTHING
}

/** A row of the menu that shows what the server says (`read`), as described above: the approvals, and the tasks (taskRow.ts). */
export interface RowOptions<T> extends Omit<WatchOptions, 'boot' | 'read' | 'onQueue'> {
    /** The event that says it changed, heard on `target`. */
    event: string
    read: () => Promise<T | null>
    onRead: (said: T | null) => void
}

export function watchRow<T>(o: RowOptions<T>): ApprovalsWatch {
    const clock = o.now ?? Date.now
    let alive = true
    let reading = false
    let again = false
    let lastAnswerAt: number | null = null
    const refusedNow = (): boolean => { try { return Boolean(o.refused?.()) } catch { return false } }
    /** `byPage`: the reading was asked by the page itself (focus, shown again, panel opened), not by the theme's word. */
    const load = (byPage: boolean) => {
        if (!alive) return
        if (reading) { if (!byPage) again = true; return }
        reading = true
        let asked: Promise<T | null>
        try { asked = Promise.resolve(o.read()) } catch { asked = Promise.resolve(null) }
        asked.catch(() => null).then(said => {
            reading = false
            lastAnswerAt = clock()
            if (!alive) return
            if (said !== null || !byPage || refusedNow()) o.onRead(said)
            if (again) { again = false; load(false) }
        })
    }
    const changed = () => load(false)
    const reread = () => { if (alive && shouldReread({ reading, lastAnswerAt }, clock())) load(true) }
    const shown = () => { if (o.page && o.page.visibilityState === 'visible') reread() }
    o.target.addEventListener(o.event, changed)
    o.target.addEventListener(FOCUS_EVENT, reread)
    o.page?.addEventListener(VISIBILITY_EVENT, shown)
    load(false)
    return {
        stop: () => {
            if (!alive) return
            alive = false
            o.target.removeEventListener(o.event, changed)
            o.target.removeEventListener(FOCUS_EVENT, reread)
            o.page?.removeEventListener(VISIBILITY_EVENT, shown)
        },
        reread,
    }
}

/** What takes the focus back when Escape closes the panel: the row the reader used, which the click kept (the menu is drawn twice,
 *  and the phone's drawer is off screen: a `ref` in the markup would point at the wrong one). A row that left the page, or none,
 *  takes nothing. Says whether it took it. */
export function giveFocusBack(row: { isConnected: boolean; focus: (options?: FocusOptions) => void } | null): boolean {
    if (!row || !row.isConnected) return false
    row.focus({ preventScroll: true })
    return true
}
