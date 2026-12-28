//// Neoffice — added file (no upstream equivalent): the menu's way to the business messaging (Raven).
//
// « Messages » offers it, and Simple mode has no « Messages »: the team's messaging had no way in at all there. The menu under the
// person's name has it now (Jérémy, 27.12.2026), beside the SMS conversations, which are there for the same reason (smsRow.ts).
//
// On the desk the host hands the chat docked beside the menu, to who may use it (`onSynk`). An application (Drive, LMS…) opens its
// light panel, for whom the boot lists the messaging among the applications.

/** The messaging's own page, for a page with no docked chat to wake. */
export const MESSAGING_PAGE = '/raven'

/** Whether the server reads this person's messages to them: its own rule, the role (raven_message.py, `only_for("Raven User")`), as
 *  the page's boot says it. Not the applications of the menu: a person may have taken the messaging out of theirs and still have it.
 *  Without a boot (a visitor, a customer of the portal), nobody has it. */
export function hasMessaging(boot: { user?: unknown } | undefined): boolean {
    const roles = (boot?.user as { roles?: unknown } | undefined)?.roles
    return Array.isArray(roles) && roles.includes('Raven User')
}

/** Whether this person has the messaging here. In the messaging itself the entry would lead nowhere. */
export function messagingOn({ host, embedded, apps, here }: {
    host?: () => void
    embedded: boolean
    apps: { name: string }[]
    here?: string
}): boolean {
    if (host) return true
    return embedded && here !== 'raven' && apps.some((app) => app.name === 'raven')
}

/** Wakes the docked chat. A phone has none (Raven draws it on a wide screen only) and its signal was heard by nobody: its page opens. */
export function openMessaging(host: () => void, page: { querySelector: (selector: string) => unknown }, go: (address: string) => void): void {
    if (page.querySelector('.raven-chat-docked')) host()
    else go(MESSAGING_PAGE)
}

/** The messages to read, over all the channels; 0 when it is not an answer (a refusal, an error). */
export function sumUnread(message: unknown): number {
    if (!Array.isArray(message)) return 0
    return message.reduce<number>((sum, channel) => {
        const said = Number((channel as { unread_count?: unknown } | null)?.unread_count)
        return sum + (Number.isFinite(said) && said > 0 ? said : 0)
    }, 0)
}
