//// Neoffice — added file (no upstream equivalent): an app that is an entry of the menu (the shop, Jérémy 22.12.2026), in
// the real React sidebar, in offline Chromium.
// A surface app that hands no menu of its own (`surfaceApp` without `contextNav`) is drawn inside Neoffice's menu: the spaces,
// its entry lit on all its pages, its tabs under it when it gives them (`window.neoffice_tabs`). A surface with a menu of its
// own (Drive, LMS) and an app that is no surface (Mint, Raven) are drawn as before.
// Run npm run test:cockpit-browser; an installed Chrome/Chromium is required (override discovery with CHROME_BIN).
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { after, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { build } from 'tsup'

const repository = fileURLToPath(new URL('../', import.meta.url))
const chromium = process.env.CHROME_BIN || [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome',
].find(existsSync)
const ORIGIN = 'https://cockpit.test'
const SIDE = '.nc-side.responsive'

// The debugging pipe keeps this fixture offline, without opening a TCP port (as pageDock.test.mjs).
function protocol(browser, onEvent) {
    let sequence = 0
    let buffered = Buffer.alloc(0)
    const pending = new Map()
    browser.stdio[4].on('data', chunk => {
        buffered = Buffer.concat([buffered, chunk])
        let end
        while ((end = buffered.indexOf(0)) !== -1) {
            const message = JSON.parse(buffered.subarray(0, end).toString())
            buffered = buffered.subarray(end + 1)
            if (message.id === undefined) { onEvent(message); continue }
            const waiting = pending.get(message.id)
            if (!waiting) continue
            pending.delete(message.id)
            clearTimeout(waiting.timeout)
            if (message.error) waiting.reject(new Error(message.error.message))
            else waiting.resolve(message.result)
        }
    })
    return (method, params = {}, sessionId, wait = 10_000) => new Promise((resolve, reject) => {
        const id = ++sequence
        const timeout = setTimeout(() => { pending.delete(id); reject(new Error(`Browser command timed out: ${method}`)) }, wait)
        pending.set(id, { resolve, reject, timeout })
        browser.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0')
    })
}

const FIXTURE = (cockpit) => `
    import { createElement } from 'react'
    import { createRoot } from 'react-dom/client'
    import NeoCockpit from ${JSON.stringify(cockpit)}
    localStorage.clear()
    if (window.FOLDED) localStorage.setItem('neocockpit-pinned', 'false')
    window.navigated = []
    window.went = []
    const pages = [{ name: 'Website', title: 'Website', public: 1, parent_page: '' }]
    window.frappe = { boot: { lang: 'en', neo_mode: 'Advanced', neocockpit_two_levels: 1, neo_tabs_auto: 1,
        neo_tabbed_apps: ['Website', 'commera'], neo_business_apps: ['commera'],
        surface_apps: [{ name: 'drive', title: 'Drive', route: '/drive' }],
        user: { name: 'ada@example.org', email: 'ada@example.org', defaults: {} },
        sidebar_pages: { pages },
        app_data: [
            { app_name: 'Website', app_title: 'Website', app_route: '/app/website', workspaces: ['Website'] },
            { app_name: 'Finance', app_title: 'Finance', app_route: '/app/accounting', workspaces: [] },
            { app_name: 'commera', app_title: 'Shop', app_route: '/commera', workspaces: [] },
        ] } }
    window.fetch = async () => new Response('{"message":[]}', { headers: { 'Content-Type': 'application/json' } })
    // An account that opens the shop's plugins and nothing else: neoffice_theme names its home (shop_door.py).
    if (window.NO_DESK) window.frappe.boot.neo_home_route = '/commera'
    if (window.SIMPLE) {
        window.frappe.boot.neo_mode = 'Simple'
        window.frappe.boot.neo_simple_spaces = [
            { space: 'commera', app: 'commera', kind: 'application', label: 'Shop', route: '/commera' },
            { space: 'Website', app: 'Website', label: 'Website', route: '/app/website' },
        ]
    }
    if (window.TABS) {
        const items = [
            { key: 'orders', label: 'Orders', href: '/commera/orders', active: false },
            { key: 'products', label: 'Products', href: '/commera/products', active: true },
        ]
        window.neoffice_tabs = {
            now: () => 'auto', set: () => {}, here: () => ({ entry: 'commera', space: 'commera', items }),
            of: (entry) => Promise.resolve(entry === 'commera' ? { entry, space: 'commera', items } : null),
            go: (space, key) => { window.went.push([space, key]); return true }, drawn: () => {},
        }
    }
    const SURFACE = { name: 'commera', title: 'Shop' }
    const props = window.MODE === 'surface' ? { surfaceApp: SURFACE }
        : window.MODE === 'own-menu' ? { surfaceApp: SURFACE, contextNav: [{ label: 'Own', items: [{ label: 'Own row', icon: 'lucide-circle', onClick: () => {} }] }] }
        : { defaultApp: 'Finance' }
    createRoot(document.getElementById('root')).render(createElement(NeoCockpit,
        { env: 'spa', layout: 'sidebar', utilities: [], onNavigate: (to) => window.navigated.push(to), ...props }))
`

let built
const workdir = mkdtemp(path.join(tmpdir(), 'neoffice-entry-surface-'))
after(async () => { await rm(await workdir, { recursive: true, force: true }) })
async function fixture() {
    built ??= (async () => {
        const dir = await workdir
        const entry = path.join(dir, 'fixture.tsx')
        await writeFile(entry, FIXTURE(process.env.COCKPIT_SRC || path.join(repository, 'src/NeoCockpit.tsx')))
        await build({
            entry: { fixture: entry }, outDir: dir, format: ['iife'], platform: 'browser',
            config: false, dts: false, clean: false, silent: true, injectStyle: true,
            noExternal: [/.*/], define: { 'process.env.NODE_ENV': '"development"' },
            outExtension: () => ({ js: '.js' }),
            esbuildOptions: options => { options.nodePaths = [path.join(repository, 'node_modules')] },
        })
        return readFile(path.join(dir, 'fixture.js'))
    })()
    return built
}

const PAGE = ({ mode, tabs, folded, simple, noDesk }) => `<!doctype html><meta charset="utf-8">
    <style>html, body { height: 100%; margin: 0 } body { display: flex } #root { display: contents }</style>
    <script>window.MODE = ${JSON.stringify(mode)}; window.TABS = ${Boolean(tabs)}; window.FOLDED = ${Boolean(folded)}; window.SIMPLE = ${Boolean(simple)}; window.NO_DESK = ${Boolean(noDesk)}</script>
    <div id="root"></div><script src="/fixture.js"></script>`

/** The state of the menu: its rows (name, lit, address), the rows of a list unfolded under one, and the carets. */
const STATE = `(() => {
    const side = document.querySelector('${SIDE}')
    const rows = [...side.querySelectorAll('.nc-nav .nc-navitem, nav .nc-navitem')].filter((el) => !el.closest('.nc-tablist'))
    return {
        rows: rows.map((el) => ({ label: el.textContent.trim() || el.getAttribute('aria-label') || '',
            lit: el.classList.contains('active'), href: el.getAttribute('href') || '' })),
        tabs: [...side.querySelectorAll('.nc-tablist .nc-subitem')].map((el) => ({ label: el.textContent.trim(), on: el.classList.contains('on') })),
        carets: side.querySelectorAll('.nc-caret-btn').length,
        navigated: window.navigated, went: window.went,
    }
})()`

async function session({ mode, tabs = false, folded = false, simple = false, noDesk = false }, run) {
    assert.ok(chromium && existsSync(chromium), 'Chromium is required: set CHROME_BIN to an installed executable')
    const script = await fixture()
    const profile = await mkdtemp(path.join(tmpdir(), 'neoffice-entry-surface-profile-'))
    const consoleLines = []
    let browser
    try {
        browser = spawn(chromium, ['--headless=new', '--remote-debugging-pipe', '--disable-background-networking',
            '--disable-component-update', '--disable-sync', '--no-first-run', '--no-default-browser-check',
            `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] })
        let send
        const onEvent = (message) => {
            if (message.method === 'Fetch.requestPaused') {
                const { requestId, request } = message.params
                const url = new URL(request.url)
                const body = url.origin === ORIGIN && url.pathname === '/fixture.js' ? script
                    : url.origin === ORIGIN && url.pathname.startsWith('/commera') ? Buffer.from(PAGE({ mode, tabs, folded, simple, noDesk })) : null
                if (body) {
                    send('Fetch.fulfillRequest', { requestId, responseCode: 200, body: body.toString('base64'), responseHeaders: [
                        { name: 'Content-Type', value: url.pathname.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8' }] },
                    message.sessionId).catch(() => {})
                } else {
                    send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }, message.sessionId).catch(() => {})
                }
            } else if (message.method === 'Runtime.exceptionThrown') {
                consoleLines.push('exception: ' + (message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text))
            }
        }
        send = protocol(browser, onEvent)
        const { targetId } = await send('Target.createTarget', { url: 'about:blank' }, undefined, 45_000)
        const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
        const command = (method, params) => send(method, params, sessionId)
        const evaluate = async expression => {
            const response = await command('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
            assert.equal(response.exceptionDetails, undefined, `fixture JavaScript ran: ${expression.slice(0, 80)}`)
            return response.result.value
        }
        await command('Runtime.enable')
        await command('Fetch.enable', { patterns: [{ urlPattern: '*' }] })
        await command('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
        await command('Page.navigate', { url: `${ORIGIN}/commera/products` })
        let ready = false
        for (let attempt = 0; attempt < 400 && !ready; attempt++) {
            ready = await evaluate(`Boolean(document.querySelector('${SIDE} .nc-navitem'))`).catch(() => false)
            if (!ready) await new Promise(resolve => setTimeout(resolve, 25))
        }
        assert.ok(ready, 'the cockpit rendered: ' + consoleLines.join(' | '))
        // the lists of the tabs are read by a promise, and the menu settles in a frame or two
        await new Promise(resolve => setTimeout(resolve, 200))
        const click = async (selector) => {
            const point = await evaluate(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 } })()`)
            await command('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point })
            await command('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...point })
            await command('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...point })
            await new Promise(resolve => setTimeout(resolve, 700))
        }
        await run({ evaluate, click, state: () => evaluate(STATE) })
    } finally {
        browser?.kill('SIGKILL')
        await rm(profile, { recursive: true, force: true }).catch(() => {})
    }
}

const rowsNamed = (state, name) => state.rows.filter((row) => row.label === name)

test('a surface with no menu of its own is drawn inside Neoffice’s menu, its entry lit and linking to it', async () => {
    await session({ mode: 'surface' }, async ({ state, click }) => {
        const menu = await state()
        for (const name of ['Website', 'Finance', 'Shop']) assert.equal(rowsNamed(menu, name).length, 1, `${name} listed once`)
        assert.deepEqual(menu.rows.filter((row) => row.lit).map((row) => row.label), ['Shop'])
        assert.equal(rowsNamed(menu, 'Shop')[0].href, '/commera')
        await click(`${SIDE} a.nc-navitem[href="/commera"]`)
        assert.deepEqual((await state()).navigated, ['/commera'])
    })
})

test('the entry stays lit with the menu folded', async () => {
    await session({ mode: 'surface', folded: true }, async ({ evaluate }) => {
        const lit = await evaluate(`[...document.querySelectorAll('${SIDE} .nc-navitem.active')].length`)
        assert.equal(lit, 1)
    })
})

test('the app is named once: no tile of its own at the foot of the menu, no card at its head when it is folded', async () => {
    const FOOT = `[...document.querySelectorAll('${SIDE} .nc-appdock *')].map((el) => el.title || el.getAttribute('aria-label') || '').filter(Boolean)`
    await session({ mode: 'surface' }, async ({ evaluate }) => {
        const foot = await evaluate(FOOT)
        assert.ok(foot.includes('Drive'), 'the applications are at the foot of the menu: ' + foot)
        assert.ok(!foot.includes('Shop'), 'and the shop is not one of them: ' + foot)
    })
    await session({ mode: 'surface', folded: true }, async ({ evaluate }) => {
        assert.equal(await evaluate(`Boolean(document.querySelector('${SIDE} .nc-switch'))`), true)
        assert.equal(await evaluate(`Boolean(document.querySelector('${SIDE} .nc-switch.nc-module'))`), false, 'no card « Active module »')
    })
    // An application with a menu of its own keeps both.
    await session({ mode: 'own-menu' }, async ({ evaluate }) => assert.ok((await evaluate(FOOT)).includes('Shop')))
    await session({ mode: 'own-menu', folded: true }, async ({ evaluate }) =>
        assert.equal(await evaluate(`Boolean(document.querySelector('${SIDE} .nc-switch.nc-module'))`), true))
})

test('the entry unfolds the tabs the app gives, and a tab is opened by the app', async () => {
    await session({ mode: 'surface', tabs: true }, async ({ state, click }) => {
        let menu = await state()
        assert.equal(menu.carets, 1, 'one caret, on the shop: the other spaces of this page have no list here')
        await click(`${SIDE} .nc-caret-btn`)
        menu = await state()
        assert.deepEqual(menu.tabs, [{ label: 'Orders', on: false }, { label: 'Products', on: true }])
        await click(`${SIDE} .nc-tablist .nc-subitem`)
        assert.deepEqual((await state()).went, [['commera', 'orders']])
    })
})

test('in Simple mode the entry is lit on all the app’s pages and unfolds its tabs', async () => {
    await session({ mode: 'surface', tabs: true, simple: true }, async ({ state, click }) => {
        let menu = await state()
        assert.equal(rowsNamed(menu, 'Shop').length, 1)
        assert.deepEqual(menu.rows.filter((row) => row.lit).map((row) => row.label), ['Shop'])
        assert.equal(menu.carets, 1)
        await click(`${SIDE} .nc-caret-btn`)
        menu = await state()
        assert.deepEqual(menu.tabs.map((tab) => tab.label), ['Orders', 'Products'])
    })
})

test('a surface with a menu of its own is drawn as before', async () => {
    await session({ mode: 'own-menu', tabs: true }, async ({ state }) => {
        const menu = await state()
        assert.equal(rowsNamed(menu, 'Own row').length, 1)
        assert.equal(rowsNamed(menu, 'Website').length, 0)
        assert.equal(menu.carets, 0)
    })
})

test('an app that is no surface lights nothing by this rule and draws no caret', async () => {
    await session({ mode: 'plain', tabs: true }, async ({ state }) => {
        const menu = await state()
        assert.equal(rowsNamed(menu, 'Website').length, 1)
        assert.deepEqual(menu.rows.filter((row) => row.lit).map((row) => row.label), [])
        assert.equal(menu.carets, 0)
    })
})

//// Neoffice — 22.12.2026: the shop sends an account of its plugins back from every page of the desk, so a way to « Neoffice »
//// turned in circles. The account of the desk keeps its house at the same places.
test('an account with no desk has no way to « Neoffice », and its logo leads to its own home', async () => {
    // What names Neoffice in the sidebar and its open menu, but the logo.
    const WAYS = `[...document.querySelectorAll('${SIDE} a, ${SIDE} button')]
        .filter((el) => !el.matches('.nc-logo-link') && /Neoffice/.test([el.textContent, el.title, el.getAttribute('aria-label')].join(' ')))
        .map((el) => el.className.split(' ')[0])`
    const LOGO = `document.querySelector('${SIDE} .nc-logo-link').getAttribute('href')`
    const PLACES = [
        ['the dock, its « ⋯ » and the plus of the logo', {}, '.nc-appdock-more', ['nc-newtab', 'nc-appdock-btn', 'item']],
        ['the list of applications of the folded menu', { folded: true }, '.nc-switch', ['item']],
        ['the row of Simple mode', { simple: true }, null, ['nc-newtab', 'nc-navitem']],
    ]
    for (const [place, look, opener, ways] of PLACES) {
        for (const noDesk of [false, true]) {
            await session({ mode: 'own-menu', noDesk, ...look }, async ({ evaluate, click }) => {
                if (opener) await click(`${SIDE} ${opener}`)
                assert.deepEqual((await evaluate(WAYS)).sort(), noDesk ? [] : [...ways].sort(), `${place}, ${noDesk ? 'no desk' : 'a desk'}`)
                assert.equal(await evaluate(LOGO), noDesk ? '/commera' : '/app/home', place)
            })
        }
    }
})
