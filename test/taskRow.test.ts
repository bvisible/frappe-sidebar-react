//// Neoffice — added file (no upstream equivalent): the tests of src/taskRow.ts, the menu's row « Tasks ».
// The row opens the drawer of the tasks between colleagues (neoffice_theme tasks) from any page. Kept here: no address in the boot, no
// row; only the theme's own script is ever loaded, once; the number is what calls now, and a failed reading does not wipe it.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { COUNTS_METHOD, TASKS_EVENT, loadDoor, pressRow, readNow, tasksDoor, type TasksDoor } from '../src/taskRow.ts'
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

test('the number is what calls now, and nothing else is a number', () => {
    assert.equal(readNow({ now: 4, mine: 12 }), 4)
    assert.equal(readNow({ now: 0 }), 0)
    for (const said of [null, undefined, 'x', {}, { mine: 3 }, { now: 'many' }, { now: -1 }]) assert.equal(readNow(said), null)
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
    for (const size of [null, 'closed', 'rail', 'wide', 'panel']) pressRow(door(size))
    assert.deepEqual(said, ['open {}', 'open {}', 'open {}', 'open {}', 'close'])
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

test('the menu draws the row under « To validate », for whoever has tasks, with its number only when something calls', () => {
    const source = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')
    const row = source.slice(source.indexOf('{tasks.on && ('), source.indexOf('favorites — only appears'))
    assert.ok(source.indexOf('{rowShown(approvals) && (') < source.indexOf('{tasks.on && ('))
    assert.match(row, /tasks\.now > 0 && <span className="fc">/)
    assert.match(row, /onClick=\{\(\) => \{ tasks\.press\(\); if \(forceExpanded\) setMobileOpen\(false\) \}\}/)
    const hook = readFileSync(new URL('../src/SpaPanels.tsx', import.meta.url), 'utf8')
    assert.ok(hook.includes('if (!address) return'), 'no address: no listener, no request')
    assert.equal(COUNTS_METHOD, 'neoffice_theme.tasks.api.counts')
})
