//// Neoffice — added file (no upstream equivalent): the tests of src/smsRow.ts, the menu's way to the SMS conversations.
// What people answer to our SMS is read in a panel of the desk (neoffice-maintenance#4282). Kept here: nothing for an account that may
// not send, a number and never a guess, the panel on the desk and the desk everywhere else, and a notice that leads where it says.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SMS_EVENT, UNREAD_METHOD, linkOfNotice, openSms, readUnread, smsOn } from '../src/smsRow.ts'
import { watchRow } from '../src/approvalRow.ts'

const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

test('the row is for the account whose boot says it may send SMS', () => {
    assert.equal(smsOn({ neo_sms: 1 }), true)
    for (const boot of [undefined, null, 'x', {}, { neo_sms: 0 }, { neo_sms: false }]) assert.equal(smsOn(boot), false)
})

test('the number is the conversations to read, and nothing else is a number', () => {
    assert.equal(readUnread({ allowed: true, unread: 2 }), 2)
    assert.equal(readUnread({ allowed: false, unread: 0 }), 0)
    for (const said of [null, undefined, 'x', {}, { unread: 'many' }, { unread: -1 }]) assert.equal(readUnread(said), null)
})

test('on the desk the panel opens beside the page; an application opens the desk on it', () => {
    const went: string[] = []
    let opened = 0
    openSms({ neoffice: { sms: { open_conversations: () => { opened++ } } } }, '/app/home', (a) => went.push(a))
    assert.deepEqual([opened, went], [1, []])
    for (const home of ['/app/home', '/app/my-space', '/app', 'https://evil.example/app/x', '/app/a?b=1']) openSms({}, home, (a) => went.push(a))
    // never « /app?… »: Frappe 16 sends it to /desk without its question mark
    assert.deepEqual(went, ['/app/home?neo_sms=list', '/app/my-space?neo_sms=list', ...Array(3).fill('/app/home?neo_sms=list')])
})

test('a notice leads to its own address when it is one of this site', () => {
    assert.equal(linkOfNotice('/app/todo/T-1?neo_sms=41780004282'), '/app/todo/T-1?neo_sms=41780004282')
    assert.equal(linkOfNotice('/desk/todo/T-1'), '/desk/todo/T-1')
    for (const link of [undefined, null, '', 'app/x', '//evil.example', '/\\evil.example', 'https://evil.example', 'javascript:alert(1)'])
        assert.equal(linkOfNotice(link), '', String(link))
})

test('the number is read at the start and again when the panel says so, and nothing is left behind', async () => {
    const page = new EventTarget()
    const said: (number | null)[] = []
    let waiting = 2
    const watch = watchRow<number>({
        event: SMS_EVENT, read: async () => readUnread({ unread: waiting }), target: page, onRead: (n) => said.push(n),
    })
    await settle()
    waiting = 1
    page.dispatchEvent(new Event(SMS_EVENT))
    await settle()
    watch.stop()
    page.dispatchEvent(new Event(SMS_EVENT))
    await settle()
    assert.deepEqual(said, [2, 1])
})

test('the cockpit asks for the number only for that account, and offers the conversations in both modes', () => {
    const panels = readFileSync(new URL('../src/SpaPanels.tsx', import.meta.url), 'utf8')
    const cockpit = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')
    const hook = panels.slice(panels.indexOf('export function useSms'))
    assert.match(hook, /if \(!on\) return\n\s+const watch = watchRow<number>\(\{\n\s+event: SMS_EVENT,/)
    assert.equal(UNREAD_METHOD, 'neoffice_theme.sms_replies.unread')
    assert.match(panels, /\{sms\.on && \(\n\s+<button className="row"/)
    assert.match(cockpit, /\{simpleChrome && sms\.on && <button className="item"/)
})
