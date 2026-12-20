/**
 * NORA on the pages that are not the desk (the shop dashboard, the helpdesk, the CRM...): the cockpit loads her DOOR and calls it.
 *
 * //// Neoffice — ONE loader (20.12.2026). nora's door, `nora.shell_bar` (nora_shell_bar.js), is the one place that loads the
 * //// desk's answering bar and her conversation on a page that is not the desk: it asks nora for their files, gives the page the
 * //// little of `frappe` they call, and loads each file once. This file used to carry a second loader of its own (jQuery, a shim
 * //// of frappe, every file of the conversation by `quick_chat_assets`). On a page that already had the door (the shop dashboard)
 * //// the Nora button loaded every file a second time, and two of them failed with « Identifier … has already been declared ».
 * //// What is left is what only the cockpit can do: fetch the door's file (nora names it and its version,
 * //// nora.api.spa_assets.shell_bar_assets) on a page that has not got the door, and call it. Nothing of nora's is named here.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

const ASSETS_METHOD = '/api/method/nora.api.spa_assets.shell_bar_assets'
/** A file nora serves for its own pages, and nothing else: the list is data from a server, never a way to load any script. */
const NORA_ASSET = /^\/assets\/nora\/[A-Za-z0-9_\-./]+(\?v=\d+)?$/

type Win = any

/** What the cockpit asks of nora's door (`window.nora.shell_bar`); `warm` is absent on an older nora. */
export interface ShellBar {
    open?: () => Promise<boolean> | boolean
    openTalk?: (prompt?: string, fallback?: () => void) => Promise<boolean> | boolean
    warm?: () => Promise<void> | void
}

const loading = new WeakMap<object, Promise<ShellBar | null>>()
const warmed = new WeakSet<object>()

const loadScript = (w: Win, src: string) =>
    new Promise<void>((resolve, reject) => {
        const s = w.document.createElement('script')
        s.src = src
        s.onload = () => resolve()
        s.onerror = () => reject(new Error('failed: ' + src))
        w.document.head.appendChild(s)
    })

/** A sheet that fails to load is not worth stopping the door for: it is reported, the door goes on. */
const loadCss = (w: Win, href: string) =>
    new Promise<void>((resolve) => {
        if (w.document.querySelector(`link[href="${href}"]`)) return resolve()
        const l = w.document.createElement('link')
        l.rel = 'stylesheet'
        l.href = href
        l.onload = () => resolve()
        l.onerror = () => { console.warn('[neocockpit] NORA sheet not loaded: ' + href); resolve() }
        w.document.head.appendChild(l)
    })

/** The sheets and the scripts nora names for its door, or null when it names none or anything that is not its own. */
async function askAssets(w: Win): Promise<{ css: string[]; js: string[] } | null> {
    const r = await w.fetch(ASSETS_METHOD, { credentials: 'include', headers: { Accept: 'application/json' } })
    if (!r.ok) return null
    const body = await r.json().catch(() => null)
    const m = body && body.message
    const lists = [m && m.css, m && m.js]
    if (!lists.every(Array.isArray)) return null
    const [css, js] = lists as string[][]
    if (!js.length || ![...css, ...js].every((u) => typeof u === 'string' && NORA_ASSET.test(u) && !u.includes('..'))) return null
    return { css, js }
}

/**
 * Nora's door, on this page (once per page; a load that failed is tried again at the next press, a restarting site answers
 * 502 for a few seconds). Resolves null, and says why in the console, when nora gives this person no door (a portal account,
 * a refused or failed load). A page that already carries the door (the shop dashboard loads it for its own group) is
 * handed it as it is: a second copy would reset what the page registered.
 */
export function loadShellBar(w: Win = window): Promise<ShellBar | null> {
    if (w.nora?.shell_bar) return Promise.resolve(w.nora.shell_bar)
    const known = loading.get(w)
    if (known) return known
    const chain = (async () => {
        try {
            const assets = await askAssets(w)
            if (!assets) throw new Error('nora gave no file for her door')
            await Promise.all(assets.css.map((href) => loadCss(w, href)))
            for (const src of assets.js) await loadScript(w, src)
            return (w.nora?.shell_bar as ShellBar | undefined) ?? null
        } catch (e) {
            console.warn('[neocockpit] NORA is unavailable on this surface', e)
            loading.delete(w)
            return null
        }
    })()
    loading.set(w, chain)
    return chain
}

/** The Nora button: her conversation, in the desk's answering bar. */
export function openNoraQuickChat(w: Win = window): void {
    void loadShellBar(w).then((bar) => bar?.openTalk?.())
}

/**
 * //// Neoffice — the shell's search field opens the desk's own answering bar (nora.shell_bar), 20.12.2026.
 * The bar itself is fetched by the door on its first opening. Resolves true when the bar is open. Resolves false, and shows
 * nothing, when nora gives this person no bar (a portal account, a refused or failed load): the field then does what it did
 * before.
 */
export async function openNoraSearchBar(w: Win = window): Promise<boolean> {
    const bar = await loadShellBar(w)
    if (typeof bar?.open !== 'function') return false
    try {
        return Boolean(await bar.open())
    } catch (e) {
        console.warn('[neocockpit] NORA search bar did not open', e)
        return false
    }
}

/** The pointer on the shell's field: the door, then the bar's files, are fetched ahead (once per page), so the first press waits less. */
export function warmNoraBar(w: Win = window): Promise<void> {
    if (warmed.has(w)) return Promise.resolve()
    warmed.add(w)
    return loadShellBar(w).then((bar) => { if (bar?.warm) return bar.warm() })
}
