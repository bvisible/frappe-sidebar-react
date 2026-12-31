//// Neoffice — added file (no upstream equivalent): the icons our apps name for their rows of the menu.
// An app lends the menu its rows with the name of an icon, and a name the menu does not know is drawn as a plain circle, without
// a word anywhere: « All pages », « Theme », « Media » and « Articles » of the site builder stood behind four circles
// (seen on screen on 31.12.2026). The names below are those the apps write today: an app that names another icon adds it to
// `lucideIconMap` and here.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/NeoCockpit.tsx', import.meta.url), 'utf8')

const ASKED: Record<string, string[]> = {
    'the site builder': ['files', 'sparkles', 'palette', 'layout-template', 'image', 'newspaper', 'globe', 'puzzle', 'settings', 'folder'],
    'the CRM': ['house', 'target', 'contact', 'building', 'sticky-note', 'check-square', 'phone', 'layout-panel-left', 'settings'],
    'the helpdesk': ['home', 'ticket', 'building', 'contact', 'phone', 'circle'],
    "the shop's administration": ['blocks', 'circle', 'settings'],
}

function map(): Map<string, string> {
    const open = source.indexOf('const lucideIconMap')
    assert.ok(open >= 0, 'lucideIconMap is not in NeoCockpit.tsx')
    const block = source.slice(open, source.indexOf('\n}', open)).replace(/\/\/.*$/gm, '')
    return new Map([...block.matchAll(/'([a-z0-9-]+)':\s*([A-Za-z0-9]+)/g)].map((m) => [m[1], m[2]]))
}

for (const [app, names] of Object.entries(ASKED)) {
    test(`every icon ${app} names for a row of the menu is drawn`, () => {
        const known = map()
        assert.deepEqual(names.filter((name) => !known.has(name)), [])
    })
}

test('an icon of the map is imported, and only « circle » is a circle', () => {
    const imported = source.slice(0, source.indexOf("from 'lucide-react'"))
    for (const [name, component] of map()) {
        if (component !== 'FiduciaryIcon') assert.match(imported, new RegExp(`\\b${component}\\b`), `${name} is not imported`)
        if (name !== 'circle') assert.notEqual(component, 'Circle', name)
    }
})
