//// Neoffice — added file (no upstream equivalent): the menu's row « To validate » in a Vue app, played in a real browser (neoffice-maintenance#4082).
// Run npm run test:cockpit-browser; an installed Chrome/Chromium is required (override discovery with CHROME_BIN).
//
// A Vue app (Mint, Raven, LMS, Drive) loads the cockpit but not the theme's approval_notice.js, which is the only sender of the event
// `nf-approvals-changed`: its open page kept the count it read at load (seen on Mint: « 2 » against a server's 1 after a refusal).
// The page below mounts the cockpit as such an app does (`env: 'spa'`, the boot's `neo_approvals` flag, a `fetch` that answers
// `get_queue` with a count the test changes behind the page's back), built from src/ the way the release builds the global bundle.
// Chromium runs it on virtual time, so the 2 s the row waits between two readings cost nothing.
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { promisify } from 'node:util'
import { build } from 'tsup'

const repository = fileURLToPath(new URL('../', import.meta.url))
const chromium = process.env.CHROME_BIN || [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome',
].find(existsSync)

const PAGE = (bundle) => `<!doctype html><meta charset="utf-8">
<body><div id="root"></div><pre id="out"></pre>
<script>
  const log = []
  let serverCount = 2
  const queue = n => ({ awaiting_me: Array.from({ length: n }, (_, i) => ({ source: 'request', id: 'REQ-' + (i + 1), title: 'Invoice ' + (i + 1),
    amount: 100, currency: 'CHF', by: 'Person', since: '2026-12-14 08:00:00', route: '/app/sales-invoice/INV-' + (i + 1) })),
    asked_by_me: [], history: [], count: n })
  const answer = json => ({ ok: true, status: 200, json: async () => json })
  let reads = 0
  let mode = 'ok'                         // how the server answers the queue: ok, error (500), down (no network), refuse (403)
  window.fetch = async (url) => {
    if (String(url).includes('approvals.queue.get_queue')) {
      reads++
      if (mode === 'down') throw new TypeError('network down')
      if (mode === 'error') return { ok: false, status: 500, json: async () => ({}) }
      if (mode === 'refuse') return { ok: false, status: 403, json: async () => ({}) }
      return answer({ message: queue(serverCount) })
    }
    return answer({ message: null })
  }
  window.frappe = { boot: { neo_approvals: 1, lang: 'en', user: 'Administrator', user_info: {} } }
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
  const badge = () => { const el = document.querySelector('.nc-approvals-trigger .fc'); return el ? el.textContent : '(no row)' }
  const step = what => log.push(what + ': reads=' + reads + ' badge=' + badge())
  const seen = state => Object.defineProperty(document, 'visibilityState', { value: state, configurable: true })
</script>
<script src="${bundle}"></script>
<script>
  (async () => {
    try {
      NeoCockpit.mount(document.getElementById('root'), { env: 'spa' })
      await sleep(500); step('load')
      serverCount = 1                       // somebody refused: the server says 1, and nothing tells the page
      await sleep(300); step('nothing told')
      document.dispatchEvent(new Event('visibilitychange'))
      await sleep(300); step('shown again within 2 s of the load')
      await sleep(2500)
      seen('hidden'); document.dispatchEvent(new Event('visibilitychange'))
      await sleep(300); step('hidden')
      seen('visible'); document.dispatchEvent(new Event('visibilitychange'))
      await sleep(500); step('shown again')
      serverCount = 3
      await sleep(2500)
      window.dispatchEvent(new Event('focus'))
      await sleep(500); step('focus')
      serverCount = 4
      await sleep(2500)
      document.querySelector('.nc-approvals-trigger').click()
      await sleep(600); step('panel opened')
      log.push('lines: ' + document.querySelectorAll('.nc-approvals-panel a.row').length)
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await sleep(300)
      log.push('escape: panel ' + (document.querySelector('.nc-approvals-panel') ? 'open' : 'closed')
        + ', focus on ' + (document.activeElement === document.querySelector('.nc-approvals-trigger') ? 'the row' : 'something else'))
      // a re-read the page asks for, while the server fails or the network is down: the row stays as it was (a wake from sleep, a tab restored)
      mode = 'error'
      await sleep(2500)
      window.dispatchEvent(new Event('focus'))
      await sleep(500); step('focus while the server fails')
      mode = 'down'
      await sleep(2500)
      window.dispatchEvent(new Event('focus'))
      await sleep(500); step('focus while the network is down')
      mode = 'ok'; serverCount = 5
      await sleep(2500)
      window.dispatchEvent(new Event('focus'))
      await sleep(500); step('focus when it is back')
      // the server refuses (the session ended): the row goes, and nothing is asked again
      mode = 'refuse'
      await sleep(2500)
      window.dispatchEvent(new Event('focus'))
      await sleep(500); step('focus when the server refuses')
      mode = 'ok'
      await sleep(2500)
      window.dispatchEvent(new Event('focus'))
      await sleep(500); step('focus once refused')
    } catch (error) { log.push('ERROR ' + error + ' ' + (error && error.stack || '')) }
    document.getElementById('out').textContent = JSON.stringify(log)
  })()
</script>`

test('in a Vue app the row reads the queue again when the page is shown, focused or opened, keeps itself through a failing read, and goes when the server refuses; Escape gives the focus back', { timeout: 120_000 }, async () => {
    assert.ok(chromium && existsSync(chromium), 'Chromium is required: set CHROME_BIN to an installed executable')
    const temporary = await mkdtemp(path.join(tmpdir(), 'neoffice-approval-live-'))
    try {
        await build({
            config: false, silent: true, entry: { neocockpit: path.join(repository, 'src/mount.tsx') }, format: ['iife'], globalName: 'NeoCockpit',
            platform: 'browser', noExternal: ['react', 'react-dom'], injectStyle: true, outDir: temporary, outExtension: () => ({ js: '.global.js' }),
        })
        const page = path.join(temporary, 'fixture.html')
        await writeFile(page, PAGE(pathToFileURL(path.join(temporary, 'neocockpit.global.js')).href))
        const stdout = await promisify(execFile)(chromium, [
            '--headless=new', '--disable-gpu', '--disable-background-networking', '--disable-component-update', '--disable-sync',
            '--no-first-run', '--no-default-browser-check', '--allow-file-access-from-files', '--virtual-time-budget=60000',
            '--window-size=1500,900', `--user-data-dir=${path.join(temporary, 'profile')}`, '--dump-dom', pathToFileURL(page).href,
        ], { timeout: 90_000, maxBuffer: 16 * 1024 * 1024 }).then(r => r.stdout, e => e.stdout || '')
        const match = stdout.match(/<pre id="out">([^<]*)<\/pre>/)
        assert.ok(match && match[1], 'the fixture page wrote what it saw')
        const log = JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'))
        assert.deepEqual(log, [
            'load: reads=1 badge=2',
            'nothing told: reads=1 badge=2',
            'shown again within 2 s of the load: reads=1 badge=2',
            'hidden: reads=1 badge=2',
            'shown again: reads=2 badge=1',
            'focus: reads=3 badge=3',
            'panel opened: reads=4 badge=4',
            'lines: 3',
            'escape: panel closed, focus on the row',
            'focus while the server fails: reads=5 badge=4',
            'focus while the network is down: reads=6 badge=4',
            'focus when it is back: reads=7 badge=5',
            'focus when the server refuses: reads=8 badge=(no row)',
            'focus once refused: reads=8 badge=(no row)',
        ])
    } finally {
        await rm(temporary, { recursive: true, force: true })
    }
})
