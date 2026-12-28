//// Neoffice — added file (no upstream equivalent): the tests of src/taskRow.ts, the menu's row « Tasks ».
// The row opens the drawer of the tasks between colleagues (neoffice_theme tasks) from any page. Kept here: no address in the boot, no
// row; only the theme's own script is ever loaded, once; the number is all that waits, its colour and words what is new or urgent; a
// failed reading does not wipe it; the row is an entry of the menu, as wide as the others.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { COUNTS_METHOD, NO_TASKS, TASKS_EVENT, loadDoor, pressRow, readCounts, rowTip, rowWords, tasksDoor, toneOf, type TaskCounts, type TasksDoor } from '../src/taskRow.ts'
import { watchRow } from '../src/approvalRow.ts'

const DOOR = '/assets/neoffice_theme/js/tasks/door.js?v=1c772d1efd'
const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

test('the row exists only for an account whose boot gives the door of the drawer', () => {
    assert.equal(tasksDoor({ neo_tasks: DOOR }), DOOR)
    for (const boot of [undefined, null, {}, { neo_tasks: 1 }, { neo_tasks: '' }]) assert.equal(tasksDoor(boot), '')
})

test('an address that is not the theme\'s own script is no door', () => {
    for (const said of ['https://evil.example/door.js?v=1', '//evil.example/js/tasks/door.js?v=1', 'javascript:alert(1)',
        '/assets/neoffice_theme/js/tasks/../../x/door.js?v=1', '/files/door.js?v=1', `${DOOR}"><script>`, '/assets/neoffice_theme/js/tasks/door.js'])
        assert.equal(tasksDoor({ neo_tasks: said }), '', said)
})

/** `window.__` without a catalogue: the message in English, its figures in their place. */
const tr = (text: string, args?: (string | number)[]) => text.replace(/\{(\d+)\}/g, (_, i) => String(args?.[+i] ?? ''))
const said = (some: Partial<TaskCounts>): TaskCounts => ({ ...NO_TASKS, ...some })

test('the figures are the theme\'s, and nothing else is an answer', () => {
    assert.deepEqual(readCounts({ waiting: 6, now: 4, unseen: 2, urgent: 1, late: 1, today: 1, review: 0, asked: 1, mine: 12 }),
        said({ waiting: 6, now: 4, fresh: 2, urgent: 1, late: 1, today: 1, asked: 1 }))
    assert.deepEqual(readCounts({ now: 0 }), NO_TASKS)
    // a site that has the new menu and not yet the new theme: what calls today is what it can say
    assert.deepEqual(readCounts({ now: 3, unseen: 2 }), said({ waiting: 3, now: 3, fresh: 2 }))
    for (const answer of [null, undefined, 'x', {}, { mine: 3 }, { now: 'many' }, { now: null }, { now: -1 }]) assert.equal(readCounts(answer), null)
})

test('the colour says how much it presses: grey when all can wait, clay when something is new or for today, red when urgent', () => {
    assert.equal(toneOf(said({ waiting: 5 })), 'calm')
    assert.equal(toneOf(said({ waiting: 5, now: 1 })), 'news')
    assert.equal(toneOf(said({ waiting: 5, now: 1, fresh: 1 })), 'news')
    assert.equal(toneOf(said({ waiting: 5, now: 2, fresh: 1, urgent: 1 })), 'urgent')
})

test('beside the title, only what is new or urgent; the tip has every figure that is not nothing', () => {
    assert.deepEqual(rowWords(said({ waiting: 5, now: 1, today: 1 }), tr), [])
    assert.deepEqual(rowWords(said({ waiting: 5, now: 3, fresh: 2, urgent: 1 }), tr), [{ tone: 'urgent', text: '1 urgent' }, { tone: 'news', text: '2 new' }])
    assert.equal(rowTip(NO_TASKS, tr), 'Nothing waits for you.')
    assert.equal(rowTip(said({ waiting: 1 }), tr), '1 waits for you')
    assert.equal(rowTip(said({ waiting: 7, now: 5, fresh: 1, urgent: 3, late: 2, today: 1, review: 1, asked: 2 }), tr),
        '7 wait for you · 3 urgent · 1 new · 2 late · 1 for today · 1 to read · 2 questions')
})

test('the door is loaded once, by the page or by the menu, and asked again after a failure', async () => {
    const page: { neoTasks?: TasksDoor } = {}
    const door: TasksDoor = { open: () => {}, close: () => {}, screen: null }
    const asked: string[] = []
    let fails = true
    const get = loadDoor(page, DOOR, async (src) => {
        asked.push(src)
        if (fails) throw new Error('down')
        page.neoTasks = door
    })
    assert.equal(await get(), null)
    fails = false
    assert.deepEqual(await Promise.all([get(), get()]), [door, door])
    assert.equal(await get(), door)
    assert.deepEqual(asked, [DOOR, DOOR])

    // the desk has it already: nothing is loaded
    const desk = loadDoor({ neoTasks: door }, DOOR, () => { throw new Error('not here') })
    assert.equal(await desk(), door)
    assert.equal(await loadDoor({}, '', () => { throw new Error('not here') })(), null)
})

test('a click brings the drawer beside the page, and puts it away when it is there', () => {
    const said: string[] = []
    const door = (size: string | null): TasksDoor => ({
        open: (o) => said.push(`open ${JSON.stringify(o)}`), close: () => said.push('close'), screen: size === null ? null : { size: () => size },
    })
    for (const size of [null, 'closed', 'wide', 'panel']) pressRow(door(size))
    assert.deepEqual(said, ['open {}', 'open {}', 'open {}', 'close'])
})

test('the number is read at the start and on the drawer\'s word; a focus that fails keeps it, a refusal clears it', async () => {
    const target = new EventTarget()
    const shown: (number | null)[] = []
    const answers: (number | null)[] = [3, 2, null, null]
    let clock = 0
    let refused = false
    let asked = 0
    const watch = watchRow<number>({
        event: TASKS_EVENT, target, now: () => (clock += 5000), refused: () => refused,
        read: async () => answers[asked++], onRead: (said) => shown.push(said),
    })
    await settle()
    target.dispatchEvent(new Event(TASKS_EVENT))
    await settle()
    assert.deepEqual(shown, [3, 2])
    target.dispatchEvent(new Event('focus'))
    await settle()
    assert.deepEqual(shown, [3, 2], 'the network was away for an instant')
    refused = true
    target.dispatchEvent(new Event('focus'))
    await settle()
    assert.deepEqual(shown, [3, 2, null])
    watch.stop()
    target.dispatchEvent(new Event(TASKS_EVENT))
    await settle()
    assert.equal(asked, 4)
})

test('the menu draws the row under « To validate », for whoever has tasks, with the number of all that waits', () => {
    const source = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')
    const row = source.slice(source.indexOf('{tasks.on && ('), source.indexOf('favorites — only appears'))
    assert.ok(source.indexOf('{rowShown(approvals) && (') < source.indexOf('{tasks.on && ('))
    assert.match(row, /tasks\.counts\.waiting > 0 && <span className="fc">/)
    assert.match(row, /data-tone=\{toneOf\(tasks\.counts\)\}/)
    assert.match(row, /onClick=\{\(\) => \{ tasks\.press\(\); if \(forceExpanded\) setMobileOpen\(false\) \}\}/)
    const hook = readFileSync(new URL('../src/SpaPanels.tsx', import.meta.url), 'utf8')
    assert.ok(hook.includes('if (!address) return'), 'no address: no listener, no request')
    assert.equal(COUNTS_METHOD, 'neoffice_theme.tasks.api.counts')
})

test('the rows above the spaces are entries like them: no width, no margin and no height of their own', () => {
    const source = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')
    for (const row of ['nc-approvals-trigger', 'nc-tasks-trigger', 'nc-fav-trigger'])
        assert.ok(source.includes(`'nc-navitem', '${row}'`) || source.includes(`"nc-navitem ${row}"`), row)
    const css = readFileSync(new URL('../src/cockpit.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    const theirs = [...css.matchAll(/([^{}]*nc-(?:approvals|tasks|fav)-trigger[^{}]*)\{([^}]*)\}/g)]
    assert.ok(theirs.length > 5)
    for (const [, selector, rule] of theirs) {
        if (/ \.\w[\w-]*\s*$/.test(selector.split(',')[0])) continue // a part of the row: its number, its icon, its words
        assert.doesNotMatch(rule, /(^|[;\s])(width|margin|padding|height|font-size)\s*:/, selector.trim())
    }
})
