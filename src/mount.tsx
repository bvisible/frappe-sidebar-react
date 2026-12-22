/**
 * Desk mount entry — bundled as an IIFE (React inlined, CSS injected) so the
 * jQuery Frappe desk can drop in NeoCockpit without a build step of its own.
 * neoffice_theme loads dist/neocockpit.global.js and calls:
 *   window.NeoCockpit.mount(el, { env: 'desk', onNavigate, homeUrl })
 */
import { createRoot, type Root } from 'react-dom/client'
import NeoCockpit, { type NeoCockpitProps } from './NeoCockpit'

//// Neoffice — a Map, not a WeakMap: `unmountLeftHosts` goes through the hosts (22.12).
const roots = new Map<Element, { root: Root; shown: boolean }>()

//// Neoffice — the frame of an app of its own (05.10, « la même gueule » everywhere). Its bridge
//// (NeoCockpitBridge.vue) tags the host's parent .nc-frame-host, expecting the row that holds the
//// cockpit beside the app's content, which then floats as the desk's rounded panel (Drive, Helpdesk,
//// Builder). LMS, CRM and Insights wrap the cockpit in an element of its own: the frame held the sidebar
//// alone and their content had no panel. The row is the first ancestor holding something beside the
//// cockpit; the wrapper becomes .nc-frame-side, out of the panel's styling (cockpit.css).
function frameRow(el: Element): void {
    if (!el.classList.contains('neocockpit-host')) return
    let side: Element = el
    let row = el.parentElement
    while (row && row.children.length === 1 && row.parentElement && row.parentElement !== document.body) {
        side = row
        row = row.parentElement
    }
    if (!row || side === el) return
    side.classList.remove('nc-frame-host')
    side.classList.add('nc-frame-side')
    row.classList.add('nc-frame-host')
}

function unframeRow(el: Element): void {
    const side = el.closest('.nc-frame-side')
    if (!side) return
    side.classList.remove('nc-frame-side')
    side.parentElement?.classList.remove('nc-frame-host')
}

//// Neoffice — a cockpit whose host left the page is stopped when another one starts (22.12). The bridges of the Vue apps
//// call `unmount` from `onUnmounted`, where Vue has already cleared the ref to the host: nothing was unmounted, and each
//// passage from the phone layout back to the wide one left one more cockpit running (its observers, its polls, its keys).
//// `shown`: a host mounted before it is put in the page is not one that left it.
function unmountLeftHosts(el: Element): void {
    for (const [host, entry] of [...roots]) {
        if (host.isConnected) entry.shown = true
        else if (entry.shown && host !== el) unmount(host)
    }
}

export function mount(el: Element, props: NeoCockpitProps = {}): Root {
    let entry = roots.get(el)
    if (!entry) {
        entry = { root: createRoot(el), shown: false }
        roots.set(el, entry)
    }
    unmountLeftHosts(el)
    entry.root.render(<NeoCockpit {...props} />)
    if (props.env === 'spa') frameRow(el) //// Neoffice — the whole row is the frame (05.10)
    return entry.root
}

export function unmount(el: Element): void {
    unframeRow(el) //// Neoffice — the row stops being the frame with the cockpit (05.10)
    const entry = roots.get(el)
    if (entry) {
        entry.root.unmount()
        roots.delete(el)
    }
}

export { default as NeoCockpit } from './NeoCockpit'
//// Neoffice — a desk page lends the cockpit its navigation (src/pageNav.ts, Neodesk plan W1), and reads in
//// `pageNavFeatures` whether this bundle draws a lent row of icons and search box (21.10.2026)
export { setPageNav, pageNavFeatures } from './pageNav'
//// Neoffice — the answering bar behind the shell's search field, for an app that wires its own `onSearch` (Drive, LMS) and wants
//// the bar first: `window.NeoCockpit.openSearchBar()` resolves true when it is open, false when the app should do its own (20.12.2026).
export { openNoraSearchBar as openSearchBar } from './noraLoader'
