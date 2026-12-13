//// Neoffice — added file (no upstream equivalent): the tabs of a space in the menu (src/menuTabs.ts, Jérémy 24.11.2026).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { allListsRead, keepOpenTabs, keptOpenTabs, menuTabsApi, RESTORE_SCROLL_MS, restoreScrollPending, tabClickGuarded, tabsOf, unfoldable, type MenuTabs } from '../src/menuTabs.ts'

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

// Jérémy, 12.12.2026: « les 2 possibilités activées en même temps […] il se déplie que s'il y a pas beaucoup d'entrées ».
// 13.12.2026, « je ne vois pas notre nouveau menu hybride » and « A »: the caret is always drawn, the menu scrolls, « Mon espace » is pinned.
test('« auto » draws the caret whatever the length of the menu: no test of the room is left', () => {
    assert.doesNotMatch(source, /roomForTabs\(|AUTO_TABS_ROWS|longestTabList\(|import \{[^}]*roomForTabs/)
    assert.match(source, /const listsTabs = tabsListed && listsRead/)
})

test('« Mon espace » is pinned at the top of the menu that scrolls, with a ground of its own', () => {
    assert.match(css, /\.nc-nav > \.nc-navitem\.nc-mine \{[^}]*position: sticky;[^}]*top: 0;[^}]*background: var\(--nc-frame\)/)
    // hover and the lit row keep their ground
    assert.match(css, /\.nc-nav > \.nc-navitem\.nc-mine:hover, \.nc-nav > \.nc-navitem\.nc-mine\.active \{ background: var\(--nc-surface\)/)
    assert.match(css, /\.nc-nav \.nc-group \{ scroll-margin-top: \d+px; \}/)
    assert.match(source, /cn\('nc-navitem', 'nc-mine', mySpaceActive && 'active'\)/)
})

test('« auto » has no watcher on the window, and its open list is the reader\'s choice (I11)', () => {
    const auto = source.slice(source.indexOf('const tabsListed'), source.indexOf('const closeMenus'))
    assert.doesNotMatch(auto, /ResizeObserver|MutationObserver|addEventListener\('resize'|setInterval/)
    // the list of the space on screen is not opened for the reader: closed until they open it
    assert.match(source, /const kept = tabsPlace === 'auto' \? keptOpenTabs\(/)
    assert.match(source, /setTabsOpen\(tabsPlace === 'auto' \? kept : entryOnScreen\)/)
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

// neoffice-tester, 12.12.2026: a caret drawn, then taken away because the lists were not all read, is a menu that jumps.
const listOf = (entry: string, rows: number): MenuTabs => ({ entry, space: entry, items: Array.from({ length: rows }, (_, i) => ({ key: `t${i}`, label: `Tab ${i}` })) })

test('the carets wait until every list is known, the one on screen counting as read', () => {
    const read = { Commercial: listOf('Commercial', 10), Finance: listOf('Finance', 17), Settings: listOf('Settings', 5) }
    assert.equal(allListsRead(['Commercial', 'Finance', 'Settings'], null, read), true)
    assert.equal(allListsRead(['Commercial'], listOf('Commercial', 12), {}), true, 'the page on screen says its own list')
    assert.equal(allListsRead(['Commercial', 'Finance'], null, { Commercial: listOf('Commercial', 10) }), false)
    assert.equal(allListsRead([], null, {}), true)
})

test('every list is read once the menu is in « auto », so that the test is made on the real lists', () => {
    const auto = source.slice(source.indexOf('const tabsListed'), source.indexOf('const closeMenus'))
    assert.match(auto, /tabsApi\.of\(entry\)/)
    assert.match(auto, /tabLists/)
})

test('a tab clicked within half a second of the caret that opened its list is not followed: the list moved under the pointer', () => {
    assert.equal(tabClickGuarded(1000, 1100), true)
    assert.equal(tabClickGuarded(1000, 1499), true)
    assert.equal(tabClickGuarded(1000, 1500), false)
    assert.equal(tabClickGuarded(0, 99999), false, 'a list nobody opened by its caret is never guarded')
    const open = source.slice(source.indexOf('const openTab'), source.indexOf('//// Neoffice — the track of'))
    assert.match(open, /tabClickGuarded\(/)
    // the menu moves in the frame of the click, never half a second later under the pointer
    const caret = source.slice(source.indexOf('const tabCaret'), source.indexOf('const tabList'))
    assert.doesNotMatch(caret, /setTimeout|behavior: 'smooth'/)
})

test('the list left open is brought into sight at load, once, and only while its tabs are being read', () => {
    // armed at the first restore of the kept entry, for a few seconds: a list that comes late never moves the menu at a later page
    assert.equal(restoreScrollPending(0, 1_000_000), false)
    assert.equal(restoreScrollPending(1_000_000, 1_000_000), true)
    assert.equal(restoreScrollPending(1_000_000, 1_000_000 + RESTORE_SCROLL_MS - 1), true)
    assert.equal(restoreScrollPending(1_000_000, 1_000_000 + RESTORE_SCROLL_MS), false)
    // the restore arms it once (the first kept entry of the cockpit), the layout effect brings the list into sight and disarms it
    assert.match(source, /const restoreScroll = useRef\(0\)/)
    assert.match(source, /restoreScroll\.current = Date\.now\(\)/)
    assert.match(source, /restoreScrollPending\(restoreScroll\.current, Date\.now\(\)\)/)
    assert.match(source, /restoreScroll\.current = 0/)
    // a caret click is the reader's own and keeps its own flag
    assert.match(source, /scrollToOpened\.current = !open/)
})
