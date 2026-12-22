//// Neoffice — added file (no upstream equivalent): a cockpit whose host an app took out of the page, then a second one
//// (22.12.2026), in the real React sidebar, in offline Chromium.
// The Vue apps draw another layout on a phone: the host leaves the page while its cockpit still runs, and widening the window
// (or turning the phone) mounts a second cockpit. Both kept the tab's icon, one plain, the other in its tab-strip version, and
// undid each other in microtasks for ever: the page never answered again.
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

const FIXTURE = (mountFile) => `
    import { mount, unmount } from ${JSON.stringify(mountFile)}
    const ICON = '/icon.svg'
    const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M1 1h2"/></svg>'
    localStorage.clear()
    window.frappe = { boot: { lang: 'en', neo_mode: 'Advanced', neoffice_app_icons: { helpdesk: ICON },
        user: { name: 'ada@example.org', email: 'ada@example.org', defaults: {} }, sidebar_pages: { pages: [] },
        app_data: [{ app_name: 'Website', app_title: 'Website', app_route: '/app/website', workspaces: [] }] } }
    window.fetch = async (url) => String(url).endsWith('.svg') ? new Response(SVG)
        : new Response('{"message":[]}', { headers: { 'Content-Type': 'application/json' } })
    window.hosts = []
    window.newHost = () => {
        const row = document.createElement('div')
        row.innerHTML = '<div class="neocockpit-host"></div><main></main>'
        window.hosts.push(row.firstChild)
        return row
    }
    window.start = (host) => { mount(host, { env: 'spa', layout: 'sidebar', utilities: [], surfaceApp: { name: 'helpdesk', title: 'Helpdesk' } }) }
    window.stop = unmount
    window.icon = () => document.querySelector('link[rel~="icon"]')?.getAttribute('href') || ''
`

let built
const workdir = mkdtemp(path.join(tmpdir(), 'neoffice-left-host-'))
after(async () => { await rm(await workdir, { recursive: true, force: true }) })
async function fixture() {
    built ??= (async () => {
        const dir = await workdir
        const entry = path.join(dir, 'fixture.tsx')
        await writeFile(entry, FIXTURE(process.env.MOUNT_SRC || path.join(repository, 'src/mount.tsx')))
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

const PAGE = '<!doctype html><meta charset="utf-8"><title>Tickets</title><link rel="icon" href="/own.svg"><body><script src="/fixture.js"></script>'

async function session(run) {
    assert.ok(chromium && existsSync(chromium), 'Chromium is required: set CHROME_BIN to an installed executable')
    const script = await fixture()
    const profile = await mkdtemp(path.join(tmpdir(), 'neoffice-left-host-profile-'))
    let browser
    try {
        browser = spawn(chromium, ['--headless=new', '--remote-debugging-pipe', '--disable-background-networking',
            '--disable-component-update', '--disable-sync', '--no-first-run', '--no-default-browser-check',
            '--disable-features=MacAppCodeSignClone', `--user-data-dir=${profile}`, 'about:blank'],
        { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] })
        let send
        const onEvent = (message) => {
            if (message.method !== 'Fetch.requestPaused') return
            const { requestId, request } = message.params
            const url = new URL(request.url)
            const body = url.origin !== ORIGIN ? null : url.pathname === '/fixture.js' ? script : url.pathname === '/' ? Buffer.from(PAGE) : null
            const answered = body
                ? send('Fetch.fulfillRequest', { requestId, responseCode: 200, body: body.toString('base64'), responseHeaders: [
                    { name: 'Content-Type', value: url.pathname.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8' }] }, message.sessionId)
                : send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }, message.sessionId)
            answered.catch(() => {})
        }
        send = protocol(browser, onEvent)
        const { targetId } = await send('Target.createTarget', { url: 'about:blank' }, undefined, 45_000)
        const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
        const evaluate = async (expression, wait) => {
            const response = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }, sessionId, wait)
            assert.equal(response.exceptionDetails, undefined, `fixture JavaScript ran: ${expression.slice(0, 80)}`)
            return response.result.value
        }
        const until = async (expression, what) => {
            for (let attempt = 0; attempt < 200; attempt++) {
                if (await evaluate(expression).catch(() => false)) return
                await new Promise(resolve => setTimeout(resolve, 25))
            }
            assert.fail(what)
        }
        await send('Runtime.enable', {}, sessionId)
        await send('Fetch.enable', { patterns: [{ urlPattern: '*' }] }, sessionId)
        await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, sessionId)
        await send('Page.navigate', { url: `${ORIGIN}/` }, sessionId)
        await until('Boolean(window.start)', 'the fixture is loaded')
        await run({ evaluate, until })
    } finally {
        browser?.kill('SIGKILL')
        await rm(profile, { recursive: true, force: true }).catch(() => {})
    }
}

const ADAPTED = 'window.icon().startsWith("data:image/svg+xml,")'
const drawn = (at) => `Boolean(hosts[${at}].querySelector('.nc-side'))`

test('a host taken out of the page without unmount, then a second cockpit: the page still answers', async () => {
    await session(async ({ evaluate, until }) => {
        await evaluate('document.body.append(newHost()); start(hosts[0])')
        await until(`${drawn(0)} && ${ADAPTED}`, 'the first cockpit is drawn and has read its icon')
        await evaluate('hosts[0].parentElement.remove()')
        // the page that never rests again: this command, or the next, would never be answered
        await evaluate('document.body.append(newHost()); start(hosts[1])')
        assert.equal(await evaluate('new Promise(resolve => setTimeout(() => resolve("rested"), 100))', 4_000), 'rested')
        await until(`${drawn(1)} && ${ADAPTED}`, 'the second cockpit is drawn and keeps the icon of the tab')
        assert.equal(await evaluate('hosts[0].childElementCount'), 0, 'the cockpit that left the page is stopped')
    })
})

test('a host mounted before it is put in the page keeps its cockpit when another one starts', async () => {
    await session(async ({ evaluate, until }) => {
        await evaluate('window.later = newHost(); start(hosts[0]); document.body.append(newHost()); start(hosts[1])')
        await evaluate('document.body.append(window.later)')
        await until(`${drawn(0)} && ${drawn(1)}`, 'both cockpits are drawn')
        assert.equal(await evaluate('new Promise(resolve => setTimeout(() => resolve("rested"), 100))', 4_000), 'rested')
    })
})
