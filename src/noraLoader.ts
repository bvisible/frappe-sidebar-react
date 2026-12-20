/**
 * NORA Quick Chat on SPA surfaces — load the REAL desk overlay on demand.
 *
 * nora_quick_chat.js is vanilla JS shipped by the nora app for the desk, with the module that draws its cards and the
 * sheets they read. Its frappe.* surface is small (call/show_alert/get_route/provide/require/realtime/after_ajax/
 * session/boot/ui, and what the cards call: set_route, defaults, format_currency) and it POLLS for replies (realtime
 * is only a bonus) — so instead of rebuilding a chat, SPA surfaces lazily load jQuery + a minimal frappe shim + the
 * original files and open the exact same overlay the desk uses. CSRF comes from window.csrf_token (inlined by every
 * SPA's www page).
 *
 * //// Neoffice — the FILES are nora's to name, not this loader's (19.12.2026, the shop dashboard). This loader carried
 * //// its own list, `nora_quick_chat.js?v=45` and two sheets while nora was at ?v=164: the chat opened with no style
 * //// and none of its cards, on every SPA. It asks nora (nora.api.spa_assets.quick_chat_assets, read from nora's own
 * //// hooks) for the sheets and the scripts, with their current versions, and loads them in the order nora gives: a
 * //// version raised in nora's hooks reaches every SPA with no release of the cockpit. Nothing of nora's is named here.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

const ASSETS_METHOD = '/api/method/nora.api.spa_assets.quick_chat_assets'
/** A file nora serves for its own pages, and nothing else: the list is data from a server, never a way to load any script. */
const NORA_ASSET = /^\/assets\/nora\/[A-Za-z0-9_\-./]+(\?v=\d+)?$/

type Win = any

const loading = new WeakMap<object, Promise<boolean>>()

const loadScript = (w: Win, src: string) =>
    new Promise<void>((resolve, reject) => {
        const s = w.document.createElement('script')
        s.src = src
        s.onload = () => resolve()
        s.onerror = () => reject(new Error('failed: ' + src))
        w.document.head.appendChild(s)
    })

/** A sheet that fails to load is not worth stopping the chat for: it is reported, the chat goes on. */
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

/** The sheets and the scripts nora names, or null when it names none or anything that is not its own. */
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

/** What the chat and its cards call of the desk, where the page has not got it: never replaces what is there. */
function installShims(w: Win) {
    // global translate helper — the chat template calls __("…") directly;
    // some SPAs (Mint) define it, others (OCE) don't
    w.__ = w.__ || ((t: string, args?: (string | number)[]) => {
        let s = String(t)
        if (args) s = s.replace(/\{(\d+)\}/g, (_, i) => String(args[+i] ?? ''))
        return s
    })
    const f = (w.frappe = w.frappe || {})
    f.provide = f.provide || ((ns: string) => {
        let o: any = w
        ns.split('.').forEach(p => { o[p] = o[p] || {}; o = o[p] })
    })
    // the chat's background reads (quietCall: the cards, the reply poll) send this one, the desk's own name for the token
    f.csrf_token = f.csrf_token || w.csrf_token
    f.boot = f.boot || {}
    // the language the cards write dates and amounts in: the page's own
    f.boot.lang = f.boot.lang || w.document?.documentElement?.lang || 'fr'
    f.session = f.session || {}
    f.session.user = f.session.user || f.boot?.user?.name || f.boot?.user?.email || 'Guest'
    f.ui = f.ui || {}
    if (!f.call) {
        f.call = (opts: any) => {
            const headers: Record<string, string> = {
                'Content-Type': 'application/json',
                'X-Frappe-CSRF-Token': w.csrf_token || f.csrf_token || '',
            }
            return w.fetch('/api/method/' + opts.method, {
                method: 'POST',
                headers,
                credentials: 'include',
                body: JSON.stringify(opts.args || {}),
            })
                .then(async (r: any) => {
                    const data = await r.json().catch(() => ({}))
                    if (r.ok) opts.callback && opts.callback(data)
                    else opts.error && opts.error(data)
                    opts.always && opts.always(data)
                    return data
                })
                .catch((e: unknown) => {
                    opts.error && opts.error(e)
                    opts.always && opts.always(e)
                })
        }
    }
    f.xcall = f.xcall || ((method: string, args?: any) =>
        new Promise((resolve, reject) =>
            f.call({ method, args, callback: (r: any) => resolve(r.message), error: reject })))
    f.show_alert = f.show_alert || ((o: any) => console.info('[nora]', typeof o === 'string' ? o : o?.message))
    f.get_route = f.get_route || (() => w.location.pathname.split('/').filter(Boolean))
    f.realtime = f.realtime || { on() { /* no socket on SPAs — the chat polls */ }, off() { /* noop */ } }
    f.after_ajax = f.after_ajax || ((fn?: () => void) => Promise.resolve().then(() => fn && fn()))
    f.require = f.require || ((srcs: string | string[], cb?: () => void) =>
        Promise.all((Array.isArray(srcs) ? srcs : [srcs]).map((s) => loadScript(w, s))).then(() => cb && cb()))
    // what a card's link calls: a desk address, with the filters its route options carry (a SPA has no desk router)
    f.set_route = f.set_route || ((...parts: string[]) => {
        const rest = parts.flat().filter(Boolean).map(String)
        if (/^(List|Form)$/i.test(rest[0] || '')) rest.shift()
        const [doctype, ...tail] = rest
        const slug = (doctype || '').toLowerCase().replace(/\s+/g, '-')
        const query = Object.entries(f.route_options || {})
            .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(typeof v === 'string' ? v : JSON.stringify(v))}`)
            .join('&')
        f.route_options = null
        w.location.assign('/app/' + [slug, ...tail.map(encodeURIComponent)].join('/') + (query ? '?' + query : ''))
    })
    f.defaults = f.defaults || { get_default: (key: string) => (key === 'currency' ? f.boot.currency : f.boot.sysdefaults?.[key]) }
    f.utils = f.utils || {}
    f.utils.copy_to_clipboard = f.utils.copy_to_clipboard || ((text: string) => w.navigator?.clipboard?.writeText(text))
    w.format_currency = w.format_currency || ((value: number, currency?: string) => {
        try {
            return new Intl.NumberFormat(f.boot.lang, { style: 'currency', currency: currency || f.boot.currency || 'CHF' }).format(Number(value) || 0)
        } catch {
            return String(value)
        }
    })
}

/**
 * Load the genuine NORA Quick Chat (once per page; a load that failed is tried again at the next click, a restarting
 * site answers 502 for a few seconds). Resolves true when the chat is there to be shown.
 */
export function loadQuickChat(w: Win = window): Promise<boolean> {
    const known = loading.get(w)
    if (known) return known
    const chain = (async () => {
        try {
            const assets = await askAssets(w)
            if (!assets) throw new Error('nora gave no files for its chat')
            if (!w.$ || !w.jQuery) await loadScript(w, '/assets/frappe/js/lib/jquery/jquery.min.js')
            installShims(w)
            await Promise.all(assets.css.map((href) => loadCss(w, href)))
            for (const src of assets.js) await loadScript(w, src)
            return true
        } catch (e) {
            console.warn('[neocockpit] NORA quick chat unavailable on this surface', e)
            loading.delete(w)
            return false
        }
    })()
    loading.set(w, chain)
    return chain
}

/** Open the genuine NORA Quick Chat overlay (lazy-loads it on first use). */
export function openNoraQuickChat(w: Win = window): void {
    loadQuickChat(w).then(ok => {
        if (!ok) return
        if (w.frappe?.ui?.NoraQuickChat?.show) w.frappe.ui.NoraQuickChat.show()
        else if (w.nora?.quick_chat?.show) w.nora.quick_chat.show()
    })
}

/**
 * //// Neoffice — the shell's search field opens the desk's own answering bar (nora.shell_bar, nora's door to it), 20.12.2026.
 * The files are the ones the chat loads (nora names them: the door is one of them); the bar itself is fetched by the door on
 * its first opening. Resolves true when the bar is open. Resolves false, and shows nothing, when nora gives this person no bar
 * (a portal account, a refused or failed load): the field then does what it did before. A page that already carries the door
 * (the shop dashboard loads it for its own group) is never loaded a second time: a second copy would reset what it registered.
 */
export async function openNoraSearchBar(w: Win = window): Promise<boolean> {
    if (!w.nora?.shell_bar && !(await loadQuickChat(w))) return false
    const bar = w.nora?.shell_bar
    if (typeof bar?.open !== 'function') return false
    try {
        return Boolean(await bar.open())
    } catch (e) {
        console.warn('[neocockpit] NORA search bar did not open', e)
        return false
    }
}
