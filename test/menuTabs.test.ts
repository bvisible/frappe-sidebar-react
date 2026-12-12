//// Neoffice — added file (no upstream equivalent): the tabs of a space in the menu (src/menuTabs.ts, Jérémy 24.11.2026).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AUTO_TABS_ROWS, keepOpenTabs, keptOpenTabs, menuTabsApi, roomForTabs, tabsOf, unfoldable, type MenuTabs } from '../src/menuTabs.ts'

const css = readFileSync(new URL('../src/cockpit.css', import.meta.url), 'utf8')
const source = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')

const full = { now: () => 'top', set() {}, of: async () => null, go: () => true, here: () => null, drawn() {} }

test('the theme is asked for every member: an older theme, or no desk, gives no list and no row', () => {
    assert.ok(menuTabsApi({ neoffice_tabs: full }))
    for (const member of Object.keys(full)) {
        assert.equal(menuTabsApi({ neoffice_tabs: { ...full, [member]: undefined } }), null, member)
    }
    assert.equal(menuTabsApi({}), null)
    assert.equal(menuTabsApi(undefined), null)
})

const sales: MenuTabs = { entry: 'Commercial', space: 'Commercial', items: [{ key: 'quotations', label: 'Quotations', active: true }, { key: 'orders', label: 'Orders' }] }

test('the space on screen is listed as its page says it, with its tab lit; another one as it was read, with none lit', () => {
    assert.equal(tabsOf('Commercial', sales, {}), sales)
    const read = { Commercial: { ...sales, items: sales.items } }
    const list = tabsOf('Commercial', { entry: 'Finance', space: 'Finance', items: [] }, read)
    assert.deepEqual(list!.items.map((it) => Boolean(it.active)), [false, false])
    assert.ok(read.Commercial.items[0].active, 'what was read is not changed')
    assert.equal(tabsOf('Finance', null, read), null)
})

test('the bar leaves a page only for what the menu on screen unfolds', () => {
    const open = { place: 'menu', menuOpen: true, phone: false, ownNav: false, entries: ['Commercial'] } as const
    const asked = (more: object) => unfoldable({ ...open, entries: ['Commercial'], ...more })
    assert.deepEqual(asked({}), ['Commercial'])
    assert.deepEqual(asked({ place: 'both' }), ['Commercial'])
    assert.deepEqual(asked({ place: 'top' }), [])
    assert.deepEqual(asked({ menuOpen: false }), [], 'folded menu')
    assert.deepEqual(asked({ phone: true }), [], 'a phone: the menu is a drawer')
    assert.deepEqual(asked({ ownNav: true }), [], "an application's own navigation")
})

test('the entry stays a link that opens its space, the caret is a button of its own that says what it does', () => {
    assert.match(source, /className=\{cn\('nc-caret-btn', open && 'open'\)\} aria-expanded=\{open\} aria-label=\{says\}/)
    // beside the entry, never inside its link
    assert.match(source, /<\/RowTag>\s*\{\/\* \/\/\/\/ Neoffice — its tabs under it/)
    assert.match(source, /\{row\}\{tabCaret\(sp\.app, sp\.label\)\}\{tabList\(sp\.app, sp\.label\)\}/)
    assert.match(css, /\.nc-tabbed > \.nc-navitem \{ grid-area: 1 \/ 1; padding-right: 36px; \}/)
})

test('a tab is a link: a plain click opens it as the bar does, a new browser tab its address; a closed one says why', () => {
    assert.match(source, /href=\{it\.href \|\| '#'\} onClick=\{\(e\) => openTab\(e, list\.space, it\.key\)\}/)
    assert.match(source, /title=\{it\.closed \|\| it\.label\}/)
    assert.match(source, /aria-current=\{it\.active \? 'page' : undefined\}/)
})

// neoffice-tester, 24.11: « Back » had to be pressed twice, the desk's router following the link on top of the tab's own opening
test('a plain click stops there: the desk does not follow the address too; a modified click is the browser\'s', () => {
    const open = source.slice(source.indexOf('const openTab ='), source.indexOf('const tabCaret ='))
    assert.match(open, /if \(!plainClick\(e\)\) return\s+e\.preventDefault\(\)\s+e\.stopPropagation\(\)/)
    assert.match(open, /closeMenus\(\)/)
})

test('under a finger the caret and a tab of the list are 44 px', () => {
    for (const scope of ['html\\.neo-touch ', '']) {
        assert.match(css, new RegExp(scope + '\\.nc-tablist \\.nc-subitem \\{ min-height: 44px; \\}'))
        assert.match(css, new RegExp(scope + '\\.nc-caret-btn \\{ width: 44px; min-height: 44px; \\}'))
    }
})

test('the drawer closes when the screen is no longer a phone', () => {
    assert.match(source, /const apply = \(\) => \{ setPhone\(mq\.matches\); if \(!mq\.matches\) setMobileOpen\(false\) \}/)
})

test('« Display » offers Auto, Above and Menu where the site has « auto » on, the three of 24.11 where it has not', () => {
    const places = [...source.matchAll(/\['(auto|top|menu|both)', tr\('(\w+)', undefined, 'Place of the tabs'\)/g)].map((m) => m[1] + ':' + m[2])
    assert.deepEqual(places, ['auto:Auto', 'top:Above', 'menu:Menu', 'both:Both'])
    // the track holds three words (166 px): a fourth overflows it by 12 px
    assert.match(source, /\.\.\.\(tabsAutoOn \? \[\['auto'/)
    assert.match(source, /\.\.\.\(tabsAutoOn \? \[\] : \[\['both'/)
})

// Jérémy, 12.12.2026: « les 2 possibilités activées en même temps […] il se déplie que s'il y a pas beaucoup d'entrées »
test('« auto » keeps the bar and unfolds a list only where it fits the column: one test for the whole menu, never per space', () => {
    // Salon: 4 lines, 1 separator, its 8 tabs. Measured on osiris: 449 px, and a column of 477 px at the smallest screen
    assert.equal(roomForTabs({ available: 477, used: 4 * 37 + 13 + 0, rows: 8, pitch: 36.5 }), true)
    // the 9-entry menu and the longest list (10 rows): 715 px, which fits a 1080 px screen (789) and not a 900 px one (609)
    const used = 9 * 37 + 2 * 13 + 24
    assert.equal(roomForTabs({ available: 789, used, rows: AUTO_TABS_ROWS, pitch: 36.5 }), true)
    assert.equal(roomForTabs({ available: 609, used, rows: AUTO_TABS_ROWS, pitch: 36.5 }), false)
    // exactly full still fits
    assert.equal(roomForTabs({ available: 100, used: 50, rows: 1, pitch: 50 }), true)
    assert.equal(roomForTabs({ available: 100, used: 50, rows: 1, pitch: 50.5 }), false)
})

test('« auto » is measured once at the drawing of the menu, with no watcher on the window (I11)', () => {
    const auto = source.slice(source.indexOf('const screenHeight'), source.indexOf('const closeMenus'))
    assert.match(auto, /useLayoutEffect\(\(\) => \{/)
    assert.doesNotMatch(auto, /ResizeObserver|MutationObserver|addEventListener\('resize'|setInterval/)
    // the list of the space on screen is not opened for the reader: closed until they open it
    assert.match(source, /setTabsOpen\(tabsPlace === 'auto' \? keptOpenTabs\(/)
    assert.match(source, /if \(tabsPlace === 'auto'\) keepOpenTabs\(/)
})

test('the list left open in « auto » is kept, one at a time, and a closed storage costs nothing', () => {
    const store = new Map<string, string>()
    const storage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) }
    assert.equal(keptOpenTabs(storage), '')
    keepOpenTabs(storage, 'Commercial')
    assert.equal(keptOpenTabs(storage), 'Commercial')
    keepOpenTabs(storage, 'Finance')
    assert.equal(keptOpenTabs(storage), 'Finance')
    keepOpenTabs(storage, '')
    assert.equal(keptOpenTabs(storage), '')
    const refusing = { getItem() { throw new Error('private mode') }, setItem() { throw new Error('private mode') }, removeItem() { throw new Error('private mode') } }
    assert.equal(keptOpenTabs(refusing), '')
    assert.doesNotThrow(() => keepOpenTabs(refusing, 'Commercial'))
    assert.equal(keptOpenTabs(null), '')
})

test('« auto » leaves the bar on every page, as « above » does', () => {
    for (const menuOpen of [true, false]) {
        // what the bar leaves is asked of the theme by place « menu » alone (menu_tabs.js off_the_page): the cockpit only names the entries drawn
        assert.deepEqual(unfoldable({ place: 'auto', menuOpen, phone: false, ownNav: false, entries: [] }), [])
    }
    assert.deepEqual(unfoldable({ place: 'auto', menuOpen: true, phone: false, ownNav: false, entries: ['Commercial'] }), ['Commercial'])
})
