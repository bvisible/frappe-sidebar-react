//// Neoffice — added file (no upstream equivalent): the panel of the menu's row « To validate » on a phone, measured in a real browser
//// (neoffice-maintenance#4082).
// Run npm run test:cockpit-browser; an installed Chrome/Chromium is required (override discovery with CHROME_BIN). `COCKPIT_CSS` names
// another sheet than src/cockpit.css to measure instead (how the test is seen red: against the sheet as it was before the fix).
//
// At 390 px the panel was 280 px wide (`calc(100vw - 110px)`) and a title was cut to « Journal Entry JE-2026-0… »: three lines looked the
// same, and a `title` tooltip does not exist under a finger. On a narrow screen (up to 480 px) or under a finger the title wraps on two
// lines and the panel is `min(100vw - 24px, 340px)` wide, its rows 44 px high at least; a desktop with a mouse keeps one line and the
// tooltip. The page below holds the panel's markup as SpaPanels.tsx writes it, with the cockpit's own sheet, and measures it.
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { promisify } from 'node:util'

const repository = fileURLToPath(new URL('../', import.meta.url))
const chromium = process.env.CHROME_BIN || [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome',
].find(existsSync)

// What queue.py writes as a title (`<document type> <number>`): three lines that differ by their number only, and one that is long.
const TITLES = [
    'Journal Entry ACC-JV-2026-00012',
    'Journal Entry ACC-JV-2026-00013',
    'Payment Entry ACC-PAY-2026-00004 for a supplier whose name goes on and on and on, and on again',
]
const line = (title, amount) => `
    <a class="row" href="/app/journal-entry/x" title="${title}"><span class="main"><span class="s">${title}</span>
      <span class="m">Asked by Person 1 · 2 hours ago</span></span><span class="amt">${amount}</span></a>`

const PAGE = (touchClass, anchorLeft) => `
<html class="${touchClass}"><body style="margin: 0; font-family: sans-serif">
<div class="neocockpit nc-frame">
  <div class="nc-spa-panel-anchor" style="left: ${anchorLeft}px">
    <div class="nc-spa-panel nc-approvals-panel" id="panel">
      <div class="head"><span class="t">To validate</span><button class="x">&times;</button></div>
      <div class="body">
        <span class="row" id="probe" style="visibility: hidden; position: absolute"><span class="main"><span class="s" id="one">Journal</span></span></span>
        ${TITLES.map((title, i) => line(title, `CHF ${12000 + i}.00`)).join('')}
      </div>
      <div class="foot"><a class="wiki" href="/app/approvals">See all</a></div>
    </div>
  </div>
</div>
<pre id="out"></pre>
<script>
  const box = el => { const r = el.getBoundingClientRect(); return { width: r.width, height: r.height, right: r.right } }
  const titles = [...document.querySelectorAll('#panel .body a.row .s')]
  document.getElementById('out').textContent = JSON.stringify({
    viewport: innerWidth,
    panel: box(document.getElementById('panel')),
    oneLine: box(document.getElementById('one')).height,
    titles: titles.map(el => ({ ...box(el), cut: el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1 })),
    rows: [...document.querySelectorAll('#panel .body a.row')].map(el => box(el).height),
  })
</script></body></html>`

async function measured({ width, touchClass = '', anchorLeft }) {
    assert.ok(chromium && existsSync(chromium), 'Chromium is required: set CHROME_BIN to an installed executable')
    const temporary = await mkdtemp(path.join(tmpdir(), 'neoffice-approval-panel-'))
    try {
        const cockpit = await readFile(process.env.COCKPIT_CSS || path.join(repository, 'src/cockpit.css'), 'utf8')
        const file = path.join(temporary, 'fixture.html')
        // Chromium keeps a window at 500 px or more, so the page under test lives in an iframe of the width asked: its media
        // queries and its `innerWidth` are the iframe's. Its own script writes the measurements, the outer page copies them.
        const inner = `<!doctype html><meta charset="utf-8"><style>${cockpit}</style>${PAGE(touchClass, anchorLeft)}`
        await writeFile(file, `<!doctype html><meta charset="utf-8">
            <iframe id="frame" style="width: ${width}px; height: 844px; border: 0"></iframe><pre id="out"></pre>
            <script>
              const frame = document.getElementById('frame')
              frame.onload = () => { document.getElementById('out').textContent = frame.contentDocument.getElementById('out').textContent }
              frame.srcdoc = ${JSON.stringify(inner).replace(/<\//g, '<\\/')}
            </script>`)
        // Chromium on a busy Mac can end on "Teardown watchdog expired" (exit 2) AFTER printing the page: the output counts.
        const stdout = await promisify(execFile)(chromium, [
            '--headless=new', '--disable-gpu', '--disable-background-networking', '--disable-component-update',
            '--disable-sync', '--no-first-run', '--no-default-browser-check', '--window-size=1500,900',
            `--user-data-dir=${path.join(temporary, 'profile')}`, '--dump-dom', pathToFileURL(file).href,
        ], { timeout: 45_000, maxBuffer: 8 * 1024 * 1024 }).then(r => r.stdout, e => e.stdout || '')
        const match = stdout.match(/<pre id="out">([^<]*)<\/pre>/)
        assert.ok(match && match[1], 'the fixture page wrote its measurements')
        const found = JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'))
        assert.equal(found.viewport, width, 'the browser window is as wide as asked')
        return found
    } finally {
        await rm(temporary, { recursive: true, force: true })
    }
}

// The cockpit leaves 10 px at the left of a phone (the rail is a drawer there): `anchorLeft` in SpaPanels' anchor.
test('at 390 px the panel is 340 px wide, inside the screen, and each title wraps on two lines at most', { timeout: 60_000 }, async () => {
    const m = await measured({ width: 390, anchorLeft: 10 })
    assert.ok(Math.abs(m.panel.width - 340) <= 1, `the panel is min(100vw - 24px, 340px) = 340 px wide, not 280 (was ${m.panel.width})`)
    assert.ok(m.panel.right <= 390 - 12 + 1, `inside the screen with a margin (right edge ${m.panel.right})`)
    for (const title of m.titles.slice(0, 2)) assert.ok(title.height > m.oneLine * 1.5, `a title wraps on a second line (${title.height} against ${m.oneLine})`)
    for (const title of m.titles) assert.ok(title.height <= m.oneLine * 2 + 1, `and never on a third (${title.height} against ${m.oneLine})`)
    assert.ok(m.titles[2].cut, 'the long one is cut after its second line, not after the first')
    for (const row of m.rows) assert.ok(row >= 44, `a row stays a finger's height (${row})`)
})

test('at 320 px the panel still fits the screen', { timeout: 60_000 }, async () => {
    const m = await measured({ width: 320, anchorLeft: 10 })
    assert.ok(Math.abs(m.panel.width - 296) <= 1, `100vw - 24px (was ${m.panel.width})`)
    assert.ok(m.panel.right <= 320, `inside the screen (right edge ${m.panel.right})`)
})

test('the desk\'s touch mode on a wide screen says the same: 340 px and two lines', { timeout: 60_000 }, async () => {
    const m = await measured({ width: 1440, touchClass: 'neo-touch', anchorLeft: 268 })
    assert.ok(Math.abs(m.panel.width - 340) <= 1, `340 px (was ${m.panel.width})`)
    for (const title of m.titles.slice(0, 2)) assert.ok(title.height > m.oneLine * 1.5, 'two lines')
    for (const title of m.titles) assert.ok(title.height <= m.oneLine * 2 + 1, 'not three')
    for (const row of m.rows) assert.ok(row >= 44, `44 px (${row})`)
})

test('on a desktop with a mouse the panel keeps its 400 px and each title its one line (and its tooltip)', { timeout: 60_000 }, async () => {
    const m = await measured({ width: 1440, anchorLeft: 268 })
    assert.ok(Math.abs(m.panel.width - 400) <= 1, `400 px (was ${m.panel.width})`)
    for (const title of m.titles) assert.ok(Math.abs(title.height - m.oneLine) <= 1, `one line (${title.height} against ${m.oneLine})`)
    assert.ok(m.titles[2].cut, 'the long one is cut with an ellipsis, as before')
})
