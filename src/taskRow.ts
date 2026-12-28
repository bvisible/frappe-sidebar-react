//// Neoffice — added file (no upstream equivalent): the menu's row « Tasks », under « To validate ».
//
// The tasks between colleagues (neoffice_theme `tasks`) live in one drawer, at the right of any page. The row of the menu opens it
// and says how many wait, and among them the new and the urgent ones (Jérémy, 28.12.2026). Unlike « To validate » it is always there: it is the way in, also for who has nothing to do yet.
//
// The theme puts the address of the drawer's door in `frappe.boot.neo_tasks` for a desk account and nowhere else: without it nothing
// here asks, listens or draws. The desk loads the door itself; an application (Drive, Raven, LMS…) loads it here, once, so that the
// shortcut ⌥K and « Give a task » are there too. The number is read at the start, on the drawer's own word (`neo:tasks-changed`) and
// when the page comes back to the reader (approvalRow.ts `watchRow`): no timer, no observer (rule I11 of the interface).

/** The drawer's event: a task moved, here or by the server's word on the desk. */
export const TASKS_EVENT = 'neo:tasks-changed'
/** The theme's figures (neoffice_theme tasks/reading.py `counts`), each task once in each of them. */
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

/** What the row says. `waiting`: all that waits for the reader. Among them, `fresh`: just given and not opened yet; `urgent`: late, or
 *  marked important; `now`: what calls today, those two included. The others only word the tip. */
export interface TaskCounts { waiting: number; now: number; fresh: number; urgent: number; late: number; today: number; review: number; asked: number }
export const NO_TASKS: TaskCounts = { waiting: 0, now: 0, fresh: 0, urgent: 0, late: 0, today: 0, review: 0, asked: 0 }

/** The theme's figures; null when it is not an answer (a refusal, an error, nothing). A theme from before `waiting` says `now` alone. */
export function readCounts(message: unknown): TaskCounts | null {
    if (!message || typeof message !== 'object') return null
    const said = message as Record<string, unknown>
    const figure = (key: string) => {
        const n = Number(said[key])
        return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0
    }
    if (!Number.isFinite(Number(said.now)) || Number(said.now) < 0 || said.now === null) return null
    const now = figure('now')
    return {
        waiting: Math.max(figure('waiting'), now), now, fresh: figure('unseen'), urgent: figure('urgent'),
        late: figure('late'), today: figure('today'), review: figure('review'), asked: figure('asked'),
    }
}

/** The colour of the number: red when something is urgent, the clay of the counts that are news when something calls, grey when all of it
 *  can wait. The same three tones for a dot as for a number: the words beside it say why. */
export function toneOf(counts: TaskCounts): 'urgent' | 'news' | 'calm' {
    return counts.urgent ? 'urgent' : counts.now || counts.fresh ? 'news' : 'calm'
}

type Tr = (text: string, args?: (string | number)[], context?: string) => string
const many = (tr: Tr, n: number, one: string, more: string) => (n === 1 ? tr(one, undefined, 'Tasks') : tr(more, [n], 'Tasks'))

/** Beside the title, only when there is something to say: « 1 urgent », « 2 new ». In a narrow menu the first of them is the one kept. */
export function rowWords(counts: TaskCounts, tr: Tr): { tone: 'urgent' | 'news'; text: string }[] {
    const said: { tone: 'urgent' | 'news'; text: string }[] = []
    if (counts.urgent) said.push({ tone: 'urgent', text: many(tr, counts.urgent, '1 urgent', '{0} urgent') })
    if (counts.fresh) said.push({ tone: 'news', text: many(tr, counts.fresh, '1 new', '{0} new') })
    return said
}

/** The whole of it, for the pointer that rests on the row and for who hears the page: every figure that is not nothing. */
export function rowTip(counts: TaskCounts, tr: Tr): string {
    return [
        counts.waiting ? many(tr, counts.waiting, '1 waits for you', '{0} wait for you') : tr('Nothing waits for you.'),
        ...rowWords(counts, tr).map((one) => one.text),
        counts.late ? many(tr, counts.late, '1 late', '{0} late') : '',
        counts.today ? many(tr, counts.today, '1 for today', '{0} for today') : '',
        counts.review ? many(tr, counts.review, '1 to read', '{0} to read') : '',
        counts.asked ? many(tr, counts.asked, '1 question', '{0} questions') : '',
    ].filter(Boolean).join(' · ')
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
