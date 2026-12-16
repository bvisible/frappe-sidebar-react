//// Neoffice — added file (no upstream equivalent): the tests of src/approvalRow.ts, the menu's row « To validate » (neoffice-maintenance#4082).
// Several people can be asked for their yes on a document (neoffice_theme approvals). The row of the menu tells the person that
// something waits for them and opens the queue. These tests keep four promises: without the boot's flag (no `neo_approvals`)
// the row costs nothing - no request, no listener, no drawing; it appears only while something waits; its panel shows
// the first three lines and « See all »; and a word a person typed (a title, a name) is only ever text.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
    APPROVALS_EVENT, APPROVALS_PAGE, PANEL_ROWS, approvalsOn, badgeText, metaLine, panelLines, readQueue, rowShown,
    watchApprovals, type ApprovalQueue,
} from '../src/approvalRow.ts'
import { deskPath } from '../src/pageNav.ts'

// What queue.get_queue answers (neoffice_theme approvals/queue.py): the reader's rows and the number that wait.
const row = (n: number, more: Record<string, unknown> = {}) => ({
    source: 'request', id: `REQ-${n}`, title: `Invoice ${n}`, amount: 1000 + n, currency: 'CHF', by: `Person ${n}`,
    since: '2026-12-14 08:00:00.123456', reason: '', can_decide_here: true, route: `/app/sales-invoice/INV-${n}`, ...more,
})
const answer = (n: number, more: Record<string, unknown> = {}) => ({
    awaiting_me: Array.from({ length: n }, (_, i) => row(i + 1, more)), asked_by_me: [], history: [], count: n,
})
const queueOf = (n: number, more: Record<string, unknown> = {}): ApprovalQueue => readQueue(answer(n, more))!

const tr = (text: string, args?: (string | number)[]) => text.replace(/\{(\d+)\}/g, (_, i) => String(args?.[+i] ?? ''))
const NOW = Date.parse('2026-12-14T10:00:00')

// A window that counts what is asked of it, and a reader that counts what it is asked.
function spyTarget() {
    const target = new EventTarget()
    const added: string[] = []
    const removed: string[] = []
    const add = target.addEventListener.bind(target)
    const remove = target.removeEventListener.bind(target)
    target.addEventListener = ((type: string, ...rest: [EventListenerOrEventListenerObject | null, ...unknown[]]) => { added.push(type); return add(type, ...(rest as [EventListenerOrEventListenerObject])) }) as typeof target.addEventListener
    target.removeEventListener = ((type: string, ...rest: [EventListenerOrEventListenerObject | null, ...unknown[]]) => { removed.push(type); return remove(type, ...(rest as [EventListenerOrEventListenerObject])) }) as typeof target.removeEventListener
    return { target, added, removed }
}
function reader(...answers: unknown[]) {
    const calls = { n: 0 }
    const read = async () => {
        calls.n++
        const next = answers.length > 1 ? answers.shift() : answers[0]
        if (next instanceof Error) throw next
        return next as ApprovalQueue | null
    }
    return { calls, read }
}
const settle = () => new Promise(resolve => setTimeout(resolve, 5))

// ---- no flag in the boot: nothing at all ----------------------------------------------------------------------------------

for (const [name, boot] of [
    ['no boot at all (an app without frappe.boot)', undefined],
    ['a null boot', null],
    ['a boot without the flag (a portal account)', { user: { name: 'someone' } }],
    ['the flag at 0', { neo_approvals: 0 }],
] as const) {
    test(`${name}: the row asks nothing, listens to nothing, and shows nothing`, async () => {
        const { target, added } = spyTarget()
        const { calls, read } = reader(queueOf(5))
        const seen: unknown[] = []
        assert.equal(approvalsOn(boot), false)
        const stop = watchApprovals({ boot, read, target, onQueue: q => seen.push(q) })
        target.dispatchEvent(new Event(APPROVALS_EVENT))
        await settle()
        assert.equal(calls.n, 0, 'no request: get_queue is never called to find out whether there is something to ask')
        assert.deepEqual(added, [], 'no listener is added')
        assert.deepEqual(seen, [], 'nothing is told to the menu')
        stop()
    })
}

test('the flag the theme puts in the boot for a desk account turns the row on', () => {
    assert.equal(approvalsOn({ neo_approvals: 1 }), true)
})

// ---- the row: only while something waits -----------------------------------------------------------------------------

test('count 0: no row; count 5: a row', () => {
    assert.equal(rowShown(queueOf(0)), false)
    assert.equal(rowShown(null), false, 'nothing read: nothing shown')
    assert.equal(rowShown(queueOf(5)), true)
})

test('the badge says the count, and 99+ above 99', () => {
    assert.equal(badgeText(5), '5')
    assert.equal(badgeText(1), '1')
    assert.equal(badgeText(99), '99')
    assert.equal(badgeText(100), '99+')
    assert.equal(badgeText(4082), '99+')
    assert.equal(badgeText(0), '')
    assert.equal(badgeText(-3), '')
    assert.equal(badgeText(Number.NaN), '')
})

test('the count is the server\'s own number of rows that wait for the reader', () => {
    assert.equal(queueOf(5).count, 5)
    assert.equal(readQueue({ ...answer(2), count: 7 })!.count, 7, 'the server\'s count, not the lines it sent')
    assert.equal(readQueue({ awaiting_me: answer(2).awaiting_me })!.count, 2, 'without a count, the lines')
})

test('an answer that is not a queue is nothing, not a crash', () => {
    for (const bad of [null, undefined, 'x', 3, [], {}, { awaiting_me: 'no' }, { count: 4 }]) {
        assert.equal(readQueue(bad), null, JSON.stringify(bad))
    }
})

// ---- the panel -------------------------------------------------------------------------------------------------------

test('the panel shows the first three lines only, in the server\'s order', () => {
    const lines = panelLines(queueOf(5), { now: NOW, locale: 'en' })
    assert.equal(PANEL_ROWS, 3)
    assert.equal(lines.length, 3)
    assert.deepEqual(lines.map(l => l.title), ['Invoice 1', 'Invoice 2', 'Invoice 3'])
    assert.equal(panelLines(queueOf(2), { now: NOW, locale: 'en' }).length, 2)
    assert.equal(panelLines(queueOf(0), { now: NOW, locale: 'en' }).length, 0)
    assert.equal(panelLines(null, { now: NOW, locale: 'en' }).length, 0)
})

test('a line says what it is, who asked, since when, and the amount if there is one', () => {
    const [line] = panelLines(queueOf(1), { now: NOW, locale: 'en' })
    assert.equal(line.title, 'Invoice 1')
    assert.equal(line.by, 'Person 1')
    assert.equal(line.since, '2 hours ago')
    assert.match(line.amount, /1[\s  ’',.]?001/)
    assert.match(line.amount, /CHF/)
    assert.equal(metaLine(line, tr), 'Asked by Person 1 · 2 hours ago')
    const [none] = panelLines(queueOf(1, { amount: null, currency: null }), { now: NOW, locale: 'en' })
    assert.equal(none.amount, '', 'no amount: nothing written')
    const [zero] = panelLines(queueOf(1, { amount: 0 }), { now: NOW, locale: 'en' })
    assert.equal(zero.amount, '', 'an amount of nothing is not worth a line')
})

test('the amount is written the way the desk writes it when the desk can, and plainly when it cannot', () => {
    const asked: unknown[][] = []
    const [line] = panelLines(queueOf(1), {
        now: NOW, locale: 'en', formatMoney: (amount, currency) => { asked.push([amount, currency]); return `${currency} ${amount}!` },
    })
    assert.equal(line.amount, 'CHF 1001!')
    assert.deepEqual(asked, [[1001, 'CHF']])
    const [broken] = panelLines(queueOf(1), { now: NOW, locale: 'en', formatMoney: () => { throw new Error('no format') } })
    assert.match(broken.amount, /CHF/, 'a desk formatter that fails does not take the panel with it')
})

test('the time since is the desk\'s own words when the desk has them, and the browser\'s otherwise', () => {
    const [desk] = panelLines(queueOf(1), { now: NOW, locale: 'fr', pretty: () => 'il y a 2 heures' })
    assert.equal(desk.since, 'il y a 2 heures')
    const [fr] = panelLines(queueOf(1), { now: NOW, locale: 'fr' })
    assert.match(fr.since, /2\s*h/)
    const [now] = panelLines(queueOf(1, { since: '2026-12-14 10:00:00' }), { now: NOW, locale: 'en' })
    assert.match(now.since, /now|just/i)
    const [old] = panelLines(queueOf(1, { since: '2026-01-02 09:00:00' }), { now: NOW, locale: 'en' })
    assert.match(old.since, /Jan/)
    const [bad] = panelLines(queueOf(1, { since: 'not a date' }), { now: NOW, locale: 'en' })
    assert.equal(bad.since, '', 'a stamp that cannot be read says nothing')
})

test('a proposal of Nora says so instead of a person', () => {
    const [card] = panelLines(queueOf(1, { source: 'nora_card', by: '', route: '' }), { now: NOW, locale: 'en' })
    assert.equal(metaLine(card, tr), 'Prepared by Nora · 2 hours ago')
})

test('each line opens its own page; a line with no page opens the queue; so does an address that is not one of the desk', () => {
    const lines = panelLines(queueOf(3, {}), { now: NOW, locale: 'en' })
    assert.deepEqual(lines.map(l => l.route), ['/app/sales-invoice/INV-1', '/app/sales-invoice/INV-2', '/app/sales-invoice/INV-3'])
    const [empty] = panelLines(queueOf(1, { route: '' }), { now: NOW, locale: 'en' })
    assert.equal(empty.route, APPROVALS_PAGE, 'an empty route falls back to the page')
    const [blank] = panelLines(queueOf(1, { route: '   ' }), { now: NOW, locale: 'en' })
    assert.equal(blank.route, APPROVALS_PAGE)
    for (const odd of ['javascript:alert(1)', '//elsewhere.example/app/x', 'https://elsewhere.example/app/x', 'sales-invoice/INV-1']) {
        const [line] = panelLines(queueOf(1, { route: odd }), { now: NOW, locale: 'en' })
        assert.equal(line.route, APPROVALS_PAGE, `${odd} is not a page of the desk`)
    }
})

test('the page is in the cockpit\'s spelling, and a route written the Frappe 16 way is respelt through deskPath', () => {
    assert.equal(APPROVALS_PAGE, '/app/approvals')
    const [line] = panelLines(queueOf(1, { route: '/desk/sales-invoice/INV-1' }), { now: NOW, locale: 'en', spell: deskPath })
    assert.equal(line.route, '/app/sales-invoice/INV-1')
})

test('a hostile title, name or reason is carried as the text it is, never as markup', () => {
    const evil = '<img src=x onerror=alert(1)>'
    const [line] = panelLines(queueOf(1, { title: evil, by: '<b>boss</b>', reason: '"><script>1</script>' }), { now: NOW, locale: 'en' })
    assert.equal(line.title, evil, 'the very characters, not escaped, not stripped: React writes them as text')
    assert.equal(line.by, '<b>boss</b>')
    assert.equal(metaLine(line, tr), 'Asked by <b>boss</b> · 2 hours ago')
})

test('a line with no title is still a line: it carries the request\'s number', () => {
    const [line] = panelLines(queueOf(1, { title: '' }), { now: NOW, locale: 'en' })
    assert.equal(line.title, 'REQ-1')
})

// ---- the reading: once at the start, again when an approval changes --------------------------------------------------

test('with the flag on, the queue is read once at the start and told to the menu', async () => {
    const { target, added } = spyTarget()
    const { calls, read } = reader(queueOf(5))
    const seen: (ApprovalQueue | null)[] = []
    watchApprovals({ boot: { neo_approvals: 1 }, read, target, onQueue: q => seen.push(q) })
    await settle()
    assert.equal(calls.n, 1)
    assert.deepEqual(added, [APPROVALS_EVENT], 'one listener, on the theme\'s event')
    assert.equal(APPROVALS_EVENT, 'nf-approvals-changed')
    assert.equal(seen.length, 1)
    assert.equal(seen[0]!.count, 5)
})

test('the theme\'s event makes one more reading, and the menu follows without a timer', async () => {
    const { target } = spyTarget()
    const { calls, read } = reader(queueOf(5), queueOf(4))
    const seen: (ApprovalQueue | null)[] = []
    watchApprovals({ boot: { neo_approvals: 1 }, read, target, onQueue: q => seen.push(q) })
    await settle()
    target.dispatchEvent(new Event(APPROVALS_EVENT))
    await settle()
    assert.equal(calls.n, 2, 'one event, one reading')
    assert.deepEqual(seen.map(q => q && q.count), [5, 4])
})

test('events that come while a reading is on its way make one more reading, not one each', async () => {
    const { target } = spyTarget()
    let release: (q: ApprovalQueue) => void = () => {}
    let n = 0
    const read = () => { n++; return n === 1 ? new Promise<ApprovalQueue>(r => { release = r }) : Promise.resolve(queueOf(2)) }
    const seen: (ApprovalQueue | null)[] = []
    watchApprovals({ boot: { neo_approvals: 1 }, read, target, onQueue: q => seen.push(q) })
    for (let i = 0; i < 4; i++) target.dispatchEvent(new Event(APPROVALS_EVENT))
    assert.equal(n, 1, 'the first reading is still on its way: nobody asks in parallel')
    release(queueOf(3))
    await settle()
    assert.equal(n, 2, 'four events became one more reading, so that the last word of the server is the one shown')
    assert.equal(seen.at(-1)!.count, 2)
})

test('a failed or refused reading hides the row, silently', async () => {
    for (const failure of [null, new Error('403 PermissionError'), readQueue({ nothing: true })]) {
        const { target } = spyTarget()
        const { read } = reader(queueOf(5), failure)
        const seen: (ApprovalQueue | null)[] = []
        watchApprovals({ boot: { neo_approvals: 1 }, read, target, onQueue: q => seen.push(q) })
        await settle()
        assert.equal(rowShown(seen.at(-1) ?? null), true)
        target.dispatchEvent(new Event(APPROVALS_EVENT))
        await settle()
        assert.equal(seen.length, 2, 'the menu was told')
        assert.equal(seen.at(-1), null, 'a reading that failed leaves nothing to show')
        assert.equal(rowShown(seen.at(-1)!), false)
    }
})

test('a reading that fails at the very start leaves the row hidden and the cockpit up', async () => {
    const { target } = spyTarget()
    const seen: (ApprovalQueue | null)[] = []
    const stop = watchApprovals({ boot: { neo_approvals: 1 }, read: () => Promise.reject(new Error('network down')), target, onQueue: q => seen.push(q) })
    await settle()
    assert.deepEqual(seen, [null])
    stop()
})

test('when the menu goes away the listener goes with it, and a late answer is not told to anyone', async () => {
    const { target, removed } = spyTarget()
    let release: (q: ApprovalQueue) => void = () => {}
    const read = () => new Promise<ApprovalQueue>(r => { release = r })
    const seen: (ApprovalQueue | null)[] = []
    const stop = watchApprovals({ boot: { neo_approvals: 1 }, read, target, onQueue: q => seen.push(q) })
    stop()
    assert.deepEqual(removed, [APPROVALS_EVENT])
    release(queueOf(5))
    await settle()
    assert.deepEqual(seen, [])
    stop()
})

// ---- where it is wired -----------------------------------------------------------------------------------------------

const cockpit = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')
const panels = readFileSync(new URL('../src/SpaPanels.tsx', import.meta.url), 'utf8')
const pure = readFileSync(new URL('../src/approvalRow.ts', import.meta.url), 'utf8')
const css = readFileSync(new URL('../src/cockpit.css', import.meta.url), 'utf8')
const pkg = readFileSync(new URL('../package.json', import.meta.url), 'utf8')
// ok(regex.test()) and not assert.match(): a failure of the latter prints the whole source file
const has = (text: string, pattern: RegExp) => pattern.test(text)

test('the menu draws the row only through the rule, above the favourites, and the panel only while the row is there', () => {
    assert.ok(has(cockpit, /useApprovals\(\)/), 'the cockpit reads the queue through the hook')
    assert.ok(has(cockpit, /rowShown\(approvals\) && \(/), 'the row is drawn under rowShown')
    assert.equal(cockpit.split('nc-approvals-trigger').length - 1, 1, 'one row')
    assert.ok(cockpit.indexOf('nc-approvals-trigger') < cockpit.indexOf("cn('nc-fav-trigger', openPanel === 'favorites'"), 'it stands above the favourites')
    assert.ok(has(cockpit, /openPanel === 'approvals' && rowShown\(approvals\)/), 'the panel follows the row')
    assert.ok(has(cockpit, /<ApprovalsPanel /), 'the panel is the one of SpaPanels.tsx')
})

test('the hook asks through the guarded reader, with the theme\'s event, and starts no timer and no observer', () => {
    assert.ok(has(panels, /export function useApprovals\(/))
    assert.ok(has(panels, /export async function fetchApprovals\(/))
    assert.ok(has(panels, /api<unknown>\('neoffice_theme\.approvals\.queue\.get_queue'\)/), 'through api(), the ledger of refused polls')
    const hook = panels.slice(panels.indexOf('export function useApprovals('), panels.indexOf('export function ApprovalsPanel('))
    assert.ok(hook.length > 50, 'the hook was found')
    assert.ok(!has(hook, /setInterval|setTimeout|MutationObserver|requestAnimationFrame/), 'rule I11: no timer, no observer over the desk')
    assert.ok(!has(pure, /setInterval|MutationObserver|requestAnimationFrame/), 'nor in the rule')
    assert.ok(has(pure, /target\.addEventListener\(APPROVALS_EVENT/), 'it follows the theme\'s event')
})

test('the panel writes every word as text and every address through the cockpit\'s own way of going', () => {
    const panel = panels.slice(panels.indexOf('export function ApprovalsPanel('))
    assert.ok(panel.length > 50, 'the panel was found')
    // (the notifications' own panel, upstream's, writes a subject as markup: that is not this one)
    const mine = panels.slice(panels.indexOf('export async function fetchApprovals('))
    assert.ok(mine.length > 50, 'the approvals\' part was found')
    assert.ok(!has(mine, /dangerouslySetInnerHTML|innerHTML/), 'no markup is ever written from a string')
    assert.ok(!has(pure, /innerHTML/), 'nor in the rule')
    assert.ok(has(panel, /onNavigate\(/), 'a click goes through the cockpit\'s navigate')
    assert.ok(has(panel, /plainClick\(/), 'a ⌘-click or a middle click is the browser\'s: the row is a real link')
    assert.ok(!has(panel, /\/app\//), 'no address of the desk written by hand in the panel')
})

test('the texts are the cockpit\'s translated ones, in English, and the ones the theme already knows', () => {
    const wired = cockpit + panels
    for (const msgid of ["'To validate'", "'See all'"]) assert.ok(wired.includes(`tr(${msgid}`), msgid)
    assert.ok(has(pure, /tr\('Asked by \{0\}', \[line\.by\]\)/))
    assert.ok(has(pure, /tr\('Prepared by Nora'\)/))
})

test('the look: the favourites\' row, with a clay count, and the number stays visible on the folded rail', () => {
    assert.ok(has(css, /\.nc-approvals-trigger \.fc \{/), 'the count of the unfolded row')
    assert.ok(has(css, /\.nc-side\.collapsed \.nc-approvals-trigger \.fc \{/), 'the badge of the folded rail')
    assert.ok(has(css, /^\/\* \/\/\/\/ Neoffice — .*To validate/m), 'the rules carry the fork marker and its reason')
})

test('the test is in `npm test`', () => {
    assert.ok(has(pkg, /test\/approvalRow\.test\.ts/))
})

// ---- fix round 1: under a finger, 44 px; and every edit of a line that is not ours is marked --------------------------------------

/** The text of the rules that name `selector`, outside any @media block and outside the desk's touch mode (`html.neo-touch`): what a
 *  mouse sees. */
function plainRulesOf(selector: string): string {
    const outsideMedia = css.replace(/@media [^{]+\{[\s\S]*?\n\}\n/g, '')
    return outsideMedia.split('\n').filter(line => line.includes(selector) && !line.startsWith('html.neo-touch')).join('\n')
}

test('under a finger the row is 44 px: a coarse pointer, or the desk\'s touch mode', () => {
    const coarse = css.match(/@media \(pointer: coarse\) \{[\s\S]*?\n\}/)
    assert.ok(coarse, 'the coarse pointer block was found')
    assert.ok(has(coarse![0], /^\s+\.nc-approvals-trigger \{ min-height: 44px; \}$/m), 'a coarse pointer: 44 px (min-height wins over the 34 px of the panel menu)')
    assert.ok(has(css, /^html\.neo-touch \.nc-approvals-trigger \{ min-height: 44px; \}$/m), 'the desk\'s touch mode: 44 px')
})

test('the phone drawer\'s copy of the row is 44 px whatever the pointer, like the drawer\'s own rows', () => {
    assert.ok(has(css, /^\.nc-drawer \.nc-approvals-trigger \{ min-height: 44px; \}$/m), 'drawer rule')
})

test('on a desktop with a mouse the row does not grow: outside touch and the drawer, no height of its own', () => {
    const plain = plainRulesOf('.nc-approvals-trigger').split('\n').filter(line => !line.startsWith('.nc-drawer ')).join('\n')
    assert.ok(!has(plain, /min-height|[^-]height: 4\d/), 'no height of its own outside the touch rules and the drawer')
})

test('the folded rail\'s badge follows the icon when the row grows under a finger', () => {
    assert.ok(has(css, /\.nc-side\.collapsed \.nc-approvals-trigger \.fc \{[^}]*top: calc\(50% - 15px\)/), 'the badge sits by the row\'s middle, not by its top edge')
})

// the marker `//// Neoffice` on the line of an edit of existing code, or on one of the lines just above it
const markedNear = (source: string, needle: string, above = 3) => {
    const lines = source.split('\n')
    const at = lines.findIndex(line => line.includes(needle))
    return at >= 0 && lines.slice(Math.max(0, at - above), at + 1).some(line => line.includes('//// Neoffice'))
}

test('the three edits in place of existing lines carry their marker and their reason', () => {
    assert.ok(markedNear(panels, "AlarmClock, ArrowRight } from 'lucide-react'", 1), 'the lucide import of SpaPanels.tsx')
    assert.ok(markedNear(cockpit, "| 'events' | 'approvals'>(null)", 4), 'the openPanel union of NeoCockpit.tsx')
    assert.ok(markedNear(cockpit, "openPanel === 'events' || openPanel === 'approvals')", 3), 'the showPanels condition of NeoCockpit.tsx')
})
