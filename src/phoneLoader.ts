//// Neoffice — added file (no upstream equivalent). The call card on every app (Obsidian Neoffice/Telephonie-SIP/03,
//// « La carte d'appel partout », 06.12.2026): on the standalone apps (Drive, CRM, Helpdesk, Raven, LMS…) the cockpit
//// loads the theme's phone, which the desk loads itself. The cockpit decides nothing: whether this person has a phone
//// and which script to load come from the boot (neoffice_theme twilio_client.extend_phone_bootinfo, through
//// get_cockpit_boot), as for remote assistance (assistLoader.ts).

export interface NeoPhone {
    call: () => unknown
    line: () => string
    dial: (number: string) => void
}

interface PhoneConfig {
    enabled?: boolean | number
    script?: unknown
}

interface PhoneWindow {
    frappe?: { boot?: { neo_phone?: PhoneConfig | null; user?: { name?: string; portal?: boolean } } }
    fetch?: (url: string, init?: object) => Promise<{ ok: boolean; json: () => Promise<{ message?: unknown }> }>
    neo_phone?: NeoPhone
    neoPhoneLoading?: Promise<NeoPhone | null>
    document: {
        createElement: (tag: 'script') => { src: string; onload: null | (() => void); onerror: null | (() => void) }
        head: { appendChild: (element: never) => unknown }
    }
}

// The theme's own phone, served by this site: the boot never makes the cockpit load anything else.
const CLIENT = /^\/assets\/neoffice_theme\/js\/neo_phone\.js(\?v=[\w.-]+)?$/

export function phoneScript(win: PhoneWindow): string | null {
    const conf = win.frappe?.boot?.neo_phone
    if (!conf || !conf.enabled || typeof conf.script !== 'string') return null
    return CLIENT.test(conf.script) ? conf.script : null
}

// Asked when the boot says nothing: Raven and mint build a curated boot without the boot hooks.
const CONFIG = '/api/method/neoffice_theme.neoffice_theme.twilio_client.phone_client_config'

async function askConfig(win: PhoneWindow): Promise<void> {
    let conf: PhoneConfig | null = null
    try {
        const response = await win.fetch!(CONFIG, { credentials: 'same-origin', headers: { Accept: 'application/json' } })
        const message = response.ok ? (await response.json()).message : null
        if (message && typeof message === 'object') conf = message as PhoneConfig
    } catch {
        // no phone on this page
    }
    // null rather than nothing: the page does not ask again, and the phone reads it where the desk's boot puts it.
    win.frappe = win.frappe || {}
    win.frappe.boot = win.frappe.boot || {}
    win.frappe.boot.neo_phone = conf
}

/** The phone, loaded once per page; null for a person without a phone, or when the script did not load. */
export function loadPhone(win: PhoneWindow = window as unknown as PhoneWindow): Promise<NeoPhone | null> {
    if (win.neo_phone) return Promise.resolve(win.neo_phone)
    if (win.neoPhoneLoading) return win.neoPhoneLoading
    const user = win.frappe?.boot?.user
    // The boot names a visitor or a portal customer (cockpit_boot): the phone is for the desk users only.
    const desk = !user || (user.name !== 'Guest' && !user.portal)
    if (!desk) return Promise.resolve(null)
    if (win.frappe?.boot?.neo_phone === undefined && win.fetch) {
        win.neoPhoneLoading = askConfig(win).then(() => {
            win.neoPhoneLoading = undefined
            return loadScript(win)
        })
        return win.neoPhoneLoading
    }
    return loadScript(win)
}

function loadScript(win: PhoneWindow): Promise<NeoPhone | null> {
    const src = phoneScript(win)
    if (!src) return Promise.resolve(null)
    win.neoPhoneLoading = new Promise((resolve) => {
        const script = win.document.createElement('script')
        script.src = src
        script.onload = () => resolve(win.neo_phone || null)
        script.onerror = () => {
            win.neoPhoneLoading = undefined
            resolve(null)
        }
        win.document.head.appendChild(script as never)
    })
    return win.neoPhoneLoading
}
