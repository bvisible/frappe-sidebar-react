//// Neoffice — added file (no upstream equivalent): the person's menu takes what an app adds from the boot (18.11.2026).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { accountPage, resolveCall, userMenuEntries } from '../src/userMenu.ts'

const MY_MAIL = {
    key: 'my_mail',
    label: 'Mon courrier',
    icon: 'mail',
    badge: 1,
    script: '/assets/frappe_webmail/js/mail_team.js?v=1',
    call: 'frappe_webmail.mail_team.open_mine',
}
// What an entry is once read: a function to call, no page, no word, among the apps' entries
const READ = { ...MY_MAIL, route: '', tag: '', place: 'apps' }
const MY_SUBSCRIPTION = { key: 'subscription', label: 'Mon abonnement', icon: 'credit-card', tag: 'Go Salon', route: '/app/my-subscription', place: 'client-area' }

test('an entry the boot gives is drawn with its count', () => {
    assert.deepEqual(userMenuEntries({ neo_user_menu: [MY_MAIL] }), [READ])
})

test('a boot without entries, or an older server, draws none', () => {
    assert.deepEqual(userMenuEntries(undefined), [])
    assert.deepEqual(userMenuEntries({}), [])
    assert.deepEqual(userMenuEntries({ neo_user_menu: 'nope' }), [])
})

test('an entry that would run something else than a function of the page, or load another site, is left out', () => {
    const bad = [
        { ...MY_MAIL, key: 'a', call: 'alert(1)' },
        { ...MY_MAIL, key: 'b', call: 'frappe_webmail["x"]' },
        { ...MY_MAIL, key: 'c', script: 'https://evil.example/x.js' },
        { ...MY_MAIL, key: 'd', script: '//evil.example/x.js' },
        { ...MY_MAIL, key: 'e', script: '/assets/../../x.js' },
        { ...MY_MAIL, key: 'f', label: '  ' },
    ]
    assert.deepEqual(userMenuEntries({ neo_user_menu: bad }), [])
})

test('a count that is not a positive number is no count, and a key is drawn once', () => {
    const entries = userMenuEntries({ neo_user_menu: [{ ...MY_MAIL, badge: -2 }, { ...MY_MAIL, badge: 9 }] })
    assert.equal(entries.length, 1)
    assert.equal(entries[0].badge, 0)
})

test('the function an entry names is found on the page and keeps its object', () => {
    const root = { frappe_webmail: { mail_team: { who() { return this === root.frappe_webmail.mail_team } } } }
    const fn = resolveCall(root, 'frappe_webmail.mail_team.who')
    assert.ok(fn)
    assert.equal(fn!(), true)
    assert.equal(resolveCall(root, 'frappe_webmail.nothing.here'), null)
    assert.equal(resolveCall(root, 'constructor.constructor'), null)
    assert.equal(resolveCall(root, 'frappe_webmail.__proto__'), null)
})

test('the person menu draws the entries the boot gives, after « Account settings »', () => {
    const source = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')
    assert.match(source, /const userMenu = useMemo\(\(\) => userMenuEntries\(/)
    const settings = source.indexOf("tr('Account settings')")
    const entries = source.indexOf("userMenu.filter((it) => it.place === 'apps')")
    assert.ok(settings > 0 && entries > settings, 'the apps’ entries come after « Account settings »')
})

test('an entry may lead to a page of the desk, with its word, above the client area', () => {
    const [entry] = userMenuEntries({ neo_user_menu: [MY_SUBSCRIPTION] })
    assert.deepEqual(entry, { ...MY_SUBSCRIPTION, badge: 0, script: null, call: '' })
    const source = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')
    const beside = source.indexOf("userMenu.filter((it) => it.place === 'client-area')")
    assert.ok(beside > 0 && beside < source.indexOf("tr('Client area')"), 'it stands above « Client area »')
})

test('an address that is not a page of the desk is not one', () => {
    for (const route of ['https://evil.example', '//evil.example', '/app/../logout', '/api/method/x', 'javascript:alert(1)', '/app/x?y=1']) {
        assert.deepEqual(userMenuEntries({ neo_user_menu: [{ ...MY_SUBSCRIPTION, route }] }), [])
    }
    // A word, never a sentence
    assert.equal(userMenuEntries({ neo_user_menu: [{ ...MY_SUBSCRIPTION, tag: 'x'.repeat(80) }] })[0].tag.length, 24)
})

test('« Account settings » opens the person\'s own record, whoever they are', () => {
    assert.equal(accountPage('Administrator'), '/app/user/Administrator')
    // An address the desk's router and a browser both read back as the account's name
    const route = accountPage('marie+atelier@example.ch')
    assert.equal(route, '/app/user/marie%2Batelier%40example.ch')
    assert.deepEqual(route.split('/').map(decodeURIComponent), ['', 'app', 'user', 'marie+atelier@example.ch'])
    const source = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')
    const row = source.split('\n').find((line) => line.includes("tr('Account settings')")) || ''
    assert.match(row, /navigate\(accountPage\(currentUser\(\)\)\)/)
    // On a phone the menu lies over the page: left open, the record came behind it and nothing seemed to happen
    assert.match(row, /setMobileOpen\(false\)/)
    // Frappe 16 has no such page: the click led nowhere
    assert.ok(!source.includes('/app/user-profile'), 'no link to the page Frappe 16 no longer has')
})
