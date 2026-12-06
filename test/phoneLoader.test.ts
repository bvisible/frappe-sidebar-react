//// Neoffice — added file (no upstream equivalent): the tests of src/phoneLoader.ts (the call card away from the desk).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { loadPhone, phoneScript } from '../src/phoneLoader.ts'

const SCRIPT = '/assets/neoffice_theme/js/neo_phone.js?v=1'
const CONFIG = '/api/method/neoffice_theme.neoffice_theme.twilio_client.phone_client_config'

function fakeWindow(boot?: object, loaded?: object) {
    const appended: { src: string; onload: null | (() => void); onerror: null | (() => void) }[] = []
    const win = {
        frappe: boot === undefined ? undefined : { boot },
        neo_phone: loaded,
        document: {
            createElement: () => ({ src: '', onload: null, onerror: null }),
            head: { appendChild: (element: (typeof appended)[number]) => { appended.push(element) } },
        },
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return { win: win as any, appended }
}

const phone = () => ({ call: () => null, line: () => 'online', dial: () => {} })

test('nothing is loaded for a person without a phone', async () => {
    for (const boot of [undefined, {}, { neo_phone: null }, { neo_phone: { enabled: 0, script: SCRIPT } }]) {
        const { win, appended } = fakeWindow(boot)
        assert.equal(await loadPhone(win), null)
        assert.equal(appended.length, 0)
    }
})

test("only the theme's own phone is ever loaded", () => {
    const refused = [
        'https://elsewhere.example/neo_phone.js',
        '//elsewhere.example/assets/neoffice_theme/js/neo_phone.js',
        '/assets/other_app/js/neo_phone.js',
        '/assets/neoffice_theme/js/neo_phone.js?v=1"><script>',
        '/assets/neoffice_theme/js/TwilioSoftphone.js?v=4',
        '',
    ]
    for (const script of refused) {
        const { win } = fakeWindow({ neo_phone: { enabled: 1, script } })
        assert.equal(phoneScript(win), null, script)
    }
    const { win } = fakeWindow({ neo_phone: { enabled: 1, script: SCRIPT } })
    assert.equal(phoneScript(win), SCRIPT)
})

test('the phone is loaded once, and what it registers is handed back', async () => {
    const { win, appended } = fakeWindow({ neo_phone: { enabled: 1, script: SCRIPT } })
    const first = loadPhone(win)
    const second = loadPhone(win)
    assert.equal(appended.length, 1)
    assert.equal(appended[0].src, SCRIPT)
    win.neo_phone = phone()
    appended[0].onload?.()
    assert.equal(await first, win.neo_phone)
    assert.equal(await second, win.neo_phone)
})

test('a phone already there, as on the desk, is used as it is', async () => {
    const own = phone()
    const { win, appended } = fakeWindow({ neo_phone: { enabled: 1, script: SCRIPT } }, own)
    assert.equal(await loadPhone(win), own)
    assert.equal(appended.length, 0)
})

test('a phone that failed to load is tried again the next time', async () => {
    const { win, appended } = fakeWindow({ neo_phone: { enabled: 1, script: SCRIPT } })
    const first = loadPhone(win)
    appended[0].onerror?.()
    assert.equal(await first, null)
    void loadPhone(win)
    assert.equal(appended.length, 2)
})

// Raven and mint build a curated boot without the boot hooks: it says nothing of the phone.
test('an app whose boot says nothing asks the theme, once, and leaves the answer in the boot', async () => {
    const calls: string[] = []
    const { win, appended } = fakeWindow({})
    win.fetch = async (url: string) => {
        calls.push(url)
        return { ok: true, json: async () => ({ message: { enabled: 1, script: SCRIPT } }) }
    }
    const first = loadPhone(win)
    const second = loadPhone(win)
    await new Promise((resolve) => setTimeout(resolve, 0))
    assert.deepEqual(calls, [CONFIG])
    assert.deepEqual(win.frappe.boot.neo_phone, { enabled: 1, script: SCRIPT })
    assert.equal(appended.length, 1)
    win.neo_phone = phone()
    appended[0].onload?.()
    assert.equal(await first, win.neo_phone)
    assert.equal(await second, win.neo_phone)
})

test('when the theme says nothing either, nothing is loaded and it is not asked again', async () => {
    const calls: string[] = []
    const { win, appended } = fakeWindow(undefined)
    win.fetch = async (url: string) => {
        calls.push(url)
        return { ok: false, json: async () => ({}) }
    }
    assert.equal(await loadPhone(win), null)
    assert.equal(await loadPhone(win), null)
    assert.equal(calls.length, 1)
    assert.equal(appended.length, 0)
})

test('a boot that says this person has no phone is not second-guessed', async () => {
    const { win } = fakeWindow({ neo_phone: null })
    let asked = false
    win.fetch = async () => {
        asked = true
        return { ok: true, json: async () => ({ message: { enabled: 1, script: SCRIPT } }) }
    }
    assert.equal(await loadPhone(win), null)
    assert.equal(asked, false)
})

test('a visitor or a portal customer gets no phone, and nothing is asked', async () => {
    for (const user of [{ name: 'Guest' }, { name: 'anna@example.invalid', portal: true }]) {
        const { win, appended } = fakeWindow({ user, neo_phone: { enabled: 1, script: SCRIPT } })
        let asked = false
        win.fetch = async () => {
            asked = true
            return { ok: true, json: async () => ({ message: null }) }
        }
        assert.equal(await loadPhone(win), null)
        assert.equal(asked, false, user.name)
        assert.equal(appended.length, 0, user.name)
    }
})
