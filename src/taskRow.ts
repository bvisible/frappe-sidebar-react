//// Neoffice — added file (no upstream equivalent): the menu's row « Tasks », under « To validate ».
//
// The tasks between colleagues (neoffice_theme `tasks`) live in one drawer, at the right of any page. The row of the menu opens it
// and says how much calls now. Unlike « To validate » it is always there: it is the way in, also for who has nothing to do yet.
//
// The theme puts the address of the drawer's door in `frappe.boot.neo_tasks` for a desk account and nowhere else: without it nothing
// here asks, listens or draws. The desk loads the door itself; an application (Drive, Raven, LMS…) loads it here, once, so that the
// shortcut ⌥K and « Give a task » are there too. The number is read at the start, on the drawer's own word (`neo:tasks-changed`) and
// when the page comes back to the reader (approvalRow.ts `watchRow`): no timer, no observer (rule I11 of the interface).

/** The drawer's event: a task moved, here or by the server's word on the desk. */
export const TASKS_EVENT = 'neo:tasks-changed'
/** The theme's figures (neoffice_theme tasks/api.py): `now` is what calls today, each task once. */
export const COUNTS_METHOD = 'neoffice_theme.tasks.api.counts'
/** The only address the boot may give: a script of the theme, on this site. */
const DOOR = /^\/assets\/neoffice_theme\/js\/tasks\/door\.js\?v=[\w.-]+$/

/** What the door leaves on the page (js/tasks/door.js). */
export interface TasksDoor {
    open: (options?: Record<string, unknown>) => unknown
    close: () => unknown
    screen: { size: () => string } | null
}

/** The address of the door in the boot; '' when this account, or this site, has no tasks. */
export function tasksDoor(boot: unknown): string {
    const said = boot && typeof boot === 'object' ? (boot as { neo_tasks?: unknown }).neo_tasks : null
    return typeof said === 'string' && DOOR.test(said) ? said : ''
}

/** What calls now, from the theme's figures; null when it is not an answer (a refusal, an error, nothing). */
export function readNow(message: unknown): number | null {
    if (!message || typeof message !== 'object') return null
    const said = Number((message as { now?: unknown }).now)
    return Number.isFinite(said) && said >= 0 ? Math.floor(said) : null
}

/** The door, asked for once: the page's own when the desk has loaded it, else its script. */
export function loadDoor(w: { neoTasks?: TasksDoor }, address: string, script: (src: string) => Promise<unknown>): () => Promise<TasksDoor | null> {
    let asked: Promise<unknown> | null = null
    return async () => {
        if (w.neoTasks) return w.neoTasks
        if (!address) return null
        asked = asked || script(address)
        try { await asked } catch { asked = null } // a site that restarts: the next click asks again
        return w.neoTasks || null
    }
}

/** A click on the row: the drawer comes beside the page, and goes when it was there. */
export function pressRow(door: TasksDoor): void {
    const size = door.screen ? door.screen.size() : 'closed'
    if (size === 'panel') door.close()
    else door.open({})
}
