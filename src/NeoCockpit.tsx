/**
 * NeoCockpit — the single shared Neoffice chrome.
 *
 * One collapsible left sidebar that ABSORBS the global header (no top navbar).
 * Mounted on 4 surfaces via an environment adapter:
 *   - env="desk" → Frappe desk (neoffice_theme mounts it), nav = frappe.set_route, native boot
 *   - env="spa"  → Mint / Raven / Neoconstruction, nav = location.href, mini-boot
 *
 * Design: handoff "Direction C / Cockpit" (structure + radii).
 * Brand:  Neoffice blue (ADR-002) — tokens live in cockpit.css.
 *
 * Plan: Obsidian Neoffice/UI-Cockpit/*. Supersedes the copy-pasted
 * FrappeSidebar.tsx / FrappeNavbar.tsx in each SPA (cf. 05-Inventory).
 */
import {
    Fragment, useState, useEffect, useLayoutEffect, useMemo, useCallback, useRef, useSyncExternalStore,
    type ButtonHTMLAttributes, type MouseEvent as ReactMouseEvent, type SVGProps, type ReactNode,
} from 'react'
import {
    Activity, ArrowRight, Award, Banknote, BarChart2, BarChart3, BookOpen,
    Book, Briefcase, Building2, Calculator, CalendarDays, CheckSquare, ChevronDown, Clock, Cloud, Contact, Database, DatabaseZap,
    Circle, DollarSign, Edit, ExternalLink, Factory, FileCheck, FileText,
    Filter, FolderOpen, GalleryVerticalEnd, GitBranch, Globe, GraduationCap, HandCoins, Headphones, HelpCircle, Home, Inbox,
    Image, Landmark, Layers, LayoutGrid, LifeBuoy, ListChecks, ListOrdered, Mail, MapPin,
    LayoutDashboard, LogIn, Maximize, Menu, MessageSquare, MessageSquareText, MessagesSquare, Minimize, MoreHorizontal, MoreVertical, Package, Phone, Route as RouteIcon,
    PieChart, Plus, Receipt, RefreshCw, Rocket, Scale, Search, Settings, ShoppingBag,
    ScreenShare, Server, Repeat, Moon, Presentation, Archive, HardDrive, Network, AtSign, Send, Brain, MessageCircle,
    Camera, KeyRound, HeartPulse, PackagePlus, Signpost,
    ShoppingCart, SlidersHorizontal, Sparkles, Star, Store, Tag, Target,
    StickyNote, NotebookPen, Ticket, Trash2, TrendingDown, TrendingUp, Trophy, UserCheck, Users, User as UserIcon, Wallet, Warehouse,
    Wrench, Bell, ChevronsUpDown, LogOut, PanelLeftClose, PanelLeftOpen,
    Eye, EyeOff, Lock, UserPlus, Share2, Calendar, Smartphone, MonitorSmartphone, Pin, type LucideIcon,
    Folder, FilePen, ShieldAlert, Monitor, Sun, ChevronLeft, CreditCard,
    Files, LayoutTemplate, Newspaper, Palette, Puzzle, LayoutPanelLeft, Blocks,
} from 'lucide-react'
import { cn } from './utils'
import { NeoLogo } from './NeoLogo'
import { NotificationsPanel, SynkPanel, HelpPanel, MailMenu, MailPanel, FavoritesPanel, EventsPanel, useDayEvents, useDayReminders, fetchFavorites, apiPost, useUnreadNotifications, useUnreadSynk, type CockpitFavorite } from './SpaPanels'
//// Neoffice — the menu's row « To validate » (neoffice-maintenance#4082, src/approvalRow.ts): what waits for the reader's yes
import { ApprovalsPanel, useApprovals, useMessagingUnread, useSms, useTasks } from './SpaPanels'
import { rowTip, rowWords, toneOf } from './taskRow' //// Neoffice — the row « Tasks »
import { hasMessaging, messagingOn, openMessaging } from './messagingRow'
import { rowShown, badgeText, giveFocusBack } from './approvalRow'
//// Neoffice — the ledger of refused polls (src/refusedPolls.ts, maintenance#1424)
import { isRefusal, refusedPolls } from './refusedPolls'
//// Neoffice — Escape closes the dropdown menus (src/menuKeys.ts, maintenance#1622)
import { closesOnEscape } from './menuKeys'
import { openNoraQuickChat, openNoraSearchBar, warmNoraBar } from './noraLoader'
// //// Neoffice — NORA's orb in her button, in every app that mounts the cockpit (src/noraOrb.ts) ////
import { NoraOrbIcon } from './noraOrb'
//// Neoffice — Neoffice's icon and name in the tab of every surface (neofficeTab.ts).
import { appIconOf, keepNeofficeTab, themeIconFor } from './neofficeTab'
// //// Neoffice — remote assistance on every surface (src/assistLoader.ts) ////
import { loadAssist } from './assistLoader'
//// Neoffice — the call card on every surface (src/phoneLoader.ts, 06.12.2026)
import { loadPhone } from './phoneLoader'
//// Neoffice — the navigation a desk page lends the cockpit (src/pageNav.ts, Neodesk plan W1), with its row of icons and
//// its search box (21.10.2026)
//// Neoffice — deskPath, deskRouter: the address in the /app spelling on Frappe 16 too (/desk, a shell in front of the page)
import { getPageNav, subscribePageNav, shownPageNav, dockOf, searchOf, createQueryRelay, deskPath, deskRouter, type PageNavSearch, type QueryRelay } from './pageNav'
//// Neoffice — the module card of a lent navigation and of a standalone application (src/moduleCard.ts)
import { moduleCardOf, deskOnScreen } from './moduleCard'
//// Neoffice — the entries are links (src/navLink.ts, 21.10), and the applications' dock at the foot of the menu (19.11)
import { plainClick, takenByTheMenu, dockTiles, nextPins, ownHome, pinRows, DOCK_MAX, type RailTile } from './navLink'
//// Neoffice — who the cockpit offers « Bornes » to: the server's rule, from the boot (#896)
import { canManageKiosks, type KioskBoot } from './kiosks'
//// Neoffice — the space a page lights, from the page itself (maintenance#2813)
import { activeSpace, breadcrumbWorkspace, publishedSpace, spaceOfPage } from './activeSpace'
import { hasWebsite, type WebsiteBoot } from './website'
//// Neoffice — what an app adds to the person's menu, from the boot (« My mail », frappe_webmail; 18.11.2026)
import { accountPage, runUserMenuEntry, userMenuEntries, type UserMenuBoot, type UserMenuEntry } from './userMenu'
//// Neoffice — the glow of a space's entry instead of a number (neo_sidebar_signal; Jérémy, 20.11.2026)
import { afterPageChange, afterSignals, countIn, glowWords, lit, toMarkSeen, topUnseen, ARRIVAL_MS, type Glows, type SpaceSignals, type TopPhase } from './spaceSignals'
//// Neoffice — the tabs of a space listed under its entry, at the reader's choice (24.11.2026)
import { allListsRead, keepOpenTabs, keptOpenTabs, menuTabsApi, restoreScrollPending, tabClickGuarded, tabsOf, unfoldable, type MenuTabs, type TabsPlace } from './menuTabs'
import './cockpit.css'

// Custom SVG icon for Fiduciary (not in lucide-react)
const FiduciaryIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M16 10H4V6h11a1 1 0 0 1 1 1v3z" opacity=".5" />
        <path d="M21 18H4v-8h17a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1z" />
        <path d="M3 22a1 1 0 0 1-1-.999V3a1 1 0 0 1 2 0v18a1 1 0 0 1-.999 1H3z" opacity=".25" />
    </svg>
)

// lucide-* icon names (workspace.icon field) → Lucide components
const lucideIconMap: Record<string, LucideIcon | typeof FiduciaryIcon> = {
    'activity': Activity, 'banknote': Banknote, 'bar-chart-2': BarChart2, 'bar-chart-3': BarChart3,
    'book-open': BookOpen, 'briefcase': Briefcase, 'building-2': Building2, 'calculator': Calculator,
    'calendar-days': CalendarDays, 'chart-pie': PieChart, 'credit-card': Banknote, 'factory': Factory,
    'fiduciary': FiduciaryIcon, 'file-text': FileText, 'globe': Globe, 'graduation-cap': GraduationCap,
    'hand-coins': HandCoins, 'headphones': Headphones, 'home': Home, 'landmark': Landmark,
    'layout-grid': LayoutGrid, 'life-buoy': Headphones, 'list-checks': ListChecks, 'package': Package,
    'pie-chart': PieChart, 'receipt': Receipt, 'scale': Scale, 'settings': Settings,
    'shopping-bag': ShoppingBag, 'shopping-cart': ShoppingCart, 'sliders-horizontal': SlidersHorizontal,
    'star': Star, 'store': Store, 'tag': Tag, 'trending-up': TrendingUp, 'trophy': Trophy,
    'clock': Clock, 'cloud': Cloud, 'inbox': Inbox, 'trash': Trash2, 'trash-2': Trash2,
    'gallery-vertical-end': GalleryVerticalEnd, 'search': Search, 'building': Building2,
    'bell': Bell, 'mail': Mail, 'route': RouteIcon, 'circle-help': HelpCircle, 'help-circle': HelpCircle,
    'headset': Headphones, 'ticket': Ticket, 'contact': Contact, 'contact-2': Contact, 'phone': Phone,
    'layout-dashboard': LayoutDashboard, 'sticky-note': StickyNote, 'check-square': CheckSquare,
    'notebook': StickyNote, 'message-square': MessageSquare,
    'book': Book, 'database': Database, 'database-zap': DatabaseZap, 'rocket': Rocket, 'git-branch': GitBranch,
    'user-check': UserCheck, 'users': Users, 'wallet': Wallet, 'warehouse': Warehouse, 'wrench': Wrench,
    // //// Neoffice: calendar/meet sidebar icons (visibility toggle, create, share) ////
    'eye': Eye, 'eye-off': EyeOff, 'plus': Plus, 'user-plus': UserPlus, 'share-2': Share2,
    'calendar': Calendar, 'calendar-plus': Plus,
    // //// Neoffice: the entries of a module drawn in the sidebar (neo_sidebar_tabs, the remote assistance boards) ////
    'screen-share': ScreenShare, 'server': Server, 'repeat': Repeat, 'moon': Moon, 'presentation': Presentation,
    'archive': Archive, 'hard-drive': HardDrive, 'network': Network, 'at-sign': AtSign, 'send': Send, 'brain': Brain,
    'message-circle': MessageCircle, 'camera': Camera, 'key-round': KeyRound, 'heart-pulse': HeartPulse,
    'package-plus': PackagePlus, 'signpost': Signpost, 'sparkles': Sparkles, 'refresh-cw': RefreshCw,
    'external-link': ExternalLink, 'map-pin': MapPin,
    // //// Neoffice: the folders of a mailbox the webmail lends the cockpit (pageNav.ts, Neodesk plan W1) ////
    'folder': Folder, 'file-pen': FilePen, 'shield-alert': ShieldAlert,
    // //// Neoffice: the rows of the site builder, the CRM and the shop's administration. A name that is not here is drawn as a
    // plain circle: the four first rows of the builder had no icon of their own (31.12.2026) ////
    'files': Files, 'image': Image, 'layout-template': LayoutTemplate, 'newspaper': Newspaper, 'palette': Palette,
    'puzzle': Puzzle, 'house': Home, 'layout-panel-left': LayoutPanelLeft, 'target': Target, 'blocks': Blocks,
    'circle': Circle,
}

// Legacy Frappe/Espresso icon names → Lucide (fallback for non-migrated workspaces)
const legacyIconMap: Record<string, LucideIcon> = {
    'accounting': Calculator, 'income': TrendingUp, 'expenses': TrendingDown, 'assets': Briefcase,
    'receivables': ArrowRight, 'payables': ArrowRight, 'money-coins-1': DollarSign, 'sell': ShoppingCart,
    'selling': ShoppingCart, 'buying': Package, 'crm': Target, 'customer': Users, 'users': Users,
    'stock': Package, 'organization': Factory, 'manufacturing': Factory, 'tag': Tag, 'hr': Users,
    'assign': Users, 'project': FolderOpen, 'list': ListOrdered, 'support': Headphones, 'quality': Award,
    'setting': Settings, 'settings': Settings, 'tool': Wrench, 'integration': Layers, 'getting-started': Star,
    'file': FileText, 'folder-normal': FolderOpen, 'filter': Filter, 'edit': Edit, 'add': Plus,
    'menu': Menu, 'down': ChevronDown, 'message-1': MessageSquare, 'external-link': ExternalLink,
    'image': Image, 'website': Globe, 'web': Globe, 'education': BookOpen, 'refresh': RefreshCw,
    'map': MapPin, 'star': Star, 'milestone': FileCheck, 'mark-as-read': CheckSquare,
    'group-by': LayoutGrid, 'table': LayoutGrid, 'change': RefreshCw, 'non-profit': CalendarDays,
    'default': Circle,
}

const getIcon = (iconName?: string): LucideIcon | typeof FiduciaryIcon => {
    if (!iconName) return Circle
    if (iconName.startsWith('lucide-')) return lucideIconMap[iconName.slice(7)] || Circle
    return legacyIconMap[iconName] || Circle
}

// ── i18n: use Frappe's __ when present, else identity. `context` picks the entry kept for that place
// (msgctxt), so a generic word - « On », « Off » - is translated for this place without deciding that
// word for the whole desk; Frappe falls back to the bare entry when the context has none.
const tr = (text: string, args?: (string | number)[], context?: string): string => {
    const w = window as unknown as { __?: (t: string, a?: (string | number)[], c?: string) => string }
    let s = typeof w.__ === 'function' ? w.__(text, args, context) : text
    if (args && s === text) s = text.replace(/\{(\d+)\}/g, (_, i) => String(args[+i] ?? ''))
    return s
}

// ── touch mode: owned by neoffice_theme, which ships on its own schedule.
// This bundle is vendored into frappe and reaches an instance with the desk,
// so it WILL run beside a theme older than itself. Feature-detecting the
// object is not enough -- `decided` was added after `on`/`off`/`auto`, and
// calling it on the older object throws at mount and takes the whole cockpit
// down. Every member this file uses is checked, once, here.
const touchApi = (): NonNullable<FrappeWin['neoffice_touch']> | null => {
    const t = (window as unknown as FrappeWin).neoffice_touch
    if (!t) return null
    const complet = (['on', 'off', 'auto', 'active', 'decided'] as const).every(k => typeof t[k] === 'function')
    return complet ? t : null
}
// //// Neoffice — the theme's size of the screens (14.11), checked the same way: an older theme has none, and the row
// is then not shown.
const sizeApi = (): NonNullable<FrappeWin['neoffice_size']> | null => {
    const t = (window as unknown as FrappeWin).neoffice_size
    if (!t) return null
    const complet = (['now', 'set', 'decided'] as const).every(k => typeof t[k] === 'function')
    return complet ? t : null
}

interface WorkspacePage { name: string; title: string; label?: string; icon?: string; public?: boolean | number; app?: string; parent_page?: string; module?: string }
interface AppData { app_name: string; app_title: string; app_logo_url?: string; app_route?: string; workspaces: string[]; modules?: string[] }
//// Neoffice — a space of Simple mode's sidebar (neoffice_theme boot_override.simple_spaces, 03.10).
interface SimpleSpace { space: string; app: string; label: string; icon?: string; tab?: string; route: string }
//// Neoffice — the number beside a space's sidebar entry, by entry name (neoffice_theme workspace_tabs.space_counts).
type SpaceCounts = Record<string, { count: number; tone?: string }>
//// Neoffice — a space's tabs as the sidebar's entries (neoffice_theme workspace_tabs.js publishNav).
interface SpaceNavItem { key: string; label: string; icon?: string; count?: number; tone?: string; active?: boolean }
interface SpaceNav { space: string; app: string | null; label: string; items: SpaceNavItem[] }
interface UserInfoEntry { fullname?: string; image?: string; abbr?: string; email?: string }

interface FrappeWin {
    /** Opens the phone-pairing dialog. Defined by neoffice_theme,
     *  loaded across the whole desk (`app_include_js`) — so always present in
     *  the `desk` env, and never anywhere else. */
    showMobileAppsDialog?: () => void
    /** Touch mode, also defined by neoffice_theme and therefore `desk` only.
     *  Three states because the model has three: `auto` follows the pointer and
     *  the role, `on` and `off` are a decision taken ON THIS DEVICE -- a touch
     *  screen belongs to the machine, not to the person, and the same account
     *  is used on the workshop PC and on a laptop. */
    neoffice_touch?: { on: () => void; off: () => void; auto: () => void; active: () => boolean; decided: () => boolean }
    /** //// Neoffice — the size of the screens drawn for it (Daniel, 14.11), also neoffice_theme's and so `desk` only:
     *  « compact » or « normal », kept on THIS device as the touch mode is; `now` says the size in use, the mode's
     *  (simple → normal, advanced → compact, touch → normal) until one is chosen. */
    neoffice_size?: { now: () => 'compact' | 'normal'; set: (size: 'compact' | 'normal') => void; decided: () => boolean }
    frappe?: {
        boot?: {
            sidebar_pages?: { pages?: WorkspacePage[] }
            app_data?: AppData[]
            /** Desk pages the user may open. `module` is a Neoffice addition to
             *  frappe/boot.py — upstream sends title + modified only. */
            page_info?: Record<string, { title?: string; module?: string }>
            neoffice_settings?: { interface_mode?: string }
            /** Whether this account manages the kiosks (« Bornes »): the server's rule, the admin identity and
             *  Administrator (neoffice_theme access_refusal.can_manage_bornes, maintenance#896). */
            neoffice_can_manage_bornes?: boolean
            /** //// Neoffice — false on an instance without a website (Neoffice Go): « View Website » is not offered
             *  (neoffice_theme offer_gate.extend_bootinfo, website.ts, maintenance#2592). */
            neoffice_has_website?: boolean
            user?: { name?: string; email?: string; full_name?: string; user_image?: string; view_interface?: string }
            user_info?: Record<string, UserInfoEntry>
            app_logo_url?: string
        }
        set_route?: (...parts: string[]) => void
        /** The parsed desk route: ['List', 'Gym Program'] / ['Form', 'Gym Program', name] / ['gym-coach-board']. */
        get_route?: () => string[]
        /** A doctype's meta, present once its list or form has loaded it. */
        get_meta?: (doctype: string) => { module?: string } | null | undefined
        /** Loads a doctype's meta; resolves when `get_meta` will answer. */
        model?: { with_doctype?: (doctype: string) => Promise<unknown> | unknown }
        session?: { user?: string }
        ui?: { NeofficeCalculatorDialog?: { show: () => void } }
        db?: { get_list?: (doctype: string, opts?: { fields?: string[]; limit?: number }) => Promise<Array<{ name: string }>> }
    }
    __FRAPPE_INTEGRATION__?: boolean
    csrf_token?: string
}

export interface NeoCockpitProps {
    /** 'desk' (Frappe desk) or 'spa' (Mint/Raven/Neoconstruction). Auto-detected if omitted. */
    env?: 'desk' | 'spa'
    /** Override navigation. Receives a route like '/app/sales'. */
    onNavigate?: (route: string) => void
    /** Logo click destination. Default '/app/home'. */
    homeUrl?: string
    /** NORA trigger. Desk passes the Quick Chat overlay opener; default navigates. */
    onNora?: () => void
    /** Notifications bell. Desk passes the native dropdown opener; default navigates. */
    onBell?: () => void
    /** synk (Raven chat) toggle. Button only renders when provided.
     *  Unread badge: host writes into `.nc-synk .nc-count`. */
    onSynk?: () => void
    /** SPA context module: app_name selected on entry (e.g. Mint passes
     *  'Finance', Neoconstruction 'neoconstruction'). Overrides the saved
     *  choice — the surface you're on wins. */
    defaultApp?: string
    /** Standalone-app surfaces (Drive, LMS, Helpdesk, CRM): inject this app
     *  into the module switcher and pin it on entry. While it is the current
     *  module the nav shows `contextNav` instead of desk workspaces.
     *  //// Neoffice — a surface that hands NO contextNav is an entry of the menu itself (the shop, Jérémy 22.12.2026):
     *  Neoffice's spaces are drawn and its entry is lit on all its pages; its tabs unfold under it when the app gives
     *  them (`window.neoffice_tabs`, src/menuTabs.ts). */
    surfaceApp?: { name: string; title: string; logo?: string }
    /** The app whose brand icon goes in the browser tab, for an app the cockpit runs in that is not a surface
     *  (Raven, Mint pass 'raven', 'mint'): the name of its icon in the theme's neoffice_app_icons. A surface app's
     *  tab follows `surfaceApp`. Omit on the desk, whose tab is already Neoffice. */
    tabApp?: string
    /** Which utility icons the header may show. Omit for all of them (desk and
     *  every existing surface keep their current row). Pass a subset — or [] —
     *  when the surface's audience has no business with them: an LMS learner has
     *  no webmail, no NORA and no desk, and the Notes icon navigates to
     *  /app/notes, which only answers with a permission error. */
    utilities?: ('help' | 'mail' | 'bell' | 'notes' | 'nora')[]
    /** The surface app's own navigation (sections of items). Items carry a
     *  lucide-* icon name, a SPA route (handled via onNavigate) or onClick,
     *  an active flag (the host knows its router) and an optional badge. */
    contextNav?: {
        label?: string
        // //// Neoffice — a section that folds, says how much of it is shown and leads to its settings (the calendars,
        // asked on 24.12.2026: seventeen lines under one another, and a gear on each). `onToggle` makes its title a
        // button, `collapsed` leaves its items out; `count` (« 3 of 9 ») and `gearTitle` come translated by the page. ////
        collapsed?: boolean
        onToggle?: () => void
        count?: string
        onGear?: () => void
        gearTitle?: string
        items: {
            label: string
            icon?: string
            route?: string
            onClick?: () => void
            active?: boolean
            badge?: string | number
            // //// Neoffice: a colour swatch instead of an icon (calendars).
            // `dim` renders it hollow (outline only) to signal hidden. ////
            color?: string
            dim?: boolean
            // //// Neoffice: a trailing "shared" icon + tooltip (shared calendars) ////
            shared?: boolean
            sharedTitle?: string
            // //// Neoffice: a trailing eye + tooltip, for what the reader sees and cannot change ////
            readOnly?: boolean
            readOnlyTitle?: string
            // //// Neoffice: a trailing gear that opens a per-item settings menu
            // (calendars: rename / colour / share / delete / CalDAV) ////
            onGear?: () => void
            // //// Neoffice — what a desk page's navigation needs (pageNav.ts, Neodesk plan W1): a sub-folder sits under
            // its parent (`depth`), the inbox's count is the accent's (`badgeTone`), a right-click opens the page's own
            // menu (`onContextMenu`) and a mail dropped on a folder is moved by the page (`onDrop`). ////
            depth?: number
            badgeTone?: 'accent'
            onContextMenu?: (event: MouseEvent) => void
            onDrop?: (event: DragEvent) => void
        }[]
    }[]
    /** Small meta block pinned above the collapse toggle (e.g. Drive storage). */
    contextFooter?: { label: string; sub?: string; percent?: number; onClick?: () => void }
    /** Standalone surfaces: clicking the search bar triggers the app's own
     *  search overlay (e.g. Drive's ⌘K popup) instead of the embedded input. */
    onSearch?: () => void
    /** Keyboard hint shown in the search bar (default ⌘G / Ctrl G). */
    searchKbd?: string
    /** Contextual help panel opener (Nora Learn + wiki). Button only renders
     *  when provided. Badge: host writes into `.nc-help .nc-count`. */
    onHelp?: () => void
    /** Page content. When provided (shell layout), NeoCockpit renders the full
     *  shell: gray frame + sidebar + a floating white rounded panel wrapping it. */
    children?: ReactNode
    /** 'shell' (SPAs) renders frame + floating panel around `children`.
     *  'sidebar' (Frappe desk) renders only the sidebar as an in-flow flex child
     *  (wrapper is display:contents) — the host's own content area is the panel. */
    layout?: 'shell' | 'sidebar'
    className?: string
}

// Synthetic "All" module: aggregates every app's workspaces as collapsible
// groups in the nav. Pure UI — built from boot app_data, no backend object.
const ALL_APP = '__all__'

//// The CSRF token of the page: the desk puts it on `frappe.csrf_token`, the SPA
//// pages on `window.csrf_token`.
const csrfToken = (): string => {
    if (typeof window === 'undefined') return ''
    const w = window as unknown as { csrf_token?: string; frappe?: { csrf_token?: string } }
    return w.frappe?.csrf_token || w.csrf_token || ''
}

function detectEnv(): 'desk' | 'spa' {
    if (typeof window === 'undefined') return 'spa'
    const w = window as unknown as FrappeWin
    if (w.__FRAPPE_INTEGRATION__ === true) return 'spa'
    if (w.frappe?.set_route) return 'desk'
    return 'spa'
}

const computeAbbr = (name: string): string => {
    if (!name) return '?'
    const words = name.trim().split(/\s+/).filter(Boolean)
    return ((words[0]?.[0] || '') + (words[1]?.[0] || '')).toUpperCase() || '?'
}
const colorFromName = (name: string): string => {
    if (!name) return '#94a3b8'
    let h = 0
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0
    return `hsl(${h % 360}, 52%, 52%)`
}
const formatTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })

//// Neoffice — always renders the Neoffice mark for the chrome. `src` is kept for
//// callers that legitimately show a foreign logo (an app tile in the switcher),
//// but the sidebar passes none: see the note at the siteLogo read for why the
//// site's own logo was dropped here.
//// Neoffice — a link to its page (21.10): it was a <span> with a click handler, so a right-click offered no « Open in a
//// new tab » and ⌘-click did nothing. A plain click still goes home through `onClick` (the desk's router, no reload).
const LogoLink = ({ onClick, href, mark = false, height, src, alt }: {
    onClick?: () => void; href?: string; mark?: boolean; height?: number; src?: string; alt?: string
}) => (
    <a href={href} className="nc-logo-link" title={alt || 'Neoffice'} aria-label={alt || 'Neoffice'}
        onClick={(e) => { if (!onClick || (href && !plainClick(e))) return; e.preventDefault(); onClick() }}>
        {src
            ? <img src={src} alt={alt || ''} style={{ height: height ? height + 'px' : undefined, width: 'auto' }} />
            : <NeoLogo mark={mark} height={height} />}
    </a>
)
//// Neoffice — the props of an entry that is a link (21.10): its address for the browser - right-click, ⌘-click, the
//// middle button open it in a new tab -, and `go` for a plain click, which stays inside the page as before.
const linkTo = (href: string, go: () => void) => ({
    href,
    onClick: (e: { preventDefault: () => void } & Parameters<typeof plainClick>[0]) => {
        if (!plainClick(e)) return
        e.preventDefault()
        go()
    },
})

// Date + clock widget next to the logo: a ring around today's day-of-month
// (filled by how far through the day we are — a quiet "digital clock"),
// the full date, the live time, and an events badge. Click → events panel.
//// Neoffice — the entries under the module list wear the theme's duotone icons (Streamline: ink and clay), as the modules above
//// them do, instead of black line icons (Jérémy's screenshot of Drive, 15.10; maintenance#1622). The files are the theme's: a site
//// that does not serve one keeps the line icon it had. In dark, the rule on `img[src*="/icons/streamline/"]` of cockpit.css applies.
const THEME_ICONS = '/assets/neoffice_theme/icons/streamline/'
function ThemeIcon({ name, fallback, size }: { name: string; fallback: ReactNode; size?: number }) {
    const [missing, setMissing] = useState(false)
    //// Neoffice — `size` for a sidebar row, where no rule sizes the image (a menu's rows have one): the same 18 px square as
    //// the home row's own icon (maintenance#1624, Simple mode).
    return missing ? <>{fallback}</> : <img src={`${THEME_ICONS}${name}.svg`} alt="" onError={() => setMissing(true)}
        style={size ? { width: size, height: size, objectFit: 'contain' } : undefined} />
}

function DateWidget({ tr, locale, eventCount, onClick }: {
    tr: (s: string) => string; locale: string; eventCount: number; onClick: () => void
}) {
    const [now, setNow] = useState(() => new Date())
    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 20_000)
        return () => clearInterval(id)
    }, [])
    const day = now.getDate()
    // fraction of the day elapsed → ring sweep
    const frac = (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86400
    const R = 15, C = 2 * Math.PI * R
    const weekday = now.toLocaleDateString(locale, { weekday: 'long' })
    // Short month: "Mercredi 16 Septembre" is 21 characters and pushed the
    // brand row past the edge of the sidebar, so the date ran under the page
    // content. "Mercredi 16 sept." fits, and every locale abbreviates.
    const month = now.toLocaleDateString(locale, { month: 'short' })
    const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
    const time = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', hour12: false })
    return (
        <button className="nc-date" onClick={onClick} title={tr('Calendar')}>
            <span className="nc-date-ring">
                <svg viewBox="0 0 36 36" width="30" height="30">
                    <circle cx="18" cy="18" r={R} fill="none" stroke="var(--nc-line)" strokeWidth="2.6" />
                    <circle cx="18" cy="18" r={R} fill="none" stroke="var(--nc-accent)" strokeWidth="2.6"
                        strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - frac)}
                        transform="rotate(-90 18 18)" />
                </svg>
                <span className="nc-date-day">{day}</span>
                {eventCount > 0 && <span className="nc-date-badge">{eventCount}</span>}
            </span>
            <span className="nc-date-text">
                <span className="d">{cap(weekday)} {day} {month}</span>
                <span className="t">{time}</span>
            </span>
        </button>
    )
}

//// Neoffice — the path as the reader reads it. The browser keeps it percent-encoded
//// (/app/construction-pr%C3%A9-m%C3%A9tr%C3%A9): compared with a workspace's name, an
//// accented page never matched, so its space did not light up and its list closed.
const decodePath = (path: string) => {
    try { return decodeURIComponent(path) } catch { return path }
}
//// Neoffice — the page's path as the cockpit compares it: decoded, and in the /app spelling on Frappe 16 (deskPath, pageNav.ts).
const pagePath = () => decodePath(deskPath(location.pathname, deskRouter()))
const currentPath = () => pagePath() + location.hash

//// Neoffice — the list of the spaces, the part of the menu that scrolls. Where a scrollbar takes its place (Windows, or a Mac set to always
//// show it), its entries lose that width and the rows above them (`.nc-rows`) did not: it is said to them, so all stay as wide as each other.
//// Told by the browser when the bar comes or goes, never on a timer.
function MenuList({ children }: { children: ReactNode }) {
    const list = useRef<HTMLElement>(null)
    useEffect(() => {
        const nav = list.current
        if (!nav || typeof ResizeObserver === 'undefined') return
        const seen = new ResizeObserver(() => nav.parentElement?.style.setProperty('--nc-nav-bar', `${nav.offsetWidth - nav.clientWidth}px`))
        seen.observe(nav)
        return () => seen.disconnect()
    }, [])
    return <nav ref={list} className="nc-nav" style={{ marginTop: 4 }}>{children}</nav>
}

function NeoCockpit({ env: envProp, onNavigate, homeUrl = '/app/home', onNora, onBell, onSynk, onHelp, defaultApp, surfaceApp, tabApp, utilities, contextNav, contextFooter, onSearch, searchKbd, children, layout = 'shell', className }: NeoCockpitProps = {}) {
    const env = envProp ?? detectEnv()
    const boot = (typeof window !== 'undefined' ? (window as unknown as FrappeWin).frappe?.boot : undefined)

    const [pinned, setPinned] = useState(() => {
        try { return JSON.parse(localStorage.getItem('neocockpit-pinned') || 'true') } catch { return true }
    })
    const [workspaces, setWorkspaces] = useState<WorkspacePage[]>([])
    const [apps, setApps] = useState<AppData[]>([])
    const [currentApp, setCurrentApp] = useState<string>(() => localStorage.getItem('neocockpit-app') || '')
    const [appMenuOpen, setAppMenuOpen] = useState(false)
    const [userMenuOpen, setUserMenuOpen] = useState(false)
    //// Neoffice — « Display », the menu of the foot's one button (19.11): the size of the text, the theme, the width, the touch screen
    const [displayOpen, setDisplayOpen] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    // collapsed rail: secondary action icons fold behind a "…" button so the
    // rail stays short (NORA + bell always visible)
    const [moreOpen, setMoreOpen] = useState(false)
    // 768-1023px: force the collapsed rail (mobile strip only below 768).
    // The user's expand choice is kept in state and comes back above 1024.
    const [narrow, setNarrow] = useState(false)
    useEffect(() => {
        if (typeof matchMedia === 'undefined') return
        const mq = matchMedia('(min-width: 768px) and (max-width: 1023.5px)')
        const apply = () => setNarrow(mq.matches)
        apply()
        mq.addEventListener('change', apply)
        return () => mq.removeEventListener('change', apply)
    }, [])
    const [hiddenAlert, setHiddenAlert] = useState(false)
    // "All" view in SPAs: the desk drives the open group from the route, but
    // SPA routes (/mint/…) never match a desk module — groups toggle on click
    const [openGroup, setOpenGroup] = useState('')
    // collapsed rail: hovering a module opens a side flyout with its
    // workspaces; clicking navigates to the module's first workspace
    // (hover-open so the icon itself stays reachable as a destination).
    const [flyout, setFlyout] = useState<null | { app: AppData; items: WorkspacePage[]; top: number }>(null)
    //// Neoffice — the flyout stays on screen: opened from an entry low in the rail
    //// (Construction, under the spaces), it ran off the bottom of the window and most
    //// of its pages could not be reached. It rises by what overflows.
    const flyRef = useRef<HTMLDivElement>(null)
    useLayoutEffect(() => {
        const el = flyRef.current
        if (!el || !flyout) return
        const over = el.getBoundingClientRect().bottom - (window.innerHeight - 12)
        if (over > 0) el.style.top = `${Math.max(60, el.getBoundingClientRect().top - over)}px`
    }, [flyout])
    // grace timer so the pointer can travel from the rail icon to the
    // flyout panel without it closing mid-way
    const flyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
    const flyKeep = () => { if (flyTimer.current) { clearTimeout(flyTimer.current); flyTimer.current = null } }
    const flyClose = () => { flyKeep(); flyTimer.current = setTimeout(() => setFlyout(null), 260) }
    // user favorites (theme-backed) — the section only shows when non-empty
    const [favorites, setFavorites] = useState<CockpitFavorite[]>([])
    useEffect(() => {
        const load = () => { fetchFavorites().then(setFavorites).catch(() => {}) }
        load()
        window.addEventListener('nf-favorites-changed', load)
        return () => window.removeEventListener('nf-favorites-changed', load)
    }, [])
    //// Neoffice — what waits for the reader's yes (neoffice-maintenance#4082): null, and nothing asked, while the
    //// boot has no `neo_approvals` (a portal account, an app with no boot); otherwise read at the start and again when the
    //// theme says an approval changed (approvalRow.ts). The row above the favourites shows it only while something waits.
    //// Neoffice — and read again when the page is shown again, when the window gets the focus and when the panel is opened (SpaPanels.tsx `useApprovals`)
    const { queue: approvals, reread: rereadApprovals } = useApprovals()
    //// Neoffice — the row « Tasks » (taskRow.ts): the way to the drawer of the tasks between colleagues, with how many wait, the new and the urgent ones
    const tasks = useTasks()
    const taskWords = rowWords(tasks.counts, tr)
    const taskTip = rowTip(tasks.counts, tr)
    //// Neoffice — the SMS conversations (smsRow.ts): in « Messages », and in the person's menu in Simple mode, which has no « Messages »
    const sms = useSms(homeUrl)
    // SPA companion panels (notifications / synk / help): the desk provides
    // these through its own modules (onBell/onSynk/onHelp); SPA surfaces get
    // the embedded light panels so the rail behaves the same everywhere
    //// Neoffice — 'approvals': the panel of the menu's row « To validate » (approvalRow.ts), one more of the companion panels
    const [openPanel, setOpenPanel] = useState<null | 'bell' | 'synk' | 'help' | 'mailmenu' | 'mail' | 'favorites' | 'events' | 'approvals'>(null)
    //// Neoffice — the phone's drawer (z-index above the panels) hid the panel its own button opens: « Messages », « Help » and the
    //// calendar opened behind it and nothing seemed to happen (neoffice-maintenance#4282). It is put away as a panel comes.
    useEffect(() => { if (openPanel) setMobileOpen(false) }, [openPanel])
    //// Neoffice — the desk opens its own help (onHelp), and the effect above never saw it: « Documentation » and the lifebuoy of the
    //// phone's drawer opened it behind the drawer (01.01.2027). The bell, the calculator and the apps' entries do the same below.
    const help = onHelp && (() => { setMobileOpen(false); onHelp() })
    //// Neoffice — the panel goes with its row: the last line answered somewhere else closes it (and it does not come back by itself)
    useEffect(() => { if (openPanel === 'approvals' && !rowShown(approvals)) setOpenPanel(null) }, [openPanel, approvals])
    //// Neoffice — the panel opens on fresh lines (a Vue app has no event to say the queue changed); skipped within 2 s of the last reading
    useEffect(() => { if (openPanel === 'approvals') rereadApprovals() }, [openPanel, rereadApprovals])
    const spaPanels = env === 'spa'
    const { events, todayCount } = useDayEvents()
    const { reminders } = useDayReminders()
    const dateLocale = (boot as { lang?: string } | undefined)?.lang
        || (typeof navigator !== 'undefined' ? navigator.language : 'fr') || 'fr'
    //// Neoffice — the light messaging of an application is for who has the messaging (messagingRow.ts). It was asked for and offered to
    //// everybody: refused by the server on every page for an account without it, and an entry of « Messages » opening an empty panel.
    const lightMessaging = spaPanels && !onSynk && hasMessaging(boot)
    const spaSynkCount = useUnreadSynk(lightMessaging)
    const spaNotifCount = useUnreadNotifications(spaPanels && !onBell)
    const wikiUrl = (boot as { neoffice_wiki_url?: string } | undefined)?.neoffice_wiki_url
        || 'https://neoservice.neoffice.me/wiki'
    // The customer's account on the Neoffice client area (servers, invoices, mails, fiduciary space).
    // A boot key may override it, like the wiki address; nothing sets it yet.
    const accountUrl = (boot as { neoffice_account_url?: string } | undefined)?.neoffice_account_url
        || 'https://compte.neoffice.ch/'
    // When the instance offers it (neoffice_theme account_link), the entry goes through the instance, which signs
    // the person in on the client area in one click; otherwise the portal's own login page opens.
    const accountLink = (boot as { neoffice_account_link?: string } | undefined)?.neoffice_account_link
    // standalone application tiles (Drive, synk, …) shown in the switcher menu
    const surfaceTiles = useMemo(() => {
        const list = ((boot as { surface_apps?: { name: string; title: string; logo?: string; route?: string; description?: string }[] } | undefined)?.surface_apps) || []
        return list.filter(t => t.route && t.name !== surfaceApp?.name)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [boot, surfaceApp?.name])
    //// Neoffice — the applications' list of two levels names every application, the one on screen too, marked
    //// (Jérémy, 14.10: Drive was missing from it, where the webmail's own list had « Messagerie »).
    const appTiles = useMemo(() => {
        const list = ((boot as { surface_apps?: { name: string; title: string; logo?: string; route?: string; description?: string }[] } | undefined)?.surface_apps) || []
        return list.filter(t => t.route)
    }, [boot])
    const [time, setTime] = useState(formatTime)
    const [route, setRoute] = useState(() => (typeof location !== 'undefined' ? currentPath() : ''))
    //// `neo_mode` is the mode read fresh at every boot by neoffice_theme (boot_override.inject_mode,
    //// maintenance#1115); `user.view_interface` comes from the cached part of the boot and could
    //// still say the previous mode right after a switch. The older keys stay as a fallback for a
    //// boot without the theme.
    const [interfaceMode] = useState<string>(() =>
        (boot as { neo_mode?: string } | undefined)?.neo_mode
        || boot?.neoffice_settings?.interface_mode || boot?.user?.view_interface || 'Advanced')
    //// Simple mode is neoffice_theme's: without the theme (a bare bench) there is no mode to switch.
    const hasModes = Boolean((boot as { neo_mode?: string } | undefined)?.neo_mode)
    const [formWidth, setFormWidth] = useState<string>(() =>
        (boot?.user as { form_width?: string } | undefined)?.form_width || 'Standard')
    // Read from the device, not from the account: this preference is stored in
    // localStorage by neoffice_theme and never leaves the machine.
    const [touchMode, setTouchMode] = useState<'auto' | 'on' | 'off'>(() => {
        const t = touchApi()
        if (!t || !t.decided()) return 'auto'
        return t.active() ? 'on' : 'off'
    })
    // //// Neoffice — the size of the screens, read from the device as the touch mode (neoffice_theme, 14.11)
    const [textSize, setTextSize] = useState<'compact' | 'normal'>(() => sizeApi()?.now() ?? 'normal')
    const [colorMode, setColorMode] = useState<'system' | 'light' | 'dark'>(() => {
        // the backend-resolved preference wins (User.desk_theme via boot) so the
        // chrome never fights the server; localStorage is only a fallback.
        const deskTheme = (boot?.user as { desk_theme?: string } | undefined)?.desk_theme
        if (deskTheme === 'Light') return 'light'
        if (deskTheme === 'Dark') return 'dark'
        if (deskTheme === 'Automatic') return 'system'
        try { return (localStorage.getItem('neocockpit-colormode') as 'system' | 'light' | 'dark') || 'system' } catch { return 'system' }
    })

    const isSimple = interfaceMode === 'Simple' || interfaceMode === 'Simplified'
    //// Neoffice — the mode a click asked for, until the page comes back in it (05.10): the menu stays the one in
    //// hand meanwhile, only the switch says which mode is on its way (see switchMode).
    const [modeOnItsWay, setModeOnItsWay] = useState<string | null>(null)
    const shownSimple = modeOnItsWay ? modeOnItsWay === 'Simple' : isSimple
    // An anonymous visitor: no module to switch, and no session to end.
    const isGuest = boot?.user?.name === 'Guest'
    // A portal customer (Website User): signed in, but without a desk either. Every
    // /app route answers them 403, so the chrome keeps from them what it keeps from
    // a visitor - the module switcher, the desk's settings and links, the desk
    // search - and gives them their account and the way out (#909). The cockpit
    // boot of neoffice_theme flags them (user.portal).
    const isPortal = !isGuest && (boot?.user as { portal?: boolean } | undefined)?.portal === true
    const deskless = isGuest || isPortal
    // Company Configuration opens the Neoffice Company Settings form. Offering it
    // to someone who cannot open it — a learner, an instructor, an anonymous
    // visitor — buys a permission error, so it follows the read permission the
    // desk boot already computed (`can_read`, Custom DocPerm included). It was
    // pinned on System Manager, which that doctype does not require: a
    // customer's own administrators (Admin, Accounts Manager) could open and
    // save the settings, yet never saw the entry that leads there. Outside the
    // desk, where the boot carries no `can_read`, the roles the doctype grants
    // stand in.
    const canConfigureCompany = (() => {
        const user = boot?.user as { roles?: string[]; can_read?: string[] } | undefined
        if (Array.isArray(user?.can_read)) return user.can_read.includes('Neoffice Company Settings')
        return Boolean(user?.roles?.some(
            r => ['System Manager', 'Administrator', 'Admin', 'Accounts Manager'].includes(r)))
    })()

    // Bornes pairs and configures physical terminals — a cashier uses one, they
    // do not set one up. The hardware belongs to the customer, and its own
    // administrator manages it without needing us. Mobile App stays open to
    // everyone: it is just a download.
    //// Neoffice — who manages the kiosks is the server's rule, carried by the boot (#896): see kiosks.ts.
    const canManageDevices = canManageKiosks(boot as KioskBoot | undefined)
    //// Neoffice — « View Website » only where the instance has a website (website.ts, maintenance#2592)
    const showWebsite = hasWebsite(boot as WebsiteBoot | undefined)
    //// Neoffice — the entries the apps add to the person's menu (userMenu.ts): drawn after « Account settings »
    const userMenu = useMemo(() => userMenuEntries(boot as UserMenuBoot | undefined), [boot])

    // Inside a standalone surface (Drive, LMS, …) the app's own nav REPLACES the
    // desk workspaces — in every interface mode. "Simple" simplifies the desk,
    // and there is no desk here: an LMS learner in simplified mode was getting
    // Selling / Products / Buying / Accounting, i.e. someone else's back-office,
    // with every entry leading to a permission error.
    //// Neoffice — on the desk, the navigation a page lends the cockpit (pageNav.ts, Neodesk plan W1) is drawn like a
    //// surface app's: its sections in place of the spaces, its footer, its module card, while the page is open.
    //// It is drawn only while the reader is on the page that lent it: a page is never told it was left (Frappe wires
    //// `on_page_show` and no `on_page_hide`) and its mounted app keeps publishing, so the webmail's folders stayed
    //// under « Mon espace » (Jérémy, 14.10).
    const pageNav = useSyncExternalStore(subscribePageNav, getPageNav, getPageNav)
    const lent = shownPageNav(pageNav, route, env === 'desk')
    const navSections = lent ? lent.nav : contextNav
    const navFooter = lent ? lent.footer : contextFooter
    //// Neoffice — and while it is drawn, the row of icons above « Interface » and the search box it lends with it
    //// (pageNav.ts, NeoMail's views and search, Jérémy 21.10.2026). Neither is drawn under another page.
    const pageDock = dockOf(lent)
    const pageSearch = searchOf(lent)
    const surfaceNavActive = () => Boolean(lent) || Boolean(surfaceApp && currentApp === surfaceApp.name && contextNav)
    //// Neoffice — the app that is an entry of the menu (a surface with no menu of its own): the entry lit on all its pages.
    const surfaceEntry = env !== 'desk' && surfaceApp && !contextNav ? surfaceApp.name : ''
    const expanded = pinned

    //// Neoffice — in every app the cockpit runs in (Helpdesk, CRM, LMS, Wiki, Suite, Raven, Mint…), keep the browser tab
    //// on the icon the theme gives that app, and out of the « Frappe » brand, whatever the app rewrites on navigation.
    //// The desk names no app: its tab is already Neoffice.
    const tabAppName = surfaceApp?.name || tabApp
    useEffect(() => {
        if (!tabAppName || !boot) return
        return keepNeofficeTab(document, themeIconFor(boot as Parameters<typeof themeIconFor>[0], tabAppName))
    }, [boot, tabAppName])

    // ── boot → workspaces + apps
    useEffect(() => {
        if (!boot) return
        const pages = (boot.sidebar_pages?.pages || []).filter(p => !p.parent_page && (p.public === true || p.public === 1))
        setWorkspaces(pages)
        let appData = boot.app_data || []
        // standalone surface (Drive/LMS/…): present itself as a module.
        //// Neoffice — its icon is always the theme's, whether or not its tile is in the reader's menu (neofficeTab.ts).
        if (surfaceApp && !appData.some(a => a.app_name === surfaceApp.name)) {
            const icon = appIconOf(boot as Parameters<typeof appIconOf>[0], surfaceApp)
            appData = [
                { app_name: surfaceApp.name, app_title: surfaceApp.title, app_logo_url: icon, workspaces: [] },
                ...appData,
            ]
        }
        setApps(appData)
        if (appData.length) {
            // SPA surfaces pin their context module (Mint→Finance, OCE→
            // Construction, Drive→itself): it beats the saved choice on entry
            const pin = defaultApp || (surfaceApp && surfaceApp.name)
            if (pin && (pin === ALL_APP || appData.some(a => a.app_name === pin))) {
                setCurrentApp(pin)
                return
            }
            const saved = localStorage.getItem('neocockpit-app')
            const ok = saved && (saved === ALL_APP || appData.some(a => a.app_name === saved))
            setCurrentApp(ok ? (saved as string) : appData[0].app_name)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [boot])

    useEffect(() => { if (currentApp) localStorage.setItem('neocockpit-app', currentApp) }, [currentApp])
    useEffect(() => { localStorage.setItem('neocockpit-pinned', JSON.stringify(pinned)) }, [pinned])
    useEffect(() => { if (pinned) setMoreOpen(false) }, [pinned])
    // aggregate alert for the folded "…": any badge/glow on the hidden icons
    // (host-painted DOM, so a MutationObserver is the only reliable signal)
    useEffect(() => {
        const check = () => {
            const synk = document.querySelector('.nc-side .nc-synk .nc-count')
            const help = document.querySelector('.nc-side .nc-help')
            setHiddenAlert(!!(
                (synk && synk.textContent) ||
                document.querySelector('.nc-side .nc-synk .nc-sms-pip') || //// Neoffice — an SMS answered, behind the folded « … » (#4282)
                (help && (help.querySelector('.nc-count')?.textContent || help.classList.contains('nc-glow')))
            ))
        }
        const top = document.querySelector('.nc-side .nc-top')
        if (!top || typeof MutationObserver === 'undefined') return
        const obs = new MutationObserver(check)
        obs.observe(top, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] })
        check()
        return () => obs.disconnect()
    }, [])
    useEffect(() => { const id = setInterval(() => setTime(formatTime()), 60_000); return () => clearInterval(id) }, [])
    // //// Neoffice — remote assistance: the theme's client runs on every page that wears the cockpit, so a session
    // follows its tab from the desk to Drive and back, and an invitation reaches the user wherever they are. The desk
    // loads it itself (this is then a no-op); a standalone app gets it here, when the boot says it is set up. ////
    useEffect(() => { void loadAssist() }, [])
    // //// Neoffice — the call card: a call rings and is answered on every page that wears the cockpit, Drive, CRM,
    // Helpdesk or Raven as the desk (the desk loads it itself: this is then a no-op). Only for a person the boot says has
    // a phone (neoffice_theme twilio_client.extend_phone_bootinfo). ////
    useEffect(() => { void loadPhone() }, [])
    // mark the body so the desk (page titles) and CSS can react to the mode
    useEffect(() => { document.body.classList.toggle('simplified_view', isSimple) }, [isSimple])
    // Cockpit colour mode is AUTHORITATIVE: set Frappe's OWN data-theme-mode (the
    // attribute its theme logic reads), not just data-theme. Frappe re-resolves
    // data-theme FROM data-theme-mode on boot / route / system-pref change, so
    // setting data-theme alone got reverted to the native desk_theme; setting the
    // mode makes Frappe keep resolving to our choice — no fight, no observer.
    // 'system' → 'automatic' (Frappe then follows the OS, same as us). //// neoffice
    const applyColorModeToDom = useCallback((mode: 'system' | 'light' | 'dark') => {
        const html = document.documentElement
        const sysDark = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches
        html.setAttribute('data-theme-mode', mode === 'system' ? 'automatic' : mode)
        html.setAttribute('data-theme', mode === 'system' ? (sysDark ? 'dark' : 'light') : mode)
    }, [])
    useEffect(() => { applyColorModeToDom(colorMode) }, [colorMode, applyColorModeToDom])
    // Apply the saved form-width body class on mount + whenever it changes —
    // mirrors the colour-mode effect above. The value lives on User.form_width
    // (exposed via boot), so the size picked in the settings panel now survives
    // reloads/navigation instead of only being applied on the click itself.
    useEffect(() => {
        document.body.classList.remove('form-width-large', 'form-width-full')
        if (formWidth === 'Large') document.body.classList.add('form-width-large')
        else if (formWidth === 'Full Width') document.body.classList.add('form-width-full')
    }, [formWidth])
    // live cross-tab sync: when another surface (POS, Insights, another desk tab)
    // changes the colour mode, follow it WITHOUT a reload. The storage event only
    // fires in OTHER documents, so this never loops on our own writes. //// neoffice
    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            if (e.key !== 'neocockpit-colormode' && e.key !== 'theme_active') return
            let mode: 'system' | 'light' | 'dark' = 'system'
            try { mode = (localStorage.getItem('neocockpit-colormode') as 'system' | 'light' | 'dark') || 'system' } catch { /* noop */ }
            setColorMode(mode)
            applyColorModeToDom(mode)
        }
        window.addEventListener('storage', onStorage)
        return () => window.removeEventListener('storage', onStorage)
    }, [applyColorModeToDom])
    // track the current route to highlight the active workspace (desk + spa)
    useEffect(() => {
        const update = () => setRoute(currentPath())
        window.addEventListener('popstate', update)
        window.addEventListener('hashchange', update)
        const fr = (window as unknown as { frappe?: { router?: { on?: (e: string, cb: () => void) => void; off?: (e: string, cb: () => void) => void } } }).frappe?.router
        fr?.on?.('change', update)
        return () => {
            window.removeEventListener('popstate', update)
            window.removeEventListener('hashchange', update)
            fr?.off?.('change', update)
        }
    }, [])

    // rail tooltip — one shared fixed node, remounted per item (key) so the
    // pop-in animation replays while scanning the rail (supastarter feel)
    //// Neoffice — `above`: the tip over its element instead of beside it, for an icon of a lent row in the unfolded
    //// sidebar, whose tip beside it covered the icons next to it (pageNav.ts dock, 21.10.2026).
    const [tip, setTip] = useState<{ text: string; sub?: string; x: number; y: number; above?: boolean } | null>(null)
    const showTip = (text: string, sub?: string, above = false) => (e: { currentTarget: Element }) => {
        const r = e.currentTarget.getBoundingClientRect()
        setTip(above //// Neoffice — centred over its element (21.10.2026)
            ? { text, sub, x: r.left + r.width / 2, y: r.top - 8, above }
            : { text, sub, x: r.right + 10, y: r.top + r.height / 2 })
    }
    const hideTip = () => setTip(null)
    //// Neoffice — `above` passed on (21.10.2026)
    const tipProps = (text: string, sub?: string, above = false) => ({ onMouseEnter: showTip(text, sub, above), onMouseLeave: hideTip })
    //// Neoffice — a tip goes with the menu its row is in (maintenance#1624). `mouseleave` never reaches a row that is gone, so
    //// the tip of the « Neoffice » row stayed on the screen after a click that leaves the page where it is (the desk's own route
    //// change), and so would one after Escape.
    useEffect(() => { if (!appMenuOpen) setTip(null) }, [appMenuOpen])
    //// Neoffice — and with the foot's « Display » menu (19.11)
    useEffect(() => { if (!displayOpen) setTip(null) }, [displayOpen])
    //// Neoffice — and with the row of icons or the search box a page lends (21.10.2026): when the reader leaves the page,
    //// the tip of an icon under the pointer would stay on the screen, its icon gone.
    const dockShown = Boolean(pageDock)
    const pageSearchShown = Boolean(pageSearch)
    useEffect(() => { setTip(null) }, [dockShown, pageSearchShown])
    //// Neoffice — a tip stays inside the window: centred over the first icon of a row, it ran 5 px past the left edge.
    const tipRef = useRef<HTMLDivElement | null>(null)
    useLayoutEffect(() => {
        const el = tipRef.current
        if (!el || !tip) return
        const r = el.getBoundingClientRect()
        const margin = 6
        if (r.left < margin) el.style.left = `${tip.x + margin - r.left}px`
        else if (r.right > window.innerWidth - margin) el.style.left = `${tip.x - (r.right - (window.innerWidth - margin))}px`
    }, [tip])

    // close menus on outside click
    const rootRef = useRef<HTMLDivElement>(null)
    //// Neoffice — and on Escape (16.10, maintenance#1622). Only a click elsewhere closed them, which a keyboard cannot make. The
    //// listener below is installed once, so what it needs is kept in a ref; it acts only while a dropdown menu is open (the Escape
    //// of a dialog or a field is left alone) and hands the focus back to the module button, where the reader was. That is the
    //// button that was USED, kept at the click: the sidebar is drawn twice (the visible one and the mobile drawer's, off screen),
    //// so a `ref` on the JSX would point at the last of the two, the drawer's, and the focus would leave the screen.
    const switchRef = useRef<HTMLButtonElement | null>(null)
    //// Neoffice — `approvals`: the panel of the row « To validate » is open (Escape closes it, below)
    const menusOpenRef = useRef({ app: false, any: false, approvals: false })
    //// Neoffice — the row « To validate » the reader used, kept at the click for the same reason as `switchRef`: the focus goes back on it
    const approvalsRowRef = useRef<HTMLButtonElement | null>(null)
    //// Neoffice — « Display » (19.11) closes as the other menus do, on a click elsewhere and on Escape
    menusOpenRef.current = { app: appMenuOpen, any: appMenuOpen || userMenuOpen || displayOpen, approvals: openPanel === 'approvals' }
    useEffect(() => {
        const onDown = (e: MouseEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) { setAppMenuOpen(false); setUserMenuOpen(false); setDisplayOpen(false); setOpenPanel(null); setFlyout(null) }
        }
        const onKey = (e: KeyboardEvent) => {
            //// Neoffice — Escape closes the open panel of the row « To validate » (only a second click or × did) and the focus goes back on the
            //// row, as for the menus below. Same rule: with the panel shut the key belongs to someone else (a dialog, a field). The desk's own
            //// Escape handler blurs the focused element once this one has run, so the focus goes back on the next turn.
            if (closesOnEscape(e.key, menusOpenRef.current.approvals)) {
                const row = approvalsRowRef.current
                setOpenPanel(null)
                setTimeout(() => giveFocusBack(row), 0)
            }
            if (!closesOnEscape(e.key, menusOpenRef.current.any)) return
            const button = menusOpenRef.current.app ? switchRef.current : null
            setAppMenuOpen(false); setUserMenuOpen(false); setDisplayOpen(false)
            //// The desk's own Escape handler blurs the focused element once this one has run (seen on osiris, in the desk and
            //// its mobile drawer; Drive has none): the focus goes back on the next turn, after it.
            if (button) setTimeout(() => button.focus(), 0)
        }
        document.addEventListener('mousedown', onDown)
        document.addEventListener('keydown', onKey)
        return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey) }
    }, [])

    //// Neoffice — THE MODULE FOLLOWS THE ROUTE.
    ////
    //// Landing on /app/fitness via a link or a bookmark used to leave the
    //// switcher on the previous module — "Commercial" above a Fitness
    //// workspace. The sidebar would then announce something other than
    //// what you're looking at, and the first instinct is to think you're
    //// on the wrong page.
    ////
    //// We do NOT touch `neocockpit-app` any other way: it genuinely is the
    //// module of the displayed workspace that becomes active, and it will
    //// be remembered as if it had been chosen — because that's exactly
    //// what happened, by opening the address.
    ////
    //// 02.09.2026 — and the PAGES and LISTS of a module follow too. Jérémy,
    //// testing Fitness → Membres: *"quand je suis dans un workspace par
    //// exemple fitness il faut qu'à gauche le module actif soit le module
    //// fitness et pas genre commercial ou opération"*. The workspace itself
    //// already switched; the coach board — a desk page — did not, and it is
    //// where a club spends its day. So a route that is not a workspace is
    //// resolved through its MODULE: a page's module comes from
    //// boot.page_info (a Neoffice addition to frappe/boot.py), a doctype's
    //// from its meta. Module → app goes through the app's declared modules
    //// first, then through the workspaces that carry that module — which is
    //// how a virtual app (Commercial owns "Selling") is reached at all.
    ////
    //// A route whose module belongs to NO app (User → Core, a report with
    //// no home) still changes nothing: we stay where the user already was.
    /** The module of a non-workspace desk route, or null when it cannot be told. */
    const moduleOfRoute = (slug: string): string | null => {
        const fr = typeof window === 'undefined' ? undefined : (window as unknown as FrappeWin).frappe
        if (!fr) return null
        // A desk page: /app/gym-coach-board. Its module rides in page_info.
        const page = fr.boot?.page_info
        if (page) {
            const hit = Object.entries(page).find(([name]) => name.toLowerCase() === slug)
            if (hit && hit[1]?.module) return hit[1].module
        }
        // A doctype list or form: the parsed route names it, the meta knows.
        const doctype = doctypeOfRoute()
        if (doctype && fr.get_meta) {
            try { return fr.get_meta(doctype)?.module || null } catch { return null }
        }
        return null
    }

    const doctypeOfRoute = (): string | null => {
        const fr = typeof window === 'undefined' ? undefined : (window as unknown as FrappeWin).frappe
        const parts = fr?.get_route?.() || []
        return (parts[0] === 'List' || parts[0] === 'Form' || parts[0] === 'Tree') ? (parts[1] || null) : null
    }

    /** The app a module belongs to — declared, or reached through the workspaces of that module.
     *
     *  Two apps can legitimately share a module: Finance and Fiduciary both
     *  live on "Accounts". Opening a Subscription from Finance must not throw
     *  you into Fiduciary — so the app you are already in wins when it is a
     *  candidate, and otherwise the candidate that owns MOST of the module's
     *  workspaces (Finance: seven, Fiduciary: one) is the module's home. */
    const appOfModule = (module: string): AppData | undefined => {
        const declared = apps.find(a => a.modules?.includes(module))
        if (declared) return declared
        const homes = workspaces.filter(w => w.module === module).map(w => w.name)
        if (!homes.length) return undefined
        const candidates = apps
            .map(a => ({ app: a, n: (a.workspaces || []).filter(w => homes.includes(w)).length }))
            .filter(c => c.n > 0)
        if (!candidates.length) return undefined
        const staying = candidates.find(c => c.app.app_name === currentApp)
        if (staying) return staying.app
        return candidates.sort((a, b) => b.n - a.n)[0].app
    }

    //// The desk fires `router.change` BEFORE a list has loaded its doctype's
    //// meta, so on a cold open of /app/gym-program the module is not knowable
    //// yet. `with_doctype` resolves once it is; bumping this counter re-runs
    //// the effect below exactly once for that route.
    const [metaTick, setMetaTick] = useState(0)
    //// Neoffice — the space found for the route in front, by the effect below, and for that route only (maintenance#2813):
    //// a page whose space the effect does not find lights nothing, rather than the space kept from the page before.
    const [routeSpace, setRouteSpace] = useState<{ route: string; app: string | null }>({ route: '', app: null })
    //// Neoffice — a desk page declares its breadcrumb as it is shown, after the route's change: frappe's container fires
    //// `page-change` once it is (views/container.js), and the effect below reads the breadcrumb again then.
    const [pageTick, setPageTick] = useState(0)
    useEffect(() => {
        const jq = typeof window === 'undefined' ? undefined
            : (window as unknown as { jQuery?: (el: unknown) => { on: (e: string, h: () => void) => void; off: (e: string, h: () => void) => void } }).jQuery
        if (!jq) return
        const onPage = () => setPageTick(t => t + 1)
        jq(document).on('page-change', onPage)
        return () => { jq(document).off('page-change', onPage) }
    }, [])

    //// The workspace tabs of neoffice_theme publish the space a page is in
    //// (frappe.neo_workspace_tabs, event `neo_space_change`, maintenance#822).
    //// A list several spaces show - the sales invoices in Commercial and in
    //// Finance - belongs to the space the reader is working in, not to the
    //// module of its doctype: the sidebar follows the tab bar.
    const readSpace = () => publishedSpace(typeof window === 'undefined' ? undefined : window)
    const [tabSpaceApp, setTabSpaceApp] = useState<string | null>(readSpace)
    useEffect(() => {
        const jq = typeof window === 'undefined' ? undefined
            : (window as unknown as { jQuery?: (el: unknown) => { on: (e: string, h: (...a: unknown[]) => void) => void; off: (e: string, h: (...a: unknown[]) => void) => void } }).jQuery
        if (!jq) return
        const onSpace = (_event: unknown, space?: unknown) => {
            const app = (space as { app?: string | null } | null | undefined)?.app
            setTabSpaceApp(app || null)
        }
        jq(document).on('neo_space_change', onSpace)
        //// Said while the cockpit was being drawn, before it listened (Frappe 16, where the theme mounts it once the page is
        //// there): read again now, or the menu stayed on « Activités » under the salon's agenda (29.12.2026).
        setTabSpaceApp(readSpace())
        return () => { jq(document).off('neo_space_change', onSpace) }
    }, [])

    useEffect(() => {
        if (!apps.length || !workspaces.length) return
        const tabbed = tabSpaceApp ? apps.find(a => a.app_name === tabSpaceApp) : undefined
        if (tabbed) {
            setRouteSpace({ route, app: tabbed.app_name })
            if (tabbed.app_name !== currentApp) setCurrentApp(tabbed.app_name)
            return
        }
        const pathname = typeof location === 'undefined' ? '' : pagePath()
        const slug = (pathname.replace(/^\/app\/?/, '').split('/')[0] || '').toLowerCase()
        if (!slug) {
            setRouteSpace({ route, app: null })
            return
        }
        const toSlug = (n: string) => n.toLowerCase().replace(/\s+/g, '-')
        const workspace = workspaces.find(w => toSlug(w.name) === slug)
        const ownerOf = (name: string | null | undefined) => (name ? apps.find(a => a.workspaces?.includes(name)) : undefined)

        //// Neoffice — the workspace of the route, else the one the page's breadcrumb declares (a desk page: « Paramètres ›
        //// Bornes », « Finance › Comptes annuels »), else the module (maintenance#2813). The breadcrumb comes before the
        //// module for a page: a page of neoffice_theme has the module Neoffice Theme, which many spaces share, and
        //// appOfModule kept whichever space the menu was in.
        const isDoctypeRoute = Boolean(doctypeOfRoute())
        const workspaceSpace = workspace ? ownerOf(workspace.name) : undefined
        const breadcrumbSpace = !workspace && !isDoctypeRoute
            ? ownerOf(breadcrumbWorkspace(typeof window === 'undefined' ? undefined : (window as unknown as FrappeWin).frappe))
            : undefined
        let moduleSpace: AppData | undefined
        if (!workspaceSpace && !breadcrumbSpace) {
            const module = moduleOfRoute(slug)
            if (module) {
                moduleSpace = appOfModule(module)
            } else {
                const doctype = doctypeOfRoute()
                const fr = typeof window === 'undefined' ? undefined : (window as unknown as FrappeWin).frappe
                if (doctype && fr?.model?.with_doctype && !fr.get_meta?.(doctype)) {
                    Promise.resolve(fr.model.with_doctype(doctype)).then(() => setMetaTick(t => t + 1)).catch(() => { /* noop */ })
                }
            }
        }
        const found = spaceOfPage({
            isDoctypeRoute,
            workspaceSpace: workspaceSpace?.app_name,
            breadcrumbSpace: breadcrumbSpace?.app_name,
            moduleSpace: moduleSpace?.app_name,
        })
        setRouteSpace({ route, app: found })
        if (!found || found === currentApp) return
        setCurrentApp(found)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [route, apps, workspaces, metaTick, tabSpaceApp, pageTick])

    //// Two levels of navigation (decision J8 of the workspace redesign,
    //// maintenance#822), switched on per site (`neocockpit_two_levels` in
    //// site_config, read by neoffice_theme into the boot): the sidebar lists
    //// the spaces - the "All" layout - and a space that has a tab bar does not
    //// unfold its workspaces, its tabs are the second level.
    const mySpace = (boot as unknown as { neo_my_space?: { route: string; icon?: string } } | undefined)?.neo_my_space
    const mySpaceActive = Boolean(mySpace) && /^\/app\/?(home)?\/?$/.test(route.split(/[?#]/)[0])
    const twoLevels = Boolean((boot as unknown as { neocockpit_two_levels?: number } | undefined)?.neocockpit_two_levels)
    const tabbedApps = useMemo(
        () => new Set(((boot as unknown as { neo_tabbed_apps?: string[] } | undefined)?.neo_tabbed_apps) || []),
        [boot])
    const unfolds = (appName: string) => !(twoLevels && tabbedApps.has(appName))
    //// Neoffice — the tabs of a space in the menu (src/menuTabs.ts, Jérémy 24.11): the reader's choice, what the page on screen
    //// says, the lists read for the other entries, and the one list that is open.
    //// Neoffice — the desk's theme hands the lists, and so does an app that is an entry of the menu (surfaceEntry).
    const tabsHost = env === 'desk' || Boolean(surfaceEntry && typeof window !== 'undefined' && menuTabsApi(window))
    const tabsApi = tabsHost && typeof window !== 'undefined' ? menuTabsApi(window) : null
    const [tabsPlace, setTabsPlace] = useState<TabsPlace>(() => tabsApi?.now() ?? 'top')
    const [tabsHere, setTabsHere] = useState<MenuTabs | null>(() => tabsApi?.here() ?? null)
    const [tabLists, setTabLists] = useState<Record<string, MenuTabs>>({})
    const [tabsOpen, setTabsOpen] = useState('')
    const [phone, setPhone] = useState(false)
    useEffect(() => {
        if (env !== 'desk' || typeof matchMedia === 'undefined') return
        const mq = matchMedia('(max-width: 767.98px)')
        //// the drawer is a phone's: turned to a wider screen with the drawer open, its veil stayed over the page (24.11)
        const apply = () => { setPhone(mq.matches); if (!mq.matches) setMobileOpen(false) }
        apply()
        mq.addEventListener('change', apply)
        return () => mq.removeEventListener('change', apply)
    }, [env])
    useEffect(() => {
        if (!tabsHost || typeof window === 'undefined') return
        const onChange = () => { const api = menuTabsApi(window); if (api) setTabsPlace(api.now()) }
        const onHere = () => { const api = menuTabsApi(window); if (api) setTabsHere(api.here()) }
        const onList = (e: Event) => {
            const list = (e as CustomEvent<MenuTabs>).detail
            if (list && list.entry) setTabLists(known => ({ ...known, [list.entry]: list }))
        }
        onChange()
        onHere()
        window.addEventListener('neo-tabs-change', onChange)
        window.addEventListener('neo-tabs-here', onHere)
        window.addEventListener('neo-tabs-list', onList)
        return () => {
            window.removeEventListener('neo-tabs-change', onChange)
            window.removeEventListener('neo-tabs-here', onHere)
            window.removeEventListener('neo-tabs-list', onList)
        }
    }, [tabsHost])
    //// the list of the open entry, read when the page on screen does not say it
    useEffect(() => {
        if (!tabsOpen || tabsPlace === 'top') return
        const api = menuTabsApi(window)
        if (!api || api.here()?.entry === tabsOpen) return
        let stay = true
        api.of(tabsOpen).then(list => { if (stay && list) setTabLists(known => ({ ...known, [list.entry]: list })) }).catch(() => { /* the entry still opens its space */ })
        return () => { stay = false }
    }, [tabsOpen, tabsPlace])
    //// Neoffice — the number beside a space's sidebar entry (the hub's Neoffice: its help requests waiting, the
    //// remote assistance board of 03.10). neoffice_theme counts it for the reader into the boot
    //// (neo_space_counts, workspace_tabs.space_counts); the cockpit asks again at every change of page and every
    //// minute while the page is in sight - only where the boot named some, so that no other site fetches a thing.
    const bootCounts = (boot as unknown as { neo_space_counts?: SpaceCounts } | undefined)?.neo_space_counts
    const [spaceCounts, setSpaceCounts] = useState<SpaceCounts>(() => bootCounts || {})
    const keepsCounts = env === 'desk' && Boolean(bootCounts && Object.keys(bootCounts).length)
    const refreshCounts = useCallback(() => {
        if (!keepsCounts || (typeof document !== 'undefined' && document.visibilityState === 'hidden')) return
        //// Neoffice — a refusal (the session is over) stops this poll until the page is reloaded (maintenance#1424).
        const countsPoll = 'neoffice_theme.workspace_tabs.get_space_counts'
        if (!refusedPolls.allows(countsPoll)) return
        fetch('/api/method/' + countsPoll, {
            credentials: 'same-origin', headers: { Accept: 'application/json' },
        })
            .then(r => {
                if (isRefusal(r.status)) refusedPolls.refuse(countsPoll)
                return r.ok ? r.json() : null
            })
            .then(r => { if (r && r.message && typeof r.message === 'object') setSpaceCounts(r.message as SpaceCounts) })
            .catch(() => { /* the numbers already shown stay */ })
    }, [keepsCounts])
    useEffect(() => {
        if (!keepsCounts) return
        const timer = setInterval(refreshCounts, 60000)
        return () => clearInterval(timer)
    }, [keepsCounts, refreshCounts])
    const countsRoute = useRef(route)
    useEffect(() => {
        if (countsRoute.current === route) return
        countsRoute.current = route
        refreshCounts()
    }, [route, refreshCounts])
    const countOf = (name: string) => spaceCounts[name]?.count || 0
    //// Neoffice — the glow of a space's entry, where the site switched it on (boot `neo_sidebar_signal`; Jérémy, 20.11.2026:
    //// « ne pas avoir des pastilles parce que c'est trop lourd visuellement »). What arrived in each space since the reader
    //// last opened it comes from neoffice_theme (workspace_tabs.space_signals, in words), asked again every minute and at
    //// each change of page; how it moves is spaceSignals.ts, how it is drawn cockpit.css. The boot then names no number.
    const glowOn = env === 'desk' && Boolean((boot as unknown as { neo_sidebar_signal?: number } | undefined)?.neo_sidebar_signal)
    const bootSignals = (boot as unknown as { neo_space_signals?: SpaceSignals } | undefined)?.neo_space_signals
    const [signals, setSignals] = useState<SpaceSignals>(() => (glowOn && bootSignals) || {})
    const [glows, setGlows] = useState<Glows>(() => (glowOn ? afterSignals({}, bootSignals, Date.now(), true) : {}))
    const takeSignals = useCallback((answer: unknown) => {
        if (!answer || typeof answer !== 'object') return
        setSignals(answer as SpaceSignals)
        setGlows(prev => afterSignals(prev, answer as SpaceSignals, Date.now()))
    }, [])
    const refreshSignals = useCallback(() => {
        if (!glowOn || (typeof document !== 'undefined' && document.visibilityState === 'hidden')) return
        //// Neoffice — a refusal (the session is over) stops this poll until the page is reloaded, as the counts' (#1424).
        const signalsPoll = 'neoffice_theme.workspace_tabs.get_space_signals'
        if (!refusedPolls.allows(signalsPoll)) return
        fetch('/api/method/' + signalsPoll, {
            credentials: 'same-origin', headers: { Accept: 'application/json' },
        })
            .then(r => {
                if (isRefusal(r.status)) refusedPolls.refuse(signalsPoll)
                return r.ok ? r.json() : null
            })
            .then(r => { if (r) takeSignals(r.message) })
            .catch(() => { /* the glows already drawn stay */ })
    }, [glowOn, takeSignals])
    useEffect(() => {
        if (!glowOn) return
        const timer = setInterval(refreshSignals, 60000)
        return () => clearInterval(timer)
    }, [glowOn, refreshSignals])
    //// Neoffice — the glow behind an entry's icon (cockpit.css .nc-halo), its words for the tip and a screen reader.
    const haloOf = (name: string) => {
        const glow = glowOn ? glows[name] : undefined
        return glow ? <span key={'halo:' + glow.run} className={cn('nc-halo', 'nc-glow-' + glow.glow)} aria-hidden="true" /> : null
    }
    const wordsOf = (name: string) => (glowOn && lit(glows[name]) && signals[name]?.words) || undefined
    const titleOf = (name: string, title: string) => (glowOn && lit(glows[name]) ? glowWords(title, signals[name]) : title)
    //// Neoffice — the module's own navigation in the sidebar (the remote assistance boards of 03.10; Jérémy,
    //// 04.10: « regarde ce que Claude Design a fait »). Where the site asks for it (neo_sidebar_tabs), a page of a
    //// space shows that module in the sidebar: its card on top (its logo, its name, « Active module »), then its
    //// tabs as entries with their numbers - folded, their icons -, and the page has no tab bar. neoffice_theme
    //// publishes the space's tabs (event `neo_space_nav`); the card's menu leads to the other spaces, and « All »
    //// shows them in the sidebar until the next page. Not in Simple mode, whose bar is its own.
    const sidebarTabs = env === 'desk' && Boolean((boot as unknown as { neo_sidebar_tabs?: number } | undefined)?.neo_sidebar_tabs)
    const [spaceNav, setSpaceNav] = useState<SpaceNav | null>(() =>
        (typeof window === 'undefined' ? null : (window as unknown as { frappe?: { neo_space_nav?: SpaceNav | null } }).frappe?.neo_space_nav) || null)
    const [spacesShown, setSpacesShown] = useState(false)
    useEffect(() => {
        if (!sidebarTabs) return
        const jq = typeof window === 'undefined' ? undefined
            : (window as unknown as { jQuery?: (el: unknown) => { on: (e: string, h: (...a: unknown[]) => void) => void; off: (e: string, h: (...a: unknown[]) => void) => void } }).jQuery
        if (!jq) return
        const onNav = (_event: unknown, nav?: unknown) => setSpaceNav((nav as SpaceNav | null) || null)
        jq(document).on('neo_space_nav', onNav)
        return () => { jq(document).off('neo_space_nav', onNav) }
    }, [sidebarTabs])
    // « All » shows the spaces until the reader goes to another page.
    useEffect(() => { setSpacesShown(false) }, [route])
    const moduleMode = sidebarTabs && !isSimple && !spacesShown && Boolean(spaceNav && spaceNav.items && spaceNav.items.length)
    const moduleApp = moduleMode ? apps.find(a => a.app_name === spaceNav!.app) : undefined
    //// Neoffice — the module card of a desk page that lends its navigation (pageNav.ts) and of a standalone
    //// application whose own navigation is drawn (Drive, LMS…): its app's logo, from the theme's tiles
    //// (boot.surface_apps) where it has one, and its title, « Active module » under it (Neodesk plan W1; Drive, 14.10).
    //// An app that is an entry of the menu (surfaceEntry) has none: its entry is lit, and a card named it a second time, at the
    //// foot of the menu and at its head once folded (22.12).
    const lentCard = moduleCardOf({
        lent,
        surfaceApp: surfaceEntry ? undefined : surfaceApp,
        currentApp,
        tabApp,
        tiles: (boot as { surface_apps?: { name: string; title?: string; logo?: string }[] } | undefined)?.surface_apps || [],
        iconOf: name => themeIconFor(boot as Parameters<typeof themeIconFor>[0], name),
    })
    //// Neoffice — the menu's variant C (Jérémy, 21.10, « on va partir sur C »): unfolded, the applications always in sight, the
    //// one on screen marked; the spaces, or the open application's own entries, in the panel. The card « Applications · Tools »
    //// leaves. Advanced mode, the desk's people, two levels, applications to list; Simple mode, the folded menu and a portal keep
    //// theirs. The theme drops the applications « Customize the menu » hides (boot.surface_apps). Since 19.11 (canvas « Barre
    //// Neoffice plus légère », B5) the applications stand in a dock at the foot of the menu, no more in a rail on its left: the
    //// name `railOn` stays, the condition is the same.
    const railOn = !isSimple && !deskless && twoLevels && appTiles.length > 0
    //// Neoffice — the dock's pins (19.11): the reader's, kept on their account by the theme (space_layout.set_dock_pins, boot
    //// `neo_dock_pins`, null = never chose: the first five of the rail's order). Without the theme's key nothing would keep them:
    //// the dock then shows its five and offers no pin.
    const canPin = Boolean(boot) && Object.prototype.hasOwnProperty.call(boot, 'neo_dock_pins')
    const [dockPins, setDockPins] = useState<string[] | null>(() => {
        const pins = (boot as { neo_dock_pins?: unknown } | undefined)?.neo_dock_pins
        return Array.isArray(pins) ? pins.filter((p): p is string => typeof p === 'string') : null
    })
    const [dockError, setDockError] = useState('')
    const dock = dockTiles(appTiles, dockPins, lentCard)
    //// Neoffice — one save at a time, the last choice sent once the one on its way is answered (maintenance#3145): two clicks
    //// sent two lists at once, and the server could keep the older one if it came second. `kept` is what the server said
    //// yes to; a refusal puts the dock back to it and drops the choice still waiting.
    const dockSave = useRef<{ busy: boolean; next: string[] | null; kept: string[] | null }>({ busy: false, next: null, kept: dockPins })
    const saveDockPins = (next: string[]) => {
        setDockPins(next)
        setDockError('')
        const q = dockSave.current
        q.next = next
        if (q.busy) return
        const send = () => {
            const pins = q.next as string[]
            q.next = null
            q.busy = true
            fetch('/api/method/neoffice_theme.space_layout.set_dock_pins', {
                method: 'POST', credentials: 'include', body: JSON.stringify({ pins }),
                headers: { 'Content-Type': 'application/json', 'X-Frappe-CSRF-Token': csrfToken() },
            }).then(r => { if (!r.ok) throw new Error(String(r.status)); q.kept = pins })
                .catch(() => { q.next = null; setDockPins(q.kept); setDockError(tr('The dock could not be kept. Try again.')) })
                .finally(() => { q.busy = false; if (q.next) send() })
        }
        send()
    }
    //// Neoffice — the rows of « ⋯ » keep the order they had when it opened (pinRows, maintenance#3145)
    const [menuOpened, setMenuOpened] = useState<{ pinned: string[]; others: string[] } | null>(null)
    useEffect(() => {
        setMenuOpened(appMenuOpen ? { pinned: dock.pinned.map(t => t.name), others: dock.others.map(t => t.name) } : null)
        // eslint-disable-next-line react-hooks/exhaustive-deps -- the order of the opening, not of each pin
    }, [appMenuOpen])
    const goSpaceTab = (key: string) => {
        const w = window as unknown as { frappe?: { neo_go_tab?: (key: string) => boolean } }
        if (typeof w.frappe?.neo_go_tab === 'function') w.frappe.neo_go_tab(key)
    }
    const allMode = currentApp === ALL_APP || twoLevels
    const currentAppData = useMemo(() => apps.find(a => a.app_name === currentApp), [apps, currentApp])
    // All mode: every app with its resolved workspaces (sidebar order preserved)
    const appGroups = useMemo(() =>
        apps
            .map(app => ({ app, items: workspaces.filter(w => app.workspaces?.includes(w.name)) }))
            // SPA apps (e.g. Construction) declare no workspaces — keep them as direct links
            .filter(g => g.items.length > 0 || !!g.app.app_route),
        [apps, workspaces])
    // supastarter pattern: the open group is the one containing the active route
    const isWsActive = (ws: WorkspacePage) => route.includes('/' + ws.name.toLowerCase().replace(/\s+/g, '-'))
    const activeGroupName = useMemo(() => {
        const byRoute = appGroups.find(g => g.items.some(isWsActive))?.app.app_name
        //// Two levels: the space the page is in - the tab bar's, else the one found for this route (its workspace, the
        //// breadcrumb a desk page declares, its module). A space the sidebar does not list for the reader (Fiduciary
        //// for a desk account) lights nothing up; a page whose space is not found lights nothing up either, never the
        //// space kept from the page before (« Bornes » lit « Commercial », maintenance#2813). The rule: activeSpace.ts.
        const listed = (name: string) => appGroups.some(g => g.app.app_name === name)
        return activeSpace({
            twoLevels,
            mySpaceActive,
            tabSpace: tabSpaceApp,
            byRoute,
            routeSpace: routeSpace.route === route ? routeSpace.app : null,
            listed,
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appGroups, route, twoLevels, tabSpaceApp, mySpaceActive, routeSpace])
    //// Neoffice — the sidebar in three groups with a thin line between them (Jérémy, 29.09): the
    //// business applications first, right below « Mon espace » (Jérémy, 07.10: what a company is set up
    //// for - Construction, Fitness, Formation - is what it uses most), then the spaces, then Paramètres.
    //// The theme names the spaces (neo_tabbed_apps), the spaces a business application brings
    //// (neo_business_apps: Fitness is a space with tabs, yet the gym's application) and the settings
    //// space (neo_settings_app); each group keeps the sidebar's order.
    const settingsApp = (boot as unknown as { neo_settings_app?: string } | undefined)?.neo_settings_app || ''
    const businessApps = useMemo(
        () => new Set(((boot as unknown as { neo_business_apps?: string[] } | undefined)?.neo_business_apps) || []),
        [boot])
    const ownApp = (name: string) => !tabbedApps.has(name) || businessApps.has(name)
    //// Neoffice — the trade's spaces first, the others folded (Jérémy, 01.10: « des workspaces
    //// spécialisés mis en avant, et on masque les autres mais quand même accessibles »). The theme
    //// names the spaces the instance's trades put first (neo_lead_apps); the other spaces fold under
    //// « Other spaces », a click away, opened by themselves when the page is in one of them. Nothing
    //// is removed: the search and the addresses reach them all. Without a trade, nothing folds.
    const leadApps = useMemo(
        () => new Set(((boot as unknown as { neo_lead_apps?: string[] } | undefined)?.neo_lead_apps) || []),
        [boot])
    const folds = (name: string) =>
        twoLevels && leadApps.size > 0 && tabbedApps.has(name) && !businessApps.has(name) && !leadApps.has(name)
    const kindOf = (name: string) =>
        (!twoLevels ? 0 : name === settingsApp ? 2 : ownApp(name) ? 0 : folds(name) ? 1.5 : 1)
    const menuGroups = useMemo(
        () => (twoLevels ? [...appGroups].sort((a, b) => kindOf(a.app.app_name) - kindOf(b.app.app_name)) : appGroups),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [appGroups, twoLevels, tabbedApps, businessApps, settingsApp])
    const sepBefore = (i: number) =>
        i > 0 && kindOf(menuGroups[i].app.app_name) !== kindOf(menuGroups[i - 1].app.app_name)
    //// Neoffice — « Other spaces »: its line comes before the first folded space; its choice is kept in
    //// this browser, and a page in a folded space opens it.
    const [othersOpen, setOthersOpen] = useState<boolean>(() => {
        try { return window.localStorage.getItem('neocockpit-other-spaces') === '1' } catch { return false }
    })
    const othersShown = othersOpen || menuGroups.some(g => folds(g.app.app_name) && g.app.app_name === activeGroupName)
    const firstFolded = (i: number) => folds(menuGroups[i].app.app_name) && (i === 0 || !folds(menuGroups[i - 1].app.app_name))
    const toggleOthers = () => {
        const next = !othersOpen
        setOthersOpen(next)
        try { window.localStorage.setItem('neocockpit-other-spaces', next ? '1' : '0') } catch { /* private window */ }
    }
    //// Neoffice — « New space » (neoffice_theme custom_spaces.py, Jérémy 02.10: everyone makes their own, from a model
    //// or a blank page) opens the theme's « Nouvel espace » screen, so it shows only where the theme provides one (the
    //// desk); the screen decides the rest. It lives in « Customize the menu » only (Jérémy, 06.10), not at the end of
    //// the spaces any more.
    const newSpace = (): (() => void) | null => {
        const w = window as unknown as { frappe?: { neo_atelier?: { create?: () => void } } }
        const create = w.frappe?.neo_atelier?.create
        return env === 'desk' && typeof create === 'function' ? create : null
    }
    //// Neoffice — « Customize the menu » (Jérémy, 06.10, design « Personnaliser le menu »): a small action beside
    //// « Collapse menu », the menu unfolded only, turns the spaces' list into its own customizing. An eye shows or
    //// hides each entry at once; a hidden one stays in place, greyed, to show it again, and says who hid it (the
    //// company's activity, the company, a role). Mon espace and Paramètres always stay. The company's administrator
    //// customizes for everyone too. The theme keeps the choices (space_layout.get_menu_spaces / set_menu_spaces), never
    //// a right: a hidden space still opens from the search. Desk, two levels, advanced mode; « Done » reloads the page
    //// when something changed, for the whole desk to follow.
    type MenuRow = {
        space: string; app: string; label: string; icon?: string | null; kind?: string
        shown: boolean; hidden_under: boolean; hidden_by?: string | null; own: boolean
    }
    const menuCustom = (boot as unknown as { neo_menu_custom?: { company?: boolean } } | undefined)?.neo_menu_custom
    const canCustomize = env === 'desk' && twoLevels && !isSimple && !deskless && Boolean(menuCustom)
    const [customizing, setCustomizing] = useState(false)
    const [menuScope, setMenuScope] = useState<'user' | 'company'>('user')
    const [menuRows, setMenuRows] = useState<MenuRow[] | null>(null)
    const [menuBusy, setMenuBusy] = useState('')
    const [menuChanged, setMenuChanged] = useState(false)
    const [menuError, setMenuError] = useState('')
    const menuCall = async (method: string, args: Record<string, string>, post = false): Promise<MenuRow[]> => {
        const base = '/api/method/neoffice_theme.space_layout.' + method
        const r = await fetch(post ? base : base + '?' + new URLSearchParams(args).toString(), post
            ? {
                method: 'POST', credentials: 'include', body: JSON.stringify(args),
                headers: { 'Content-Type': 'application/json', 'X-Frappe-CSRF-Token': csrfToken() },
            }
            : { credentials: 'include' })
        const data = await r.json().catch(() => ({})) as { message?: MenuRow[]; _server_messages?: string }
        if (!r.ok) {
            let said = ''
            try { said = JSON.parse(JSON.parse(data._server_messages || '[]')[0] || '{}').message || '' } catch { /* none */ }
            throw new Error(said || tr('Something went wrong'))
        }
        return data.message || []
    }
    const loadMenu = (scope: 'user' | 'company') => {
        setMenuRows(null)
        setMenuError('')
        // The sidebar's entries that are no space - Construction, Fitness - shown or hidden (hide_menu_spaces keeps them).
        const hidden = (boot as unknown as { neo_hidden_entries?: { app_name?: string }[] } | undefined)?.neo_hidden_entries || []
        const names = [...apps, ...hidden].map(a => a.app_name || '').filter(n => n && !n.startsWith('neo-space-'))
        menuCall('get_menu_spaces', { scope, apps: JSON.stringify(names) })
            .then(rows => setMenuRows(rows))
            .catch((e: Error) => setMenuError(e.message))
    }
    const openCustomize = () => {
        setCustomizing(true)
        setMenuScope('user')
        setMenuChanged(false)
        loadMenu('user')
    }
    const closeCustomize = () => {
        setCustomizing(false)
        if (menuChanged) window.location.reload()
    }
    const pickMenuScope = (scope: 'user' | 'company') => {
        if (scope === menuScope || menuBusy) return
        setMenuScope(scope)
        loadMenu(scope)
    }
    const toggleMenuRow = (row: MenuRow) => {
        if (menuBusy) return
        setMenuBusy(row.space)
        setMenuError('')
        menuCall('set_menu_spaces', { states: JSON.stringify({ [row.space]: !row.shown }), scope: menuScope }, true)
            .then(rows => {
                const fresh = new Map(rows.map(r => [r.space, r]))
                setMenuRows(prev => (prev || []).map(r => ({ ...r, ...(fresh.get(r.space) || {}) })))
                setMenuChanged(true)
            })
            .catch((e: Error) => setMenuError(e.message))
            .finally(() => setMenuBusy(''))
    }
    const menuCaption = (row: MenuRow) => {
        const company = menuScope === 'company'
        if (!row.shown) {
            if (row.own) return company ? tr('Hidden for the whole company') : tr('Hidden', undefined, 'Menu customizing')
            if (row.hidden_by === 'activity') return tr('Hidden by your activity')
            //// Neoffice — an application of the rail the instance leaves out by itself says why (neoffice_theme
            //// space_layout._tile_defaults, 21.10): no website, one person in the company, nobody uses it yet.
            if (row.hidden_by === 'website') return tr('Hidden: the company has no website')
            if (row.hidden_by === 'alone') return tr('Hidden: one person in the company')
            if (row.hidden_by === 'unused') return tr('Hidden until someone uses it')
            if (row.hidden_by === 'role') return tr('Hidden for your role')
            return tr('Hidden by the company')
        }
        if (row.own && row.hidden_under) return company ? tr('Shown again for the whole company') : tr('Shown again for you')
        return ''
    }
    //// Neoffice — an entry with several pages of its own (Construction: thirteen) is a
    //// menu that unfolds: a click opens or closes its list, it no longer opens its first
    //// page (Jérémy, 29.09). Each page opened leaves open the list of its own space only.
    const opensAList = (items: WorkspacePage[], appName: string) => items.length > 1 && unfolds(appName)
    useEffect(() => {
        if (env === 'desk') setOpenGroup(activeGroupName || '')
    }, [env, activeGroupName, route])
    const filteredWorkspaces = useMemo(() => {
        if (!currentAppData?.workspaces) return workspaces.slice(0, 20)
        return workspaces.filter(w => currentAppData.workspaces.includes(w.name)).slice(0, 20)
    }, [workspaces, currentAppData])
    // Simplified interface: a flat list of the "Simple *" workspaces only, with
    // the word "simplifié(e)(s)" stripped from the label — no module switcher,
    // no group, no Fiduciary / Construction (the "Simple " prefix excludes them).
    // longest alternative first; no \b (it treats accented chars as word
    // boundaries → "simplifiées" wrongly matched just "simplifié")
    const cleanSimpleLabel = (s: string) => (s || '').replace(/\s*simplifi(?:ées|ée|és|é)/gi, '').trim()
    // Strip the owning module's title from the front of a workspace label —
    // inside the "Construction" module, "Construction Estimation" reads as just
    // "Estimation". Whole-word prefix only; never returns empty (a workspace
    // named exactly like its module keeps its label, e.g. "Neoconstruction").
    const stripModulePrefix = (label: string, appTitle?: string) => {
        if (!label || !appTitle) return label
        const re = new RegExp('^' + appTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s+', 'i')
        const out = label.replace(re, '').trim()
        return out || label
    }
    const simpleWorkspaces = useMemo(() =>
        workspaces.filter(w => w.name.startsWith('Simple '))
            .map(w => ({ ...w, label: cleanSimpleLabel(w.label || w.title || w.name) })),
        [workspaces])
    //// Neoffice — Simple mode is the same spaces, shorter (Jérémy, 03.10): neoffice_theme names them
    //// in the boot (boot_override.simple_spaces) - the spaces with essential tabs for the reader, the
    //// trade's first - and the sidebar lists them under My space, in place of the four « Simple … »
    //// workspaces. Without the list (an older theme, or no space for the reader), the four stay.
    const simpleSpaces = useMemo(() => {
        const list = (boot as unknown as { neo_simple_spaces?: SimpleSpace[] } | undefined)?.neo_simple_spaces
        return Array.isArray(list) && list.length ? list : null
    }, [boot])
    //// Neoffice — the approved board « Mode simple » (03.10): in Simple mode the clock, the row of icons and the
    //// application picker disappear - all of it comes back with one click, at the foot of the sidebar (maintenance#1115).
    const simpleChrome = isSimple && Boolean(simpleSpaces)
    //// Neoffice — the business messaging (messagingRow.ts): in « Messages », and in the person's menu in Simple mode, which has none
    const messaging = messagingOn({ host: onSynk, embedded: spaPanels, apps: appTiles, here: tabApp })
    const messagingUnread = useMessagingUnread(simpleChrome && messaging && userMenuOpen)
    const pressMessaging = () => {
        if (!onSynk) { setOpenPanel('synk'); return }
        setOpenPanel(null)
        openMessaging(onSynk, document, (address) => { window.location.href = address })
    }
    //// A space of Simple mode opens on its first essential tab, the way its tab bar does (neoffice_theme
    //// workspace_tabs.js); its route is the way in when the page cannot.
    const goSimpleSpace = (sp: SimpleSpace) => {
        closeMenus()
        setMobileOpen(false)
        const w = window as unknown as { frappe?: { neo_open_space?: (space: string) => boolean } }
        if (env === 'desk' && typeof w.frappe?.neo_open_space === 'function' && w.frappe.neo_open_space(sp.space)) return
        navigate(sp.route)
    }
    //// The module switcher of two levels - « Apps »: the applications and the tools -, in Simple mode too.
    //// In a module (moduleMode) the card's menu is the switcher of the boards: the spaces, then the tools.
    const appsMenu = (twoLevels || Boolean(isSimple && simpleSpaces)) && !moduleMode
    const homeLabel = isSimple && simpleSpaces ? tr('Home') : tr('My space')
    //// Neoffice — the panel of « Customize the menu » (design « Personnaliser le menu », 06.10), in place of the spaces.
    const customizePanel = () => {
        // The sidebar's order: the business applications right below « Mon espace », then the spaces; within a
        // group, the entries where the sidebar shows them, a hidden one after them in the theme's order.
        const shownAt = new Map(menuGroups.map((g, i) => [g.app.app_name, i]))
        const rows = (menuRows || [])
            .map((r, i) => ({ r, at: shownAt.has(r.app) ? shownAt.get(r.app)! : 10000 + i }))
            .sort((a, b) => a.at - b.at)
            .map(x => x.r)
        const own = rows.filter(r => r.kind !== 'tile' && (r.kind === 'app' || businessApps.has(r.app)))
        //// Neoffice — the applications of the rail (kind « tile », 21.10) in a section of their own, after the spaces
        const spaces = rows.filter(r => r.kind !== 'app' && r.kind !== 'tile' && !businessApps.has(r.app) && r.app !== settingsApp)
        const tiles = rows.filter(r => r.kind === 'tile')
        const settings = rows.find(r => r.kind !== 'app' && r.app === settingsApp)
        const icon = (row: MenuRow) => (row.icon
            ? <img src={row.icon} alt="" style={{ width: 18, height: 18, objectFit: 'contain' }} />
            : <LayoutGrid size={18} strokeWidth={1.6} />)
        const locked = (key: string, label: string, img: ReactNode) => (
            <div key={key} className="nc-custom-row">
                <span className="ni">{img}</span>
                <span className="nc-custom-name"><span className="nl">{label}</span></span>
                <span className="nc-custom-lock" role="img" aria-label={tr('Always in the menu')} {...tipProps(tr('Always in the menu'))}>
                    <Lock size={14} strokeWidth={1.75} />
                </span>
            </div>
        )
        const line = (row: MenuRow) => {
            const caption = menuCaption(row)
            return (
                <div key={row.space} className={cn('nc-custom-row', !row.shown && 'off')}>
                    <span className="ni">{icon(row)}</span>
                    <span className="nc-custom-name">
                        <span className="nl">{row.label}</span>
                        {caption && <small>{caption}</small>}
                    </span>
                    <button className="nc-custom-eye" disabled={Boolean(menuBusy)} aria-busy={menuBusy === row.space}
                        aria-pressed={!row.shown}
                        aria-label={row.shown ? tr('Hide {0} from the menu', [row.label]) : tr('Show {0} in the menu', [row.label])}
                        onClick={() => toggleMenuRow(row)}>
                        {row.shown ? <Eye size={17} strokeWidth={1.75} /> : <EyeOff size={17} strokeWidth={1.75} />}
                    </button>
                </div>
            )
        }
        return (
            <div className="nc-custom" role="group" aria-label={tr('Customize the menu')}>
                <div className="nc-custom-head">
                    <span className="t">{tr('Customize the menu')}</span>
                    <button className="nc-custom-done" onClick={closeCustomize}>{tr('Done', undefined, 'Menu customizing')}</button>
                </div>
                {menuCustom?.company && (
                    <>
                        <div className="nc-custom-scope" role="group" aria-label={tr('For whom')}>
                            <button className={cn(menuScope === 'user' && 'on')} aria-pressed={menuScope === 'user'}
                                onClick={() => pickMenuScope('user')}>{tr('For me')}</button>
                            <button className={cn(menuScope === 'company' && 'on')} aria-pressed={menuScope === 'company'}
                                onClick={() => pickMenuScope('company')}>{tr('For the company')}</button>
                        </div>
                        <p className="nc-custom-hint">
                            {menuScope === 'company'
                                ? tr("The whole company's menu. Each person can then show a space again for themselves.")
                                : tr('Your own menu. What the company hides, you can show again.')}
                        </p>
                    </>
                )}
                {mySpace && locked('__my_space__', homeLabel, mySpace.icon
                    ? <img src={mySpace.icon} alt="" style={{ width: 18, height: 18, objectFit: 'contain' }} />
                    : <Home size={18} strokeWidth={1.6} />)}
                {!menuRows && !menuError && <div className="nc-custom-wait">{tr('Loading...')}</div>}
                {own.map(line)}
                {own.length > 0 && <div className="nc-nav-sep" role="separator" />}
                {spaces.map(line)}
                {newSpace() && (
                    <button className="nc-custom-new" onClick={() => { setMobileOpen(false); newSpace()?.() }}>
                        <Plus size={17} strokeWidth={2} />
                        <span>{tr('New space')}</span>
                    </button>
                )}
                {settings && <div className="nc-nav-sep" role="separator" />}
                {settings && (settings.shown ? locked(settings.space, settings.label, icon(settings)) : line(settings))}
                {tiles.length > 0 && (
                    <>
                        <div className="nc-nav-sep" role="separator" />
                        <div className="nc-custom-label">{tr('Apps')}</div>
                        {tiles.map(line)}
                    </>
                )}
                {menuError && <p className="nc-custom-error" role="alert">{menuError}</p>}
                <p className="nc-custom-note">
                    <Search size={13} strokeWidth={1.75} />
                    <span>{tr('A hidden space still opens from the search or a link. Rights do not change.')}</span>
                </p>
            </div>
        )
    }
    //// Neoffice — what the two modes are, and why one would choose either (the switch's « ? », maintenance#1115).
    const modeHelp = tr('Simple shows the essentials of every day, without distraction: a few spaces in everyday words, short lists and forms. Advanced shows all of Neoffice, for the settings and the rare cases. Your choice is kept on your account.')
    //// Neoffice — an app that is an entry of the menu lights its own row on all its pages (surfaceEntry, 22.12).
    const simpleSpaceActive = (sp: SimpleSpace) => surfaceEntry
        ? sp.app === surfaceEntry
        : !mySpaceActive && (tabSpaceApp ? tabSpaceApp === sp.app : route.split(/[?#]/)[0] === sp.route)
    //// Neoffice — the space on screen is being seen: its glow goes out (Jérémy, 20.11: seen, not handled), after one
    //// breath when it lit up while the reader is in it. A change of page breathes once what is lit elsewhere, at most
    //// every five minutes (spaceSignals.ts). Simple mode's space, else the group the route lights up.
    const glowActive = !glowOn ? null : isSimple ? ((simpleSpaces || []).find(simpleSpaceActive)?.app ?? null) : (activeGroupName || null)
    //// Neoffice — the tabs of a space in the menu (src/menuTabs.ts, 24.11): the space on screen has its list open, another one
    //// opens by its caret, one at a time. The theme is told which entries unfold here, so that « Menu » takes the bar off the
    //// pages of those and no others.
    //// Neoffice — « auto » (12.12.2026, changed 13.12.2026): the caret of a space with tabs is ALWAYS drawn, once every list is read. It was drawn
    //// only where the unfolded list fitted the column (roomForTabs), so a menu of sixteen entries never showed it and Jérémy never saw the
    //// hybrid menu (13.12: « je ne vois pas notre nouveau menu hybride »). He chose « A »: the menu scrolls when a list is open. That reverses his
    //// 12.12 rule « jamais un menu qui défile », so « Mon espace » is pinned at the top of the column (cockpit.css, .nc-mine) and never goes out.
    //// The list stays closed until the reader opens it, and stays as they left it.
    const tabsListed = Boolean(tabsApi) && tabsPlace !== 'top' && !moduleMode
    const entryOnScreen = surfaceEntry || (isSimple ? (simpleSpaces || []).find(simpleSpaceActive)?.app : activeGroupName) || ''
    //// the spaces of the account that have tabs and that the menu lists, whether or not a caret is drawn for them yet
    //// Neoffice — an app that is an entry of the menu has the list of its own entry, and no other (the desk's lists are
    //// the desk's).
    const tabbedCandidates = !tabsListed ? []
        : surfaceEntry ? menuGroups.filter(g => g.app.app_name === surfaceEntry).map(g => g.app.app_name)
        : isSimple ? (simpleSpaces || []).filter(sp => (sp as { kind?: string }).kind !== 'application').map(sp => sp.app)
            : !twoLevels ? [] : menuGroups.filter(g => tabbedApps.has(g.app.app_name) && (!folds(g.app.app_name) || othersShown)).map(g => g.app.app_name)
    //// Neoffice — every list is read once, so that the carets know which spaces really have one (a space whose list is empty counts for none).
    const [noList, setNoList] = useState<Record<string, true>>({})
    const askedLists = useRef<Set<string>>(new Set())
    const candidatesKey = tabbedCandidates.join('\n')
    useEffect(() => {
        if (!tabsApi || tabsPlace !== 'auto') return
        for (const entry of candidatesKey ? candidatesKey.split('\n') : []) {
            if (askedLists.current.has(entry)) continue
            askedLists.current.add(entry)
            tabsApi.of(entry)
                .then(list => { if (list) setTabLists(known => ({ ...known, [list.entry]: list })); else setNoList(none => ({ ...none, [entry]: true })) })
                .catch(() => setNoList(none => ({ ...none, [entry]: true })))
        }
    }, [tabsApi, tabsPlace, candidatesKey])
    //// the carets wait for every list to be read: drawn, then taken away, is a menu that jumps (neoffice-tester, 12.12)
    const listsRead = tabsPlace !== 'auto' || allListsRead(tabbedCandidates.filter(entry => !noList[entry]), tabsHere, tabLists)
    const listsTabs = tabsListed && listsRead
    const tabbedEntries = listsTabs ? tabbedCandidates : []
    //// a caret click arms the guard of the tabs (a tab is not followed for half a second), and the menu then moves once, in its frame
    const tabsArmed = useRef(0)
    const scrollToOpened = useRef(false)
    //// Neoffice — the list left open comes into sight at load too (neoffice-tester, 13.12): at the height of a laptop it was drawn far down
    //// the column, under its own header at the bottom edge, and had to be scrolled to. Armed once, at the first restore of the kept entry
    //// (the time it is armed at, 0 when not), and for a few seconds only: its tabs are read after the page, and a list read late must not
    //// move the menu on a later page. A caret click keeps its own flag above.
    const restoreScroll = useRef(0)
    const restoredOnce = useRef(false)
    const hasTabList = (entry: string) => tabbedEntries.includes(entry)
    useEffect(() => {
        const kept = tabsPlace === 'auto' ? keptOpenTabs(typeof localStorage === 'undefined' ? null : localStorage) : ''
        if (kept && !restoredOnce.current) { restoredOnce.current = true; restoreScroll.current = Date.now() }
        setTabsOpen(tabsPlace === 'auto' ? kept : entryOnScreen)
    }, [entryOnScreen, listsTabs, tabsPlace])
    //// the list a caret opened is brought into sight in the frame of the click, not half a second later under the pointer
    useLayoutEffect(() => {
        const restoring = restoreScrollPending(restoreScroll.current, Date.now())
        if ((!scrollToOpened.current && !restoring) || !tabsOpen || typeof document === 'undefined') return
        const group = document.querySelector('aside.nc-side.responsive .nc-caret-btn.open')?.closest('.nc-group')
        if (!group || !group.querySelector('.nc-tablist')) return
        scrollToOpened.current = false
        restoreScroll.current = 0
        group.scrollIntoView({ block: 'nearest' })
    }, [tabsOpen, tabLists, tabsHere])
    const tabsDrawn = unfoldable({ place: tabsPlace, menuOpen: !narrow && expanded, phone, ownNav: surfaceNavActive(), entries: tabbedEntries }).join('\n')
    useEffect(() => {
        const api = tabsHost ? menuTabsApi(window) : null
        if (api) api.drawn(tabsDrawn ? tabsDrawn.split('\n') : [])
    }, [tabsHost, tabsDrawn])
    //// the tab on screen stays in sight in a long list, as it does in the bar
    const litTab = tabsHere && tabsHere.entry === tabsOpen ? tabsHere.items.find(it => it.active)?.key || '' : ''
    useEffect(() => {
        if (!listsTabs || !litTab || typeof document === 'undefined') return
        const timer = setTimeout(() => {
            document.querySelector('aside.nc-side.responsive .nc-tablist .nc-subitem.on')?.scrollIntoView({ block: 'nearest' })
        }, 60)
        return () => clearTimeout(timer)
    }, [listsTabs, litTab, tabsOpen])
    const closeMenus = () => { setDisplayOpen(false); setAppMenuOpen(false); setUserMenuOpen(false) }
    //// A plain click opens the tab as its bar does, and it alone: the desk follows every link of the page by its address too
    //// (frappe/router.js, on the body, prevented or not), and that second navigation left one more entry in the history -
    //// « Back » had to be pressed twice (neoffice-tester, 24.11). A modified click is the browser's.
    const openTab = (e: ReactMouseEvent<HTMLAnchorElement>, space: string, key: string) => {
        if (!plainClick(e)) return
        e.preventDefault()
        e.stopPropagation()
        //// the list moved under the pointer when its caret was clicked: a click made before the eye followed is not a tab's
        if (tabClickGuarded(tabsArmed.current, Date.now())) return
        closeMenus()
        setMobileOpen(false)
        tabsApi?.go(space, key)
    }
    //// Neoffice — the track of « Display »: with « auto » on the site it is Auto · Above · Menu, « Both » being what Auto does once
    //// the reader opens a caret (the theme reads a kept « Both » as Auto, so the lit word is the one at work); without, the three of 24.11.
    const tabsAutoOn = Boolean((boot as unknown as { neo_tabs_auto?: unknown } | undefined)?.neo_tabs_auto)
    const tabsChoices: ReadonlyArray<readonly [TabsPlace, string, string]> = [
        ...(tabsAutoOn ? [['auto', tr('Auto', undefined, 'Place of the tabs'), tr('The tabs of a space stay above its page. A caret in the menu unfolds them there too.')] as const] : []),
        ['top', tr('Above', undefined, 'Place of the tabs'), tr('The tabs of a space are above its page.')],
        ['menu', tr('Menu', undefined, 'Place of the tabs'), tr('The tabs of a space unfold in the menu, and leave its page. On a phone or with the menu folded, they come back above the page.')],
        ...(tabsAutoOn ? [] : [['both', tr('Both', undefined, 'Place of the tabs'), tr('The tabs of a space are above its page and unfold in the menu.')] as const]),
    ]
    const tabCaret = (entry: string, label: string) => {
        const open = tabsOpen === entry
        const says = open ? tr('Hide the tabs of {0}', [label]) : tr('Show the tabs of {0}', [label])
        return (
            <button type="button" className={cn('nc-caret-btn', open && 'open')} aria-expanded={open} aria-label={says} title={says}
                onClick={() => {
                    closeMenus()
                    tabsArmed.current = Date.now()
                    scrollToOpened.current = !open
                    setTabsOpen(open ? '' : entry)
                    if (tabsPlace === 'auto') keepOpenTabs(typeof localStorage === 'undefined' ? null : localStorage, open ? '' : entry)
                }}>
                <span className="nc-caret" aria-hidden="true" />
            </button>
        )
    }
    const tabList = (entry: string, label: string) => {
        const list = tabsOpen === entry ? tabsOf(entry, tabsHere, tabLists) : null
        if (!list || !list.items.length) return null
        return (
            <div className="nc-sub nc-tablist" role="group" aria-label={label}>
                {list.items.map(it => (
                    <a key={it.key} className={cn('nc-subitem', it.active && 'on', it.closed && 'closed')} title={it.closed || it.label}
                        aria-current={it.active ? 'page' : undefined} aria-disabled={it.closed ? true : undefined}
                        href={it.href || '#'} onClick={(e) => openTab(e, list.space, it.key)}>
                        {it.closed && <Lock size={12} strokeWidth={1.8} aria-hidden="true" />}
                        <span className="tl">{it.label}</span>
                        {it.isNew && <span className="nc-tab-new">{tr('new', undefined, 'Space news')}</span>}
                        {it.count && <span className="nc-tab-count" data-tone={it.tone}>{it.count}</span>}
                    </a>
                ))}
            </div>
        )
    }
    const glowRoute = useRef(route)
    useEffect(() => {
        if (!glowOn || glowRoute.current === route) return
        glowRoute.current = route
        setGlows(prev => afterPageChange(prev, Date.now(), glowActive))
        refreshSignals()
    }, [glowOn, route, glowActive, refreshSignals])
    const glowMarked = useRef<Record<string, number>>({})
    //// Neoffice — the mark waiting for its breath survives the renders between (a page that rewrites its address, a
    //// poll): restarted at each one, it could wait for ever and the space on screen stayed lit (screen tester, 20.11).
    //// It goes only when the entry on screen or its run changes.
    const glowPending = useRef<{ key: string; timer: ReturnType<typeof setTimeout> } | null>(null)
    useEffect(() => {
        if (!glowOn) return
        const todo = toMarkSeen(glows, glowActive)
        const run = todo ? glows[todo.entry].run : 0
        const key = todo ? `${todo.entry}:${run}` : ''
        if (glowPending.current && glowPending.current.key !== key) {
            clearTimeout(glowPending.current.timer)
            glowPending.current = null
        }
        if (!todo || glowPending.current || glowMarked.current[todo.entry] === run) return
        glowPending.current = {
            key,
            timer: setTimeout(() => {
                glowPending.current = null
                glowMarked.current[todo.entry] = run
                apiPost<SpaceSignals>('neoffice_theme.workspace_tabs.mark_space_seen', { entry: todo.entry }).then(takeSignals)
            }, todo.after),
        }
    }, [glowOn, glows, glowActive, takeSignals])
    useEffect(() => () => { if (glowPending.current) clearTimeout(glowPending.current.timer) }, [])
    //// Neoffice — the top row under the glow (Jérémy, 20.11: help, the bell and messages take the same glow): their number
    //// is kept for a screen reader only (cockpit.css .nc-signals). An icon glows (.nc-unseen) while its number is above
    //// the one the reader saw last by opening its panel, and breathes when it grows; what it counted before is taken as
    //// seen (the help's trainings lit it for ever: a stock, neoffice-tester 20.11). The numbers are written by the host
    //// (frappe desk.js, Raven), hence an observer, as the folded « … » does; what was seen is kept in this browser.
    useEffect(() => {
        if (!glowOn || typeof MutationObserver === 'undefined') return
        const top = document.querySelector('.nc-side .nc-top')
        if (!top) return
        const KINDS = ['nc-help', 'nc-synk', 'nc-bell']
        const kindOf = (button: Element) => KINDS.find(kind => button.classList.contains(kind))
        const STORE = 'neocockpit-seen-top'
        let seen: Record<string, number> = {}
        try { seen = JSON.parse(localStorage.getItem(STORE) || '{}') || {} } catch { seen = {} }
        const keep = () => { try { localStorage.setItem(STORE, JSON.stringify(seen)) } catch { /* a private window */ } }
        // The host writes the numbers a moment after the sidebar (0, then 3): the page settles for ten seconds, during
        // which what was there before lights nothing (spaceSignals.ts topUnseen; the screen tester, 20.11).
        const firstVisit = new Set(KINDS.filter(kind => seen[kind] === undefined))
        const settledAt = Date.now() + 10000
        const phaseOf = (kind: string): TopPhase =>
            Date.now() >= settledAt ? 'live' : firstVisit.has(kind) ? 'first' : 'settling'
        const settle = setTimeout(() => check(), 10100)
        const last: Record<string, number> = {}
        const timers = new Set<ReturnType<typeof setTimeout>>()
        const breathe = (button: HTMLElement) => {
            button.classList.remove('nc-breathe')
            void button.offsetWidth // the class again: the breath plays again
            button.classList.add('nc-breathe')
            const timer = setTimeout(() => { button.classList.remove('nc-breathe'); timers.delete(timer) }, ARRIVAL_MS)
            timers.add(timer)
        }
        const check = () => {
            top.querySelectorAll('.nc-iconbtn').forEach(element => {
                const button = element as HTMLElement
                const kind = kindOf(button)
                if (!kind) return
                const count = countIn(button.querySelector('.nc-count')?.textContent)
                const state = topUnseen(seen[kind], count, phaseOf(kind))
                if (seen[kind] !== state.seen) { seen[kind] = state.seen; keep() }
                const before = last[kind]
                last[kind] = count
                button.classList.toggle('nc-unseen', state.unseen)
                if (state.unseen && before !== undefined && count > before) breathe(button)
            })
        }
        // Opening its panel is having seen it, as opening a space.
        const opened = (event: Event) => {
            const button = (event.target as Element | null)?.closest?.('.nc-iconbtn') as HTMLElement | null
            const kind = button && kindOf(button)
            if (!button || !kind) return
            seen[kind] = countIn(button.querySelector('.nc-count')?.textContent)
            keep()
            button.classList.remove('nc-unseen', 'nc-breathe')
        }
        top.addEventListener('click', opened, true)
        const observer = new MutationObserver(check)
        observer.observe(top, { subtree: true, childList: true, characterData: true })
        check()
        return () => {
            observer.disconnect(); top.removeEventListener('click', opened, true); timers.forEach(clearTimeout); clearTimeout(settle)
        }
    }, [glowOn])

    // ── navigation adapter
    const navigate = useCallback((route: string) => {
        if (onNavigate) return onNavigate(route)
        const w = window as unknown as FrappeWin
        if (env === 'desk' && w.frappe?.set_route) {
            const path = route.replace(/^https?:\/\/[^/]+/, '').replace(/^\/app\/?/, '')
            w.frappe.set_route(path || 'home')
        } else {
            window.location.href = route
        }
    }, [env, onNavigate])
    //// Neoffice — one entry an app adds to the person's menu (userMenu.ts): its icon, its words, its tag, its count
    const userMenuItem = (it: UserMenuEntry) => (
        <button key={it.key} className="item" onClick={() => {
            setUserMenuOpen(false); setMobileOpen(false)
            if (it.route) navigate(it.route)
            else void runUserMenuEntry(it).catch(() => undefined)
        }}>
            {it.icon === 'mail' ? <Mail size={16} /> : it.icon === 'credit-card' ? <CreditCard size={16} /> : <Circle size={16} />}<span>{it.label}</span>
            {it.tag && <span className="nc-um-tag">{it.tag}</span>}
            {it.badge > 0 && <span className="nc-um-count" aria-label={tr('{0} waiting', [it.badge])}>{it.badge}</span>}
        </button>
    )
    // Where the logo leads. A portal customer's home is their account page, a
    // website page: a full load, never the surface's own router (which knows no /me).
    //// Neoffice — an account with no desk (navLink.ts, ownHome): its own home, by a full load too, and no way to « Neoffice »
    const homeOfItsOwn = ownHome(boot)
    const homeHref = isPortal ? '/me' : homeOfItsOwn || homeUrl //// Neoffice — the logo's address, for a new tab (21.10)
    const goHome = () => {
        if (isPortal || homeOfItsOwn) window.location.href = homeHref
        else navigate(homeUrl)
    }

    // Company config is a normal doctype keyed by Company. On a single-company
    // instance there's exactly one record — open its form directly instead of a
    // one-row list. Falls back to the list (multi-company, or non-desk surfaces).
    const openCompanyConfig = useCallback(() => {
        const f = (window as unknown as FrappeWin).frappe
        if (env === 'desk' && f?.db?.get_list && f?.set_route) {
            f.db.get_list('Neoffice Company Settings', { fields: ['name'], limit: 2 })
                .then(rows => {
                    if (rows && rows.length === 1) f.set_route!('Form', 'Neoffice Company Settings', rows[0].name)
                    else navigate('/app/neoffice-company-settings')
                })
                .catch(() => navigate('/app/neoffice-company-settings'))
        } else {
            navigate('/app/neoffice-company-settings')
        }
    }, [env, navigate])

    // Two entries, because they're two different actions.
    //
    // Pairing a phone is a one-off: you open it, scan, close it — and the
    // dialog explains along the way what the QR code contains, which is
    // half of its usefulness. A kiosk needs to be watched over: is it up,
    // what is it running, on which network. That doesn't fit in a window
    // you close, hence a separate page.
    const openMobileApp = useCallback(() => {
        const w = window as unknown as FrappeWin
        // No fallback to another page: sending the user somewhere other
        // than where they clicked is worse than doing nothing. This entry
        // is only offered in the `desk` env, where neoffice_theme is always loaded.
        if (w.showMobileAppsDialog) w.showMobileAppsDialog()
        else console.warn('[cockpit] showMobileAppsDialog missing — neoffice_theme not loaded?')
    }, [])

    const openBornes = useCallback(() => {
        navigate('/app/neoffice-devices')
    }, [navigate])

    const goWorkspace = (ws: WorkspacePage) => { setMobileOpen(false); navigate('/app/' + ws.name.toLowerCase().replace(/\s+/g, '-')) }
    //// A space opens at its own route (App Customization.app_route: Commercial ->
    //// /app/selling), the name people know, and a route the reader cannot open -
    //// a workspace out of their reach, or one removed since - leads home rather
    //// than to a dead end (Jérémy, 27.09). Only /app/<workspace> routes are checked:
    //// another route (an SPA, a page) is the site's own choice.
    const reachable = (route: string) => {
        const m = route.match(/^\/app\/([^/?#]+)\/?$/)
        if (!m) return true
        const slug = decodeURIComponent(m[1]).toLowerCase()
        return slug === 'home' || workspaces.some(w => w.name.toLowerCase().replace(/\s+/g, '-') === slug)
    }
    const goApp = (app: AppData) => {
        setCurrentApp(app.app_name); setAppMenuOpen(false); setMobileOpen(false)
        if (app.app_route) navigate(reachable(app.app_route) ? app.app_route : homeUrl)
    }

    // ── desk/spa helpers reused from the old package logic
    //// The desk keeps its CSRF token on `frappe.csrf_token`; only the SPA pages
    //// set `window.csrf_token`. Reading the window alone sent an empty token from
    //// the desk, so every write below came back 400 (CSRFTokenError).
    //// The promise now rejects on a refused write: a caller that reloads on
    //// success must not reload on a refusal, or the page loops (27.09).
    const frappeSetValue = useCallback((doctype: string, name: string, field: string, value: string) => {
        return fetch('/api/method/frappe.client.set_value', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Frappe-CSRF-Token': csrfToken() },
            body: JSON.stringify({ doctype, name, fieldname: field, value }),
        }).then(r => {
            if (!r.ok) throw new Error(`set_value ${field}: HTTP ${r.status}`)
            return r
        })
    }, [])
    const currentUser = () => { const w = window as unknown as FrappeWin; return w.frappe?.session?.user || boot?.user?.name || '' }
    //// The account's chrome preferences (mode, width, colour) go through neoffice_theme's
    //// single-column setter (maintenance#1115). frappe.client.set_value re-saved the whole User, so
    //// a stale row in its roles made the toggle fail in silence; the setter also drops the cached
    //// boot, without which the next page kept the previous mode's sidebar. Without the theme the
    //// generic write stays.
    const setUserUiPref = useCallback((field: string, value: string) => {
        if (!hasModes) return frappeSetValue('User', currentUser(), field, value)
        return fetch('/api/method/neoffice_theme.boot_override.set_user_ui_pref', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Frappe-CSRF-Token': csrfToken() },
            body: JSON.stringify({ field, value }),
        }).then(r => {
            if (!r.ok) throw new Error(`set_user_ui_pref ${field}: HTTP ${r.status}`)
            return r
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [frappeSetValue, hasModes])
    //// Neoffice — LANDING IN SIMPLIFIED MODE ON A ROUTE THAT DOESN'T EXIST THERE.
    ////
    //// Simplified mode only shows the workspaces named "Simple …" — four of
    //// them today. Everything else in the product is invisible: a link
    //// received by email, a bookmark, a hand-typed address would therefore
    //// land on "The resource you are looking for is not available." The
    //// message is wrong: the resource exists, it's simply outside the mode.
    ////
    //// We switch to advanced mode, we STAY on the requested route, and we
    //// explain why on the way back. Switching without saying so would leave
    //// someone facing an interface that changed on its own.
    const MODE_SWITCH_NOTICE = 'neocockpit-mode-switch-notice'
    const MODE_SWITCH_ATTEMPT = 'neocockpit-mode-switch-attempt'

    useEffect(() => {
        //// FALLBACK for INTERNAL desk navigation. A direct address entry is
        //// already handled at boot by the server — see
        //// boot_override.leave_simple_mode_for_requested_workspace, which
        //// switches before the render and so avoids the "Not found" that
        //// the desk used to show while it corrected itself. Here, there is
        //// no fresh boot: this is the only place that can react.
        if (!isSimple) return
        const advancedOnly: string[] =
            (boot as unknown as { neoffice_advanced_only_workspaces?: string[] })
                ?.neoffice_advanced_only_workspaces || []
        if (!advancedOnly.length) return
        const pathname = typeof location === 'undefined' ? '' : pagePath()
        const slug = (pathname.replace(/^\/app\/?/, '').split('/')[0] || '').toLowerCase()
        if (!slug) return
        const toSlug = (n: string) => n.toLowerCase().replace(/\s+/g, '-')
        const target = advancedOnly.find(n => toSlug(n) === slug)
        //// Not a workspace outside the mode: a doc, a list, a page, or a
        //// bad address. We don't change anyone's interface over a
        //// typo.
        if (!target) return
        //// One attempt per workspace and per minute in this tab. If the page
        //// comes back still in simplified mode (a write refused, a boot served
        //// from cache), switching again would reload it forever: on 27.09 a
        //// refused write reloaded /app/selling every 1.5 s.
        const attempt = `${target}|${Date.now()}`
        try {
            const [last, at] = (sessionStorage.getItem(MODE_SWITCH_ATTEMPT) || '').split('|')
            if (last === target && Date.now() - Number(at) < 60_000) return
            sessionStorage.setItem(MODE_SWITCH_ATTEMPT, attempt)
        } catch { /* private browsing: the reload below only follows a saved switch */ }

        try { sessionStorage.setItem(MODE_SWITCH_NOTICE, target) } catch { /* private browsing */ }
        const w0 = window as unknown as { frappe?: { hide_msgprint?: () => void } }
        try { w0.frappe?.hide_msgprint?.() } catch { /* the desk hadn't opened anything */ }
        document.body.classList.remove('simplified_view')
        setUserUiPref('view_interface', 'Advanced')
            .then(() => window.location.reload())
            .catch(() => {
                //// Refused or offline: stay in simplified mode and let the desk
                //// answer this route, rather than reload into the same refusal.
                document.body.classList.add('simplified_view')
                try { sessionStorage.removeItem(MODE_SWITCH_NOTICE) } catch { /* private browsing */ }
            })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [route, isSimple, boot])

    //// The message is set AFTER the reload — otherwise it disappears along
    //// with the page that triggered it.
    useEffect(() => {
        //// Two sources, one message. The server sets
        //// `neoffice_mode_switched` when it switched at boot; the client
        //// fallback goes through the session. We read both: otherwise the
        //// cleanest switch — the server's — would be the only silent one.
        let switchedFor: string | null =
            (boot as unknown as { neoffice_mode_switched?: string })?.neoffice_mode_switched || null
        if (!switchedFor) {
            try {
                switchedFor = sessionStorage.getItem(MODE_SWITCH_NOTICE)
                if (switchedFor) sessionStorage.removeItem(MODE_SWITCH_NOTICE)
            } catch { /* private browsing */ }
        }
        if (!switchedFor) return
        const w = window as unknown as { frappe?: { show_alert?: (o: { message: string; indicator?: string }, s?: number) => void } }
        //// The KEY is English, like every other string here: `__()` falls back
        //// to the key when a language has no translation, so a French key would
        //// have shown French to a German. The French wording lives in
        //// neoffice_theme's fr.po.
        const message = tr('We switched to advanced mode: \u201c{0}\u201d does not exist in simplified mode.', [switchedFor])
        if (typeof w.frappe?.show_alert === 'function') w.frappe.show_alert({ message, indicator: 'blue' }, 10)
        // eslint-disable-next-line no-console
        else console.info(message)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [boot])

    const switchMode = useCallback((mode: string) => {
        const dbMode = mode === 'Simple' ? 'Simplified' : 'Advanced'
        //// Neoffice — the menu is NOT redrawn in the other mode before the reload (Jérémy, 05.10: « il met Vente,
        //// Stock, Achat, Comptabilité, puis reload […] après j'ai plus d'entrées : pourquoi on affiche ces entrées-là
        //// alors que ce ne sont pas les bonnes ? »). The boot in hand only has the current mode's entries: drawn in
        //// Simple mode it fell back to the old simplified list, in advanced mode to Simple mode's few modules, until
        //// the page came back with the right ones. The switch alone shows the mode on its way.
        setModeOnItsWay(mode)
        //// The page in hand stays (maintenance#1115): the switch used to send everybody to the
        //// home, and whoever wanted the same invoice or list in the other mode had to find it
        //// again. A workspace is the exception: its spaces differ between the modes, so going
        //// Simple from one lands on the Simple home. A refused switch reloads the page as it is,
        //// rather than open it in a mode the account does not have.
        let onWorkspace = false
        try { onWorkspace = mode === 'Simple' && (window as unknown as { frappe?: { get_route?: () => string[] } }).frappe?.get_route?.()?.[0] === 'Workspaces' } catch { /* not the desk */ }
        setUserUiPref('view_interface', dbMode)
            .then(() => { if (onWorkspace) window.location.href = '/app/home'; else window.location.reload() })
            .catch(() => { window.location.reload() })
    }, [setUserUiPref])
    // Color mode (System / Light / Dark) — applied LIVE via data-theme, no reload (supastarter style)
    const applyColorMode = useCallback((mode: 'system' | 'light' | 'dark') => {
        setColorMode(mode)
        try { localStorage.setItem('neocockpit-colormode', mode) } catch { /* noop */ }
        const sysDark = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches
        const theme = mode === 'system' ? (sysDark ? 'dark' : 'light') : mode
        applyColorModeToDom(mode)
        try { localStorage.setItem('theme_active', theme) } catch { /* noop */ }
        const deskTheme = mode === 'system' ? 'Automatic' : mode[0].toUpperCase() + mode.slice(1)
        setUserUiPref('desk_theme', deskTheme).catch(() => {})
    }, [setUserUiPref, applyColorModeToDom])
    const openCalculator = () => { setMobileOpen(false); (window as unknown as FrappeWin).frappe?.ui?.NeofficeCalculatorDialog?.show?.() }
    // //// Neoffice — off the desk, the button opens her conversation in the desk's answering bar, through nora's door (noraLoader:
    // the door is the one loader of the bar and the conversation). The /app/nora-chat route never existed.
    const triggerNora = () => { if (onNora) onNora(); else openNoraQuickChat() }
    const triggerBell = () => { setMobileOpen(false); if (onBell) onBell(); else navigate('/app/notification-log') }
    const switchFormWidth = useCallback((value: string) => {
        setFormWidth(value) // the [formWidth] effect applies the body class (mount + change)
        setUserUiPref('form_width', value).catch(() => {})
    }, [setUserUiPref])
    // Nothing is sent to the server: neoffice_theme writes localStorage and
    // toggles html.neo-touch itself, so the change is on screen at once.
    const switchTouch = useCallback((value: 'auto' | 'on' | 'off') => {
        const t = touchApi()
        if (!t) return
        if (value === 'on') t.on(); else if (value === 'off') t.off(); else t.auto()
        setTouchMode(value)
    }, [])
    // The segment is not the only thing that writes this value: the first-touch
    // dialog does, and so does the console. Reading it once at mount left the
    // segment showing « On » for a mode that was off. neoffice_theme announces
    // every write; we re-read from the source rather than trust our own copy.
    useEffect(() => {
        const suivre = () => {
            const t = touchApi()
            if (!t) return
            setTouchMode(!t.decided() ? 'auto' : t.active() ? 'on' : 'off')
        }
        window.addEventListener('neo-touch-change', suivre)
        return () => window.removeEventListener('neo-touch-change', suivre)
    }, [])
    // //// Neoffice — the size row (Daniel, 14.11: « ce réglage du grand A, petit a […] on peut le pousser en général »):
    // nothing is sent to the server, neoffice_theme keeps it on the device and says so; the small and big A of the
    // Activities screens write it too, so the row re-reads from the source on every change, the other tabs' included.
    const switchSize = useCallback((value: 'compact' | 'normal') => {
        const t = sizeApi()
        if (!t) return
        t.set(value)
        setTextSize(value)
    }, [])
    useEffect(() => {
        const suivre = () => {
            const t = sizeApi()
            if (t) setTextSize(t.now())
        }
        const stored = (e: StorageEvent) => { if (e.key === 'neo_size') suivre() }
        window.addEventListener('neo-size-change', suivre)
        window.addEventListener('storage', stored)
        return () => {
            window.removeEventListener('neo-size-change', suivre)
            window.removeEventListener('storage', stored)
        }
    }, [])

    // ── search (⌘G focuses it; Enter routes to global search)
    const searchRef = useRef<HTMLInputElement>(null)
    //// Neoffice — the search field of an app is the desk's own answering bar (nora.shell_bar), loaded from nora on first use
    //// (20.12.2026, « une seule barre »). Upstream: the field only focused, or opened the app's own palette. An app that wires
    //// `onSearch` keeps its field (Commera hands the bar its own group first; Drive and LMS open the bar through the exported
    //// `openSearchBar`, and fall back on their palette); one that wires nothing gets the bar here. Never the desk (its host binds
    //// its bar), never a visitor or a portal account (nora gives them no bar): they keep what the field did. When the bar does not
    //// open (a refused or failed load), the caller's fallback runs: the field is never left dead.
    const barOpens = env !== 'desk' && !deskless
    const [searchLoading, setSearchLoading] = useState(false)
    const openSearchBar = useCallback((fallback: () => void) => {
        if (!barOpens) return fallback()
        setSearchLoading(true)
        openNoraSearchBar().then((opened) => { if (!opened) fallback() }, fallback).finally(() => setSearchLoading(false))
    }, [barOpens])
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'g') {
                e.preventDefault(); setMobileOpen(false)
                // //// Neoffice: ⌘G opens the app's own / global search overlay when
                // one is wired (spa); in the desk the host binds its awesome bar, so
                // just focus the field there. ////
                if (onSearch) onSearch()
                else openSearchBar(() => searchRef.current?.focus())
            }
        }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
    }, [onSearch, openSearchBar])
    const submitSearch = (q: string) => { if (q.trim()) navigate('/app/search?q=' + encodeURIComponent(q.trim())) }

    //// Neoffice — the search box a page lends (pageNav.ts `search`, NeoMail in the desk, Jérémy 21.10.2026). While its
    //// navigation is drawn, the box is the page's: its placeholder, what is typed handed to the page (createQueryRelay).
    //// The desk's own box is not reused: the desk wires its search overlay on it, by hand and once, at boot (frappe
    //// desk.js setup_cockpit_awesomebar: a mousedown opens the overlay, the field is read-only and a focus opens it too),
    //// and those listeners cannot be taken off. So the page's box is a box of its own, drawn in its place, and the desk's
    //// stays mounted, hidden: when the reader leaves the page it comes back as the same node, its overlay wired as before.
    //// The page is told nothing once its search has left the screen (the reader went to another page): what was typed
    //// and still waiting for the pause is dropped there, and the box shows what the page last heard, which is what it
    //// shows again when the reader comes back. It starts afresh when the page gives its navigation back or another lends one.
    const [pageQuery, setPageQuery] = useState('')
    const [searchPeek, setSearchPeek] = useState(false) // the sidebar unfolded for the box, see below
    const pageSearchRef = useRef<HTMLInputElement | null>(null)
    const drawerPageSearchRef = useRef<HTMLInputElement | null>(null)
    const pageRelay = useRef<QueryRelay | null>(null)
    //// The search on screen when the pause ends - none once the reader has left the page - read from this render.
    const shownSearch = useRef<PageNavSearch | null>(null)
    shownSearch.current = pageSearch
    //// `app` read with care: a navigation lent without one must not take the sidebar down.
    const lender = pageNav ? (pageNav.app?.name || '') + '\n' + (pageNav.route || '') : ''
    useEffect(() => {
        const relay = createQueryRelay((query) => {
            const search = shownSearch.current
            if (!search) return false
            search.onQuery(query)
        })
        pageRelay.current = relay
        setPageQuery('')
        return () => {
            relay.dispose()
            if (pageRelay.current === relay) pageRelay.current = null
        }
    }, [lender])
    const searchShown = Boolean(pageSearch)
    useEffect(() => {
        if (searchShown) return
        const relay = pageRelay.current
        if (relay) {
            relay.dispose()
            setPageQuery(relay.heard())
        }
        setSearchPeek(false)
    }, [searchShown])
    //// Folded, the sidebar unfolds for the box while it is used, without changing the reader's choice (`pinned`, kept on
    //// the device): on a wide screen, and from 768 to 1023 px, where the rail is always folded and the mobile drawer has
    //// no background. Below 768 px: the drawer. It folds back at the Escape that leaves the box, when the page's search
    //// leaves the screen, when the focus leaves the window (into the page's frame), and:
    //// - at a click outside the sidebar, once that click has reached what it was meant for. The sidebar is a flex sibling
    ////   of the page and folds in 0.25 s: folded at the press (pointerdown), it slid the page's button from under the
    ////   pointer before the release, and that first click was lost (measured at 1280 px: 180 px in 120 ms).
    //// - when the focus leaves the sidebar from the keyboard or a script (Tab, a focus given to the page). A press moves
    ////   the focus first: during one, the click decides.
    useEffect(() => {
        if (!searchPeek) return
        const inside = (node: EventTarget | null) => Boolean((node as Element | null)?.closest?.('.nc-side.responsive'))
        let pressing = false
        let fold: ReturnType<typeof setTimeout> | null = null
        const onDown = () => { pressing = true }
        const onUp = () => { setTimeout(() => { pressing = false }, 0) }
        const onClick = (e: MouseEvent) => {
            pressing = false
            if (!inside(e.target)) fold = setTimeout(() => setSearchPeek(false), 0)
        }
        const onFocusOut = (e: FocusEvent) => {
            if (!pressing && inside(e.target) && !inside(e.relatedTarget)) setSearchPeek(false)
        }
        const onBlur = () => setSearchPeek(false)
        document.addEventListener('pointerdown', onDown, true)
        document.addEventListener('pointerup', onUp, true)
        document.addEventListener('pointercancel', onUp, true)
        document.addEventListener('click', onClick, true)
        document.addEventListener('focusout', onFocusOut, true)
        window.addEventListener('blur', onBlur)
        return () => {
            if (fold !== null) clearTimeout(fold)
            document.removeEventListener('pointerdown', onDown, true)
            document.removeEventListener('pointerup', onUp, true)
            document.removeEventListener('pointercancel', onUp, true)
            document.removeEventListener('click', onClick, true)
            document.removeEventListener('focusout', onFocusOut, true)
            window.removeEventListener('blur', onBlur)
        }
    }, [searchPeek])
    const focusPageSearch = () => {
        hideTip()
        const shown = pageSearchRef.current
        if (shown && shown.getClientRects().length) { shown.focus(); return }
        const phone = typeof matchMedia !== 'undefined' && matchMedia('(max-width: 767.98px)').matches
        if (phone) {
            setMobileOpen(true)
            drawerPageSearchRef.current?.focus({ preventScroll: true })
            return
        }
        setSearchPeek(true)
        setTimeout(() => pageSearchRef.current?.focus(), 0)
    }
    //// ⌘G goes to the page's box and the desk's overlay stays shut. The desk opens it from a listener on `document`
    //// (desk.js); this one sits on the root element, the last stop before it, and takes the keys the desk takes (⌘ or
    //// Ctrl with G): everything under the root (a field, an editor) still gets the key as before, and only the listeners
    //// of the document and the window (the desk's, the cockpit's own) do not. Without a lent search, nothing is touched.
    const pageSearchOn = useRef<(() => void) | null>(null)
    pageSearchOn.current = pageSearch ? focusPageSearch : null
    useEffect(() => {
        const root = document.documentElement
        const onKey = (e: KeyboardEvent) => {
            const focus = pageSearchOn.current
            if (!focus || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'g') return
            e.preventDefault(); e.stopPropagation()
            focus()
        }
        root.addEventListener('keydown', onKey)
        return () => root.removeEventListener('keydown', onKey)
    }, [])
    const pagePlaceholder = pageSearch?.placeholder || tr('Search…')

    // proper logout: GET /api/method/logout returns raw JSON (no redirect).
    // Use Frappe's own logout on the desk (clears session + redirects); on SPA
    // surfaces POST the logout then send the user to /login.
    const logout = () => {
        const w = window as unknown as { frappe?: { app?: { logout?: () => void } } }
        if (w.frappe?.app?.logout) { w.frappe.app.logout(); return }
        fetch('/api/method/logout', { method: 'POST', headers: { 'X-Frappe-CSRF-Token': csrfToken() } })
            .finally(() => { window.location.href = '/login' })
    }

    // ── user info
    const myEmail = boot?.user?.email || boot?.user?.name || ''
    const myInfo: UserInfoEntry = (boot?.user_info && boot.user_info[myEmail]) || {}
    const userName = myInfo.fullname || boot?.user?.full_name || boot?.user?.email || tr('User')
    const userImage = myInfo.image || boot?.user?.user_image || ''
    const userAbbr = myInfo.abbr || computeAbbr(userName)
    const isMac = typeof navigator !== 'undefined' && /Mac/.test(navigator.platform)
    const appLogoUrl = currentAppData?.app_logo_url
    //// Neoffice — the chrome shows the NEOFFICE mark, never the site's own logo.
    //// It used to prefer Website Settings → app_logo (surfaced as boot.site_logo),
    //// so the same product wore two different brands depending on the surface: the
    //// helpdesk sidebar carried the client's wordmark while the desk carried ours —
    //// and this component's OWN mobile bar already showed ours, so it disagreed
    //// with itself. The sidebar is the product's chrome; the client's brand belongs
    //// on what the client sees (portal, printed documents, e-mails), not on the
    //// tool. Decision by Jérémy, 2026-09-10.
    //// boot.site_logo is left in place — it is read by nothing here now, and
    //// removing it from the payload would be a separate change to neoffice_theme.
    // undefined => every icon, so nothing changes for desk or existing surfaces.
    // A portal customer gets none: help is the product's documentation, and
    // messages, notifications, notes and NORA are the desk's (#909).
    const showUtil = (k: 'help' | 'mail' | 'bell' | 'notes' | 'nora') =>
        !isPortal && (!utilities || utilities.includes(k))

    // ── the sidebar body (shared between fixed desktop + mobile drawer).
    // Plain render FUNCTION on purpose (not a nested component): a component
    // defined inline gets a new identity on every render, so React would
    // remount the whole subtree (detaching the desk's Awesome Bar binding and
    // dropping input focus) on each clock tick / route change.
    const sidebarBody = (forceExpanded = false) => {
        //// Neoffice — or unfolded for a page's search box while it is used (searchPeek, 21.10.2026)
        const exp = forceExpanded || searchPeek || (narrow ? false : expanded)
        //// Neoffice — « Interface » at the foot of the sidebar (17.11, option A2): drawn on the desk while the sidebar is unfolded;
        //// the colour mode and the width leave the account menu while it is there (folded, the menu keeps them).
        const sizeOn = env === 'desk' && Boolean(sizeApi())
        const ifaceInFoot = !deskless && exp
        //// Neoffice — the account's menu keeps its settings only where the foot does not hold them (19.11): folded, or without the
        //// theme's modes (its « Interface » row)
        const prefsInMenu = !ifaceInFoot || (!deskless && !hasModes)
        //// Neoffice — NORA's glyph: in the row of icons, or on the logo's line in Simple mode (05.10). It is her orb in
        //// every app (06.10, src/noraOrb.ts); the spark only stands in when the site has no nora app to serve the image.
        const noraButton = showUtil('nora') ? (
            <button className="nc-iconbtn nc-nora" {...(!exp ? tipProps(tr('Ask NORA')) : {})} title={exp ? tr('Ask NORA') : undefined} onClick={triggerNora}>
                <NoraOrbIcon fallback={<Sparkles size={17} strokeWidth={1.7} />} />
            </button>
        ) : null
        //// Neoffice — the applications' dock at the foot of the unfolded menu (Jérémy, 19.11, canvas « Barre Neoffice plus légère »,
        //// B5: « 4 icônes visibles par défaut et les autres dans trois petits points, mais pouvoir les épingler aussi », then
        //// « messagerie aussi »). It takes the place of the rail of 21.10, eleven icons in a column on the menu's left (« ça fait
        //// beaucoup d'icônes »): one row above the mode, the applications the reader pinned (src/navLink.ts, dockTiles: five to who
        //// never chose), « Neoffice » first when the page on screen is not the desk (the way back, maintenance#1622), the
        //// application on screen lit at the end when it is not pinned. Each is a link to its page (a plain click opens it, a
        //// right-click offers a new tab), named in its tip; grey at rest, it takes its colour under the pointer (cockpit.css).
        //// « ⋯ » opens every application by its name, each with its pin (six at most, kept on the account), then the tools - the
        //// rail's former « ⋯ », « Customize the menu » with them (Jérémy, 21.10: « on va plutôt aller chercher dans les trois petits
        //// points en bas »). The menu opens above the dock, as wide as the menu, and scrolls on a short screen.
        const appDock = () => {
            const home = deskOnScreen(env, lentCard)
            const pinnedNames = dock.pinned.map(t => t.name)
            const rows = pinRows(dock, menuOpened)
            const full = pinnedNames.length >= DOCK_MAX
            const others = dock.others.length
            const moreLabel = others === 1 ? tr('1 more application, and the tools')
                : others > 1 ? tr('{0} more applications, and the tools', [others]) : tr('The applications and the tools')
            const openTile = (t: RailTile, here: boolean) => () => {
                hideTip(); setAppMenuOpen(false); setMobileOpen(false)
                if (!here && t.route) window.location.href = t.route
            }
            const dockButton = (t: RailTile) => {
                const here = lentCard?.name === t.name
                const title = tr(t.title)
                return (
                    <a key={t.name} className={cn('nc-appdock-btn', here && 'active')} aria-current={here ? 'page' : undefined}
                        aria-label={title} {...tipProps(title, t.description, true)}
                        {...(t.route ? linkTo(t.route, openTile(t, here)) : { onClick: openTile(t, here) })}>
                        {t.logo ? <img src={t.logo} alt="" /> : <LayoutGrid size={18} strokeWidth={1.6} />}
                    </a>
                )
            }
            const appRow = (t: RailTile, isPinned: boolean) => {
                const here = lentCard?.name === t.name
                const title = tr(t.title)
                const refused = !isPinned && full
                const pinLabel = isPinned ? tr('Unpin {0} from the dock', [title])
                    : refused ? tr('The dock is full: six applications at most') : tr('Pin {0} in the dock', [title])
                return (
                    <div key={t.name} className="nc-arow">
                        <a className={cn('item', here && 'active')} aria-current={here ? 'page' : undefined}
                            {...(t.description ? tipProps(title, t.description) : {})}
                            {...(t.route ? linkTo(t.route, openTile(t, here)) : { onClick: openTile(t, here) })}>
                            {t.logo ? <img src={t.logo} alt="" /> : <LayoutGrid size={16} />}
                            <span>{title}</span>
                        </a>
                        {/* aria-disabled, not disabled: a disabled button gets no pointer, and its tip says why it refuses */}
                        {canPin && (
                            <button type="button" className={cn('nc-pin', isPinned && 'on')} aria-pressed={isPinned} aria-disabled={refused || undefined}
                                aria-label={pinLabel} {...tipProps(pinLabel)}
                                //// Neoffice — the second click of a double click does nothing: a pin is one click (maintenance#3145)
                                onClick={(e) => { if (e.detail > 1) return; const next = nextPins(pinnedNames, t.name); if (next) { hideTip(); saveDockPins(next) } }}>
                                <Pin size={15} strokeWidth={1.8} />
                            </button>
                        )}
                    </div>
                )
            }
            return (
                <div className="nc-appdock-wrap">
                    <nav className="nc-appdock" aria-label={tr('Apps')}>
                        {!home && !homeOfItsOwn && ( //// Neoffice — no house for an account with no desk (22.12)
                            <a className="nc-appdock-btn" aria-label="Neoffice" {...tipProps('Neoffice', tr('Home'), true)}
                                {...linkTo(homeHref, () => { hideTip(); setMobileOpen(false); goHome() })}>
                                <ThemeIcon name="house" size={20} fallback={<Home size={19} strokeWidth={1.6} />} />
                            </a>
                        )}
                        {dock.pinned.map(dockButton)}
                        {dock.extra && <span className="nc-appdock-sep" aria-hidden="true" />}
                        {dock.extra && dockButton(dock.extra)}
                        <button type="button" className={cn('nc-appdock-btn nc-appdock-more', appMenuOpen && 'active')}
                            aria-haspopup="dialog" aria-expanded={appMenuOpen} aria-label={moreLabel}
                            {...tipProps(tr('Apps'), moreLabel, true)}
                            onClick={(e) => { hideTip(); switchRef.current = e.currentTarget; setUserMenuOpen(false); setDisplayOpen(false); setAppMenuOpen(o => !o) }}>
                            <MoreHorizontal size={18} strokeWidth={1.7} />
                        </button>
                    </nav>
                    {/* //// Neoffice — the menu after « ⋯ » in the page: Tab from the button goes into it (maintenance#3145, it went
                        to the foot); it still shows above the dock (cockpit.css). */}
                    {appMenuOpen && (
                        //// Neoffice — `Apps`, not `Applications`: the bare msgid is LMS's (« Candidatures », job applications) and its
                        //// translation won on the desk (seen on osiris, 19.11); the cockpit's own word is `Apps` (« Applications »).
                        <div className="nc-menu nc-apps-menu" role="dialog" aria-label={tr('Apps')}>
                            <div className="nc-pop-head">
                                <span className="t">{tr('Apps')}</span>
                                {canPin && <span className="s">{tr('Pin the ones you want at hand, six at most. Your choice follows your account.')}</span>}
                            </div>
                            {!homeOfItsOwn && ( //// Neoffice — as the dock's house (22.12)
                                <a className={cn('item', home && 'active')} aria-current={home ? 'page' : undefined}
                                    {...linkTo(homeHref, () => { hideTip(); setAppMenuOpen(false); setMobileOpen(false); goHome() })}>
                                    <ThemeIcon name="house" fallback={<Home size={16} />} />
                                    <span>Neoffice</span>
                                </a>
                            )}
                            {rows.pinned.length > 0 && <div className="nc-custom-label">{tr('In the dock · {0} of {1}', [dock.pinned.length, DOCK_MAX])}</div>}
                            {rows.pinned.map(t => appRow(t, pinnedNames.includes(t.name)))}
                            {rows.others.length > 0 && <div className="nc-custom-label">{tr('Other applications')}</div>}
                            {rows.others.map(t => appRow(t, pinnedNames.includes(t.name)))}
                            {dockError && <div className="nc-apps-error" role="alert">{dockError}</div>}
                            <div className="sep" />
                            <div className="nc-custom-label">{tr('Tools')}</div>
                            {env === 'desk' && <button className="item" onClick={() => { setAppMenuOpen(false); openMobileApp() }}><ThemeIcon name="smartphone" fallback={<Smartphone size={16} />} /><span>{tr('Mobile App')}</span></button>}
                            {env === 'desk' && canManageDevices && <button className="item" onClick={() => { setAppMenuOpen(false); openBornes() }}><ThemeIcon name="monitor" fallback={<MonitorSmartphone size={16} />} /><span>{tr('Bornes')}</span></button>}
                            {showWebsite && <a className="item" href="/" target="_blank" rel="noopener" onClick={() => setAppMenuOpen(false)}><ThemeIcon name="globe" fallback={<Globe size={16} />} /><span>{tr('View Website')}</span></a>}
                            {canConfigureCompany && <button className="item" onClick={() => { setAppMenuOpen(false); openCompanyConfig() }}><ThemeIcon name="gear" fallback={<Settings size={16} />} /><span>{tr('Company Configuration')}</span></button>}
                            {canCustomize && <button className="item" onClick={() => { setAppMenuOpen(false); if (!customizing) openCustomize() }}><SlidersHorizontal size={16} /><span>{tr('Customize the menu')}</span></button>}
                        </div>
                    )}
                </div>
            )
        }
        //// Neoffice — beside the rail, a module that lends its tabs (moduleMode) is left by its name and a chevron: back to
        //// the spaces, what the card's « All » did.
        const panelHead = () => moduleMode ? (
            <button className="nc-panel-head" {...tipProps(tr('All'))}
                onClick={() => { hideTip(); setSpacesShown(true); setCurrentApp(ALL_APP) }}>
                <ChevronLeft size={15} strokeWidth={1.8} />
                <span>{moduleApp?.app_title || spaceNav!.label}</span>
            </button>
        ) : null
        return (
            <>
                {/* one line: logo left, borderless action glyphs right (mock).
                    Collapsed rail: column — mark on top, icons below, secondary
                    ones folded behind "…". Keeps the .nc-top class — the
                    theme's SoftphoneWidget targets `.nc-side .nc-top` to mount
                    (CSS-only folding, the softphone node lives outside React). */}
                <div className={cn('nc-top nc-actions', !exp && !moreOpen && 'nc-actions-folded', simpleChrome && 'nc-simple-chrome')}>
                    {exp ? (
                        <div className="nc-brandrow">
                            <span className="nc-logo-slot">
                                <LogoLink onClick={goHome} href={homeHref} mark={false} height={20} />
                                {/* //// Neoffice — « neoffice⁺ »: a discreet plus up against the wordmark opens Neoffice in a new tab
                                    (Jérémy, 21.10: « comme si c'était un peu genre NeoOffice Plus ») */}
                                {!isGuest && !homeOfItsOwn && (
                                    <a className="nc-newtab" href={homeHref} target="_blank" rel="noopener"
                                        aria-label={tr('Open Neoffice in a new tab')} {...tipProps(tr('Open Neoffice in a new tab'))}
                                        onClick={hideTip}>
                                        <Plus size={11} strokeWidth={2.4} />
                                    </a>
                                )}
                            </span>
                            {!simpleChrome && <DateWidget tr={tr} locale={dateLocale} eventCount={todayCount}
                                onClick={() => setOpenPanel(p => p === 'events' ? null : 'events')} />}
                            {/* //// Neoffice — Simple mode keeps NORA's glyph, on the logo's line where the clock was
                                (Jérémy, 05.10: « je garderais quand même l'icône de Nora »); the rest of the row stays out. */}
                            {simpleChrome && noraButton}
                        </div>
                    ) : (
                        <span className="nc-logo-slot">
                            {/* //// Neoffice — the collapsed rail shows the O2 icon (Jérémy, 01.11): the wordmark was squeezed to 51 px wide here. */}
                            <LogoLink onClick={goHome} href={homeHref} mark height={32} />
                        </span>
                    )}
                    {!simpleChrome && showUtil('help') && (help || spaPanels) && (
                        <button className="nc-iconbtn nc-help" {...(!exp ? tipProps(tr('Help & Training')) : {})} title={exp ? tr('Help & Training') : undefined}
                            onClick={help || (() => setOpenPanel(p => p === 'help' ? null : 'help'))}>
                            <LifeBuoy size={17} strokeWidth={1.7} /><span className="nc-count" />
                        </button>
                    )}
                    {!simpleChrome && showUtil('mail') && <button className="nc-iconbtn nc-synk" {...(!exp ? tipProps(tr('Messages')) : {})} title={exp ? tr('Messages') : undefined}
                        //// Neoffice — an SMS answered and not read lights the envelope until somebody reads it (cockpit.css `data-sms`)
                        data-sms={sms.unread || undefined}
                        onClick={() => setOpenPanel(p => p === 'mailmenu' || p === 'mail' || p === 'synk' ? null : 'mailmenu')}>
                        <Mail size={17} strokeWidth={1.7} />
                        <span className="nc-count">{spaPanels && !onSynk && spaSynkCount > 0 ? spaSynkCount : undefined}</span>
                        {sms.unread > 0 && <span className="pip nc-sms-pip" role="img" aria-label={sms.unread === 1 ? tr('1 reply to read') : tr('{0} replies to read', [sms.unread])} />}
                    </button>}
                    {/* the theme's SoftphoneWidget mounts its trigger here (desk only) */}
                    {!simpleChrome && <span className="nc-phone-slot" style={{ display: 'contents' }} />}
                    {!simpleChrome && showUtil('bell') && <button className={cn('nc-iconbtn nc-bell', spaPanels && !onBell && spaNotifCount > 0 && 'has-unseen')}
                        {...(!exp ? tipProps(tr('Notifications')) : {})} title={exp ? tr('Notifications') : undefined}
                        onClick={onBell ? triggerBell : (spaPanels ? () => setOpenPanel(p => p === 'bell' ? null : 'bell') : triggerBell)}>
                        <Bell size={17} strokeWidth={1.7} /><span className="pip nc-bell-pip" />
                    </button>}
                    {!simpleChrome && showUtil('notes') && <button className="nc-iconbtn nc-notes" {...(!exp ? tipProps(tr('Notes')) : {})} title={exp ? tr('Notes') : undefined} onClick={() => navigate('/app/notes')}>
                        <NotebookPen size={17} strokeWidth={1.7} />
                    </button>}
                    {/* //// Neoffice — in Simple mode's folded rail NORA stays under the logo (on its line when unfolded). */}
                    {(!simpleChrome || !exp) && noraButton}
                    {/* collapsed-rail only: fold/unfold the secondary icons */}
                    {!forceExpanded && !simpleChrome && (
                        <button className="nc-iconbtn nc-more" {...(!exp ? tipProps(moreOpen ? tr('Less') : tr('More')) : {})}
                            onClick={() => setMoreOpen(o => !o)}>
                            <MoreHorizontal size={17} strokeWidth={1.7} />
                            <span className={cn('pip nc-more-pip', hiddenAlert && 'show')} />
                        </button>
                    )}
                </div>

                {/* module switcher (= app switcher) — hidden in the simplified
                    interface: a single flat workspace list, no module to pick.
                    //// Neoffice — not in Simple mode with its spaces either since the approved board (04.10): its
                    applications come back with the switch to advanced mode, at the foot of the sidebar. */}
                {/* //// Neoffice — not in the rail's menu either (variant C, 21.10): the rail lists the applications and its « ⋯ »
                    the tools; folded, the card stays. */}
                {!isSimple && !deskless && !(railOn && exp) && (
                <div style={{ position: 'relative' }}>
                    <button className={cn('nc-switch', (moduleMode || lentCard) && 'nc-module')} {...(!exp ? tipProps(lentCard ? lentCard.title : moduleMode ? (moduleApp?.app_title || spaceNav!.label) : appsMenu ? tr('Apps') : allMode ? tr('All') : (currentAppData?.app_title || tr('Switch module'))) : {})} title={exp ? (appsMenu ? tr('Apps') : tr('Switch module')) : undefined} onClick={(e) => { switchRef.current = e.currentTarget; setAppMenuOpen(o => !o) }}
                        //// Neoffice — what a screen reader needs to announce the menu (maintenance#1622)
                        aria-haspopup="true" aria-expanded={appMenuOpen}>
                        <span className="sq">
                            {lentCard ? (lentCard.logo ? <img className={lentCard.mono ? undefined : 'raw'} src={lentCard.logo} alt="" />
                                : lent ? <Mail size={19} strokeWidth={1.6} /> : <LayoutGrid size={19} strokeWidth={1.6} />)
                                : moduleMode ? (moduleApp?.app_logo_url ? <img src={moduleApp.app_logo_url} alt="" /> : <Briefcase size={19} strokeWidth={1.6} />)
                                : allMode || appsMenu ? <LayoutGrid size={17} strokeWidth={1.6} />
                                : appLogoUrl ? <img src={appLogoUrl} alt="" /> : <Briefcase size={17} strokeWidth={1.6} />}
                        </span>
                        {exp && <span className="meta nc-hide-collapsed">
                            <span className="n">{lentCard ? lentCard.title : moduleMode ? (moduleApp?.app_title || spaceNav!.label) : appsMenu ? tr('Apps') : allMode ? tr('All') : (currentAppData?.app_title || 'ERPNext')}</span>
                            <span className="s">{lentCard || moduleMode ? tr('Active module') : appsMenu ? tr('Tools') : allMode ? tr('All Modules') : tr('Active module')}</span>
                        </span>}
                        {exp && <span className="ch nc-hide-collapsed"><ChevronsUpDown size={15} /></span>}
                    </button>
                    {appMenuOpen && (
                        <div className="nc-menu" style={{ top: '100%', left: 0, right: 0, marginTop: 0 }}>
                            {/* //// Two levels: the sidebar already lists every space, so the
                                menu no longer repeats them. It holds what the sidebar does not:
                                the other applications (LMS, Helpdesk, Drive…), each with its
                                name, then the tools (Jérémy, 27.09). */}
                            {/* //// Neoffice — the way back to the desk, first of the list. The list of two levels named the standalone
                                applications and nothing else, so from Drive no row of the menu led home: one had to know that the logo
                                does (Jérémy, 16.10: « quand on est dans le Drive, on ne sait pas comment revenir dans Neoffice »;
                                maintenance#1622). It wears the icon of « My space », the desk's own home, and it is the marked one
                                where the desk is the page on screen (deskOnScreen: « no module card » alone would mark it in Mint too).
                                Not a tile of the theme's: the cockpit owns the logo and its destination, so it draws the way back
                                whatever theme the instance runs. Not for an account with no desk (ownHome, 22.12). */}
                            {appsMenu && !homeOfItsOwn && (
                                <>
                                    {/* //// Neoffice — links, for a new tab (21.10) */}
                                    <a className={cn('item', deskOnScreen(env, lentCard) && 'active')} aria-current={deskOnScreen(env, lentCard) ? 'true' : undefined}
                                        {...tipProps('Neoffice', tr('Home'))}
                                        {...linkTo(homeHref, () => { setAppMenuOpen(false); setMobileOpen(false); goHome() })}>
                                        <ThemeIcon name="house" fallback={<Home size={16} />} />
                                        <span style={{ flex: 1 }}>Neoffice</span>
                                    </a>
                                    {appTiles.length > 0 && <div className="sep" />}
                                </>
                            )}
                            {appsMenu && appTiles.map(t => {
                                //// The module on screen is marked, and a click on it does not reload the page.
                                const here = lentCard?.name === t.name
                                return (
                                    <a key={t.name} className={cn('item', here && 'active')} aria-current={here ? 'true' : undefined}
                                        {...(t.description ? tipProps(tr(t.title), t.description) : {})}
                                        {...linkTo(t.route!, () => { setAppMenuOpen(false); if (!here) window.location.href = t.route! })}>
                                        {t.logo ? <img src={t.logo} alt="" /> : <LayoutGrid size={16} />}
                                        <span style={{ flex: 1 }}>{tr(t.title)}</span>
                                    </a>
                                )
                            })}
                            {!appsMenu && <>
                            <button className={cn('item', allMode && !moduleMode && 'active')}
                                onClick={() => { if (moduleMode) setSpacesShown(true); setCurrentApp(ALL_APP); setAppMenuOpen(false) }}>
                                <LayoutGrid size={16} />
                                <span style={{ flex: 1 }}>{tr('All')}</span>
                            </button>
                            <div className="sep" />
                            {apps.map(app => (
                                <button key={app.app_name} className={cn('item', app.app_name === currentApp && 'active')} onClick={() => goApp(app)}>
                                    {app.app_logo_url ? <img src={app.app_logo_url} alt="" /> : <Circle size={14} />}
                                    <span style={{ flex: 1 }}>{app.app_title}</span>
                                </button>
                            ))}
                            </>}
                            {!appsMenu && surfaceTiles.length > 0 && (
                                <>
                                    <div className="sep" />
                                    <div className="nc-app-tiles">
                                        {surfaceTiles.map(t => (
                                            <button key={t.name} className="tile" {...tipProps(t.title, t.description)}
                                                onClick={() => { setAppMenuOpen(false); if (t.route) window.location.href = t.route }}>
                                                {t.logo ? <img src={t.logo} alt="" /> : <LayoutGrid size={18} />}
                                            </button>
                                        ))}
                                    </div>
                                </>
                            )}
                            {/* //// Neoffice — always: the two levels' list now opens with the « Neoffice » row, so the tools below
                                it are set apart even when the theme lists no application (it was `!appsMenu || appTiles.length > 0`) */}
                            <div className="sep" />
                            {env === 'desk' && <button className="item" onClick={() => { setAppMenuOpen(false); openMobileApp() }}><ThemeIcon name="smartphone" fallback={<Smartphone size={16} />} /><span>{tr('Mobile App')}</span></button>}
                            {env === 'desk' && canManageDevices && <button className="item" onClick={() => { setAppMenuOpen(false); openBornes() }}><ThemeIcon name="monitor" fallback={<MonitorSmartphone size={16} />} /><span>{tr('Bornes')}</span></button>}
                            {showWebsite && <button className="item" onClick={() => { setAppMenuOpen(false); window.open('/', '_blank', 'noopener') }}><ThemeIcon name="globe" fallback={<Globe size={16} />} /><span>{tr('View Website')}</span></button>}
                            {canConfigureCompany && <button className="item" onClick={() => { setAppMenuOpen(false); openCompanyConfig() }}><ThemeIcon name="gear" fallback={<Settings size={16} />} /><span>{tr('Company Configuration')}</span></button>}
                        </div>
                    )}
                </div>
                )}

                {/* search (⌘G) — prominent slot (no org switcher in Neoffice).
                    In env="desk" the HOST owns submit (the desk binds its Awesome
                    Bar mega-panel onto this input) — no internal Enter handling. */}
                {/* //// Neoffice — the search box a page lends (pageNav.ts `search`, 21.10.2026): a box of its own, in the
                    place of the desk's, which stays mounted under it, hidden (see pageQuery). Folded, the loupe alone, a
                    button that unfolds the sidebar on its box. */}
                {pageSearch && (
                    <div className="nc-pagesearch" {...(exp ? { role: 'search' } : {
                        role: 'button', tabIndex: 0, 'aria-label': pagePlaceholder, ...tipProps(pagePlaceholder),
                        onFocus: showTip(pagePlaceholder), onBlur: hideTip,
                        onKeyDown: (e: { key: string; preventDefault: () => void }) => {
                            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); focusPageSearch() }
                        },
                    })}
                        onClick={(e) => {
                            const input = e.currentTarget.querySelector('input')
                            if (input) input.focus()
                            else focusPageSearch()
                        }}>
                        <span className="si"><Search size={16} strokeWidth={1.7} /></span>
                        {exp && <input ref={forceExpanded ? drawerPageSearchRef : pageSearchRef} type="text"
                            value={pageQuery} placeholder={pagePlaceholder} aria-label={pagePlaceholder}
                            enterKeyHint="search" autoComplete="off" spellCheck={false}
                            //// A word still being composed (an accent, an input method) is not a query yet: it goes when composed.
                            onChange={(e) => {
                                const query = e.target.value
                                setPageQuery(query)
                                if (!(e.nativeEvent as InputEvent).isComposing) pageRelay.current?.input(query)
                            }}
                            onCompositionEnd={(e) => pageRelay.current?.input(e.currentTarget.value)}
                            onKeyDown={(e) => {
                                if (e.nativeEvent.isComposing) return
                                if (e.key === 'Enter') {
                                    e.preventDefault()
                                    pageRelay.current?.enter(e.currentTarget.value)
                                } else if (e.key === 'Escape') {
                                    //// The first Escape empties the box, the next one leaves it (and a sidebar unfolded for it folds).
                                    if (!e.currentTarget.value) {
                                        e.currentTarget.blur()
                                        setSearchPeek(false)
                                    }
                                    setPageQuery('')
                                    pageRelay.current?.escape()
                                }
                            }} />}
                        {exp && <span className="kbd">{searchKbd || (isMac ? '⌘G' : 'Ctrl G')}</span>}
                    </div>
                )}
                {(!isPortal || onSearch) && (
                <div className="nc-search" {...(onSearch ? { onClick: () => onSearch() } : {})} {...(!exp ? tipProps(tr('Search…')) : {})}
                    //// Neoffice — hidden, not unmounted, while a page's box stands in its place (21.10.2026)
                    style={pageSearch ? { display: 'none' } : undefined}
                    //// Neoffice — the bar's files are fetched when the pointer comes (first press then waits less), where nothing else loads them
                    onMouseEnter={!onSearch && barOpens ? () => { void warmNoraBar() } : undefined}
                    onClick={(e) => {
                        if (env === 'desk') return // the desk opens its centered overlay on mousedown
                        const input = e.currentTarget.querySelector('input') as HTMLInputElement | null
                        if (input && !onSearch && barOpens) return openSearchBar(() => input.focus()) // //// Neoffice — the answering bar first (20.12.2026)
                        if (input) input.focus()
                        else setPinned(true) // collapsed rail: expand so the field appears
                    }}>
                    <span className="si"><Search size={16} strokeWidth={1.7} /></span>
                    {exp && <input ref={forceExpanded ? undefined : searchRef} placeholder={tr('Search…')}
                        readOnly={!!onSearch}
                        style={searchLoading ? { cursor: 'progress' } : onSearch ? { cursor: 'pointer' } : undefined}
                        onClick={onSearch ? () => onSearch() : undefined}
                        onKeyDown={onSearch || env === 'desk' ? undefined : e => { if (e.key === 'Enter') submitSearch((e.target as HTMLInputElement).value) }} />}
                    {exp && <span className="kbd">{searchKbd || (isMac ? '⌘G' : 'Ctrl G')}</span>}
                </div>
                )}

                {/* //// Neoffice — the menu's variant C (21.10): unfolded, the favourites, the navigation and the application's
                    storage card go in the panel beside the applications' rail; otherwise they stay where they were. */}
                {(() => { const navBlock = (<>
                {/* //// Neoffice — the rows above the spaces are entries of the menu like those under them: same width, same height, same edges
                    (Jérémy, 28.12.2026: « Tasks » was narrower than the others, it had the shape of the favourites' button). */}
                {(rowShown(approvals) || tasks.on || favorites.length > 0) && (
                <div className="nc-rows">
                {/* //// Neoffice — « To validate » (neoffice-maintenance#4082): above the favourites, only while something waits
                    for the reader's yes. Folded: the icon and its number; unfolded: the word and its number. It opens the first three
                    lines and « See all » (ApprovalsPanel, SpaPanels.tsx). No row, no listener and no request while the boot has no flag. */}
                {rowShown(approvals) && (
                    <button className={cn('nc-navitem', 'nc-approvals-trigger', openPanel === 'approvals' && 'active')}
                        {...(!exp ? tipProps(tr('To validate')) : {})}
                        title={exp ? tr('To validate') : undefined}
                        aria-label={`${tr('To validate')} (${approvals ? approvals.count : 0})`}
                        aria-expanded={openPanel === 'approvals'}
                        //// the phone's drawer (z-index above the panels) would hide the panel it opens: it is put away as the panel comes
                        //// the row used is kept for the focus Escape gives back, and not the drawer's copy: it is off screen once the drawer is put away
                        onClick={(e) => { approvalsRowRef.current = forceExpanded ? null : e.currentTarget; setOpenPanel(p => p === 'approvals' ? null : 'approvals'); if (forceExpanded) setMobileOpen(false) }}>
                        <span className="ni"><ThemeIcon name="check-circle" size={18} fallback={<FileCheck size={16} strokeWidth={1.7} />} /></span>
                        {exp && <span className="nl">{tr('To validate')}</span>}
                        <span className="fc">{badgeText(approvals ? approvals.count : 0)}</span>
                    </button>
                )}

                {/* //// Neoffice — « Tasks » (taskRow.ts), under it: the drawer of the tasks between colleagues comes beside the page.
                    Always there for an account that has tasks. Its number is all that waits, its colour says whether something is new or
                    urgent, and the words beside it how many; the tip has the whole of it. */}
                {tasks.on && (
                    <button className="nc-navitem nc-tasks-trigger" data-tone={toneOf(tasks.counts)}
                        {...(!exp ? tipProps(tr('Tasks'), taskTip) : {})}
                        title={exp ? `${taskTip} (${isMac ? '⌥K' : 'Alt+K'})` : undefined}
                        aria-label={`${tr('Tasks')}: ${taskTip}`}
                        onClick={() => { tasks.press(); if (forceExpanded) setMobileOpen(false) }}>
                        <span className="ni"><ThemeIcon name="checklist" size={18} fallback={<ListChecks size={16} strokeWidth={1.7} />} /></span>
                        {exp && <span className="nl">{tr('Tasks')}</span>}
                        {exp && taskWords.length > 0 && <span className="nc-row-says">{taskWords.map(one => <span key={one.tone} className={one.tone}>{one.text}</span>)}</span>}
                        {tasks.counts.waiting > 0 && <span className="fc">{badgeText(tasks.counts.waiting)}</span>}
                    </button>
                )}

                {/* favorites — only appears once the user starred something */}
                {favorites.length > 0 && (
                    <button className={cn('nc-navitem', 'nc-fav-trigger', openPanel === 'favorites' && 'active')}
                        {...(!exp ? tipProps(tr('Favorites')) : {})}
                        title={exp ? tr('Favorites') : undefined}
                        onClick={() => setOpenPanel(p => p === 'favorites' ? null : 'favorites')}>
                        <span className="ni"><Star size={16} strokeWidth={1.7} /></span>
                        {exp && <span className="nl">{tr('Favorites')}</span>}
                        {exp && <span className="fc">{favorites.length}</span>}
                    </button>
                )}
                </div>
                )}

                {/* navigation (workspaces, read-only — ADR-007).
                    Standalone surfaces: when their own module is selected the
                    nav renders contextNav (the app's native items). */}
                <MenuList>
                    {/* //// My space: the home page as the reader's own board of widgets
                        (neoffice_theme my_space.py, which puts its route and icon in the boot),
                        first in the sidebar for the desk's users. Not in simplified mode, left
                        as it was for now (Jeremy, 27.09). */}
                    {/* //// Neoffice — named « Home » in Simple mode, as its board draws it (maintenance#1115,
                        lot D): the page of the gestures, the first stop of a plain desk. */}
                    {customizing && exp && customizePanel()}
                    {/* //// Neoffice — in every app, not on the desk only (07.10): /raven and /mint listed the spaces
                        without « My space » above them. The boot carries neo_my_space for a desk user only, and
                        navigate() leaves for /app/home with a full load away from the desk. */}
                    {!(customizing && exp) && (!isSimple || simpleSpaces) && !surfaceNavActive() && !moduleMode && mySpace && (
                        <a className={cn('nc-navitem', 'nc-mine', mySpaceActive && 'active')}
                            title={exp ? homeLabel : undefined} {...(!exp ? tipProps(homeLabel) : {})}
                            {...linkTo(mySpace.route, () => { setMobileOpen(false); navigate(mySpace.route) })}>
                            <span className="ni">
                                {mySpace.icon
                                    ? <img src={mySpace.icon} alt="" style={{ width: 18, height: 18, objectFit: 'contain' }} />
                                    : <Home size={18} strokeWidth={1.6} />}
                            </span>
                            {exp && <span className="nl">{homeLabel}</span>}
                        </a>
                    )}
                    {/* //// Neoffice — Simple mode, inside an application whose own navigation is drawn (Drive, Calendar, Meet, the
                        webmail…): the sidebar holds that navigation alone, the module menu does not exist in this mode, and the home row
                        above is the spaces' list, which is not drawn there. Nothing led back to Neoffice but the logo: this row does
                        (Jérémy, 16.10: « GO A », maintenance#1624). It goes where the logo goes. It is named « Neoffice », as the module
                        menu's row in Advanced mode, and not « Home »: Drive, Meet, Learning and the help desk have a « Home » row of their
                        own in that navigation (seen on osiris), and two of the same name would lead to two places. The tip is cleared on the
                        click: on the desk the row can be gone at once. */}
                    {isSimple && !homeOfItsOwn && surfaceNavActive() && (
                        <>
                            <a className="nc-navitem" title={exp ? tr('Home') : undefined} {...(!exp ? tipProps('Neoffice', tr('Home')) : {})}
                                {...linkTo(homeHref, () => { hideTip(); setMobileOpen(false); goHome() })}>
                                <span className="ni"><ThemeIcon name="house" size={18} fallback={<Home size={18} strokeWidth={1.6} />} /></span>
                                {exp && <span className="nl">Neoffice</span>}
                            </a>
                            {/* set apart from the application's own entries, which follow */}
                            <div className="nc-nav-sep" role="separator" />
                        </>
                    )}
                    {/* //// Neoffice — Simple mode: the spaces with their essential tabs (03.10). */}
                    {isSimple && simpleSpaces && !surfaceNavActive() && simpleSpaces.map(sp => {
                        const active = simpleSpaceActive(sp)
                        const row = (
                            <a key={sp.app} className={cn('nc-navitem', active && 'active')}
                                title={exp ? titleOf(sp.app, sp.label) : undefined} {...(!exp ? tipProps(sp.label, wordsOf(sp.app)) : {})}
                                aria-label={wordsOf(sp.app) ? titleOf(sp.app, sp.label) : undefined}
                                href={sp.route} onClick={(e) => { if (takenByTheMenu(e)) goSimpleSpace(sp) }}>{/* //// Neoffice — its click stops at the menu: navLink.ts says why */}
                                <span className="ni">
                                    {/* //// Neoffice — the space's glow (neo_sidebar_signal, 20.11.2026) */}
                                    {haloOf(sp.app)}
                                    {sp.icon
                                        ? <img src={sp.icon} alt="" style={{ width: 18, height: 18, objectFit: 'contain' }} />
                                        : <Briefcase size={18} strokeWidth={1.6} />}
                                </span>
                                {exp && <span className="nl">{sp.label}</span>}
                                {/* //// Neoffice — the space's number (spaceCounts); folded, a dot on the icon. */}
                                {countOf(sp.app) > 0 && <span className="nc-space-count">{countOf(sp.app)}</span>}
                            </a>
                        )
                        //// Neoffice — its tabs under it (src/menuTabs.ts, 24.11)
                        return exp && hasTabList(sp.app) ? (
                            <div key={sp.app} className="nc-group nc-tabbed">{row}{tabCaret(sp.app, sp.label)}{tabList(sp.app, sp.label)}</div>
                        ) : row
                    })}
                    {/* simplified interface: flat "Simple *" workspaces, no group */}
                    {isSimple && !simpleSpaces && !surfaceNavActive() && simpleWorkspaces.map(ws => {
                        const Icon = getIcon(ws.icon)
                        const active = route.includes('/' + ws.name.toLowerCase().replace(/\s+/g, '-'))
                        return (
                            <button key={ws.name} className={cn('nc-navitem', active && 'active')}
                                title={exp ? ws.label : undefined} {...(!exp ? tipProps(ws.label) : {})}
                                onClick={() => goWorkspace(ws)}>
                                <span className="ni"><Icon size={19} strokeWidth={1.6} /></span>
                                {exp && <span className="nl">{ws.label}</span>}
                            </button>
                        )
                    })}
                    {surfaceNavActive() && navSections && navSections.map((sec, si) => (
                        <div key={si} className="nc-ctx-sec">
                            {/* //// Neoffice — the head of a section: its title, a button when it folds, then its count and its gear */}
                            {sec.label && exp && (
                                <div className="nc-ctx-head">
                                    {sec.onToggle
                                        ? (
                                            <button type="button" className={cn('nc-ctx-label', 'nc-ctx-fold', !sec.collapsed && 'open')}
                                                aria-expanded={!sec.collapsed} onClick={sec.onToggle}>
                                                <span className="nc-caret" aria-hidden="true" />
                                                <span className="nl">{tr(sec.label)}</span>
                                                {sec.count && <span className="nc-ctx-count">{sec.count}</span>}
                                            </button>
                                        )
                                        : (
                                            <div className="nc-ctx-label">
                                                <span className="nl">{tr(sec.label)}</span>
                                                {sec.count && <span className="nc-ctx-count">{sec.count}</span>}
                                            </div>
                                        )}
                                    {sec.onGear && (
                                        <button type="button" className="nc-ctx-headgear" title={sec.gearTitle || tr('Settings')}
                                            aria-label={sec.gearTitle || tr('Settings')} onClick={sec.onGear}>
                                            <Settings size={16} strokeWidth={1.6} />
                                        </button>
                                    )}
                                </div>
                            )}
                            {!(sec.onToggle && sec.collapsed) && sec.items.map((it, ii) => {
                                const Icon = getIcon(it.icon)
                                return (
                                    <button key={ii}
                                        className={cn('nc-navitem', it.active && 'active')}
                                        {...(!exp ? tipProps(it.label) : {})}
                                        title={exp ? it.label : undefined}
                                        // //// Neoffice — a sub-folder under its parent, the page's menu, a mail dropped (pageNav.ts) ////
                                        style={exp && it.depth ? { paddingLeft: 12 + it.depth * 14 } : undefined}
                                        onContextMenu={it.onContextMenu ? (e) => { e.preventDefault(); it.onContextMenu!(e.nativeEvent) } : undefined}
                                        onDragOver={it.onDrop ? (e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; e.currentTarget.classList.add('nc-drop') } : undefined}
                                        onDragLeave={it.onDrop ? (e) => e.currentTarget.classList.remove('nc-drop') : undefined}
                                        onDrop={it.onDrop ? (e) => { e.preventDefault(); e.currentTarget.classList.remove('nc-drop'); it.onDrop!(e.nativeEvent) } : undefined}
                                        onClick={() => { if (it.onClick) it.onClick(); else if (it.route) navigate(it.route) }}>
                                        {/* //// Neoffice: colour swatch for calendars (hollow when hidden), else the lucide icon //// */}
                                        <span className="ni">
                                            {it.color
                                                ? <span style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', border: `2px solid ${it.color}`, backgroundColor: it.dim ? 'transparent' : it.color }} />
                                                : <Icon size={18} strokeWidth={1.6} />}
                                        </span>
                                        {exp && <span className="nl">{it.label}</span>}
                                        {/* //// Neoffice: shared-calendar indicator with tooltip //// */}
                                        {exp && it.shared && (
                                            <span className="nc-ctx-shared" title={it.sharedTitle} style={{ marginLeft: 'auto', display: 'inline-flex', opacity: 0.7 }}>
                                                <Users size={13} strokeWidth={1.6} />
                                            </span>
                                        )}
                                        {/* //// Neoffice: seen, never changed here (a calendar to read) //// */}
                                        {exp && it.readOnly && (
                                            <span className="nc-ctx-shared" title={it.readOnlyTitle} style={{ marginLeft: it.shared ? '6px' : 'auto', display: 'inline-flex', opacity: 0.7 }}>
                                                <Eye size={13} strokeWidth={1.6} />
                                            </span>
                                        )}
                                        {/* //// Neoffice: per-item gear (calendar settings menu) //// */}
                                        {exp && it.onGear && (
                                            <span
                                                role="button"
                                                title={tr('Settings')}
                                                className="nc-ctx-gear"
                                                style={{ marginLeft: it.shared || it.readOnly ? '6px' : 'auto', display: 'inline-flex', opacity: 0.55, cursor: 'pointer' }}
                                                onClick={(e) => { e.stopPropagation(); it.onGear!() }}
                                            >
                                                <Settings size={14} strokeWidth={1.6} />
                                            </span>
                                        )}
                                        {exp && it.badge != null && it.badge !== '' && <span className={cn('nc-ctx-badge', it.badgeTone === 'accent' && 'accent')}>{it.badge}</span>}
                                    </button>
                                )
                            })}
                        </div>
                    ))}
                    {/* //// Neoffice — a module's entries (moduleMode): its tabs, their numbers; folded, the icons and a dot. */}
                    {moduleMode && !(customizing && exp) && !surfaceNavActive() && spaceNav!.items.map(it => {
                        const Icon = getIcon('lucide-' + (it.icon || 'circle'))
                        const count = it.count || 0
                        return (
                            <button key={it.key} className={cn('nc-navitem', it.active && 'active')}
                                title={exp ? it.label : undefined} {...(!exp ? tipProps(it.label) : {})}
                                onClick={() => { setMobileOpen(false); goSpaceTab(it.key) }}>
                                <span className="ni"><Icon size={18} strokeWidth={1.6} /></span>
                                {exp && <span className="nl">{it.label}</span>}
                                {count > 0 && <span className="nc-space-count" aria-label={String(count)}>{exp ? count : null}</span>}
                            </button>
                        )
                    })}
                    {!isSimple && !customizing && !surfaceNavActive() && !moduleMode && allMode && exp && menuGroups.map(({ app, items }, gi) => {
                        // desk: the route lights the group up; the list opens on a click (opensAList)
                        const groupActive = env === 'spa'
                            ? openGroup === app.app_name || app.app_name === surfaceEntry
                            : app.app_name === activeGroupName
                        const listOpen = openGroup === app.app_name
                        return (
                            <Fragment key={app.app_name}>
                            {sepBefore(gi) && <div className="nc-nav-sep" role="separator" />}
                            {firstFolded(gi) && (
                                <button
                                    className={cn('nc-navitem', 'nc-others', othersShown && 'open')}
                                    title={tr('Other spaces')}
                                    aria-expanded={othersShown}
                                    onClick={toggleOthers}
                                >
                                    <span className="ni"><LayoutGrid size={18} strokeWidth={1.6} /></span>
                                    <span className="nl">{tr('Other spaces')}</span>
                                    <span className="nc-caret" aria-hidden="true" />
                                </button>
                            )}
                            {(!folds(app.app_name) || othersShown) && (() => {
                            //// Neoffice — an entry that opens its page is a link to it, for a new tab (21.10); one that unfolds
                            //// its list stays a button. Same page as the click: its own route, else its first workspace.
                            const unfoldsHere = Boolean((env === 'spa' && items.length && unfolds(app.app_name)) || opensAList(items, app.app_name))
                            const href = unfoldsHere ? undefined
                                : app.app_route ? (reachable(app.app_route) ? app.app_route : homeUrl)
                                : items.length ? '/app/' + items[0].name.toLowerCase().replace(/\s+/g, '-') : undefined
                            const RowTag = (href ? 'a' : 'button') as 'button'
                            return (
                            <div className={cn('nc-group', folds(app.app_name) && 'nc-folded', hasTabList(app.app_name) && 'nc-tabbed')}>
                                <RowTag
                                    {...(href ? { href } as object : {})}
                                    className={cn('nc-navitem', groupActive && 'active', listOpen && 'open')}
                                    title={titleOf(app.app_name, app.app_title) /* //// Neoffice — what waits, in words (20.11.2026) */}
                                    aria-label={wordsOf(app.app_name) ? titleOf(app.app_name, app.app_title) : undefined}
                                    aria-expanded={opensAList(items, app.app_name) ? listOpen : undefined}
                                    onClick={(e) => {
                                        if (href) { if (!plainClick(e)) return; e.preventDefault() }
                                        if ((env === 'spa' && items.length && unfolds(app.app_name)) || opensAList(items, app.app_name)) {
                                            const opening = openGroup !== app.app_name
                                            setOpenGroup(g => (g === app.app_name ? '' : app.app_name))
                                            //// Neoffice — the list it opens is brought into view: low in a
                                            //// long menu, it opened below the fold, out of sight (29.09).
                                            const group = (e.currentTarget as HTMLElement).closest('.nc-group') as HTMLElement | null
                                            if (opening && group) setTimeout(() => group.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30)
                                            return
                                        }
                                        //// Its own route, not the first workspace of the reader's list, whose
                                        //// order changes from site to site: Commercial opened on "customer".
                                        app.app_route ? goApp(app) : (items.length ? goWorkspace(items[0]) : goApp(app))
                                    }}
                                >
                                    <span className="ni">
                                        {/* //// Neoffice — the space's glow (neo_sidebar_signal, 20.11.2026) */}
                                        {haloOf(app.app_name)}
                                        {app.app_logo_url ? <img src={app.app_logo_url} alt="" style={{ width: 18, height: 18, objectFit: 'contain' }} /> : <LayoutGrid size={18} strokeWidth={1.6} />}
                                    </span>
                                    <span className="nl">{app.app_title}</span>
                                    {/* //// Neoffice — the space's number (spaceCounts); folded, a dot on the icon. */}
                                    {countOf(app.app_name) > 0 && <span className="nc-space-count">{countOf(app.app_name)}</span>}
                                    {opensAList(items, app.app_name) && <span className="nc-caret" aria-hidden="true" />}
                                </RowTag>
                                {/* //// Neoffice — its tabs under it (src/menuTabs.ts, 24.11) */}
                                {hasTabList(app.app_name) && tabCaret(app.app_name, app.app_title)}
                                {hasTabList(app.app_name) && tabList(app.app_name, app.app_title)}
                                {listOpen && items.length > 0 && unfolds(app.app_name) && (
                                    <div className="nc-sub">
                                        {items.map(ws => {
                                            const wsLabel = stripModulePrefix(ws.label || tr(ws.title || ws.name), app.app_title)
                                            return (
                                                <a key={ws.name} className={cn('nc-subitem', isWsActive(ws) && 'on')} title={wsLabel}
                                                    {...linkTo('/app/' + ws.name.toLowerCase().replace(/\s+/g, '-'), () => goWorkspace(ws))}>
                                                    {wsLabel}
                                                </a>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                            )
                            })()}
                            </Fragment>
                        )
                    })}
                    {!isSimple && !surfaceNavActive() && !moduleMode && allMode && !exp && menuGroups.map(({ app, items }, gi) => (
                        <Fragment key={app.app_name}>
                        {sepBefore(gi) && <div className="nc-nav-sep" role="separator" />}
                        {firstFolded(gi) && (
                            <button
                                className={cn('nc-navitem', 'nc-others', othersShown && 'open')}
                                {...tipProps(tr('Other spaces'))}
                                aria-expanded={othersShown}
                                onClick={toggleOthers}>
                                <span className="ni"><LayoutGrid size={18} strokeWidth={1.6} /></span>
                            </button>
                        )}
                        {(!folds(app.app_name) || othersShown) && (
                        <button
                            className={cn('nc-navitem', app.app_name === (surfaceEntry || activeGroupName) && 'active')}
                            aria-label={/* //// Neoffice — folded, what waits is the tip's second line and the button's label (20.11.2026) */
                                wordsOf(app.app_name) ? titleOf(app.app_name, app.app_title) : undefined}
                            {...(items.length && unfolds(app.app_name) ? {} : tipProps(app.app_title, wordsOf(app.app_name)))}
                            onMouseEnter={items.length && unfolds(app.app_name) ? (e) => {
                                flyKeep()
                                const r = (e.currentTarget as Element).getBoundingClientRect()
                                setFlyout({ app, items, top: r.top })
                            } : undefined}
                            onMouseLeave={items.length && unfolds(app.app_name) ? flyClose : undefined}
                            onClick={(e) => {
                                //// Neoffice — folded menu: a menu of pages shows its list (the flyout)
                                //// instead of opening its first page, as in the unfolded menu.
                                if (opensAList(items, app.app_name)) {
                                    flyKeep()
                                    const r = (e.currentTarget as Element).getBoundingClientRect()
                                    setFlyout({ app, items, top: r.top })
                                    return
                                }
                                setFlyout(null)
                                app.app_route ? goApp(app) : (items.length ? goWorkspace(items[0]) : goApp(app))
                            }}>
                            <span className="ni">
                                {/* //// Neoffice — the space's glow (neo_sidebar_signal, 20.11.2026) */}
                                {haloOf(app.app_name)}
                                {app.app_logo_url ? <img src={app.app_logo_url} alt="" style={{ width: 18, height: 18, objectFit: 'contain' }} /> : <LayoutGrid size={18} strokeWidth={1.6} />}
                            </span>
                            {/* //// Neoffice — folded: the space's number is a dot on its icon (spaceCounts). */}
                            {countOf(app.app_name) > 0 && <span className="nc-space-count" aria-label={String(countOf(app.app_name))} />}
                        </button>
                        )}
                        </Fragment>
                    ))}
                    {!isSimple && !surfaceNavActive() && !allMode && filteredWorkspaces.map(ws => {
                        const Icon = getIcon(ws.icon)
                        const slug = ws.name.toLowerCase().replace(/\s+/g, '-')
                        const active = route.includes('/' + slug)
                        // `label` is the pre-translated FR display name (desk); fall back to tr(title)
                        const wsLabel = stripModulePrefix(ws.label || tr(ws.title || ws.name), currentAppData?.app_title)
                        return (
                            <button key={ws.name} className={cn('nc-navitem', active && 'active')}
                                title={exp ? wsLabel : undefined} {...(!exp ? tipProps(wsLabel) : {})}
                                onClick={() => goWorkspace(ws)}>
                                <span className="ni"><Icon size={19} strokeWidth={1.6} /></span>
                                {exp && <span className="nl">{wsLabel}</span>}
                            </button>
                        )
                    })}
                </MenuList>

                {/* surface meta block (e.g. Drive storage) above the collapse line */}
                {navFooter && exp && (
                    <div className={cn('nc-ctx-footer', navFooter.onClick && 'clickable')}
                        onClick={navFooter.onClick}>
                        <div className="row">
                            <Cloud size={14} strokeWidth={1.7} />
                            <span className="l">{navFooter.label}</span>
                        </div>
                        {navFooter.percent != null && (
                            <div className="bar"><span style={{ width: Math.min(100, navFooter.percent) + '%' }} /></div>
                        )}
                        {navFooter.sub && <div className="s">{navFooter.sub}</div>}
                    </div>
                )}
                </>)
                // « Customize the menu » takes the menu's whole width and lists the applications itself.
                //// Neoffice — the panel takes the menu's whole width since the rail went to the dock (19.11): its rows keep the
                //// panel's look (34 px, cockpit.css `.nc-railpanel`).
                return railOn && exp && !customizing ? (
                    <div className="nc-railbody">
                        <div className="nc-railpanel">{panelHead()}{navBlock}</div>
                    </div>
                ) : navBlock })()}

                {/* //// Neoffice — the row of icons a page lends (pageNav.ts `dock`): NeoMail's views, side by side just above
                    « Interface », outside the navigation that scrolls, so they stay in sight however long its folders run
                    (Jérémy, 21.10.2026: « des icônes, mais l'un à côté de l'autre […] au-dessus de la partie interface, qui
                    reste toujours visible »). The icon alone, its name in the tip and for a screen reader, the one in front lit
                    as the menu lights the entry the reader is on; folded, the same icons stacked, their tips beside them. */}
                {pageDock && (
                    <div className={cn('nc-dock', !exp && 'nc-dock-stacked')} role="group" aria-label={lent?.app?.title}>
                        {/* The view in front is the current one of a set (aria-current), not a switch that stays pressed. No tip
                            in the mobile drawer: a tap would leave it on the screen once the drawer has closed. Keyed by id, so an
                            icon keeps its button (and the focus) when the page reorders the row; a repeated id gets a suffix, so two
                            icons lent with the same id are both drawn. */}
                        {pageDock.map((it, _i, row) => {
                            const Icon = getIcon('lucide-' + it.icon)
                            const badge = it.badge != null && it.badge !== '' ? String(it.badge) : ''
                            const before = row.slice(0, _i).filter((other) => other.id === it.id).length
                            return (
                                <button key={before ? `${it.id}\u0000${before}` : it.id} type="button" className={cn('nc-dock-btn', it.active && 'active')}
                                    aria-current={it.active ? 'true' : undefined} aria-label={badge ? `${it.title} (${badge})` : it.title}
                                    {...(forceExpanded ? {} : { ...tipProps(it.title, undefined, exp), onFocus: showTip(it.title, undefined, exp), onBlur: hideTip })}
                                    onClick={() => { hideTip(); setMobileOpen(false); it.onClick() }}>
                                    <Icon size={18} strokeWidth={1.6} />
                                    {badge && <span className="nc-dock-badge" aria-hidden="true">{badge}</span>}
                                </button>
                            )
                        })}
                    </div>
                )}

                {/* Simple / Advanced, always in sight at the foot of the sidebar (maintenance#1115). It sat
                    in the account menu, two clicks away, where nobody found it; Jérémy, 03.10: « dans le
                    menu sidebar, mais un peu moins grossier ». The account keeps the last choice (User.view_interface). */}
                {/* //// Neoffice — the applications' dock (19.11, B5), above the mode: see appDock */}
                {railOn && exp && !customizing && appDock()}

                {/* //// Neoffice — the foot on one line (Jérémy, 19.11, canvas « Barre Neoffice plus légère », B: « l'interface en
                    bas est trop chargée, les réglages d'interface »). Simple | Advanced stays one click away, what each mode does in
                    the tip of its buttons; the four other settings of the display - the size of the text, the colour mode, the width,
                    the touch screen - go behind one button, « Display », and are named in words in its menu, the touch screen with
                    them (it was alone in the account's menu, « dans les trois petits points, j'ai encore d'autres réglages »). Before:
                    the word « Interface » and two lines of four tracks (17.11, option A2). `data-track` names each track as before:
                    the theme dresses the mode's (Simple in ink, Advanced on the signal) and gives the others one look
                    (simple_spaces.css). The menu opens above the foot, as wide as the menu. Folded: the mode's letter, as before.
                    Desk only (no portal, no guest). */}
                {ifaceInFoot ? (
                    <div className="nc-mode-block nc-iface nc-iface-one">
                        <div className="nc-iface-row">
                            {hasModes && (
                                <div className="nc-mode nc-iface-mode" data-track="mode" role="group" aria-label={tr('Interface')}>
                                    {/* //// Neoffice — the mode on its way shows here only, the menu waits for the reload (05.10) */}
                                    <button className={cn(shownSimple && 'on', modeOnItsWay && 'busy')} aria-pressed={shownSimple} aria-busy={Boolean(modeOnItsWay)}
                                        {...tipProps(tr('Simple'), modeHelp, true)}
                                        onClick={() => { hideTip(); if (!modeOnItsWay && !isSimple) switchMode('Simple') }}>{tr('Simple')}</button>
                                    <button className={cn(!shownSimple && 'on', modeOnItsWay && 'busy')} aria-pressed={!shownSimple} aria-busy={Boolean(modeOnItsWay)}
                                        {...tipProps(tr('Advanced'), modeHelp, true)}
                                        onClick={() => { hideTip(); if (!modeOnItsWay && isSimple) switchMode('Advanced') }}>{tr('Advanced')}</button>
                                </div>
                            )}
                            <button type="button" className={cn('nc-display-btn', displayOpen && 'on', !hasModes && 'nc-display-wide')}
                                aria-haspopup="dialog" aria-expanded={displayOpen} aria-label={tr('Display', undefined, 'Sidebar settings')}
                                {...tipProps(tr('Display', undefined, 'Sidebar settings'), tabsApi ? tr('The size of the text, the theme, the width, the touch screen and the tabs.') : tr('The size of the text, the theme, the width and the touch screen.'), true)}
                                onClick={() => { hideTip(); setUserMenuOpen(false); setAppMenuOpen(false); setDisplayOpen(o => !o) }}>
                                <SlidersHorizontal size={16} strokeWidth={1.7} />
                                {!hasModes && <span>{tr('Display', undefined, 'Sidebar settings')}</span>}
                            </button>
                        </div>
                        {/* //// Neoffice — the menu after « Display » in the page, so Tab goes into it (maintenance#3145) */}
                        {displayOpen && (
                            <div className="nc-menu nc-display-menu" role="dialog" aria-label={tr('Display', undefined, 'Sidebar settings')}>
                                <div className="nc-pop-head">
                                    <span className="t">{tr('Display', undefined, 'Sidebar settings')}</span>
                                    <span className="s">{tabsApi ? tr('The text, the theme, the width of the forms, the touch screen and the tabs, in one place.') : tr('The text, the theme, the width of the forms and the touch screen, in one place.')}</span>
                                </div>
                                {sizeOn && (
                                    <div className="nc-drow">
                                        <span className="lbl">{tr('Text', undefined, 'Sidebar settings')}</span>
                                        <div className="nc-mode" data-track="size" role="group" aria-label={tr('Text size')}>
                                            <button className={cn(textSize === 'normal' && 'on')} aria-pressed={textSize === 'normal'}
                                                {...tipProps(tr('Readable', undefined, 'Text size'), tr('Larger text and rows, easy to read.'), true)}
                                                onClick={() => { hideTip(); switchSize('normal') }}>{tr('Readable', undefined, 'Text size')}</button>
                                            <button className={cn(textSize === 'compact' && 'on')} aria-pressed={textSize === 'compact'}
                                                {...tipProps(tr('Compact', undefined, 'Text size'), tr('Smaller text, more rows on the screen.'), true)}
                                                onClick={() => { hideTip(); switchSize('compact') }}>{tr('Compact', undefined, 'Text size')}</button>
                                        </div>
                                    </div>
                                )}
                                <div className="nc-drow">
                                    <span className="lbl">{tr('Theme', undefined, 'Sidebar settings')}</span>
                                    <div className="nc-mode" data-track="color" role="group" aria-label={tr('Color mode')}>
                                        {([
                                            ['system', tr('System'), tr('Light or dark, as your computer is set.')],
                                            ['light', tr('Light'), undefined],
                                            ['dark', tr('Dark'), undefined],
                                        ] as const).map(([value, label, sub]) => (
                                            <button key={value} className={cn(colorMode === value && 'on')} aria-pressed={colorMode === value}
                                                {...(sub ? tipProps(label, sub, true) : {})} onClick={() => { hideTip(); applyColorMode(value) }}>{label}</button>
                                        ))}
                                    </div>
                                </div>
                                <div className="nc-drow">
                                    <span className="lbl">{tr('Width')}</span>
                                    <div className="nc-mode" data-track="width" role="group" aria-label={tr('Width')}>
                                        {([
                                            ['Standard', tr('Standard'), tr('Forms and lists keep a comfortable reading width.')],
                                            ['Large', tr('Large'), tr('Forms and lists take more of the screen.')],
                                            ['Full Width', tr('Full', undefined, 'Width'), tr('Forms and lists take the whole width of the screen.')],
                                        ] as const).map(([value, label, sub]) => (
                                            <button key={value} className={cn(formWidth === value && 'on')} aria-pressed={formWidth === value}
                                                {...tipProps(label, sub, true)} onClick={() => { hideTip(); switchFormWidth(value) }}>{label}</button>
                                        ))}
                                    </div>
                                </div>
                                {env === 'desk' && touchApi() && (
                                    <div className="nc-drow">
                                        <span className="lbl">{tr('Touch', undefined, 'Sidebar settings')}</span>
                                        <div className="nc-mode" data-track="touch" role="group" aria-label={tr('Touch mode')}>
                                            {([
                                                ['auto', tr('Auto', undefined, 'Touch mode'), tr('Follows the screen and your role.')],
                                                ['on', tr('Yes', undefined, 'Touch mode'), undefined],
                                                ['off', tr('No', undefined, 'Touch mode'), undefined],
                                            ] as const).map(([value, label, sub]) => (
                                                <button key={value} className={cn(touchMode === value && 'on')} aria-pressed={touchMode === value}
                                                    {...(sub ? tipProps(label, sub, true) : {})} onClick={() => { hideTip(); switchTouch(value) }}>{label}</button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {/* //// Neoffice — where the tabs of a space are (src/menuTabs.ts, Jérémy 24.11) */}
                                {tabsApi && (
                                    <div className="nc-drow">
                                        <span className="lbl">{tr('Tabs', undefined, 'Sidebar settings')}</span>
                                        <div className="nc-mode" data-track="tabs" role="group" aria-label={tr('Place of the tabs')}>
                                            {tabsChoices.map(([value, label, sub]) => (
                                                <button key={value} className={cn(tabsPlace === value && 'on')} aria-pressed={tabsPlace === value}
                                                    {...tipProps(label, sub, true)} onClick={() => { hideTip(); tabsApi.set(value); setTabsPlace(value) }}>{label}</button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ) : (!deskless && hasModes && !exp && (
                    <button className="nc-mode-pip" {...tipProps(isSimple ? tr('Simple mode') : tr('Advanced mode'), modeHelp)}
                        aria-label={isSimple ? tr('Switch to advanced mode') : tr('Switch to simple mode')}
                        onClick={() => { if (!modeOnItsWay) switchMode(isSimple ? 'Advanced' : 'Simple') /* //// Neoffice — one switch at a time (05.10) */ }}>
                        {(shownSimple ? tr('Simple') : tr('Advanced')).charAt(0).toUpperCase()}
                    </button>
                ))}

                {/* collapse control — discreet line above the user block; beside it, unfolded, « Customize the menu »
                    (//// Neoffice, 06.10: no action folded, the customizing is the unfolded menu's) */}
                {/* //// Neoffice — beside the rail (variant C, 21.10) the line leaves: « Collapse » sits on the account's line,
                    « Customize the menu » in the account's menu */}
                {(!forceExpanded || (exp && canCustomize)) && !(railOn && exp) && (
                    <div className="nc-collapse-row">
                        {/* //// Neoffice — expanding replaces the hover props; clear the rail tip and keep its exit handler. */}
                        {!forceExpanded && (
                            <button className="nc-collapse" {...(!exp ? tipProps(tr('Expand')) : {})}
                                onMouseLeave={hideTip}
                                title={exp ? undefined : tr('Expand')} onClick={() => { hideTip(); if (customizing) closeCustomize(); setPinned(!pinned) }}>
                                {pinned ? <PanelLeftClose size={16} strokeWidth={1.7} /> : <PanelLeftOpen size={16} strokeWidth={1.7} />}
                                {/* //// Neoffice — unfolded for a page's search box only (searchPeek), it is still folded: « Expand » */}
                                {exp && <span className="nc-hide-collapsed">{pinned ? tr('Collapse menu') : tr('Expand')}</span>}
                            </button>
                        )}
                        {exp && canCustomize && (
                            <button className={cn('nc-customize', customizing && 'on')} aria-pressed={customizing}
                                aria-label={tr('Customize the menu')} {...tipProps(tr('Customize the menu'))}
                                onClick={() => (customizing ? closeCustomize() : openCustomize())}>
                                <SlidersHorizontal size={16} strokeWidth={1.7} />
                            </button>
                        )}
                    </div>
                )}

                {/* footer: user + kebab menu (quick settings) */}
                <div className={cn('nc-foot', railOn && exp && 'nc-foot-line')} style={{ position: 'relative' }}>
                    {userMenuOpen && (
                        <div className="nc-menu" style={{ bottom: '100%', left: 0, right: 0, marginBottom: 6 }}>
                            {!isGuest && (
                            <div className="uhead">
                                <div className="n">{userName}</div>
                                <div className="e">{boot?.user?.email || ''}</div>
                            </div>
                            )}
                            {/* Quick settings: each a caption over a segmented track as wide as the menu.
                                A caption beside its buttons left no room for « Désactivé » (it ran past the
                                menu's edge) and set each track at a different place (03.10). */}
                            {/* //// Neoffice — beside the rail (variant C, 21.10) each setting holds one line: its name left, a
                                short track right - the colour modes as three icons named in their tips, the touch mode Yes / No. */}
                            {/* //// Neoffice — none of them while the foot's « Display » holds them (19.11): the account's menu is the
                                account's, « dans les trois petits points, j'ai encore d'autres réglages » */}
                            {prefsInMenu && <div className={cn('nc-prefs', railOn && 'nc-prefs-line')}>
                            {/* //// Neoffice — in « Interface » at the foot of the sidebar while it is unfolded (17.11) */}
                            {!ifaceInFoot && (
                            <div className="nc-pref" role="group" aria-label={tr('Color mode')}>
                                <span className="lbl">{tr('Color mode')}</span>
                                <div className="seg">
                                    <button className={cn(colorMode === 'system' && 'on')} aria-pressed={colorMode === 'system'} onClick={() => applyColorMode('system')}
                                        {...(railOn ? { 'aria-label': tr('System'), title: tr('System') } : {})}>{railOn ? <Monitor size={14} strokeWidth={1.8} /> : <span>{tr('System')}</span>}</button>
                                    <button className={cn(colorMode === 'light' && 'on')} aria-pressed={colorMode === 'light'} onClick={() => applyColorMode('light')}
                                        {...(railOn ? { 'aria-label': tr('Light'), title: tr('Light') } : {})}>{railOn ? <Sun size={14} strokeWidth={1.8} /> : <span>{tr('Light')}</span>}</button>
                                    <button className={cn(colorMode === 'dark' && 'on')} aria-pressed={colorMode === 'dark'} onClick={() => applyColorMode('dark')}
                                        {...(railOn ? { 'aria-label': tr('Dark'), title: tr('Dark') } : {})}>{railOn ? <Moon size={14} strokeWidth={1.8} /> : <span>{tr('Dark')}</span>}</button>
                                </div>
                            </div>
                            )}
                            {!deskless && <>
                            {/* The Interface row moved to the foot of the sidebar (.nc-mode, maintenance#1115);
                                it stays here only where the sidebar does not draw it (no theme, no modes). */}
                            {!hasModes && (
                            <div className="nc-pref" role="group" aria-label={tr('Interface')}>
                                <span className="lbl">{tr('Interface')}</span>
                                <div className="seg">
                                    {/* //// Neoffice — the same switch in the account menu: the mode on its way, one click at a time (05.10) */}
                                    <button className={cn(shownSimple && 'on')} aria-pressed={shownSimple} onClick={() => { if (!modeOnItsWay && !isSimple) switchMode('Simple') }}>{tr('Simple')}</button>
                                    <button className={cn(!shownSimple && 'on')} aria-pressed={!shownSimple} onClick={() => { if (!modeOnItsWay && isSimple) switchMode('Advanced') }}>{tr('Advanced')}</button>
                                </div>
                            </div>
                            )}
                            {/* //// Neoffice — in « Interface » at the foot of the sidebar while it is unfolded (17.11) */}
                            {!ifaceInFoot && (
                            <div className="nc-pref" role="group" aria-label={tr('Width')}>
                                <span className="lbl">{tr('Width')}</span>
                                <div className="seg">
                                    <button className={cn(formWidth === 'Standard' && 'on')} aria-pressed={formWidth === 'Standard'} title={tr('Standard')} onClick={() => switchFormWidth('Standard')}>S</button>
                                    <button className={cn(formWidth === 'Large' && 'on')} aria-pressed={formWidth === 'Large'} title={tr('Large')} onClick={() => switchFormWidth('Large')}>M</button>
                                    <button className={cn(formWidth === 'Full Width' && 'on')} aria-pressed={formWidth === 'Full Width'} title={tr('Full Width')} onClick={() => switchFormWidth('Full Width')}>L</button>
                                </div>
                            </div>
                            )}
                            {/* //// Neoffice — the size of the screens (14.11) moved to the foot of the sidebar, under « Interface »
                                (16.11, .nc-size-block): one place for it. */}
                            {/* Touch (#575). Only on the desk, where neoffice_theme defines
                                neoffice_touch -- same guard as the Mobile App entry above.
                                It is here to UNDO: the detection asks on the first touch and
                                keeps the answer, so this is for whoever said no and changed
                                their mind, or said yes by mistake. Three states, because
                                « Auto » (follow the pointer and the role) is a real answer
                                and not the absence of one. */}
                            {env === 'desk' && touchApi() && !ifaceInFoot && (
                            <div className="nc-pref" role="group" aria-label={tr('Touch mode')}>
                                {/* `Touch mode`, not `Touch`: a generic msgid translated by
                                    whichever app is installed last decides that word for the
                                    WHOLE desk (real incident 21.09 -- `suite` turned every
                                    `Open` into « Ouvrir » on 1 543 records). The three answers
                                    take the « Touch mode » context for the same reason: the bare
                                    « On » was only translated where suite or gym is installed. */}
                                <span className="lbl">{tr('Touch mode')}</span>
                                <div className="seg">
                                    <button className={cn(touchMode === 'auto' && 'on')} aria-pressed={touchMode === 'auto'} onClick={() => switchTouch('auto')}>{tr('Auto', undefined, 'Touch mode')}</button>
                                    <button className={cn(touchMode === 'on' && 'on')} aria-pressed={touchMode === 'on'} onClick={() => switchTouch('on')}>{railOn ? tr('Yes', undefined, 'Touch mode') : tr('On', undefined, 'Touch mode')}</button>
                                    <button className={cn(touchMode === 'off' && 'on')} aria-pressed={touchMode === 'off'} onClick={() => switchTouch('off')}>{railOn ? tr('No', undefined, 'Touch mode') : tr('Off', undefined, 'Touch mode')}</button>
                                </div>
                            </div>
                            )}
                            </>}
                            </div>}
                            {!deskless && <>
                            {prefsInMenu && <div className="sep" />}
                            {/* //// Neoffice — the person's own record: Frappe 16 has no `user-profile` page any more (accountPage, userMenu.ts). */}
                            <button className="item" onClick={() => { setUserMenuOpen(false); setMobileOpen(false); navigate(accountPage(currentUser())) }}><Settings size={16} /><span>{tr('Account settings')}</span></button>
                            {/* //// Neoffice — an app's own page for the person (« My mail »: their mailboxes and their signature), as the
                                boot names it (userMenu.ts); its count, in the signal pill of the counts, says what waits for them. */}
                            {userMenu.filter((it) => it.place === 'apps').map(userMenuItem)}
                            {/* //// Neoffice — Simple mode has no « Messages »: the business messaging is here (messagingRow.ts) */}
                            {simpleChrome && messaging && <button className="item" onClick={() => { setUserMenuOpen(false); setMobileOpen(false); pressMessaging() }}>
                                <MessagesSquare size={16} /><span>{tr('Business messaging')}</span>
                                {messagingUnread > 0 && <span className="nc-um-count" aria-label={tr('{0} waiting', [messagingUnread])}>{messagingUnread}</span>}
                            </button>}
                            {/* //// Neoffice — Simple mode has no « Messages »: the SMS conversations are here (neoffice-maintenance#4282) */}
                            {simpleChrome && sms.on && <button className="item" onClick={() => { setUserMenuOpen(false); setMobileOpen(false); sms.press() }}>
                                <MessageSquareText size={16} /><span>{tr('SMS')}</span>
                                {sms.unread > 0 && <span className="nc-um-count" aria-label={tr('{0} waiting', [sms.unread])}>{sms.unread}</span>}
                            </button>}
                            {/* //// Neoffice — beside the rail (variant C, 21.10): « Documentation » (the lifebuoy's), « Home » (the
                                logo's) and « View Website » (in « ⋯ ») leave, each a second door to what the menu already opens.
                                « Customize the menu » left it too on 19.11: it is in the dock's « ⋯ », once. */}
                            {!railOn &&<button className="item" onClick={() => { setUserMenuOpen(false); if (help) { help() } else { setOpenPanel('help') } }}><BookOpen size={16} /><span>{tr('Documentation')}</span></button>}
                            {/* The menu closes first: it stayed open above the calculator's veil. */}
                            <button className="item" onClick={() => { setUserMenuOpen(false); openCalculator() }}><Calculator size={16} /><span>{tr('Calculator')}</span></button>
                            {!railOn && !homeOfItsOwn && <button className="item" onClick={() => navigate(homeUrl)}><Home size={16} /><span>{tr('Home')}</span></button>}
                            {!railOn && showWebsite && <button className="item" onClick={() => { setUserMenuOpen(false); window.open('/', '_blank', 'noopener') }}><Globe size={16} /><span>{tr('View Website')}</span></button>}
                            {userMenu.filter((it) => it.place === 'client-area').map(userMenuItem)}
                            {/* Back to the client area, in a NEW tab: the ERP stays where the person left it.
                                Same gate as "Company Configuration": whoever administers the company. */}
                            {canConfigureCompany && <button className="item" onClick={() => { setUserMenuOpen(false); window.open(accountLink || accountUrl, '_blank', 'noopener') }}><ExternalLink size={16} /><span>{tr('Client area')}</span></button>}
                            <div className="sep" />
                            <button className="item" onClick={logout}><LogOut size={16} /><span>{tr('Logout')}</span></button>
                            </>}
                            {isPortal && <>
                            <div className="sep" />
                            <button className="item" onClick={() => { window.location.href = '/me' }}><UserIcon size={16} /><span>{tr('My Account')}</span></button>
                            {showWebsite && <button className="item" onClick={() => { setUserMenuOpen(false); window.open('/', '_blank', 'noopener') }}><Globe size={16} /><span>{tr('View Website')}</span></button>}
                            <div className="sep" />
                            <button className="item" onClick={logout}><LogOut size={16} /><span>{tr('Logout')}</span></button>
                            </>}
                            {isGuest && <>
                                <div className="sep" />
                                <button className="item" onClick={() => {
                                    window.location.href = '/login?redirect-to=' + encodeURIComponent(window.location.pathname)
                                }}><LogIn size={16} /><span>{tr('Log in')}</span></button>
                            </>}
                        </div>
                    )}
                    {isGuest ? (
                        <button className="nc-user" title={exp ? tr('Log in') : undefined} {...(!exp ? tipProps(tr('Log in')) : {})}
                            onClick={() => setUserMenuOpen(o => !o)}>
                            <span className="ua" style={{ background: 'transparent' }}><LogIn size={17} strokeWidth={1.7} /></span>
                            {exp && <span className="um nc-hide-collapsed">
                                <span className="n">{tr('Log in')}</span>
                            </span>}
                            {exp && <span className="uk nc-hide-collapsed"><MoreVertical size={16} /></span>}
                        </button>
                    ) : (
                    <button className="nc-user" title={exp ? userName : undefined} {...(!exp ? tipProps(userName) : {})} onClick={() => { setDisplayOpen(false); setAppMenuOpen(false); setUserMenuOpen(o => !o) }} aria-haspopup="true" aria-expanded={userMenuOpen}>
                        <span className="ua" style={{ background: userImage ? 'transparent' : colorFromName(userName) }}>
                            {userImage ? <img src={userImage} alt="" /> : userAbbr}
                        </span>
                        {/* //// Neoffice — Simple mode: an SMS answered and not read, said on the menu that leads to it (#4282) */}
                        {simpleChrome && sms.unread > 0 && <span className="nc-user-pip" role="img" aria-label={sms.unread === 1 ? tr('1 reply to read') : tr('{0} replies to read', [sms.unread])} />}
                        {exp && <span className="um nc-hide-collapsed">
                            <span className="n">{userName}</span>
                            {/* //// Neoffice — the name alone on the foot's line (19.11): the address is in the menu's head */}
                            {!ifaceInFoot && <span className="e">{boot?.user?.email || ''}</span>}
                        </span>}
                        {exp && <span className="uk nc-hide-collapsed"><MoreVertical size={16} /></span>}
                    </button>
                    )}
                    {/* //// Neoffice — beside the rail (variant C, 21.10), « Collapse » on the account's line, an icon */}
                    {railOn && exp && !forceExpanded && (
                        <button className="nc-iconbtn nc-foot-collapse" aria-label={pinned ? tr('Collapse menu') : tr('Expand')}
                            {...tipProps(pinned ? tr('Collapse menu') : tr('Expand'), undefined, true)}
                            onClick={() => { hideTip(); if (customizing) closeCustomize(); setPinned(!pinned) }}>
                            {pinned ? <PanelLeftClose size={16} strokeWidth={1.7} /> : <PanelLeftOpen size={16} strokeWidth={1.7} />}
                        </button>
                    )}
                </div>
            </>
        )
    }

    const effExpanded = searchPeek || (narrow ? false : expanded) //// Neoffice — searchPeek (21.10.2026)
    //// Neoffice — `nc-railed`: the unfolded menu of variant C, the rail beside the panel, a little wider (21.10)
    const sideClass = cn('nc-side', effExpanded ? 'expanded' : 'collapsed', 'responsive', railOn && effExpanded && 'nc-railed')

    const mobileBar = (
        <div className="nc-mobilebar">
            {/* //// Neoffice — the drawer closed, its button glows when a space waits (neo_sidebar_signal; neoffice-tester, 20.11) */}
            <button className={cn('nc-iconbtn', glowOn && Object.values(glows).some(lit) && 'nc-unseen')} aria-label={tr('Open navigation')} onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
            <LogoLink onClick={goHome} href={homeHref} height={18} />
            {/* search is a BUTTON, not an input: tapping never types here, it opens
                the real search (host overlay, or the drawer as a fallback). It
                shrinks with the bar and collapses to just the loupe on narrow
                screens (the placeholder hides). */}
            {/* //// Neoffice — a page's search: its words, and the drawer opens on its box (pageNav.ts, 21.10.2026) */}
            <button className="nc-mobilesearch" aria-label={pageSearch ? pagePlaceholder : tr('Search…')}
                onClick={() => { if (pageSearch) focusPageSearch(); else if (onSearch) onSearch(); else openSearchBar(() => setMobileOpen(true)) /* //// Neoffice — the answering bar first, the drawer when it does not open (20.12.2026) */ }}>
                <Search size={16} strokeWidth={1.7} />
                {/* //// Neoffice — the page's placeholder, as it lends it (21.10.2026) */}
                <span className="ph">{pageSearch ? pagePlaceholder : tr('Search…')}</span>
            </button>
            {!simpleChrome && <button className="nc-iconbtn nc-bell" title={tr('Notifications')} onClick={triggerBell}><Bell size={18} /><span className="pip nc-bell-pip" /></button>}
        </div>
    )
    const desktopAside = (
        <aside className={sideClass} style={{ width: effExpanded ? (railOn ? 'var(--nc-w-railed)' : 'var(--nc-w-expanded)') : 'var(--nc-w-collapsed)' }}>
            {sidebarBody()}
        </aside>
    )
    const drawer = (
        <>
            <div className={cn('nc-overlay', mobileOpen && 'open')} onClick={() => setMobileOpen(false)} />
            <div className={cn('nc-drawer', mobileOpen && 'open')}>
                <aside className={cn('nc-side expanded', railOn && 'nc-railed')}>{sidebarBody(true)}</aside>
            </div>
        </>
    )

    const tooltipNode = tip ? (
        <div key={tip.text + ':' + Math.round(tip.y)} ref={tipRef} className={cn('nc-tooltip', tip.above && 'above' /* //// Neoffice — over its icon, kept in the window (21.10.2026) */)} style={{ left: tip.x, top: tip.y }}>
            <span className="tt">{tip.text}</span>
            {tip.sub && <span className="ts">{tip.sub}</span>}
        </div>
    ) : null

    // companion panels — anchored next to the rail. The mail chooser/panel
    // works on BOTH desk and SPA; bell/synk/help fall back to embedded
    // panels only on SPAs (the desk has richer native modules for those).
    //// Neoffice — 'approvals' is drawn on the desk too, like the favourites' panel: the row « To validate » lives in the desk's menu (approvalRow.ts)
    const showPanels = openPanel && (spaPanels || openPanel === 'mailmenu' || openPanel === 'mail' || openPanel === 'favorites' || openPanel === 'events' || openPanel === 'approvals')
    // anchor panels just right of the rail's REAL edge (theme may widen it)
    const anchorLeft = (() => {
        if (typeof document === 'undefined') return expanded ? 268 : 90
        const aside = document.querySelector('.nc-side')
        return aside ? Math.round(aside.getBoundingClientRect().right) + 10 : (effExpanded ? 268 : 90)
    })()
    // collapsed-rail module flyout (the side dropdown to reach children);
    // keeps itself open while hovered (grace timer pairs with the rail icon)
    const flyoutNode = flyout ? (
        <div className="nc-flyout" ref={flyRef} style={{ left: anchorLeft, top: Math.max(60, flyout.top - 8) }}
            onMouseEnter={flyKeep} onMouseLeave={flyClose}>
            <div className="fh">{flyout.app.app_title}</div>
            {flyout.items.map(ws => {
                //// Neoffice — the heading names the space: its pages drop the prefix,
                //// as in the unfolded menu ("Estimation", not "Construction Estimation").
                const wsLabel = stripModulePrefix(ws.label || tr(ws.title || ws.name), flyout.app.app_title)
                return (
                    <button key={ws.name} className={cn('fi', isWsActive(ws) && 'on')}
                        onClick={() => { setFlyout(null); goWorkspace(ws) }}>
                        {wsLabel}
                    </button>
                )
            })}
        </div>
    ) : null

    const panelsNode = showPanels ? (
        <div className="nc-spa-panel-anchor" style={{ left: anchorLeft }}>
            {openPanel === 'bell' && <NotificationsPanel tr={tr} onClose={() => setOpenPanel(null)} />}
            {openPanel === 'synk' && (
                <SynkPanel tr={tr}
                    userInfo={(boot?.user_info || {}) as Record<string, { fullname?: string }>}
                    onClose={() => setOpenPanel(null)} />
            )}
            {openPanel === 'help' && <HelpPanel tr={tr} wikiUrl={wikiUrl} onClose={() => setOpenPanel(null)} />}
            {openPanel === 'mailmenu' && (
                <MailMenu tr={tr} sms={sms}
                    onSynk={onSynk || lightMessaging ? pressMessaging : null}
                    onMail={() => setOpenPanel('mail')}
                    onConfigure={() => { setOpenPanel(null); navigate('/app/webmail') }}
                    onClose={() => setOpenPanel(null)} />
            )}
            {openPanel === 'favorites' && (
                <FavoritesPanel tr={tr} favorites={favorites}
                    onNavigate={(r) => { setOpenPanel(null); navigate(r) }}
                    onRemove={(f) => {
                        apiPost('neoffice_theme.cockpit_favorites.toggle_favorite', { route: f.route })
                            .then(() => window.dispatchEvent(new CustomEvent('nf-favorites-changed')))
                    }}
                    onClose={() => setOpenPanel(null)} />
            )}
            {openPanel === 'approvals' && rowShown(approvals) && approvals && (
                <ApprovalsPanel tr={tr} queue={approvals} locale={dateLocale}
                    onNavigate={(r) => { setOpenPanel(null); navigate(r) }}
                    onClose={() => setOpenPanel(null)} />
            )}
            {openPanel === 'mail' && (
                <MailPanel tr={tr}
                    onOpenWebmail={(q) => {
                        setOpenPanel(null)
                        // deep-links need a full page load: the webmail SPA only
                        // reads its ?compose/?uid intent on mount (applyUrlIntent)
                        if (q) window.location.href = '/app/webmail' + q
                        else navigate('/app/webmail')
                    }}
                    onClose={() => setOpenPanel(null)} />
            )}
            {openPanel === 'events' && (
                <EventsPanel tr={tr} events={events} reminders={reminders}
                    onNavigate={(r) => { setOpenPanel(null); navigate(r) }}
                    onClose={() => setOpenPanel(null)} />
            )}
        </div>
    ) : null

    // Desk: sidebar-only. display:contents wrapper → the <aside> is an in-flow
    // flex child of the host (body styled as .nc-frame by neoffice_theme); the
    // desk's own main-section plays the floating panel. CSS vars still cascade.
    if (layout === 'sidebar') {
        return (
            <div className={cn('neocockpit', glowOn && 'nc-signals' /* //// Neoffice — the top row's glow (20.11.2026) */, className)} ref={rootRef} style={{ display: 'contents' }}>
                {mobileBar}
                {desktopAside}
                {drawer}
                {tooltipNode}
                {panelsNode}
                {flyoutNode}
            </div>
        )
    }

    // Shell (SPAs): gray frame + sidebar + floating white panel (children).
    return (
        <div className={cn('neocockpit nc-frame', className)} ref={rootRef}>
            {mobileBar}
            {desktopAside}
            {children !== undefined && <main className="nc-panel">{children}</main>}
            {drawer}
            {tooltipNode}
            {panelsNode}
            {flyoutNode}
        </div>
    )
}

export default NeoCockpit
export type NeoCockpitNode = ReactNode
