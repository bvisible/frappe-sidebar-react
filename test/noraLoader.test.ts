//// Neoffice — added file (no upstream equivalent): the tests of src/noraLoader.ts (Nora's Quick Chat away from the desk).
// The loader used to carry its own list of nora's files, with their own versions: `nora_quick_chat.js?v=45` and two
// sheets when nora was at 164, so the chat opened with no style and none of its cards (19.12.2026, shop dashboard).
// The list is nora's now (`nora.api.spa_assets.quick_chat_assets`, read from nora's hooks): these tests pin that the
// loader names no file and no version of its own, loads what nora says in the order it says, refuses anything that is
// not nora's own, loads once, and gives the cards what they call.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadQuickChat, openNoraQuickChat, openNoraSearchBar } from '../src/noraLoader.ts'

const CSS = ['/assets/nora/css/nora_tokens.css?v=7', '/assets/nora/css/nora_quick_chat.css?v=77']
const JS = ['/assets/nora/js/nora_quick_chat.js?v=190', '/assets/nora/js/nora_chat/nora_chat_cards.js?v=21']

type Element = { tag: string; src?: string; href?: string; rel?: string; onload: null | (() => void); onerror: null | (() => void) }

function fakeWindow(answer: unknown, opts: { jquery?: boolean; frappe?: object; status?: number } = {}) {
    const appended: Element[] = []
    const calls: string[] = []
    const win: Record<string, unknown> = {
        csrf_token: 'token',
        frappe: opts.frappe,
        location: { href: '', pathname: '/commera', assign(url: string) { this.href = url } },
        document: {
            documentElement: { lang: 'fr' },
            createElement: (tag: string): Element => ({ tag, onload: null, onerror: null }),
            querySelector: () => null,
            head: { appendChild: (element: Element) => { appended.push(element) } },
        },
        fetch: async (url: string) => {
            calls.push(url)
            return { ok: (opts.status ?? 200) < 400, status: opts.status ?? 200, json: async () => answer }
        },
    }
    if (opts.jquery !== false) win.$ = win.jQuery = () => {}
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

test('the files are nora\'s: the sheets first, then the scripts, in the order nora gives them', async () => {
    const { win, appended, calls } = fakeWindow({ message: { css: CSS, js: JS } })
    assert.equal(await settle(loadQuickChat(win), appended), true)
    assert.deepEqual(calls, ['/api/method/nora.api.spa_assets.quick_chat_assets'])
    assert.deepEqual(appended.map((element) => element.tag), ['link', 'link', 'script', 'script'])
    assert.deepEqual(appended.filter((e) => e.tag === 'link').map((e) => e.href), CSS)
    assert.deepEqual(appended.filter((e) => e.tag === 'script').map((e) => e.src), JS)
})

test('a script is appended only when the one before it has loaded', async () => {
    const { win, appended } = fakeWindow({ message: { css: [], js: JS } })
    const loading = loadQuickChat(win)
    for (let turn = 0; turn < 20; turn++) await new Promise((resolve) => setImmediate(resolve))
    assert.equal(appended.length, 1, 'the second script waits for the first')
    appended[0].onload?.()
    for (let turn = 0; turn < 20; turn++) await new Promise((resolve) => setImmediate(resolve))
    assert.equal(appended.length, 2)
    appended[1].onload?.()
    assert.equal(await loading, true)
})

test('the loader names no file and no version of nora\'s itself', () => {
    // the code, not its comments (which tell the story of the old list)
    const source = readFileSync(new URL('../src/noraLoader.ts', import.meta.url), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '')
    assert.doesNotMatch(source, /\?v=\d+/, 'a version is nora\'s hooks, never the cockpit')
    assert.doesNotMatch(source, /nora_quick_chat|nora_chat_cards|nora_tokens|nora_voice_overlay/, 'the file names are nora\'s too')
})

test('only nora\'s own assets are ever loaded', async () => {
    const refused = [
        'https://elsewhere.example/nora_quick_chat.js',
        '//elsewhere.example/assets/nora/js/x.js',
        '/assets/other_app/js/x.js',
        '/assets/nora/js/x.js?v=1"><script>',
        '/assets/nora/../frappe/js/x.js',
        '',
    ]
    for (const bad of refused) {
        const { win, appended } = fakeWindow({ message: { css: CSS, js: [JS[0], bad] } })
        assert.equal(await settle(loadQuickChat(win), appended), false, bad)
        assert.equal(appended.length, 0, `nothing is loaded when the list holds ${JSON.stringify(bad)}`)
    }
})

test('a list nora does not give, or gives refused, loads nothing and says so', async () => {
    for (const [answer, status] of [[{}, 200], [{ message: { css: [], js: [] } }, 200], [{ exc_type: 'PermissionError' }, 403]] as const) {
        const { win, appended } = fakeWindow(answer, { status })
        assert.equal(await settle(loadQuickChat(win), appended), false)
        assert.equal(appended.length, 0)
    }
})

test('the chat is loaded once, and a failure lets the next click try again', async () => {
    const { win, appended, calls } = fakeWindow({ message: { css: CSS, js: JS } })
    const first = loadQuickChat(win)
    const second = loadQuickChat(win)
    assert.equal(first, second)
    await settle(first, appended)
    assert.equal(calls.length, 1)
    assert.equal(appended.length, 4)

    const failing = fakeWindow({ exc_type: 'PermissionError' }, { status: 403 })
    assert.equal(await settle(loadQuickChat(failing.win), failing.appended), false)
    failing.win.fetch = async () => ({ ok: true, status: 200, json: async () => ({ message: { css: CSS, js: JS } }) })
    assert.equal(await settle(loadQuickChat(failing.win), failing.appended), true, 'the 502 of a restart is not for ever')
})

test('the cards and the chat find what they call', async () => {
    const { win, appended } = fakeWindow({ message: { css: CSS, js: JS } }, { frappe: { boot: { currency: 'CHF', lang: 'fr' } } })
    await settle(loadQuickChat(win), appended)
    assert.equal(typeof win.frappe.set_route, 'function')
    assert.equal(typeof win.frappe.utils.copy_to_clipboard, 'function')
    assert.equal(win.frappe.defaults.get_default('currency'), 'CHF')
    assert.equal(win.frappe.boot.lang, 'fr')
    assert.equal(win.frappe.csrf_token, 'token', 'the background reads of the chat send the page\'s token under the desk\'s name')
    assert.match(win.format_currency(1234.5, 'CHF').replace(/\s/g, ' '), /1.?234[.,]50/)
    win.frappe.set_route('List', 'Item')
    assert.equal(win.location.href, '/app/item')
})

test('what the desk already has is never replaced', async () => {
    const mine = () => 'desk'
    const { win, appended } = fakeWindow({ message: { css: CSS, js: JS } }, { frappe: { set_route: mine, call: mine } })
    win.format_currency = mine
    await settle(loadQuickChat(win), appended)
    assert.equal(win.frappe.set_route, mine)
    assert.equal(win.frappe.call, mine)
    assert.equal(win.format_currency, mine)
})

test('opening shows the chat once its files are in', async () => {
    const { win, appended } = fakeWindow({ message: { css: CSS, js: JS } })
    let shown = 0
    win.frappe = { ui: { NoraQuickChat: { show: () => { shown++ } } } }
    openNoraQuickChat(win)
    await settle(loadQuickChat(win), appended)
    for (let turn = 0; turn < 10; turn++) await new Promise((resolve) => setImmediate(resolve))
    assert.equal(shown, 1)
})

// //// Neoffice — the shell's search field opens the desk's answering bar (20.12.2026, « une seule barre »).
// The door to it is nora's (`nora.shell_bar`, one of the files nora names for its chat); these tests pin that the field
// loads it once, opens it, never loads a second copy over a page that already carries one, and leaves the field to do what
// it did before when nora gives this person no bar.

/** Plays the arrival of the door: the first script the loader appends brings `nora.shell_bar`. */
function withDoor(win: Record<string, unknown>, appended: Element[], door: unknown) {
    const head = (win.document as { head: { appendChild: (element: Element) => void } }).head
    const push = head.appendChild
    head.appendChild = (element: Element) => {
        push(element)
        if (element.tag === 'script') win.nora = { shell_bar: door }
    }
}

test('the search field loads nora\'s files once and opens the bar', async () => {
    const { win, appended, calls } = fakeWindow({ message: { css: CSS, js: JS } })
    let opened = 0
    withDoor(win, appended, { open: async () => { opened++; return true } })
    assert.equal(await settle(openNoraSearchBar(win), appended), true)
    assert.equal(opened, 1)
    assert.deepEqual(calls, ['/api/method/nora.api.spa_assets.quick_chat_assets'])
    assert.equal(await openNoraSearchBar(win), true, 'the second press finds the door there')
    assert.equal(calls.length, 1, 'and asks nora for nothing')
    assert.equal(opened, 2)
})

test('a page that already carries the door never gets a second copy', async () => {
    const { win, appended, calls } = fakeWindow({ message: { css: CSS, js: JS } })
    let opened = 0
    win.nora = { shell_bar: { open: async () => { opened++; return true } } }
    assert.equal(await openNoraSearchBar(win), true)
    assert.equal(opened, 1)
    assert.deepEqual(calls, [], 'no request: a second copy of the door would reset what the page registered')
    assert.equal(appended.length, 0)
})

test('no bar from nora, a door that cannot open, a door that fails: false, and the field does what it did', async () => {
    const refused = fakeWindow({ exc_type: 'PermissionError' }, { status: 403 })
    assert.equal(await settle(openNoraSearchBar(refused.win), refused.appended), false, 'a portal account')

    const mute = fakeWindow({ message: { css: CSS, js: JS } })
    withDoor(mute.win, mute.appended, {})
    assert.equal(await settle(openNoraSearchBar(mute.win), mute.appended), false, 'a door with no open()')

    const closed = fakeWindow({ message: { css: CSS, js: JS } })
    withDoor(closed.win, closed.appended, { open: async () => false })
    assert.equal(await settle(openNoraSearchBar(closed.win), closed.appended), false, 'a bar that says it did not open')

    const broken = fakeWindow({ message: { css: CSS, js: JS } })
    withDoor(broken.win, broken.appended, { open: async () => { throw new Error('boom') } })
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
    const mount = readFileSync(new URL('../src/mount.tsx', import.meta.url), 'utf8')
    assert.match(mount, /openNoraSearchBar as openSearchBar/, 'Drive and LMS open the bar through the bundle')
})
