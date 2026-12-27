//// Neoffice — added file (no upstream equivalent): the tests of src/messagingRow.ts, the menu's way to the business messaging.
// Simple mode has no « Messages »: the team's messaging (Raven) had no way in at all there, on the desk or in an application. Kept
// here: who gets the entry, what a press does where the docked chat is on the page and where it is not (a phone), and one path for
// both modes.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MESSAGING_PAGE, messagingOn, openMessaging, sumUnread } from '../src/messagingRow.ts'

const RAVEN = [{ name: 'drive' }, { name: 'raven' }]

test('on the desk the entry is for whom the desk hands the chat; its word is enough', () => {
    assert.equal(messagingOn({ host: () => {}, embedded: false, apps: [] }), true)
    assert.equal(messagingOn({ host: undefined, embedded: false, apps: RAVEN }), false)
})

test('in an application it is for whom the boot lists the messaging, and never in the messaging itself', () => {
    assert.equal(messagingOn({ host: undefined, embedded: true, apps: RAVEN }), true)
    assert.equal(messagingOn({ host: undefined, embedded: true, apps: [{ name: 'drive' }] }), false)
    assert.equal(messagingOn({ host: undefined, embedded: true, apps: RAVEN, here: 'raven' }), false)
})

test('a press wakes the docked chat, and opens the messaging where there is none to wake', () => {
    const went: string[] = []
    let woken = 0
    const page = (docked: boolean) => ({ querySelector: (q: string) => (docked && q === '.raven-chat-docked' ? {} : null) })
    openMessaging(() => { woken++ }, page(true), (a) => went.push(a))
    assert.deepEqual([woken, went], [1, []])
    // a phone: the chat is not on the page, and its signal is heard by nobody
    openMessaging(() => { woken++ }, page(false), (a) => went.push(a))
    assert.deepEqual([woken, went], [1, [MESSAGING_PAGE]])
})

test('the number is the messages to read, and a refusal is none', () => {
    assert.equal(sumUnread([{ unread_count: 2 }, { unread_count: 1 }, {}]), 3)
    for (const said of [null, undefined, 'x', {}, [{ unread_count: -4 }], [{ unread_count: 'many' }]]) assert.equal(sumUnread(said), 0)
})

test('the account menu has it in Simple mode only, asks for the number when it opens, and both modes press the same', () => {
    const cockpit = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')
    assert.match(cockpit, /\{simpleChrome && messaging && <button className="item"/)
    assert.match(cockpit, /useMessagingUnread\(simpleChrome && messaging && userMenuOpen\)/)
    assert.equal(cockpit.match(/\bopenMessaging\(/g)?.length, 1)
    assert.equal(cockpit.match(/pressMessaging\(?/g)?.length, 3)
    const panels = readFileSync(new URL('../src/SpaPanels.tsx', import.meta.url), 'utf8')
    const hook = panels.slice(panels.indexOf('export function useMessagingUnread'))
    assert.match(hook, /if \(!open\) return\n/)
    assert.doesNotMatch(hook.slice(0, hook.indexOf('\n}\n')), /setInterval/)
})
