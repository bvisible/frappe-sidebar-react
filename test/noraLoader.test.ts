//// Neoffice — added file (no upstream equivalent): the tests of src/noraLoader.ts (Nora's door away from the desk).
// ONE loader (20.12.2026): nora's door `nora.shell_bar` (nora_shell_bar.js) loads the desk's answering bar and her
// conversation off the desk. The cockpit used to carry a second loader (jQuery, a shim of frappe, every file of the
// conversation by `quick_chat_assets`): on a page that already had the door, a click on the Nora button loaded every file a
// second time and two of them threw « Identifier … has already been declared ». These tests pin that the cockpit loads the
// door's file and nothing else (the list is nora's, `shell_bar_assets`), refuses anything that is not nora's own, loads
// once, never loads a second copy over a page that carries one, and then only calls the door.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadShellBar, openNoraQuickChat, openNoraSearchBar, warmNoraBar } from '../src/noraLoader.ts'

const DOOR_FILES = ['/assets/nora/js/nora_shell_bar.js?v=9']
const METHOD = '/api/method/nora.api.spa_assets.shell_bar_assets'

type Element = { tag: string; src?: string; href?: string; rel?: string; onload: null | (() => void); onerror: null | (() => void) }

function fakeWindow(answer: unknown, opts: { status?: number } = {}) {
    const appended: Element[] = []
    const calls: string[] = []
    const win: Record<string, unknown> = {
        document: {
            createElement: (tag: string): Element => ({ tag, onload: null, onerror: null }),
            querySelector: () => null,
            head: { appendChild: (element: Element) => { appended.push(element) } },
        },
        fetch: async (url: string) => {
            calls.push(url)
            return { ok: (opts.status ?? 200) < 400, status: opts.status ?? 200, json: async () => answer }
        },
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return { win: win as any, appended, calls }
}

/** Plays the browser: every element the loader appends loads, one at a time, until the loader has answered. */
async function settle<T>(promise: Promise<T>, appended: Element[]): Promise<T> {
    let done = false
    promise.then(() => { done = true }, () => { done = true })
    let served = 0
    for (let turn = 0; !done && turn < 400; turn++) {
        await new Promise((resolve) => setImmediate(resolve))
        while (served < appended.length) appended[served++].onload?.()
    }
    return promise
}

/** Plays the arrival of the door: the first script the loader appends brings `nora.shell_bar`. */
function withDoor(win: Record<string, unknown>, door: unknown) {
    const head = (win.document as { head: { appendChild: (element: Element) => void } }).head
    const push = head.appendChild
    head.appendChild = (element: Element) => {
        push(element)
        if (element.tag === 'script') win.nora = { shell_bar: door }
    }
}

const later = async () => { for (let turn = 0; turn < 10; turn++) await new Promise((resolve) => setImmediate(resolve)) }

test('the file is the door\'s and nora names it: one request, one script, no jQuery and no conversation', async () => {
    const { win, appended, calls } = fakeWindow({ message: { css: [], js: DOOR_FILES } })
    const door = { open: async () => true }
    withDoor(win, door)
    assert.equal(await settle(loadShellBar(win), appended), door)
    assert.deepEqual(calls, [METHOD])
    assert.deepEqual(appended.map((element) => [element.tag, element.src]), [['script', DOOR_FILES[0]]])
})

test('a sheet nora names for the door is loaded before its script, and a sheet that fails does not stop the door', async () => {
    const { win, appended } = fakeWindow({ message: { css: ['/assets/nora/css/door.css?v=1'], js: DOOR_FILES } })
    withDoor(win, {})
    const loading = loadShellBar(win)
    for (let turn = 0; turn < 20; turn++) await new Promise((resolve) => setImmediate(resolve))
    assert.deepEqual(appended.map((element) => element.tag), ['link'])
    appended[0].onerror?.()
    assert.notEqual(await settle(loading, appended), null)
    assert.deepEqual(appended.map((element) => element.tag), ['link', 'script'])
})

test('the cockpit names no file, no version and no second way to load the conversation', () => {
    // the code, not its comments (which tell the story of the second loader)
    const source = readFileSync(new URL('../src/noraLoader.ts', import.meta.url), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '')
    assert.doesNotMatch(source, /\?v=\d+/, 'a version is nora\'s hooks, never the cockpit')
    assert.doesNotMatch(source, /nora_quick_chat|nora_chat_cards|nora_tokens|nora_shell_bar|nora_bar_chat/, 'the file names are nora\'s')
    assert.doesNotMatch(source, /quick_chat_assets|desk_bar_assets/, 'the conversation and the bar are loaded by the door, nowhere else')
    assert.doesNotMatch(source, /jquery|installShims|format_currency|set_route/i, 'no jQuery and no shim of frappe: the door gives its page what it needs')
})

test('only nora\'s own assets are ever loaded', async () => {
    const refused = [
        'https://elsewhere.example/nora_shell_bar.js',
        '//elsewhere.example/assets/nora/js/x.js',
        '/assets/other_app/js/x.js',
        '/assets/nora/js/x.js?v=1"><script>',
        '/assets/nora/../frappe/js/x.js',
        '',
    ]
    for (const bad of refused) {
        const { win, appended } = fakeWindow({ message: { css: [], js: [DOOR_FILES[0], bad] } })
        assert.equal(await settle(loadShellBar(win), appended), null, bad)
        assert.equal(appended.length, 0, `nothing is loaded when the list holds ${JSON.stringify(bad)}`)
    }
})

test('a list nora does not give, or gives refused, loads nothing and says so', async () => {
    for (const [answer, status] of [[{}, 200], [{ message: { css: [], js: [] } }, 200], [{ exc_type: 'PermissionError' }, 403]] as const) {
        const { win, appended } = fakeWindow(answer, { status })
        assert.equal(await settle(loadShellBar(win), appended), null)
        assert.equal(appended.length, 0)
    }
})

test('the door is loaded once, and a failure lets the next press try again', async () => {
    const { win, appended, calls } = fakeWindow({ message: { css: [], js: DOOR_FILES } })
    const door = { open: async () => true }
    withDoor(win, door)
    const first = loadShellBar(win)
    const second = loadShellBar(win)
    assert.equal(first, second)
    await settle(first, appended)
    assert.equal(calls.length, 1)
    assert.equal(appended.length, 1)

    const failing = fakeWindow({ exc_type: 'PermissionError' }, { status: 403 })
    assert.equal(await settle(loadShellBar(failing.win), failing.appended), null)
    failing.win.fetch = async () => ({ ok: true, status: 200, json: async () => ({ message: { css: [], js: DOOR_FILES } }) })
    withDoor(failing.win, door)
    assert.equal(await settle(loadShellBar(failing.win), failing.appended), door, 'the 502 of a restart is not for ever')
})

test('a page that already carries the door never gets a second copy of anything', async () => {
    const { win, appended, calls } = fakeWindow({ message: { css: [], js: DOOR_FILES } })
    const asked: Array<string | undefined> = []
    win.nora = { shell_bar: { openTalk: async (prompt?: string) => { asked.push(prompt); return true }, open: async () => true, warm: async () => {} } }
    assert.equal(await loadShellBar(win), win.nora.shell_bar)
    openNoraQuickChat(win)
    assert.equal(await openNoraSearchBar(win), true)
    await warmNoraBar(win)
    await later()
    assert.deepEqual(asked, [undefined], 'the Nora button opens her conversation in the door')
    assert.deepEqual(calls, [], 'no request: the shop dashboard\'s door holds the groups it registered, and every file the conversation has')
    assert.equal(appended.length, 0)
})

test('the Nora button loads the door and opens her conversation in it, and does nothing more where nora gives no door', async () => {
    const { win, appended } = fakeWindow({ message: { css: [], js: DOOR_FILES } })
    const asked: unknown[][] = []
    withDoor(win, { openTalk: async (...args: unknown[]) => { asked.push(args); return true } })
    openNoraQuickChat(win)
    await settle(loadShellBar(win), appended)
    await later()
    assert.deepEqual(asked, [[]], 'no sentence, no fallback: the door says itself when it cannot open')

    const refused = fakeWindow({ exc_type: 'PermissionError' }, { status: 403 })
    openNoraQuickChat(refused.win)
    await settle(loadShellBar(refused.win), refused.appended)
    await later()
    assert.equal(refused.appended.length, 0)
})

test('the pointer on the field warms the bar once and opens nothing', async () => {
    const { win, appended, calls } = fakeWindow({ message: { css: [], js: DOOR_FILES } })
    let warmed = 0
    let opened = 0
    withDoor(win, { warm: async () => { warmed++ }, open: async () => { opened++; return true } })
    await settle(warmNoraBar(win), appended)
    await warmNoraBar(win)
    await warmNoraBar(win)
    assert.equal(warmed, 1, 'a pointer that comes back is not a new request')
    assert.equal(opened, 0)
    assert.equal(calls.length, 1)
    // a door of an older nora that has no warm(): the bar loads at the first press, as before
    const old = fakeWindow({ message: { css: [], js: DOOR_FILES } })
    withDoor(old.win, { open: async () => true })
    await settle(warmNoraBar(old.win), old.appended)
})

// //// Neoffice — the shell's search field opens the desk's answering bar (20.12.2026, « une seule barre »).
// The door to it is nora's (`nora.shell_bar`); these tests pin that the field loads it once, opens it, never loads a second
// copy over a page that already carries one, and leaves the field to do what it did before when nora gives this person no bar.

test('the search field loads the door once and opens the bar', async () => {
    const { win, appended, calls } = fakeWindow({ message: { css: [], js: DOOR_FILES } })
    let opened = 0
    withDoor(win, { open: async () => { opened++; return true } })
    assert.equal(await settle(openNoraSearchBar(win), appended), true)
    assert.equal(opened, 1)
    assert.deepEqual(calls, [METHOD])
    assert.equal(await openNoraSearchBar(win), true, 'the second press finds the door there')
    assert.equal(calls.length, 1, 'and asks nora for nothing')
    assert.equal(opened, 2)
})

test('no door from nora, a door that cannot open, a door that fails: false, and the field does what it did', async () => {
    const refused = fakeWindow({ exc_type: 'PermissionError' }, { status: 403 })
    assert.equal(await settle(openNoraSearchBar(refused.win), refused.appended), false, 'a portal account')

    const mute = fakeWindow({ message: { css: [], js: DOOR_FILES } })
    withDoor(mute.win, {})
    assert.equal(await settle(openNoraSearchBar(mute.win), mute.appended), false, 'a door with no open()')

    const closed = fakeWindow({ message: { css: [], js: DOOR_FILES } })
    withDoor(closed.win, { open: async () => false })
    assert.equal(await settle(openNoraSearchBar(closed.win), closed.appended), false, 'a bar that says it did not open')

    const broken = fakeWindow({ message: { css: [], js: DOOR_FILES } })
    withDoor(broken.win, { open: async () => { throw new Error('boom') } })
    assert.equal(await settle(openNoraSearchBar(broken.win), broken.appended), false, 'a bar that throws')
})

test('the field, ⌘G and the phone\'s search button go to the bar first, and never on the desk or for a visitor', () => {
    const source = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')
    assert.match(source, /const barOpens = env !== 'desk' && !deskless/, 'the desk binds its own bar; a visitor and a portal account have none')
    assert.match(source, /else openSearchBar\(\(\) => searchRef\.current\?\.focus\(\)\)/, '⌘G')
    assert.match(source, /openSearchBar\(\(\) => input\.focus\(\)\)/, 'the field')
    assert.match(source, /openSearchBar\(\(\) => setMobileOpen\(true\)\)/, 'the phone\'s button')
    // an app that wires `onSearch` keeps its field (the shop dashboard hands the bar its own group first)
    assert.match(source, /if \(input && !onSearch && barOpens\)/)
    // the pointer warms the door's bar; the cockpit has no other way to load Nora
    assert.match(source, /onMouseEnter=\{!onSearch && barOpens \? \(\) => \{ void warmNoraBar\(\) \} : undefined\}/)
    assert.doesNotMatch(source, /loadQuickChat/, 'there is one loader: the door\'s')
    const mount = readFileSync(new URL('../src/mount.tsx', import.meta.url), 'utf8')
    assert.match(mount, /openNoraSearchBar as openSearchBar/, 'Drive and LMS open the bar through the bundle')
})
