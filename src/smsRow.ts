//// Neoffice — added file (no upstream equivalent): the menu's way to the SMS conversations (neoffice-maintenance#4282).
//
// What people answer to our SMS is read and answered in a panel of the desk (neoffice_theme sms_conversations.js). The « Messages »
// menu opens it and says how many conversations wait to be read; in Simple mode, which has no « Messages », the menu under the
// person's name does. An application (Drive, Raven, LMS…) has no such panel: it opens the desk on it.
//
// The theme puts `neo_sms` in the boot of who may send SMS and of nobody else: without it nothing here asks, listens or draws. The
// number is read at the start, on the panel's word (`neo:sms-unread`: an answer arrived, one was read) and when the page comes back
// to the reader (approvalRow.ts `watchRow`): no timer, no observer (rule I11 of the interface).

/** The panel's event: the number of conversations to read may have changed, here or by the server's word on the desk. */
export const SMS_EVENT = 'neo:sms-unread'
/** The theme's figure (neoffice_theme sms_replies.py): the conversations with an answer nobody has read. */
export const UNREAD_METHOD = 'neoffice_theme.sms_replies.unread'

interface SmsDesk {
    neoffice?: { sms?: { open_conversations?: () => unknown } }
}

/** Whether this account may send SMS on this site, as the boot says it. */
export function smsOn(boot: unknown): boolean {
    return Boolean(boot && typeof boot === 'object' && (boot as { neo_sms?: unknown }).neo_sms)
}

/** The conversations to read; null when it is not an answer (a refusal, an error, nothing). */
export function readUnread(message: unknown): number | null {
    if (!message || typeof message !== 'object') return null
    const said = Number((message as { unread?: unknown }).unread)
    return Number.isFinite(said) && said >= 0 ? Math.floor(said) : null
}

/** The panel beside the page on the desk; elsewhere, the desk's home with the panel open over it. */
export function openSms(w: SmsDesk, homeUrl: string, go: (address: string) => void): void {
    const open = w.neoffice?.sms?.open_conversations
    if (typeof open === 'function') { open(); return }
    // « /app » alone loses its question mark on Frappe 16 (its redirect to /desk), a page under it keeps it
    go((/^\/app\/[\w-]+$/.test(homeUrl) ? homeUrl : '/app/home') + '?neo_sms=list')
}

/** Where a notice leads: the address it carries when it is one of this site, else nothing. */
export function linkOfNotice(link: unknown): string {
    return typeof link === 'string' && /^\/(?![/\\])/.test(link) ? link : ''
}
