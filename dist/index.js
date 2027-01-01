"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  FrappeSidebar: () => FrappeSidebar_default,
  NeoCockpit: () => NeoCockpit_default,
  cn: () => cn
});
module.exports = __toCommonJS(src_exports);

// src/NeoCockpit.tsx
var import_react3 = require("react");
var import_lucide_react2 = require("lucide-react");

// src/utils.ts
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");
function cn(...inputs) {
  return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}

// src/NeoLogo.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var INNER = `<g>
<g>
<g>
<path class="st0" d="M144.2,74.5V35.3h-7.1V22.8h7.1v-2.7c0-10.5,7-17.6,17.4-17.6h6.1v12.5h-4.1c-3.4,0-5,1.7-5,5.3v2.5h10.3v12.5h-10.3v39.2H144.2z"/>
<path class="st1" d="M167,3.1v11.1h-3.4c-3.9,0-5.7,2-5.7,6v3.2h10.3v11.1h-10.3v39.2h-13.1V34.6h-7.1V23.5h7.1v-3.4c0-10.2,6.6-16.9,16.8-16.9H167 M168.4,1.8H167h-5.4c-10.8,0-18.1,7.4-18.1,18.3v2h-5.7h-1.3v1.3v11.1v1.3h1.3h5.7v37.9v1.3h1.3h13.1h1.3v-1.3V35.9h8.9h1.3v-1.3V23.5v-1.3h-1.3h-8.9v-1.9c0-3.3,1.3-4.7,4.4-4.7h3.4h1.3v-1.3V3.1V1.8L168.4,1.8z"/>
</g>
<g>
<path class="st0" d="M203.7,74.5V22.8h14.4v51.7H203.7z M176,74.5V35.3H169V22.8h7.1v-2.7c0-10.5,7-17.6,17.4-17.6h6.1v12.5h-4.1c-3.4,0-5,1.7-5,5.3v2.5h10.3v12.5h-10.3v39.2H176z M210.9,20c-4.8,0-8.5-3.7-8.5-8.4c0-4.6,3.8-8.3,8.5-8.3c4.8,0,8.5,3.7,8.5,8.3C219.4,16.3,215.7,20,210.9,20z"/>
<path class="st1" d="M198.9,3.1v11.1h-3.4c-3.9,0-5.7,2-5.7,6v3.2H200v11.1h-10.3v39.2h-13.1V34.6h-7.1V23.5h7.1v-3.4c0-10.2,6.6-16.9,16.8-16.9H198.9 M210.9,3.9c4.6,0,7.8,3.5,7.8,7.7c0,4.4-3.3,7.7-7.8,7.7c-4.5,0-7.8-3.5-7.8-7.7C203,7.4,206.4,3.9,210.9,3.9 M217.5,23.5v50.4h-13.1V23.5H217.5 M200.2,1.8h-1.3h-5.4c-10.8,0-18.1,7.4-18.1,18.3v2h-5.7h-1.3v1.3v11.1v1.3h1.3h5.7v37.9v1.3h1.3h13.1h1.3v-1.3V35.9h8.9h1.3v-1.3V23.5v-1.3H200h-8.9v-1.9c0-3.3,1.3-4.7,4.4-4.7h3.4h1.3v-1.3V3.1V1.8L200.2,1.8z M210.9,2.6c-5.1,0-9.2,4-9.2,9c0,5.1,4,9.1,9.2,9.1c5.2,0,9.2-3.9,9.2-9.1C220.1,6.5,216,2.6,210.9,2.6L210.9,2.6z M218.8,22.1h-1.3h-13.1h-1.3v1.3v50.4v1.3h1.3h13.1h1.3v-1.3V23.5V22.1L218.8,22.1z"/>
</g>
<g>
<path class="st0" d="M249.7,75.8c-14.7,0-26.6-12.2-26.6-27.1c0-15.4,11.7-27,27.3-27.1l0.4,0c9,0,16.7,3.5,21.1,9.7l0.4,0.5l-11.1,9.1l-0.4-0.6c-2.3-3.4-6-5.4-10.1-5.4c-7.5,0-13.1,6-13.1,13.9s5.7,13.9,13.4,13.9c4.2,0,7.4-1.8,10.4-5.7l0.4-0.6l10.5,9.1l-0.4,0.5C266.7,72.4,259.3,75.8,249.7,75.8z"/>
<path class="st1" d="M250.8,22.2c9,0,16.4,3.6,20.6,9.4l-10.1,8.2c-2.3-3.5-6.2-5.7-10.7-5.7c-8.3,0-13.8,6.7-13.8,14.5c0,7.8,5.7,14.5,14,14.5c5,0,8.3-2.5,10.9-6l9.5,8.2c-4.7,6.1-11.7,9.7-21.6,9.7c-14.4,0-26-11.8-26-26.4s11.2-26.3,26.6-26.4C250.5,22.2,250.6,22.2,250.8,22.2 M250.8,20.9l-0.4,0c-15.9,0.1-28,12-28,27.8c0,15.3,12.2,27.8,27.3,27.8c9.8,0,17.4-3.4,22.7-10.2l0.8-1l-1-0.8l-9.5-8.2l-1.1-0.9l-0.9,1.2c-2.8,3.8-5.9,5.5-9.9,5.5c-7.2,0-12.7-5.7-12.7-13.2c0-8.7,6.2-13.2,12.4-13.2c3.9,0,7.4,1.9,9.5,5.1l0.8,1.2l1.1-0.9l10.1-8.2l1-0.8l-0.7-1C267.8,24.5,259.9,20.9,250.8,20.9L250.8,20.9z"/>
</g>
<g>
<path class="st0" d="M301,75.8c-15.2,0-26.7-11.6-26.7-27c0-15.3,11.7-27.2,26.7-27.2c15,0,26.2,11.7,26.2,27.2c0,1.7-0.1,3.2-0.4,4.8l-0.1,0.6h-37.4c1.7,5.5,6,8.7,11.6,8.7c4.9,0,9.3-2.4,11.7-6.5l0.4-0.6l11.3,8.5l-0.3,0.5C319.7,71.5,310.8,75.8,301,75.8z M312.5,42.9c-1.5-4.5-5.6-8.8-11.7-8.8c-5.4,0-9.8,3.4-11.4,8.8H312.5z"/>
<path class="st1" d="M301,22.2c15.1,0,25.6,12,25.6,26.5c0,1.5-0.1,3-0.4,4.6h-37.7c1.5,5.9,5.9,10.1,12.5,10.1c5.6,0,10-2.9,12.3-6.8l10.2,7.7c-4.1,6.3-12.5,10.7-22.5,10.7c-15.6,0-26-11.8-26-26.3C275,34.2,285.9,22.2,301,22.2 M288.5,43.6h24.9c-1.5-5.6-6.2-10.2-12.6-10.2C294.6,33.4,290,37.6,288.5,43.6 M301,20.9c-15.4,0-27.4,12.2-27.4,27.9c0,7.5,2.7,14.5,7.6,19.5c5,5.2,12.1,8.1,19.8,8.1c10,0,19.1-4.4,23.6-11.4l0.7-1.1l-1-0.8l-10.2-7.7l-1.2-0.9h13.2h1.1l0.2-1.1c0.3-1.6,0.4-3.2,0.4-4.9C327.9,32.8,316.4,20.9,301,20.9L301,20.9z M290.4,42.3c1.7-4.7,5.6-7.5,10.5-7.5c5.4,0,9.1,3.5,10.7,7.5H290.4L290.4,42.3z M290.4,54.7h22.6l-0.8,1.3c-2.3,3.8-6.5,6.1-11.1,6.1C296,62.1,292.1,59.4,290.4,54.7L290.4,54.7z"/>
</g>
</g>
<g>
<g>
<path class="st1" d="M38.3,74.5V46.2c0-7.7-3.5-11.8-10.2-11.8c-4.7,0-9.8,3.1-9.8,11.8v28.3H3.9V22.8h14.2v5.5c3-4.4,7.9-6.6,14.7-6.6c11.7,0,19.8,8.8,19.8,21.4v31.5H38.3z"/>
<path class="st0" d="M32.9,22.3c10.8,0,19.2,8,19.2,20.7v30.8H39V46.2c0-8.7-4.4-12.5-10.8-12.5c-5.5,0-10.5,3.8-10.5,12.5v27.6H4.6V23.5h12.9v7.4C20.1,25.2,25.1,22.3,32.9,22.3 M32.9,21c-6.2,0-10.9,1.8-14.1,5.4v-2.8v-1.3h-1.3H4.6H3.3v1.3v50.4v1.3h1.3h13.1H19v-1.3V46.2c0-10.3,7-11.1,9.1-11.1c6.3,0,9.5,3.8,9.5,11.1v27.6v1.3H39h13.1h1.3v-1.3V43C53.4,30,45,21,32.9,21L32.9,21z"/>
</g>
<g>
<path class="st1" d="M72.8,75.8c-15.2,0-26.7-11.6-26.7-27c0-15.3,11.7-27.2,26.7-27.2c15,0,26.2,11.7,26.2,27.2c0,1.7-0.1,3.2-0.4,4.8l-0.1,0.6H61.2c1.7,5.5,6,8.7,11.6,8.7c4.9,0,9.3-2.4,11.7-6.5l0.4-0.6l11.3,8.5l-0.3,0.5C91.4,71.5,82.6,75.8,72.8,75.8z M84.3,42.9c-1.5-4.5-5.6-8.8-11.7-8.8c-5.4,0-9.8,3.4-11.4,8.8H84.3z"/>
<path class="st0" d="M72.8,22.2c15.1,0,25.6,12,25.6,26.5c0,1.5-0.1,3-0.4,4.6H60.3c1.5,5.9,5.9,10.1,12.5,10.1c5.6,0,10-2.9,12.3-6.8l10.2,7.7c-4.1,6.3-12.5,10.7-22.5,10.7c-15.6,0-26.1-11.8-26.1-26.3C46.7,34.2,57.7,22.2,72.8,22.2 M60.3,43.6h24.9C83.7,38,79,33.4,72.6,33.4C66.4,33.4,61.7,37.6,60.3,43.6 M72.8,20.9c-15.4,0-27.4,12.2-27.4,27.9c0,7.5,2.7,14.5,7.6,19.5c5,5.2,12.1,8.1,19.8,8.1c10,0,19.1-4.4,23.6-11.4L97,64l-1-0.8l-10.2-7.7l-1.2-0.9H98h1.1l0.2-1.1c0.3-1.6,0.4-3.2,0.4-4.9C99.7,32.8,88.1,20.9,72.8,20.9L72.8,20.9z M62.1,42.3c1.7-4.7,5.6-7.5,10.5-7.5c5.4,0,9.1,3.5,10.7,7.5H62.1L62.1,42.3z M62.1,54.7h22.6L83.9,56c-2.3,3.8-6.5,6.1-11.1,6.1C67.7,62.1,63.8,59.4,62.1,54.7L62.1,54.7z"/>
</g>
<g>
<path class="st1" d="M118.3,75.8c-15.7,0-27.5-11.6-27.5-27c0-15.2,12.1-27.1,27.5-27.1s27.5,11.9,27.5,27.1C145.8,64.1,134,75.8,118.3,75.8z M118.3,34.9c-7.5,0-13.1,6-13.1,13.9c0,8,5.5,13.8,13.1,13.8c7.6,0,13.1-5.8,13.1-13.8C131.4,40.8,125.7,34.9,118.3,34.9z"/>
<path class="st0" d="M118.3,22.3c15.6,0,26.8,11.9,26.8,26.4c0,14.5-11.2,26.3-26.8,26.3c-15.6,0-26.8-11.8-26.8-26.3C91.5,34.2,102.7,22.3,118.3,22.3 M118.3,63.2c8.3,0,13.8-6.6,13.8-14.4s-5.4-14.5-13.8-14.5c-8.3,0-13.8,6.7-13.8,14.5S110,63.2,118.3,63.2 M118.3,21c-7.8,0-15,2.9-20.2,8.2c-5.1,5.2-8,12.1-8,19.6c0,7.5,2.8,14.4,8,19.6c5.2,5.2,12.4,8.1,20.2,8.1c7.8,0,15-2.9,20.2-8.1c5.1-5.1,8-12.1,8-19.6c0-7.5-2.8-14.4-8-19.6C133.3,23.9,126.1,21,118.3,21L118.3,21z M118.3,61.8c-7.2,0-12.4-5.5-12.4-13.1c0-8.7,6.2-13.2,12.4-13.2c6.2,0,12.4,4.5,12.4,13.2C130.7,56.3,125.5,61.8,118.3,61.8L118.3,61.8z"/>
</g>
</g>
</g>`;
var O_PATH = "M85.53,55c-11.66,0-20.45-8.63-20.45-20.08s8.98-20.16,20.45-20.16,20.45,8.85,20.45,20.16-8.79,20.08-20.45,20.08ZM85.53,24.61c-5.54,0-9.72,4.43-9.72,10.3s4.09,10.23,9.72,10.23,9.73-4.3,9.73-10.23-4.18-10.3-9.73-10.3Z";
var MARK = `<clipPath id="nc-o2-left"><rect x="55.53" y="0" width="30" height="60"/></clipPath>
<clipPath id="nc-o2-right"><rect x="85.53" y="0" width="30" height="60"/></clipPath>
<path class="nc-o2-open" d="${O_PATH}" clip-path="url(#nc-o2-right)"/>
<path class="nc-o2-solid" d="${O_PATH}" clip-path="url(#nc-o2-left)"/>`;
function NeoLogo({ height = 20, mark = false, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "svg",
    {
      className: ["nc-logo", className].filter(Boolean).join(" "),
      viewBox: mark ? "62.48 11.83 46.1 46.1" : "0 0 331.2 78.2",
      role: "img",
      "aria-label": "Neoffice",
      style: { height, width: "auto", display: "block", flexShrink: 0 },
      dangerouslySetInnerHTML: { __html: mark ? MARK : INNER }
    }
  );
}

// src/SpaPanels.tsx
var import_react = require("react");
var import_lucide_react = require("lucide-react");

// src/approvalRow.ts
var APPROVALS_EVENT = "nf-approvals-changed";
var APPROVALS_PAGE = "/app/approvals";
var PANEL_ROWS = 3;
var BADGE_MAX = 99;
var FOCUS_EVENT = "focus";
var VISIBILITY_EVENT = "visibilitychange";
var REREAD_GAP_MS = 2e3;
var QUEUE_METHOD = "neoffice_theme.approvals.queue.get_queue";
function approvalsOn(boot) {
  return Boolean(boot && typeof boot === "object" && boot.neo_approvals);
}
var text = (value) => value == null ? "" : String(value);
function cleanRow(raw) {
  const amount = raw.amount == null || raw.amount === "" ? NaN : Number(raw.amount);
  return {
    source: text(raw.source),
    id: text(raw.id),
    title: text(raw.title),
    amount: Number.isFinite(amount) ? amount : null,
    currency: text(raw.currency),
    by: text(raw.by),
    since: text(raw.since),
    route: text(raw.route)
  };
}
function readQueue(message) {
  if (!message || typeof message !== "object") return null;
  const { awaiting_me, count } = message;
  if (!Array.isArray(awaiting_me)) return null;
  const rows = awaiting_me.filter((r) => Boolean(r) && typeof r === "object").map(cleanRow);
  const said = count == null ? NaN : Number(count);
  return { count: Number.isFinite(said) && said >= 0 ? Math.floor(said) : rows.length, rows };
}
function rowShown(queue) {
  return Boolean(queue && queue.count > 0);
}
function badgeText(count) {
  if (!(count > 0)) return "";
  return count > BADGE_MAX ? `${BADGE_MAX}+` : String(Math.floor(count));
}
function routeOf(raw, spell) {
  const route = raw.trim();
  const spelt = route && spell ? spell(route) : route;
  return /^\/(?!\/)/.test(spelt) ? spelt : APPROVALS_PAGE;
}
function plainMoney(amount, currency, locale) {
  try {
    if (/^[A-Za-z]{3}$/.test(currency)) return new Intl.NumberFormat(locale, { style: "currency", currency: currency.toUpperCase() }).format(amount);
  } catch {
  }
  return `${amount.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`.trim();
}
function amountText(amount, currency, o) {
  if (amount === null || !Number.isFinite(amount) || amount === 0) return "";
  if (o.formatMoney) {
    try {
      const written = o.formatMoney(amount, currency || void 0);
      if (typeof written === "string" && written.trim()) return written;
    } catch {
    }
  }
  return plainMoney(amount, currency, o.locale);
}
function sinceText(stamp, o) {
  if (!stamp.trim()) return "";
  if (o.pretty) {
    try {
      const written = o.pretty(stamp);
      if (typeof written === "string" && written.trim()) return written;
    } catch {
    }
  }
  const at = Date.parse(stamp.trim().replace(" ", "T").replace(/(\.\d{3})\d+/, "$1"));
  if (Number.isNaN(at)) return "";
  const seconds = Math.max(0, ((o.now ?? Date.now()) - at) / 1e3);
  try {
    const said = new Intl.RelativeTimeFormat(o.locale, { numeric: "auto" });
    if (seconds < 45) return said.format(0, "second");
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return said.format(-minutes, "minute");
    const hours = Math.round(seconds / 3600);
    if (hours < 24) return said.format(-hours, "hour");
    const days = Math.round(seconds / 86400);
    if (days < 30) return said.format(-days, "day");
  } catch {
  }
  return new Date(at).toLocaleDateString(o.locale, { day: "numeric", month: "short" });
}
function panelLines(queue, o = {}) {
  if (!queue) return [];
  return queue.rows.slice(0, PANEL_ROWS).map((row) => ({
    id: row.id,
    source: row.source,
    title: row.title || row.id,
    by: row.by,
    since: sinceText(row.since, o),
    amount: amountText(row.amount, row.currency, o),
    route: routeOf(row.route, o.spell)
  }));
}
function metaLine(line, tr2) {
  const who = line.source === "nora_card" ? tr2("Prepared by Nora") : line.by ? tr2("Asked by {0}", [line.by]) : "";
  return [who, line.since].filter(Boolean).join(" \xB7 ");
}
function shouldReread(state, now, gap = REREAD_GAP_MS) {
  if (state.reading) return false;
  if (state.lastAnswerAt === null) return true;
  const elapsed = now - state.lastAnswerAt;
  return elapsed < 0 || elapsed >= gap;
}
var NOTHING = { stop: () => {
}, reread: () => {
} };
function watchApprovals(o) {
  return approvalsOn(o.boot) ? watchRow({ ...o, event: APPROVALS_EVENT, onRead: o.onQueue }) : NOTHING;
}
function watchRow(o) {
  const clock = o.now ?? Date.now;
  let alive = true;
  let reading = false;
  let again = false;
  let lastAnswerAt = null;
  const refusedNow = () => {
    try {
      return Boolean(o.refused?.());
    } catch {
      return false;
    }
  };
  const load2 = (byPage) => {
    if (!alive) return;
    if (reading) {
      if (!byPage) again = true;
      return;
    }
    reading = true;
    let asked;
    try {
      asked = Promise.resolve(o.read());
    } catch {
      asked = Promise.resolve(null);
    }
    asked.catch(() => null).then((said) => {
      reading = false;
      lastAnswerAt = clock();
      if (!alive) return;
      if (said !== null || !byPage || refusedNow()) o.onRead(said);
      if (again) {
        again = false;
        load2(false);
      }
    });
  };
  const changed = () => load2(false);
  const reread = () => {
    if (alive && shouldReread({ reading, lastAnswerAt }, clock())) load2(true);
  };
  const shown = () => {
    if (o.page && o.page.visibilityState === "visible") reread();
  };
  o.target.addEventListener(o.event, changed);
  o.target.addEventListener(FOCUS_EVENT, reread);
  o.page?.addEventListener(VISIBILITY_EVENT, shown);
  load2(false);
  return {
    stop: () => {
      if (!alive) return;
      alive = false;
      o.target.removeEventListener(o.event, changed);
      o.target.removeEventListener(FOCUS_EVENT, reread);
      o.page?.removeEventListener(VISIBILITY_EVENT, shown);
    },
    reread
  };
}
function giveFocusBack(row) {
  if (!row || !row.isConnected) return false;
  row.focus({ preventScroll: true });
  return true;
}

// src/taskRow.ts
var TASKS_EVENT = "neo:tasks-changed";
var COUNTS_METHOD = "neoffice_theme.tasks.api.counts";
var DOOR = /^\/assets\/neoffice_theme\/js\/tasks\/door\.js\?v=[\w.-]+$/;
function tasksDoor(boot) {
  const said = boot && typeof boot === "object" ? boot.neo_tasks : null;
  return typeof said === "string" && DOOR.test(said) ? said : "";
}
var NO_TASKS = { waiting: 0, now: 0, fresh: 0, urgent: 0, late: 0, today: 0, review: 0, asked: 0 };
function readCounts(message) {
  if (!message || typeof message !== "object") return null;
  const said = message;
  const figure = (key) => {
    const n = Number(said[key]);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  };
  if (!Number.isFinite(Number(said.now)) || Number(said.now) < 0 || said.now === null) return null;
  const now = figure("now");
  return {
    waiting: Math.max(figure("waiting"), now),
    now,
    fresh: figure("unseen"),
    urgent: figure("urgent"),
    late: figure("late"),
    today: figure("today"),
    review: figure("review"),
    asked: figure("asked")
  };
}
function toneOf(counts) {
  return counts.urgent ? "urgent" : counts.now || counts.fresh ? "news" : "calm";
}
var many = (tr2, n, one, more) => n === 1 ? tr2(one, void 0, "Tasks") : tr2(more, [n], "Tasks");
function rowWords(counts, tr2) {
  const said = [];
  if (counts.urgent) said.push({ tone: "urgent", text: many(tr2, counts.urgent, "1 urgent", "{0} urgent") });
  if (counts.fresh) said.push({ tone: "news", text: many(tr2, counts.fresh, "1 new", "{0} new") });
  return said;
}
function rowTip(counts, tr2) {
  return [
    counts.waiting ? many(tr2, counts.waiting, "1 waits for you", "{0} wait for you") : tr2("Nothing waits for you."),
    ...rowWords(counts, tr2).map((one) => one.text),
    counts.late ? many(tr2, counts.late, "1 late", "{0} late") : "",
    counts.today ? many(tr2, counts.today, "1 for today", "{0} for today") : "",
    counts.review ? many(tr2, counts.review, "1 to read", "{0} to read") : "",
    counts.asked ? many(tr2, counts.asked, "1 question", "{0} questions") : ""
  ].filter(Boolean).join(" \xB7 ");
}
function loadDoor(w, address, script) {
  let asked = null;
  return async () => {
    if (w.neoTasks) return w.neoTasks;
    if (!address) return null;
    asked = asked || script(address);
    try {
      await asked;
    } catch {
      asked = null;
    }
    return w.neoTasks || null;
  };
}
function pressRow(door) {
  const size = door.screen ? door.screen.size() : "closed";
  if (size === "panel") door.close();
  else door.open({});
}

// src/smsRow.ts
var SMS_EVENT = "neo:sms-unread";
var UNREAD_METHOD = "neoffice_theme.sms_replies.unread";
function smsOn(boot) {
  return Boolean(boot && typeof boot === "object" && boot.neo_sms);
}
function readUnread(message) {
  if (!message || typeof message !== "object") return null;
  const said = Number(message.unread);
  return Number.isFinite(said) && said >= 0 ? Math.floor(said) : null;
}
function openSms(w, homeUrl, go) {
  const open = w.neoffice?.sms?.open_conversations;
  if (typeof open === "function") {
    open();
    return;
  }
  go((/^\/app\/[\w-]+$/.test(homeUrl) ? homeUrl : "/app/home") + "?neo_sms=list");
}
function linkOfNotice(link) {
  return typeof link === "string" && /^\/(?![/\\])/.test(link) ? link : "";
}

// src/messagingRow.ts
var MESSAGING_PAGE = "/raven";
function hasMessaging(boot) {
  const roles = boot?.user?.roles;
  return Array.isArray(roles) && roles.includes("Raven User");
}
function messagingOn({ host, embedded, apps, here }) {
  if (host) return true;
  return embedded && here !== "raven" && apps.some((app) => app.name === "raven");
}
function openMessaging(host, page, go) {
  if (page.querySelector(".raven-chat-docked")) host();
  else go(MESSAGING_PAGE);
}
function sumUnread(message) {
  if (!Array.isArray(message)) return 0;
  return message.reduce((sum, channel) => {
    const said = Number(channel?.unread_count);
    return sum + (Number.isFinite(said) && said > 0 ? said : 0);
  }, 0);
}

// src/navLink.ts
function plainClick(e) {
  return !e.defaultPrevented && (e.button ?? 0) === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}
function takenByTheMenu(e) {
  if (!plainClick(e)) return false;
  e.preventDefault();
  e.stopPropagation();
  return true;
}
function ownHome(boot) {
  const route = boot?.neo_home_route;
  return typeof route === "string" && /^\/(?![/\\])/.test(route) ? route : null;
}
var DOCK_DEFAULT = 5;
var DOCK_MAX = 6;
function dockTiles(tiles, pins, onScreen) {
  const shown = tiles.filter((t) => t.route);
  const byName = new Map(shown.map((t) => [t.name, t]));
  const wanted = Array.isArray(pins) ? pins : shown.slice(0, DOCK_DEFAULT).map((t) => t.name);
  const pinned = [];
  for (const name of wanted) {
    const tile = byName.get(name);
    if (tile && !pinned.includes(tile) && pinned.length < DOCK_MAX) pinned.push(tile);
  }
  const others = shown.filter((t) => !pinned.includes(t));
  let extra = null;
  if (onScreen && !pinned.some((t) => t.name === onScreen.name)) {
    extra = byName.get(onScreen.name) || { name: onScreen.name, title: onScreen.title || onScreen.name, logo: onScreen.logo };
  }
  return { pinned, others, extra };
}
function pinRows(dock, opened) {
  if (!opened) return { pinned: dock.pinned, others: dock.others };
  const all = [...dock.pinned, ...dock.others];
  const byName = new Map(all.map((t) => [t.name, t]));
  const pick = (names) => names.map((n) => byName.get(n)).filter((t) => Boolean(t));
  const known = /* @__PURE__ */ new Set([...opened.pinned, ...opened.others]);
  return { pinned: pick(opened.pinned), others: [...pick(opened.others), ...all.filter((t) => !known.has(t.name))] };
}
function nextPins(pinned, name, max = DOCK_MAX) {
  if (pinned.includes(name)) return pinned.filter((n) => n !== name);
  if (pinned.length >= max) return null;
  return [...pinned, name];
}

// src/pageNav.ts
var pageNavFeatures = Object.freeze(["dock", "search", "sections"]);
var ON_DESK_16 = /^\/desk(\/|$)/;
function deskRouter() {
  if (typeof window === "undefined") return void 0;
  return window.frappe?.router;
}
function deskPath(pathname, router) {
  if (!ON_DESK_16.test(pathname)) return pathname;
  let bare = pathname;
  try {
    const onScreen = router?.path_on_screen?.();
    if (typeof onScreen === "string" && ON_DESK_16.test(onScreen)) bare = onScreen;
  } catch {
  }
  return "/app" + bare.slice("/desk".length);
}
var current = null;
var listeners = /* @__PURE__ */ new Set();
function pathOf(address) {
  let path = (address || "").split(/[?#]/)[0];
  try {
    path = decodeURIComponent(path);
  } catch {
  }
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}
function lendsOn(lendRoute, here) {
  if (!lendRoute) return true;
  const page = pathOf(lendRoute);
  const at = pathOf(here);
  return at === page || at.startsWith(page + "/");
}
function shownPageNav(nav, here, onDesk) {
  return onDesk && nav && lendsOn(nav.route, here) ? nav : null;
}
function dockOf(nav) {
  if (!nav || !Array.isArray(nav.dock)) return null;
  const items = nav.dock.filter((it) => it && typeof it.onClick === "function" && it.id && it.title && typeof it.icon === "string" && it.icon).map((it) => it.icon.startsWith("lucide-") ? { ...it, icon: it.icon.slice(7) } : it);
  return items.length ? items : null;
}
function searchOf(nav) {
  return nav && nav.search && typeof nav.search.onQuery === "function" ? nav.search : null;
}
function createQueryRelay(send, delay = 250) {
  let sent = "";
  let timer = null;
  const stop = () => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  };
  const pass = (query) => {
    let heard = true;
    try {
      heard = send(query) !== false;
    } catch (error) {
      console.error("NeoCockpit: the search of the page failed", error);
    }
    if (heard) sent = query;
  };
  return {
    input(query) {
      stop();
      if (!query) {
        if (sent) pass("");
        return;
      }
      timer = setTimeout(() => {
        timer = null;
        if (query !== sent) pass(query);
      }, delay);
    },
    enter(query) {
      stop();
      if (query || sent) pass(query);
    },
    escape() {
      stop();
      if (sent) pass("");
    },
    dispose: stop,
    heard: () => sent
  };
}
function getPageNav() {
  return current;
}
function subscribePageNav(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// src/assistLoader.ts
var CLIENT = /^\/assets\/neoffice_theme\/js\/assist_client\.js(\?v=[\w.-]+)?$/;
function assistScript(win) {
  const conf = win.frappe?.boot?.neo_assist;
  if (!conf || !conf.enabled || typeof conf.script !== "string") return null;
  return CLIENT.test(conf.script) ? conf.script : null;
}
var CONFIG = "/api/method/neoffice_theme.assist.client_config";
async function askConfig(win) {
  let conf = null;
  try {
    const response = await win.fetch(CONFIG, { credentials: "same-origin", headers: { Accept: "application/json" } });
    const message = response.ok ? (await response.json()).message : null;
    if (message && typeof message === "object") conf = message;
  } catch {
  }
  win.frappe = win.frappe || {};
  win.frappe.boot = win.frappe.boot || {};
  win.frappe.boot.neo_assist = conf;
}
function loadAssist(win = window) {
  if (win.neo_assist) return Promise.resolve(win.neo_assist);
  if (win.neoAssistLoading) return win.neoAssistLoading;
  const user = win.frappe?.boot?.user;
  const desk = !user || user.name !== "Guest" && !user.portal;
  if (win.frappe?.boot?.neo_assist === void 0 && win.fetch && desk) {
    win.neoAssistLoading = askConfig(win).then(() => {
      win.neoAssistLoading = void 0;
      return loadScript(win);
    });
    return win.neoAssistLoading;
  }
  return loadScript(win);
}
function loadScript(win) {
  const src = assistScript(win);
  if (!src) return Promise.resolve(null);
  win.neoAssistLoading = new Promise((resolve) => {
    const script = win.document.createElement("script");
    script.src = src;
    script.onload = () => resolve(win.neo_assist || null);
    script.onerror = () => {
      win.neoAssistLoading = void 0;
      resolve(null);
    };
    win.document.head.appendChild(script);
  });
  return win.neoAssistLoading;
}

// src/refusedPolls.ts
function isRefusal(status) {
  return status === 401 || status === 403;
}
function pollKey(method, params) {
  return params?.doctype ? `${method}|${params.doctype}` : method;
}
var RefusedPolls = class {
  constructor() {
    this.refused = /* @__PURE__ */ new Set();
  }
  allows(key) {
    return !this.refused.has(key);
  }
  refuse(key) {
    this.refused.add(key);
  }
};
var refusedPolls = new RefusedPolls();
async function guardedGet(ledger, method, params, doFetch) {
  const key = pollKey(method, params);
  if (!ledger.allows(key)) return null;
  try {
    const qs = params ? "?" + new URLSearchParams(params).toString() : "";
    const r = await doFetch(`/api/method/${method}${qs}`);
    if (isRefusal(r.status)) ledger.refuse(key);
    if (!r.ok) return null;
    return (await r.json() || {}).message ?? null;
  } catch {
    return null;
  }
}

// src/SpaPanels.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var POLL_MS = 6e4;
var messagingIcon = () => window.frappe?.boot?.neoffice_app_icons?.raven || "/assets/neoffice_theme/icons/streamline/chat-bubble-text.svg";
async function api(method, params) {
  return guardedGet(
    refusedPolls,
    method,
    params,
    (url) => fetch(url, {
      headers: { "X-Frappe-Site-Name": window.location.hostname },
      credentials: "include"
    })
  );
}
async function apiPost(method, args) {
  try {
    const w = window;
    const r = await fetch(`/api/method/${method}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Frappe-Site-Name": window.location.hostname,
        "X-Frappe-CSRF-Token": w.csrf_token || w.frappe?.csrf_token || ""
      },
      credentials: "include",
      body: JSON.stringify(args || {})
    });
    if (!r.ok) return null;
    return (await r.json() || {}).message ?? null;
  } catch {
    return null;
  }
}
var fmtTime = (ts) => {
  if (!ts) return "";
  const d = new Date(ts.replace(" ", "T"));
  if (isNaN(d.getTime())) return "";
  const today = /* @__PURE__ */ new Date();
  return d.toDateString() === today.toDateString() ? d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : d.toLocaleDateString([], { day: "numeric", month: "short" });
};
function useUnreadNotifications(enabled) {
  const [count, setCount] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    if (!enabled) return;
    const load2 = async () => {
      const res = await api(
        "frappe.desk.doctype.notification_log.notification_log.get_notification_logs",
        { limit: "20" }
      );
      setCount((res?.notification_logs || []).filter((l) => !l.read).length);
    };
    load2();
    const id = setInterval(load2, POLL_MS);
    return () => clearInterval(id);
  }, [enabled]);
  return count;
}
function NotificationsPanel({ tr: tr2, onClose }) {
  const [logs, setLogs] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    api(
      "frappe.desk.doctype.notification_log.notification_log.get_notification_logs",
      { limit: "20" }
    ).then((res) => setLogs(res?.notification_logs || []));
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "nc-spa-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "t", children: tr2("Notifications") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "open", href: "/app/notification-log", title: tr2("Open notifications"), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ExternalLink, { size: 14 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "x", onClick: onClose, children: "\xD7" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "body", children: [
      logs === null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "empty", children: "\u2026" }),
      logs !== null && !logs.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "empty", children: tr2("No notifications") }),
      (logs || []).map((l) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "a",
        {
          className: cn("row", !l.read && "unread"),
          href: linkOfNotice(l.link) || (l.document_type && l.document_name ? `/app/${l.document_type.toLowerCase().replace(/ /g, "-")}/${encodeURIComponent(l.document_name)}` : "/app/notification-log"),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dot" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "main", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", dangerouslySetInnerHTML: { __html: l.subject || "" } }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "m", children: fmtTime(l.creation) })
            ] })
          ]
        },
        l.name
      ))
    ] })
  ] });
}
function useUnreadSynk(enabled) {
  const [count, setCount] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    if (!enabled) return;
    const load2 = async () => {
      const res = await api(
        "raven.api.raven_message.get_unread_count_for_channels"
      );
      setCount((res || []).reduce((a, c) => a + (c.unread_count || 0), 0));
    };
    load2();
    const id = setInterval(load2, POLL_MS);
    return () => clearInterval(id);
  }, [enabled]);
  return count;
}
function useMessagingUnread(open) {
  const [unread, setUnread] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    if (!open) return;
    let shown = true;
    api("raven.api.raven_message.get_unread_count_for_channels").then((res) => {
      if (shown) setUnread(sumUnread(res));
    });
    return () => {
      shown = false;
    };
  }, [open]);
  return unread;
}
function SynkPanel({ tr: tr2, userInfo, onClose }) {
  const [channels, setChannels] = (0, import_react.useState)(null);
  const [dms, setDms] = (0, import_react.useState)([]);
  const [unread, setUnread] = (0, import_react.useState)({});
  (0, import_react.useEffect)(() => {
    api(
      "raven.api.raven_channel.get_all_channels",
      { hide_archived: "1" }
    ).then((res) => {
      setChannels(res?.channels || []);
      setDms(res?.dm_channels || []);
    });
    api(
      "raven.api.raven_message.get_unread_count_for_channels"
    ).then((res) => {
      const map = {};
      for (const c of res || []) map[c.name] = c.unread_count;
      setUnread(map);
    });
  }, []);
  const last = (c) => {
    const d = c.last_message_details;
    if (!d) return "";
    try {
      const o = typeof d === "string" ? JSON.parse(d) : d;
      return String(o.content || "").replace(/<[^>]+>/g, "").slice(0, 60);
    } catch {
      return "";
    }
  };
  const row = (c, label, avatar) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "row", href: `/raven/channel/${encodeURIComponent(c.name)}`, children: [
    avatar,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: label }),
      last(c) && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "m", children: last(c) })
    ] }),
    unread[c.name] ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "badge", children: unread[c.name] }) : null
  ] }, c.name);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "nc-spa-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "t nc-app-t", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: messagingIcon(), alt: "" }),
        tr2("Business messaging")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "open", href: "/raven", title: tr2("Open the business messaging"), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ExternalLink, { size: 14 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "x", onClick: onClose, children: "\xD7" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "body", children: [
      channels === null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "empty", children: "\u2026" }),
      channels !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        channels.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "sect", children: tr2("Channels") }),
        channels.map((c) => row(
          c,
          c.channel_name || c.name,
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "av sq", children: "#" })
        )),
        dms.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "sect", children: tr2("Direct messages") }),
        dms.map((c) => {
          const peer = c.peer_user_id || "";
          const pretty = peer.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase());
          const name = userInfo[peer]?.fullname || pretty || c.channel_name || "";
          return row(
            c,
            name,
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "av", children: (name[0] || "?").toUpperCase() })
          );
        }),
        !channels.length && !dms.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "empty", children: tr2("No conversations") })
      ] })
    ] })
  ] });
}
function MailMenu({ tr: tr2, sms, onSynk, onMail, onConfigure, onClose }) {
  const [mailState, setMailState] = (0, import_react.useState)("loading");
  const [synkCount, setSynkCount] = (0, import_react.useState)(0);
  const [mailCount, setMailCount] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    if (onSynk) {
      api(
        "raven.api.raven_message.get_unread_count_for_channels"
      ).then((res) => setSynkCount((res || []).reduce((a, c) => a + (c.unread_count || 0), 0)));
    }
    api("frappe_webmail.webmail_api.get_accounts").then((accounts) => {
      if (accounts === null) {
        setMailState("absent");
        return;
      }
      if (!accounts.length) {
        setMailState("none");
        return;
      }
      setMailState("ready");
      api("frappe_webmail.webmail_api.get_emails", {
        account_name: accounts[0].name,
        folder: "INBOX",
        limit: "20"
      }).then((res) => setMailCount((res?.emails || []).filter((e) => !e.seen).length));
    });
  }, [onSynk]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "nc-spa-panel nc-mini", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "t", children: tr2("Messages") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "x", onClick: onClose, children: "\xD7" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "body", children: [
      onSynk && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "row", onClick: onSynk, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "av sq nc-app-av", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: messagingIcon(), alt: "" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "main", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: tr2("Business messaging") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "m", children: tr2("Team messaging") })
        ] }),
        synkCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "badge", children: synkCount })
      ] }),
      mailState === "ready" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "row", onClick: onMail, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "av", children: "@" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "main", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: tr2("Email") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "m", children: tr2("Inbox") })
        ] }),
        mailCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "badge", children: mailCount })
      ] }),
      sms.on && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "row", onClick: () => {
        onClose();
        sms.press();
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "av", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.MessageSquareText, { size: 17, strokeWidth: 1.7 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "main", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: tr2("SMS") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "m", children: sms.unread === 0 ? tr2("Send, read and answer") : sms.unread === 1 ? tr2("1 reply to read") : tr2("{0} replies to read", [sms.unread]) })
        ] }),
        sms.unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "badge", children: sms.unread })
      ] }),
      mailState === "none" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "row", onClick: onConfigure, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "av", children: "@" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "main", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: tr2("Email") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "m", children: tr2("Set up an email address") })
        ] })
      ] })
    ] })
  ] });
}
function MailPanel({ tr: tr2, onOpenWebmail, onClose }) {
  const [state, setState] = (0, import_react.useState)("loading");
  const [emails, setEmails] = (0, import_react.useState)([]);
  const [account, setAccount] = (0, import_react.useState)("");
  (0, import_react.useEffect)(() => {
    api("frappe_webmail.webmail_api.get_accounts").then((accounts) => {
      if (!accounts || !accounts.length) {
        setState("none");
        return;
      }
      setAccount(accounts[0].name);
      api("frappe_webmail.webmail_api.get_emails", {
        account_name: accounts[0].name,
        folder: "INBOX",
        limit: "10"
      }).then((res) => {
        setEmails(res?.emails || []);
        setState("ready");
      });
    });
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "nc-spa-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "t", children: tr2("Email") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "x", onClick: onClose, children: "\xD7" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "body", children: [
      state === "loading" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "empty", children: "\u2026" }),
      state === "none" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { margin: "6px 0 14px" }, children: tr2("No email account configured yet.") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "cta", onClick: () => onOpenWebmail(), children: tr2("Set up an email address") })
      ] }),
      state === "ready" && !emails.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "empty", children: tr2("Inbox is empty") }),
      state === "ready" && emails.map((e) => {
        const who = e.from_name || e.from_email || "?";
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            className: cn("row", !e.seen && "unread"),
            onClick: () => onOpenWebmail(`?account=${encodeURIComponent(account)}&folder=INBOX&uid=${e.uid}`),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dot" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "av", children: (who[0] || "?").toUpperCase() }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "main", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: e.subject || tr2("(no subject)") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "m", children: [
                  who,
                  " \xB7 ",
                  fmtTime(e.date || void 0)
                ] })
              ] })
            ]
          },
          e.uid
        );
      })
    ] }),
    state !== "loading" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "foot mail-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "wiki accent", onClick: () => onOpenWebmail("?compose=1"), style: { cursor: "pointer" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.SquarePen, { size: 14 }),
        " ",
        tr2("New email")
      ] }),
      state === "ready" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "wiki", onClick: () => onOpenWebmail(), style: { cursor: "pointer" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ExternalLink, { size: 14 }),
        " ",
        tr2("Open the webmail")
      ] })
    ] })
  ] });
}
function startOfToday() {
  const d = /* @__PURE__ */ new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} 00:00:00`;
}
function isToday(ts) {
  if (!ts) return false;
  const d = new Date(ts.replace(" ", "T"));
  return !isNaN(d.getTime()) && d.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
}
function useDayEvents() {
  const [events, setEvents] = (0, import_react.useState)([]);
  const load2 = (0, import_react.useCallback)(() => {
    api("frappe.client.get_list", {
      doctype: "Event",
      filters: JSON.stringify([["starts_on", ">=", startOfToday()]]),
      fields: JSON.stringify(["name", "subject", "starts_on", "ends_on", "all_day", "color"]),
      order_by: "starts_on asc",
      limit_page_length: "20"
    }).then((rows) => setEvents(Array.isArray(rows) ? rows : []));
  }, []);
  (0, import_react.useEffect)(() => {
    load2();
    const id = setInterval(load2, POLL_MS);
    return () => clearInterval(id);
  }, [load2]);
  const todayCount = events.filter((e) => isToday(e.starts_on)).length;
  return { events, todayCount };
}
function useDayReminders() {
  const [reminders, setReminders] = (0, import_react.useState)([]);
  const load2 = (0, import_react.useCallback)(() => {
    api("frappe.client.get_list", {
      doctype: "Reminder",
      filters: JSON.stringify([["remind_at", ">=", startOfToday()], ["notified", "=", 0]]),
      fields: JSON.stringify(["name", "description", "remind_at", "reminder_doctype", "reminder_docname"]),
      order_by: "remind_at asc",
      limit_page_length: "20"
    }).then((rows) => setReminders(Array.isArray(rows) ? rows : [])).catch(() => setReminders([]));
  }, []);
  (0, import_react.useEffect)(() => {
    load2();
    const id = setInterval(load2, POLL_MS);
    return () => clearInterval(id);
  }, [load2]);
  return { reminders };
}
function reminderWhen(r, tr2) {
  if (!r.remind_at) return "";
  const d = new Date(r.remind_at.replace(" ", "T"));
  if (isNaN(d.getTime())) return "";
  const day = isToday(r.remind_at) ? tr2("Today") : d.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });
  const time = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const on = r.reminder_docname ? ` \xB7 ${r.reminder_docname}` : "";
  return `${day} \xB7 ${time}${on}`;
}
function eventWhen(e, tr2) {
  if (!e.starts_on) return "";
  const d = new Date(e.starts_on.replace(" ", "T"));
  if (isNaN(d.getTime())) return "";
  const day = isToday(e.starts_on) ? tr2("Today") : d.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });
  if (e.all_day) return day;
  return `${day} \xB7 ${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
}
function EventsPanel({ tr: tr2, events, reminders = [], onNavigate, onClose }) {
  const today = events.filter((e) => isToday(e.starts_on));
  const showingToday = today.length > 0;
  const list = showingToday ? today : events;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "nc-spa-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "t", children: showingToday ? tr2("Today") : tr2("Upcoming events") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "x", onClick: onClose, children: "\xD7" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "body", children: [
      !list.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "empty", children: tr2("No upcoming events.") }),
      list.map((e) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "row", onClick: () => onNavigate(`/app/event/${encodeURIComponent(e.name)}`), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "av", style: e.color ? { background: e.color + "22", color: e.color } : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.CalendarDays, { size: 15, strokeWidth: 1.9 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "main", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: e.subject || tr2("(untitled)") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "m", children: eventWhen(e, tr2) })
        ] })
      ] }, e.name)),
      reminders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "sect", children: tr2("Reminders") }),
        reminders.map((r) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            className: "row",
            onClick: () => onNavigate(
              r.reminder_doctype && r.reminder_docname ? `/app/${encodeURIComponent(r.reminder_doctype.toLowerCase().replace(/ /g, "-"))}/${encodeURIComponent(r.reminder_docname)}` : "/app/reminder"
            ),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "av", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.AlarmClock, { size: 15, strokeWidth: 1.9 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "main", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: r.description || tr2("Reminder") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "m", children: reminderWhen(r, tr2) })
              ] })
            ]
          },
          r.name
        ))
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "foot", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "wiki", onClick: () => onNavigate("/app/event/view/calendar"), style: { cursor: "pointer" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.CalendarClock, { size: 14 }),
      " ",
      tr2("Open the calendar")
    ] }) })
  ] });
}
function HelpPanel({ tr: tr2, wikiUrl, onClose }) {
  const [results, setResults] = (0, import_react.useState)(null);
  const assistSlot = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    let alive = true;
    let remove;
    void loadAssist().then((assist) => {
      if (alive && assist && assistSlot.current) remove = assist.render_help_entry(assistSlot.current);
    });
    return () => {
      alive = false;
      remove?.();
    };
  }, []);
  const timer = (0, import_react.useRef)();
  const search = (0, import_react.useCallback)((q) => {
    clearTimeout(timer.current);
    if (!q || q.length < 2) {
      setResults(null);
      return;
    }
    timer.current = setTimeout(async () => {
      const res = await api("neoffice_theme.api.search_docs", { query: q, limit: "6" });
      setResults(res || []);
    }, 300);
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "nc-spa-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "t", children: tr2("Help & Training") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "x", onClick: onClose, children: "\xD7" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "nc-assist-slot", ref: assistSlot }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "searchbox", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Search, { size: 15, strokeWidth: 1.8 }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { placeholder: tr2("Search the wiki..."), onChange: (e) => search(e.target.value), autoFocus: true })
      ] }),
      results !== null && !results.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "empty", children: tr2("No wiki page found") }),
      (results || []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "row", href: r.url || wikiUrl, target: "_blank", rel: "noopener", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "main", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s link", children: r.title || r.name }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ExternalLink, { size: 13, className: "arr" })
      ] }, r.name))
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "foot", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "wiki", href: wikiUrl, target: "_blank", rel: "noopener", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ExternalLink, { size: 14 }),
      " ",
      tr2("Open the Neoffice wiki")
    ] }) })
  ] });
}
async function fetchFavorites() {
  return await api("neoffice_theme.cockpit_favorites.get_favorites") || [];
}
function FavoritesPanel({ tr: tr2, favorites, onNavigate, onRemove, onClose }) {
  const [q, setQ] = (0, import_react.useState)("");
  const TYPE_HINT = {
    Workspace: tr2("Workspace"),
    List: tr2("List"),
    Form: tr2("Document"),
    Report: tr2("Report"),
    Page: tr2("Page")
  };
  const list = q ? favorites.filter((f) => (f.label + " " + (f.fav_type || "")).toLowerCase().includes(q.toLowerCase())) : favorites;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "nc-spa-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "t", children: tr2("Favorites") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "x", onClick: onClose, children: "\xD7" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "body", children: [
      favorites.length > 6 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "searchbox", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Search, { size: 15, strokeWidth: 1.8 }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { placeholder: tr2("Filter\u2026"), value: q, onChange: (e) => setQ(e.target.value), autoFocus: true })
      ] }),
      !list.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "empty", children: tr2("No favorites yet \u2014 star a page to pin it here.") }),
      list.map((f) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "row fav-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "main fav-go", onClick: () => onNavigate(f.route), children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: f.label }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "m", children: TYPE_HINT[f.fav_type || ""] || f.fav_type || "" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "fav-x", title: tr2("Remove"), onClick: () => onRemove(f), children: "\xD7" })
      ] }, f.name))
    ] })
  ] });
}
async function fetchApprovals() {
  return readQueue(await api(QUEUE_METHOD));
}
function useApprovals() {
  const [queue, setQueue] = (0, import_react.useState)(null);
  const watch = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    const started = watchApprovals({
      boot: window.frappe?.boot,
      read: fetchApprovals,
      //// Neoffice — a re-read the page asked for (focus, shown again, panel opened) that fails keeps the row; a refusal (401/403,
      //// which the ledger of refused polls has noted) hides it: rights lost or session over leave nothing to show.
      refused: () => !refusedPolls.allows(pollKey(QUEUE_METHOD)),
      target: window,
      page: document,
      onQueue: setQueue
    });
    watch.current = started;
    return () => {
      watch.current = null;
      started.stop();
    };
  }, []);
  const reread = (0, import_react.useCallback)(() => {
    watch.current?.reread();
  }, []);
  return { queue, reread };
}
function useTasks() {
  const w = window;
  const address = (0, import_react.useRef)(tasksDoor(w.frappe?.boot)).current;
  const door = (0, import_react.useRef)(loadDoor(w, address, (src) => new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    el.onload = resolve;
    el.onerror = () => {
      el.remove();
      reject(new Error(src));
    };
    document.head.appendChild(el);
  }))).current;
  const [counts, setCounts] = (0, import_react.useState)(NO_TASKS);
  (0, import_react.useEffect)(() => {
    if (!address) return;
    void door();
    const watch = watchRow({
      event: TASKS_EVENT,
      read: async () => readCounts(await api(COUNTS_METHOD)),
      refused: () => !refusedPolls.allows(pollKey(COUNTS_METHOD)),
      target: window,
      page: document,
      onRead: (said) => setCounts(said ?? NO_TASKS)
    });
    return watch.stop;
  }, [address, door]);
  const press = (0, import_react.useCallback)(() => {
    void door().then((d) => {
      if (d) pressRow(d);
    });
  }, [door]);
  return { on: Boolean(address), counts, press };
}
function useSms(homeUrl) {
  const w = window;
  const on = (0, import_react.useRef)(smsOn(w.frappe?.boot)).current;
  const [unread, setUnread] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    if (!on) return;
    const watch = watchRow({
      event: SMS_EVENT,
      read: async () => readUnread(await api(UNREAD_METHOD)),
      refused: () => !refusedPolls.allows(pollKey(UNREAD_METHOD)),
      target: window,
      page: document,
      onRead: (said) => setUnread(said ?? 0)
    });
    return watch.stop;
  }, [on]);
  const press = (0, import_react.useCallback)(() => openSms(w, homeUrl, (address) => {
    window.location.href = address;
  }), [homeUrl]);
  return { on, unread, press };
}
function ApprovalsPanel({ tr: tr2, queue, locale, onNavigate, onClose }) {
  const host = window;
  const lines = panelLines(queue, {
    locale,
    spell: (route) => deskPath(route),
    formatMoney: typeof host.format_currency === "function" ? (amount, currency) => host.format_currency(amount, currency) : void 0,
    pretty: typeof host.frappe?.datetime?.prettyDate === "function" ? (stamp) => host.frappe.datetime.prettyDate(stamp) : void 0
  });
  const go = (route) => (e) => {
    if (!plainClick(e)) return;
    e.preventDefault();
    onNavigate(route);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "nc-spa-panel nc-approvals-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "t", children: tr2("To validate") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "x", onClick: onClose, children: "\xD7" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "body", children: lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "row", href: l.route, title: l.title, onClick: go(l.route), children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: l.title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "m", children: metaLine(l, tr2) })
      ] }),
      l.amount && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "amt", children: l.amount })
    ] }, l.id)) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "foot", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "wiki", href: APPROVALS_PAGE, onClick: go(APPROVALS_PAGE), children: [
      tr2("See all"),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.ArrowRight, { size: 14 })
    ] }) })
  ] });
}

// src/menuKeys.ts
function closesOnEscape(key, aMenuIsOpen) {
  return key === "Escape" && aMenuIsOpen;
}

// src/noraLoader.ts
var ASSETS_METHOD = "/api/method/nora.api.spa_assets.shell_bar_assets";
var NORA_ASSET = /^\/assets\/nora\/[A-Za-z0-9_\-./]+(\?v=\d+)?$/;
var loading = /* @__PURE__ */ new WeakMap();
var warmed = /* @__PURE__ */ new WeakSet();
var loadScript2 = (w, src) => new Promise((resolve, reject) => {
  const s = w.document.createElement("script");
  s.src = src;
  s.onload = () => resolve();
  s.onerror = () => reject(new Error("failed: " + src));
  w.document.head.appendChild(s);
});
var loadCss = (w, href) => new Promise((resolve) => {
  if (w.document.querySelector(`link[href="${href}"]`)) return resolve();
  const l = w.document.createElement("link");
  l.rel = "stylesheet";
  l.href = href;
  l.onload = () => resolve();
  l.onerror = () => {
    console.warn("[neocockpit] NORA sheet not loaded: " + href);
    resolve();
  };
  w.document.head.appendChild(l);
});
async function askAssets(w) {
  const r = await w.fetch(ASSETS_METHOD, { credentials: "include", headers: { Accept: "application/json" } });
  if (!r.ok) return null;
  const body = await r.json().catch(() => null);
  const m = body && body.message;
  const lists = [m && m.css, m && m.js];
  if (!lists.every(Array.isArray)) return null;
  const [css, js] = lists;
  if (!js.length || ![...css, ...js].every((u) => typeof u === "string" && NORA_ASSET.test(u) && !u.includes(".."))) return null;
  return { css, js };
}
function loadShellBar(w = window) {
  if (w.nora?.shell_bar) return Promise.resolve(w.nora.shell_bar);
  const known = loading.get(w);
  if (known) return known;
  const chain = (async () => {
    try {
      const assets = await askAssets(w);
      if (!assets) throw new Error("nora gave no file for her door");
      await Promise.all(assets.css.map((href) => loadCss(w, href)));
      for (const src of assets.js) await loadScript2(w, src);
      return w.nora?.shell_bar ?? null;
    } catch (e) {
      console.warn("[neocockpit] NORA is unavailable on this surface", e);
      loading.delete(w);
      return null;
    }
  })();
  loading.set(w, chain);
  return chain;
}
function openNoraQuickChat(w = window) {
  void loadShellBar(w).then((bar) => bar?.openTalk?.());
}
async function openNoraSearchBar(w = window) {
  const bar = await loadShellBar(w);
  if (typeof bar?.open !== "function") return false;
  try {
    return Boolean(await bar.open());
  } catch (e) {
    console.warn("[neocockpit] NORA search bar did not open", e);
    return false;
  }
}
function warmNoraBar(w = window) {
  if (warmed.has(w)) return Promise.resolve();
  warmed.add(w);
  return loadShellBar(w).then((bar) => {
    if (bar?.warm) return bar.warm();
  });
}

// src/noraOrb.ts
var import_react2 = require("react");
var ORB_SIZE = 28;
var NORA_ORB = {
  light: "/assets/nora/images/nora-orb.svg",
  dark: "/assets/nora/images/nora-orb-dark.svg"
};
var NORA_ORB_MOVING = {
  light: "/assets/nora/images/nora-orb-28.webp",
  dark: "/assets/nora/images/nora-orb-28-dark.webp"
};
var wantsStill = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function pageIsDark(doc = typeof document === "undefined" ? void 0 : document) {
  if (!doc) return false;
  const theme = doc.documentElement.getAttribute("data-theme");
  if (theme) return theme === "dark";
  return typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;
}
function usePageDark() {
  const [dark, setDark] = (0, import_react2.useState)(() => pageIsDark());
  (0, import_react2.useEffect)(() => {
    if (typeof document === "undefined") return;
    const update = () => setDark(pageIsDark());
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const media = typeof matchMedia !== "undefined" ? matchMedia("(prefers-color-scheme: dark)") : null;
    media?.addEventListener?.("change", update);
    update();
    return () => {
      observer.disconnect();
      media?.removeEventListener?.("change", update);
    };
  }, []);
  return dark;
}
function NoraOrbIcon({ fallback }) {
  const dark = usePageDark();
  const [failed, setFailed] = (0, import_react2.useState)(0);
  if (failed > 1) return fallback;
  const moving = !failed && !wantsStill();
  const files = moving ? NORA_ORB_MOVING : NORA_ORB;
  return (0, import_react2.createElement)("img", {
    className: "nora-orbbtn",
    src: dark ? files.dark : files.light,
    "data-nora-icon": "auto",
    // nora_cockpit_orb.js gives an icon of this size the moving picture.
    "data-nora-size": moving ? "28" : void 0,
    alt: "",
    "aria-hidden": true,
    draggable: false,
    // It fills the 30 px button: the sphere covers about 78 % of the image, and at 20 px it read
    // smaller than the 18 px glyphs beside it (Jérémy, 06.10: « il faut la faire plus grande »).
    width: ORB_SIZE,
    height: ORB_SIZE,
    // maxWidth none: the desk gives every image max-width 100 % and the button keeps the browser's
    // 6 px side padding, which left the orb 18 px wide and 28 tall, an oval (06.10).
    style: { display: "block", width: ORB_SIZE, height: ORB_SIZE, maxWidth: "none", flex: "none", pointerEvents: "none" },
    onError: () => setFailed((n) => n + (moving ? 1 : 2))
  });
}

// src/neofficeTab.ts
var FRAPPE_PRODUCTS = "Builder|Calendar|CRM|Desk|Drive|Gameplan|Helpdesk|HR|Insights|LMS|Learning|Mail|Meet|Sheets|Slides|Suite|Wiki|Writer";
var FRAPPE_BRAND = new RegExp(`\\bFrappe\\s+(?=(?:${FRAPPE_PRODUCTS})\\b)`, "g");
function stripFrappeBrand(title) {
  return title.replace(FRAPPE_BRAND, "");
}
function iconType(icon) {
  if (icon.startsWith("data:image/svg+xml")) return "image/svg+xml";
  const path = icon.split(/[?#]/)[0].toLowerCase();
  if (path.endsWith(".svg")) return "image/svg+xml";
  if (path.endsWith(".png")) return "image/png";
  return "";
}
function applyNeofficeTab(doc, icon) {
  if (icon) {
    const links = Array.from(doc.querySelectorAll('link[rel~="icon"]'));
    if (!links.length) {
      const link = doc.createElement("link");
      link.setAttribute("rel", "icon");
      doc.head.appendChild(link);
      links.push(link);
    }
    const type = iconType(icon);
    for (const link of links) {
      if (link.getAttribute("href") !== icon) link.setAttribute("href", icon);
      if (type && link.getAttribute("type") !== type) link.setAttribute("type", type);
      if (link.hasAttribute("sizes")) link.removeAttribute("sizes");
    }
  }
  const title = stripFrappeBrand(doc.title);
  if (title !== doc.title) doc.title = title;
}
function tabStripSvg(svg) {
  const open = svg.match(/<svg\b[^>]*>/i);
  if (!open) return null;
  const style = "<style>:root{color:#141414}@media (prefers-color-scheme:dark){:root{color:#F6F1E9}}</style>";
  return "data:image/svg+xml," + encodeURIComponent(svg.replace(open[0], open[0] + style));
}
function fetchSvg(url) {
  return fetch(url, { credentials: "same-origin" }).then((r) => r.ok ? r.text() : null);
}
var keepers = /* @__PURE__ */ new WeakMap();
function keepNeofficeTab(doc, icon, readSvg = fetchSvg) {
  keepers.get(doc)?.();
  let current2 = icon;
  let stopped = false;
  applyNeofficeTab(doc, current2);
  const Observer = doc.defaultView?.MutationObserver;
  const observer = Observer ? new Observer(() => applyNeofficeTab(doc, current2)) : null;
  observer?.observe(doc.head, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["href", "rel"]
  });
  if (icon && iconType(icon) === "image/svg+xml" && !icon.startsWith("data:")) {
    readSvg(icon).then((svg) => {
      const adapted = svg ? tabStripSvg(svg) : null;
      if (stopped || !adapted) return;
      current2 = adapted;
      applyNeofficeTab(doc, current2);
    }).catch(() => {
    });
  }
  const stop = () => {
    stopped = true;
    observer?.disconnect();
    if (keepers.get(doc) === stop) keepers.delete(doc);
  };
  keepers.set(doc, stop);
  return stop;
}
function themeIconFor(boot, appName) {
  if (!boot || !appName) return null;
  const mapped = boot.neoffice_app_icons && boot.neoffice_app_icons[appName];
  if (mapped) return mapped;
  const tile = (boot.surface_apps || []).find((t) => t.name === appName);
  if (tile && tile.logo) return tile.logo;
  const module2 = (boot.app_data || []).find((a) => a.app_name === appName);
  return module2 && module2.app_logo_url || null;
}
function appIconOf(boot, app) {
  if (!app) return void 0;
  return themeIconFor(boot, app.name) || (boot && boot.neoffice_app_icons ? void 0 : app.logo);
}

// src/phoneLoader.ts
var CLIENT2 = /^\/assets\/neoffice_theme\/js\/neo_phone\.js(\?v=[\w.-]+)?$/;
function phoneScript(win) {
  const conf = win.frappe?.boot?.neo_phone;
  if (!conf || !conf.enabled || typeof conf.script !== "string") return null;
  return CLIENT2.test(conf.script) ? conf.script : null;
}
var CONFIG2 = "/api/method/neoffice_theme.neoffice_theme.twilio_client.phone_client_config";
async function askConfig2(win) {
  let conf = null;
  try {
    const response = await win.fetch(CONFIG2, { credentials: "same-origin", headers: { Accept: "application/json" } });
    const message = response.ok ? (await response.json()).message : null;
    if (message && typeof message === "object") conf = message;
  } catch {
  }
  win.frappe = win.frappe || {};
  win.frappe.boot = win.frappe.boot || {};
  win.frappe.boot.neo_phone = conf;
}
function loadPhone(win = window) {
  if (win.neo_phone) return Promise.resolve(win.neo_phone);
  if (win.neoPhoneLoading) return win.neoPhoneLoading;
  const user = win.frappe?.boot?.user;
  const desk = !user || user.name !== "Guest" && !user.portal;
  if (!desk) return Promise.resolve(null);
  if (win.frappe?.boot?.neo_phone === void 0 && win.fetch) {
    win.neoPhoneLoading = askConfig2(win).then(() => {
      win.neoPhoneLoading = void 0;
      return loadScript3(win);
    });
    return win.neoPhoneLoading;
  }
  return loadScript3(win);
}
function loadScript3(win) {
  const src = phoneScript(win);
  if (!src) return Promise.resolve(null);
  win.neoPhoneLoading = new Promise((resolve) => {
    const script = win.document.createElement("script");
    script.src = src;
    script.onload = () => resolve(win.neo_phone || null);
    script.onerror = () => {
      win.neoPhoneLoading = void 0;
      resolve(null);
    };
    win.document.head.appendChild(script);
  });
  return win.neoPhoneLoading;
}

// src/moduleCard.ts
function moduleCardOf(opts) {
  const tile = (name) => opts.tiles.find((t) => t.name === name);
  let app;
  if (opts.lent) {
    app = opts.lent.app;
  } else if (opts.surfaceApp) {
    if (opts.currentApp === opts.surfaceApp.name) app = opts.surfaceApp;
  } else if (opts.tabApp) {
    const named = tile(opts.tabApp);
    if (named) app = { name: named.name, title: named.title || named.name, logo: named.logo };
  }
  if (!app) return null;
  const own = tile(app.name);
  const ours = own && own.logo || opts.iconOf && opts.iconOf(app.name) || void 0;
  return { name: app.name, title: own && own.title || app.title, logo: ours || app.logo, mono: Boolean(ours) };
}
function deskOnScreen(env, card) {
  return env === "desk" && card === null;
}

// src/kiosks.ts
function canManageKiosks(boot) {
  if (typeof boot?.neoffice_can_manage_bornes === "boolean") return boot.neoffice_can_manage_bornes;
  return Boolean(boot?.user?.roles?.some((r) => r === "System Manager" || r === "Administrator" || r === "Admin"));
}

// src/activeSpace.ts
function activeSpace(input) {
  if (!input.twoLevels) return input.byRoute;
  if (input.mySpaceActive) return void 0;
  if (input.tabSpace) return input.listed(input.tabSpace) ? input.tabSpace : input.byRoute;
  if (input.byRoute) return input.byRoute;
  return input.routeSpace && input.listed(input.routeSpace) ? input.routeSpace : void 0;
}
function publishedSpace(win) {
  const tabs = win?.frappe?.neo_workspace_tabs;
  return tabs?.app || null;
}
function spaceOfPage(input) {
  if (input.workspaceSpace) return input.workspaceSpace;
  if (!input.isDoctypeRoute && input.breadcrumbSpace) return input.breadcrumbSpace;
  return input.moduleSpace || null;
}
function breadcrumbWorkspace(frappe) {
  const crumbs = frappe?.breadcrumbs;
  if (!crumbs || typeof crumbs.current_page !== "function") return null;
  let page;
  try {
    page = crumbs.current_page();
  } catch {
    return null;
  }
  const workspace = crumbs.all?.[page]?.workspace;
  return typeof workspace === "string" && workspace ? workspace : null;
}

// src/website.ts
function hasWebsite(boot) {
  return boot?.neoffice_has_website !== false;
}

// src/userMenu.ts
var CALL = /^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$/;
var SCRIPT = /^\/assets\/[\w./-]+\.js(\?[\w=&.-]*)?$/;
var ROUTE = /^\/app\/[\w-]+(\/[\w-]+)*$/;
var MOST = 6;
function userMenuEntries(boot) {
  const list = boot?.neo_user_menu;
  if (!Array.isArray(list)) return [];
  const out = [];
  const keys = /* @__PURE__ */ new Set();
  for (const raw of list) {
    if (!raw || typeof raw !== "object") continue;
    const e = raw;
    const key = typeof e.key === "string" ? e.key : "";
    const label = typeof e.label === "string" ? e.label.trim() : "";
    const call = typeof e.call === "string" ? e.call : "";
    const route = typeof e.route === "string" && ROUTE.test(e.route) ? e.route : "";
    if (!key || keys.has(key) || !label || !CALL.test(call) && !route) continue;
    const script = typeof e.script === "string" && SCRIPT.test(e.script) && !e.script.includes("..") ? e.script : null;
    if (typeof e.script === "string" && e.script && !script) continue;
    const badge = typeof e.badge === "number" && Number.isFinite(e.badge) && e.badge > 0 ? Math.floor(e.badge) : 0;
    const tag = typeof e.tag === "string" ? e.tag.trim().slice(0, 24) : "";
    keys.add(key);
    out.push({
      key,
      label,
      icon: typeof e.icon === "string" ? e.icon : "",
      badge,
      script,
      call: route ? "" : call,
      route,
      tag,
      place: e.place === "client-area" ? "client-area" : "apps"
    });
    if (out.length >= MOST) break;
  }
  return out;
}
function accountPage(user) {
  return "/app/user/" + encodeURIComponent(user);
}
var loaded = {};
function load(src) {
  if (!loaded[src]) {
    loaded[src] = new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.onload = () => resolve();
      el.onerror = () => {
        delete loaded[src];
        reject(new Error(src + " did not load"));
      };
      document.head.appendChild(el);
    });
  }
  return loaded[src];
}
function resolveCall(root, path) {
  if (!CALL.test(path)) return null;
  let at = root;
  let owner = null;
  for (const part of path.split(".")) {
    if (at == null || typeof at !== "object" && typeof at !== "function") return null;
    if (!Object.prototype.hasOwnProperty.call(at, part)) return null;
    owner = at;
    at = at[part];
  }
  return typeof at === "function" ? at.bind(owner) : null;
}
function runUserMenuEntry(entry) {
  const go = () => {
    const fn = resolveCall(window, entry.call);
    if (fn) fn();
  };
  return (entry.script ? load(entry.script) : Promise.resolve()).then(go);
}

// src/spaceSignals.ts
var BREATH_MS = 1600;
var ARRIVAL_MS = 3 * BREATH_MS;
var REMIND_EVERY_MS = 5 * 60 * 1e3;
var lit = (glow) => Boolean(glow && glow.glow !== "out");
function afterSignals(prev, signals, now, first = false) {
  const next = {};
  for (const [entry, signal] of Object.entries(signals || {})) {
    const was = prev[entry];
    const count = Math.max(0, Math.floor(Number(signal && signal.new) || 0));
    if (count > 0) {
      if (!was || !lit(was)) next[entry] = { glow: first ? "remind" : "arrive", run: (was ? was.run : 0) + 1, breathedAt: now, count };
      else if (count > was.count) next[entry] = { glow: "arrive", run: was.run + 1, breathedAt: now, count };
      else next[entry] = { ...was, count };
    } else if (was) {
      next[entry] = lit(was) ? { ...was, glow: "out", count: 0 } : was;
    }
  }
  return next;
}
function afterPageChange(prev, now, active) {
  const next = { ...prev };
  for (const [entry, glow] of Object.entries(prev)) {
    if (lit(glow) && entry !== active && now - glow.breathedAt >= REMIND_EVERY_MS) {
      next[entry] = { ...glow, glow: "remind", run: glow.run + 1, breathedAt: now };
    }
  }
  return next;
}
function toMarkSeen(glows, active) {
  if (!active) return null;
  const glow = glows[active];
  if (!glow || !lit(glow)) return null;
  return { entry: active, after: glow.glow === "arrive" ? BREATH_MS : 0 };
}
function glowWords(title, signal) {
  return signal && signal.new > 0 && signal.words ? `${title} \xB7 ${signal.words}` : title;
}
function countIn(text2) {
  return parseInt(String(text2 || "").replace(/\D/g, ""), 10) || 0;
}
function topUnseen(seen, count, phase = "live") {
  if (phase === "first") return { unseen: false, seen: Math.max(seen ?? 0, count) };
  if (phase === "settling") return seen === void 0 ? { unseen: false, seen: count } : { unseen: count > seen, seen };
  if (seen === void 0 || count < seen) return { unseen: false, seen: count };
  return { unseen: count > seen, seen };
}

// src/menuTabs.ts
function allListsRead(entries, here, read) {
  return entries.every((entry) => tabsOf(entry, here, read) !== null);
}
var TAB_GUARD_MS = 500;
function tabClickGuarded(armedAt, now) {
  return armedAt > 0 && now - armedAt < TAB_GUARD_MS;
}
var RESTORE_SCROLL_MS = 5e3;
function restoreScrollPending(armedAt, now) {
  return armedAt > 0 && now - armedAt < RESTORE_SCROLL_MS;
}
var OPEN_KEY = "neocockpit-tabs-open";
function keptOpenTabs(storage) {
  try {
    return storage?.getItem(OPEN_KEY) || "";
  } catch {
    return "";
  }
}
function keepOpenTabs(storage, entry) {
  try {
    if (entry) storage?.setItem(OPEN_KEY, entry);
    else storage?.removeItem(OPEN_KEY);
  } catch {
  }
}
var MEMBERS = ["now", "set", "of", "go", "here", "drawn"];
function menuTabsApi(win) {
  const api2 = win?.neoffice_tabs;
  return api2 && MEMBERS.every((k) => typeof api2[k] === "function") ? api2 : null;
}
function tabsOf(entry, here, read) {
  if (here && here.entry === entry) return here;
  const known = read[entry];
  return known ? { ...known, items: known.items.map((it) => it.active ? { ...it, active: false } : it) } : null;
}
function unfoldable(input) {
  return input.place === "top" || !input.menuOpen || input.phone || input.ownNav ? [] : input.entries;
}

// #style-inject:#style-inject
function styleInject(css, { insertAt } = {}) {
  if (!css || typeof document === "undefined") return;
  const head = document.head || document.getElementsByTagName("head")[0];
  const style = document.createElement("style");
  style.type = "text/css";
  if (insertAt === "top") {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }
  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    style.appendChild(document.createTextNode(css));
  }
}

// src/cockpit.css
styleInject('.neocockpit {\n  --nc-accent: #d68a59;\n  --nc-accent-deep: #a15a2e;\n  --nc-accent-soft: #faefe6;\n  --nc-accent-tint: #fdf6f0;\n  --nc-on-accent: #ffffff;\n  --nc-page: oklch(0.985 0.004 80);\n  --nc-o2-light: #fff;\n  --nc-surface: oklch(0.995 0.003 80);\n  --nc-sunken: oklch(0.995 0.003 80);\n  --nc-hover: #f6f3ed;\n  --nc-hover-strong: #ece7de;\n  --nc-deep: #ededed;\n  --nc-ink: oklch(0.25 0.015 60);\n  --nc-ink-soft: oklch(0.62 0.012 70);\n  --nc-ink-mute: oklch(0.45 0.015 65);\n  --nc-line: oklch(0.90 0.012 80);\n  --nc-line-soft:oklch(0.90 0.012 80);\n  --nc-line-strong: #c7c7c7;\n  --nc-frame: #f5f3ef;\n  --nc-sage: #4f8a6e;\n  --nc-sage-soft: #dcefe4;\n  --nc-ochre: #a98233;\n  --nc-ochre-soft:#f1e6c8;\n  --nc-font-sans:\n    "Manrope",\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    sans-serif;\n  --nc-font-mono:\n    "JetBrains Mono",\n    ui-monospace,\n    monospace;\n  --nc-r-lg: 18px;\n  --nc-r-md: 14px;\n  --nc-r-sm: 10px;\n  --nc-r-pill: 999px;\n  --nc-w-expanded: 256px;\n  --nc-w-collapsed: 76px;\n  --nc-w-railed: 264px;\n  font-family: var(--nc-font-sans);\n  font-size: 13px;\n  color: var(--nc-ink);\n  -webkit-font-smoothing: antialiased;\n}\n.neocockpit *,\n.neocockpit *::before,\n.neocockpit *::after {\n  box-sizing: border-box;\n}\n.neocockpit button:where(:not(.nc-panel *)) {\n  font-family: inherit;\n  cursor: pointer;\n  border: 0;\n  color: inherit;\n}\n.neocockpit button:where(:not([class*=bg-]):not(.nc-panel *)) {\n  background: transparent;\n}\n@layer base {\n  .neocockpit .nc-panel button {\n    font-family: inherit;\n    cursor: pointer;\n    border: 0;\n    color: inherit;\n    background: transparent;\n  }\n}\n[data-theme=dark] .neocockpit {\n  --nc-accent: #dda479;\n  --nc-accent-soft: color-mix(in srgb, var(--nc-accent) 26%, transparent);\n  --nc-accent-tint: color-mix(in srgb, var(--nc-accent) 14%, transparent);\n  --nc-page: #171717;\n  --nc-o2-light: var(--nc-page);\n  --nc-surface: #171717;\n  --nc-sunken: #232323;\n  --nc-hover: #232323;\n  --nc-hover-strong: #2e2e2e;\n  --nc-deep: #232323;\n  --nc-ink: #f8f8f8;\n  --nc-ink-soft: #e2e2e2;\n  --nc-ink-mute: #c7c7c7;\n  --nc-line: #232323;\n  --nc-line-soft:#232323;\n  --nc-line-strong: #7c7c7c;\n  --nc-frame: #1b1917;\n}\n.nc-frame {\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: row;\n  height: 100vh;\n  width: 100%;\n  background: var(--nc-frame);\n  padding: 8px;\n  gap: 8px;\n  overflow: hidden;\n}\n.nc-panel {\n  flex: 1;\n  min-width: 0;\n  background: var(--nc-surface);\n  border: 1px solid var(--nc-line);\n  border-radius: 18px;\n  box-shadow: 0 1px 0 rgba(255, 255, 255, .5) inset, 0 8px 30px rgba(20, 30, 50, .06);\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.nc-side {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  padding: 6px 4px 4px;\n  background: transparent;\n  transition: width .25s cubic-bezier(.2, .7, .2, 1);\n  flex-shrink: 0;\n}\n.nc-side.expanded {\n  width: var(--nc-w-expanded);\n}\n.nc-side.collapsed {\n  width: var(--nc-w-collapsed);\n  align-items: center;\n}\n.nc-top {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  padding: 12px 10px 10px;\n}\n.nc-top .nc-logo-slot {\n  display: flex;\n  align-items: center;\n  margin-right: auto;\n}\n.nc-side.collapsed .nc-top {\n  flex-direction: column;\n  height: auto;\n  gap: 10px;\n  padding: 10px 0 2px;\n}\n.nc-side.collapsed .nc-top .nc-logo-slot {\n  margin-right: 0;\n  margin-bottom: 2px;\n  order: -1;\n}\n.nc-side.expanded .nc-top.nc-actions {\n  flex-wrap: wrap;\n  row-gap: 10px;\n  justify-content: space-between;\n  padding: 12px 16px 8px 12px;\n}\n.nc-brandrow {\n  flex: 0 0 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n}\n.nc-brandrow .nc-logo-slot {\n  margin-right: 0;\n  flex-shrink: 0;\n}\n.nc-date {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  padding: 3px 2px;\n  border-radius: 11px;\n  font-family: inherit;\n  color: var(--nc-ink);\n  min-width: 0;\n  flex: 0 1 auto;\n}\n.nc-date:hover {\n  background: var(--nc-page);\n}\n.nc-date-ring {\n  position: relative;\n  display: grid;\n  place-items: center;\n  width: 30px;\n  height: 30px;\n  flex-shrink: 0;\n}\n.nc-date-ring svg {\n  display: block;\n}\n.nc-date-day {\n  position: absolute;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--nc-ink);\n  line-height: 1;\n}\n.nc-date-badge {\n  position: absolute;\n  top: -3px;\n  right: -3px;\n  min-width: 15px;\n  height: 15px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #c2603e;\n  color: #fff;\n  font-size: 9.5px;\n  font-weight: 700;\n  line-height: 15px;\n  text-align: center;\n}\n.nc-date-text {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 1px;\n  min-width: 0;\n}\n.nc-date-text .d {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--nc-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.nc-date-text .t {\n  font-size: 11px;\n  color: var(--nc-ink-mute);\n  line-height: 1;\n}\n.nc-top .nc-iconbtn {\n  width: 30px;\n  height: 30px;\n  flex-shrink: 0;\n  border: none;\n  border-radius: 9px;\n  background: transparent;\n  color: var(--nc-ink);\n}\n.nc-top .nc-iconbtn > svg {\n  width: 18px;\n  height: 18px;\n}\n.nc-top .nc-iconbtn:hover {\n  background: var(--nc-deep);\n}\n.nc-top .nc-iconbtn.nc-nora {\n  color: var(--nc-accent);\n}\n.nc-top .nc-iconbtn.nc-nora:hover {\n  background: var(--nc-accent-soft);\n}\n.nc-iconbtn .nc-count {\n  position: absolute;\n  top: -3px;\n  right: -4px;\n  min-width: 15px;\n  height: 15px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #b4533a;\n  color: #fff;\n  font-size: 9.5px;\n  font-weight: 700;\n  line-height: 15px;\n  text-align: center;\n  box-shadow: 0 0 0 2px var(--nc-page);\n}\n.nc-iconbtn .nc-count:empty {\n  display: none;\n}\n.nc-mode {\n  display: flex;\n  gap: 2px;\n  width: 100%;\n  padding: 3px;\n  margin: 2px 0 4px;\n  background: var(--nc-sunken);\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.nc-mode button {\n  flex: 1 1 0;\n  min-width: 0;\n  height: 26px;\n  padding: 0 6px;\n  border: none;\n  border-radius: 8px;\n  background: transparent;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--nc-ink-mute);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n  transition: background-color .15s ease, color .15s ease;\n}\n.nc-mode button:hover {\n  color: var(--nc-ink);\n}\n.nc-mode button.busy {\n  cursor: progress;\n}\n.nc-mode button.on.busy {\n  opacity: .75;\n}\n.nc-mode button.on {\n  background: var(--nc-surface);\n  color: var(--nc-ink);\n  box-shadow: 0 1px 2px rgba(26, 24, 23, .12);\n  cursor: default;\n}\n.nc-mode button:focus-visible,\n.nc-mode-pip:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 1px;\n}\n.nc-mode-pip {\n  display: grid;\n  place-items: center;\n  width: 38px;\n  height: 28px;\n  margin: 2px 0 4px;\n  border: none;\n  border-radius: 9px;\n  background: var(--nc-sunken);\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--nc-ink);\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.nc-mode-pip:hover {\n  background: var(--nc-surface);\n}\n.nc-mode-block {\n  width: 100%;\n  flex-shrink: 0;\n}\n.nc-mode-head {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 4px 3px;\n  font-size: 10.5px;\n  font-weight: 700;\n  letter-spacing: .07em;\n  text-transform: uppercase;\n  color: var(--nc-ink-mute);\n}\n.nc-mode-info {\n  display: inline-grid;\n  place-items: center;\n  width: 16px;\n  height: 16px;\n  border-radius: 999px;\n  color: var(--nc-ink-mute);\n  cursor: help;\n}\n.nc-mode-info:hover {\n  color: var(--nc-ink);\n}\n.nc-mode-info:focus-visible {\n  color: var(--nc-ink);\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 1px;\n}\n.nc-collapse {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  width: 100%;\n  padding: 8px 12px;\n  margin-bottom: 2px;\n  border: none;\n  background: transparent;\n  border-radius: 10px;\n  color: var(--nc-ink-mute);\n  font-size: 12.5px;\n  font-weight: 500;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.nc-collapse:hover {\n  background: var(--nc-surface);\n  color: var(--nc-ink);\n}\n.nc-side.collapsed .nc-collapse {\n  width: 38px;\n  justify-content: center;\n  padding: 8px 0;\n}\n.nc-iconbtn .nc-bell-pip {\n  display: none;\n}\n.nc-iconbtn.has-unseen .nc-bell-pip {\n  display: block;\n}\n.nc-top .softphone-nav-item {\n  position: relative;\n  display: grid;\n  place-items: center;\n  padding: 0;\n  width: 30px;\n  height: 30px;\n  border-radius: 9px;\n}\n.nc-top .softphone-nav-item:hover {\n  background: var(--nc-deep);\n}\n.nc-top .softphone-nav-item .softphone-trigger {\n  padding: 0 !important;\n}\n.nc-top .softphone-nav-item .softphone-icon-wrapper {\n  width: 18px;\n  height: 18px;\n  position: static !important;\n}\n.nc-top .softphone-nav-item svg {\n  display: block;\n  width: 18px;\n  height: 18px;\n}\n.nc-top .softphone-nav-item .softphone-status-dot {\n  position: absolute;\n  bottom: 2px;\n  right: 1px;\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  box-shadow: 0 0 0 2px var(--nc-page);\n}\n.nc-top .nc-iconbtn.nc-more {\n  display: none;\n}\n.nc-side.collapsed .nc-top .nc-iconbtn.nc-more {\n  display: grid;\n}\n.nc-side.collapsed .nc-top .nc-nora {\n  order: 0;\n}\n.nc-side.collapsed .nc-top .nc-bell {\n  order: 1;\n}\n.nc-side.collapsed .nc-top .nc-more {\n  order: 2;\n}\n.nc-side.collapsed .nc-top .nc-synk {\n  order: 3;\n}\n.nc-side.collapsed .nc-top .softphone-nav-item {\n  order: 4;\n}\n.nc-side.collapsed .nc-top .nc-help {\n  order: 5;\n}\n.nc-side.collapsed .nc-top.nc-actions-folded .nc-synk,\n.nc-side.collapsed .nc-top.nc-actions-folded .softphone-nav-item,\n.nc-side.collapsed .nc-top.nc-actions-folded .nc-help {\n  display: none;\n}\n.nc-more .nc-more-pip {\n  display: none;\n}\n.nc-top.nc-actions-folded .nc-more .nc-more-pip.show {\n  display: block;\n}\n.nc-logo {\n  color: var(--nc-ink);\n  cursor: pointer;\n  flex-shrink: 0;\n  display: block;\n}\n.nc-logo .st1 {\n  fill: currentColor;\n}\n.nc-logo .st0 {\n  fill: var(--nc-page);\n}\n.nc-logo .nc-o2-solid {\n  fill: currentColor;\n  stroke: var(--nc-o2-light);\n  stroke-width: 2.6;\n}\n.nc-logo .nc-o2-open {\n  fill: var(--nc-o2-light);\n  stroke: currentColor;\n  stroke-width: 2.6;\n}\n.nc-top .grow {\n  flex: 1;\n}\n.nc-iconbtn {\n  width: 38px;\n  height: 38px;\n  border-radius: var(--nc-r-pill);\n  display: grid;\n  place-items: center;\n  color: var(--nc-ink-soft);\n  border: 1px solid transparent;\n  position: relative;\n  transition:\n    background .14s,\n    border-color .14s,\n    color .14s;\n}\n.nc-iconbtn:hover {\n  background: var(--nc-surface);\n  border-color: var(--nc-line);\n  color: var(--nc-ink);\n}\n.nc-iconbtn.ring {\n  border-color: var(--nc-line);\n}\n.nc-iconbtn .pip {\n  position: absolute;\n  top: 6px;\n  right: 7px;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--nc-accent);\n  box-shadow: 0 0 0 2px var(--nc-page);\n}\n.nc-side.collapsed .nc-hide-collapsed {\n  display: none;\n}\n.nc-switch {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  padding: 9px 11px;\n  margin: 8px 0 12px;\n  width: 100%;\n  border-radius: var(--nc-r-md);\n  background: var(--nc-surface);\n  border: 1px solid var(--nc-line);\n  transition: border-color .14s;\n  text-align: left;\n}\n.nc-switch:hover {\n  border-color: var(--nc-line-strong);\n}\n.nc-switch .sq {\n  width: 36px;\n  height: 36px;\n  border-radius: 11px;\n  flex-shrink: 0;\n  background: var(--nc-deep);\n  color: var(--nc-ink-soft);\n  display: grid;\n  place-items: center;\n  font-weight: 700;\n  font-size: 13px;\n  overflow: hidden;\n}\n.nc-switch .sq img {\n  width: 22px;\n  height: 22px;\n  object-fit: contain;\n}\n.nc-switch .meta {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.nc-switch .meta .n {\n  font-weight: 600;\n  font-size: 13.5px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-switch .meta .s {\n  font-size: 11.5px;\n  color: var(--nc-ink-mute);\n}\n.nc-switch .ch {\n  color: var(--nc-ink-mute);\n  flex-shrink: 0;\n}\n.nc-side.collapsed .nc-switch {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  margin: 4px 0 10px;\n  justify-content: center;\n  width: auto;\n}\n.nc-side.collapsed .nc-switch .meta,\n.nc-side.collapsed .nc-switch .ch {\n  display: none;\n}\n.nc-switch.nc-module .sq {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  background: #141414;\n  color: #fffdf8;\n}\n.nc-switch.nc-module .sq img {\n  width: 22px;\n  height: 22px;\n  filter: brightness(0) invert(1);\n}\n.nc-switch.nc-module .meta .n {\n  font-size: 15px;\n}\n.nc-switch.nc-module .meta .s {\n  font-size: 12.5px;\n}\n.nc-switch.nc-module .sq img.raw {\n  filter: none;\n  border-radius: 6px;\n}\n.nc-menu {\n  position: absolute;\n  z-index: 1200;\n  background: var(--nc-surface);\n  border: 1px solid var(--nc-line);\n  border-radius: var(--nc-r-md);\n  box-shadow: 0 10px 30px rgba(20, 30, 50, .14);\n  padding: 6px;\n  min-width: 220px;\n}\n.nc-menu .item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 8px 10px;\n  border-radius: var(--nc-r-sm);\n  font-size: 13px;\n  color: var(--nc-ink);\n  text-align: left;\n}\n.nc-menu .item:hover {\n  background: var(--nc-hover);\n}\n.nc-menu .item.active {\n  background: var(--nc-hover-strong);\n  color: var(--nc-ink);\n  font-weight: 600;\n}\n.nc-menu .item:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: -2px;\n}\n.nc-menu .uhead {\n  padding: 8px 10px 10px;\n  border-bottom: 1px solid var(--nc-line-soft);\n  margin-bottom: 4px;\n}\n.nc-menu .uhead .n {\n  font-weight: 600;\n  font-size: 13.5px;\n  color: var(--nc-ink);\n}\n.nc-menu .uhead .e {\n  font-size: 11.5px;\n  color: var(--nc-ink-mute);\n}\n.nc-foot .nc-menu {\n  min-width: 248px;\n}\n.nc-prefs {\n  display: grid;\n  gap: 10px;\n  padding: 4px 2px 8px;\n}\n.nc-pref .lbl {\n  display: block;\n  padding: 0 6px 5px;\n  font-size: 10.5px;\n  font-weight: 700;\n  letter-spacing: .08em;\n  text-transform: uppercase;\n  color: var(--nc-ink-mute);\n}\n.nc-pref .seg {\n  display: flex;\n  gap: 2px;\n  padding: 3px;\n  background: var(--nc-sunken);\n  border-radius: var(--nc-r-pill);\n}\n.nc-pref .seg button {\n  flex: 1 1 0;\n  min-width: 0;\n  height: 28px;\n  padding: 0 4px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  border-radius: var(--nc-r-pill);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--nc-ink-mute);\n  white-space: nowrap;\n  transition: background-color .15s ease, color .15s ease;\n}\n.nc-pref .seg button span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-pref .seg button svg {\n  flex: 0 0 auto;\n}\n.nc-pref .seg button:hover {\n  color: var(--nc-ink);\n}\n.nc-pref .seg button.on {\n  background: var(--nc-ink);\n  color: var(--nc-surface);\n}\n.nc-pref .seg button:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 1px;\n}\n.nc-menu .item img {\n  width: 18px;\n  height: 18px;\n  object-fit: contain;\n}\n.nc-menu .sep {\n  height: 1px;\n  background: var(--nc-line-soft);\n  margin: 6px 4px;\n}\n.nc-menu .label {\n  font-size: 10.5px;\n  letter-spacing: .08em;\n  text-transform: uppercase;\n  color: var(--nc-ink-mute);\n  font-weight: 700;\n  padding: 6px 10px 4px;\n}\n.nc-search {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  width: 100%;\n  height: 42px;\n  padding: 0 13px;\n  margin-bottom: 12px;\n  border-radius: var(--nc-r-md);\n  background: var(--nc-sunken);\n  border: 1px solid var(--nc-line);\n  color: var(--nc-ink-mute);\n  font-size: 13px;\n  cursor: text;\n  transition:\n    border-color .14s,\n    background .14s,\n    box-shadow .14s;\n}\n.nc-search:hover {\n  border-color: var(--nc-line-strong);\n}\n.nc-search:focus-within {\n  border-color: var(--nc-line-strong);\n  background: var(--nc-surface);\n  box-shadow: 0 0 0 3px var(--nc-sunken);\n}\n.nc-search .si {\n  color: var(--nc-ink-mute);\n  flex-shrink: 0;\n  display: grid;\n  place-items: center;\n}\n.nc-search input {\n  flex: 1;\n  min-width: 0;\n  border: 0;\n  background: transparent;\n  outline: none;\n  font: inherit;\n  color: var(--nc-ink);\n}\n.nc-search input::placeholder {\n  color: var(--nc-ink-mute);\n}\n.nc-search .kbd {\n  font: 10.5px var(--nc-font-mono);\n  color: var(--nc-ink-mute);\n  background: var(--nc-surface);\n  border: 1px solid var(--nc-line);\n  border-radius: 5px;\n  padding: 2px 6px;\n  flex-shrink: 0;\n}\n.nc-side.collapsed .nc-search {\n  width: 48px;\n  padding: 0;\n  justify-content: center;\n  cursor: pointer;\n}\n.nc-side.collapsed .nc-search input,\n.nc-side.collapsed .nc-search .kbd {\n  display: none;\n}\n.nc-pagesearch {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  width: 100%;\n  height: 42px;\n  padding: 0 13px;\n  margin-bottom: 12px;\n  border-radius: var(--nc-r-md);\n  background: var(--nc-sunken);\n  border: 1px solid var(--nc-line);\n  color: var(--nc-ink-mute);\n  font-size: 13px;\n  cursor: text;\n  transition:\n    border-color .14s,\n    background .14s,\n    box-shadow .14s;\n}\n.nc-pagesearch:hover {\n  border-color: var(--nc-line-strong);\n}\n.nc-pagesearch:focus-within {\n  border-color: var(--nc-line-strong);\n  background: var(--nc-surface);\n  box-shadow: 0 0 0 3px var(--nc-sunken);\n}\n.nc-pagesearch .si {\n  color: var(--nc-ink-mute);\n  flex-shrink: 0;\n  display: grid;\n  place-items: center;\n}\n.nc-pagesearch input {\n  flex: 1;\n  min-width: 0;\n  border: 0;\n  background: transparent;\n  outline: none;\n  font: inherit;\n  color: var(--nc-ink);\n}\n.nc-pagesearch input::placeholder {\n  color: var(--nc-ink-mute);\n}\n.nc-pagesearch .kbd {\n  font: 10.5px var(--nc-font-mono);\n  color: var(--nc-ink-mute);\n  background: var(--nc-surface);\n  border: 1px solid var(--nc-line);\n  border-radius: 5px;\n  padding: 2px 6px;\n  flex-shrink: 0;\n}\n.nc-side.collapsed .nc-pagesearch {\n  width: 48px;\n  padding: 0;\n  justify-content: center;\n  cursor: pointer;\n}\n.nc-side.collapsed .nc-pagesearch:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 1px;\n}\n.nc-navlabel {\n  font-size: 10px;\n  letter-spacing: .1em;\n  text-transform: uppercase;\n  color: var(--nc-ink-mute);\n  font-weight: 700;\n  padding: 0 10px;\n  margin: 4px 0 7px;\n}\n.nc-side.collapsed .nc-navlabel {\n  display: none;\n}\n.nc-nav {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  flex: 1;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.nc-nav::-webkit-scrollbar {\n  width: 8px;\n}\n.nc-nav::-webkit-scrollbar-thumb {\n  background: var(--nc-line-strong);\n  border-radius: 6px;\n  border: 2px solid var(--nc-page);\n}\n.nc-navitem {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  height: 44px;\n  padding: 0 13px;\n  border-radius: var(--nc-r-md);\n  border: 1px solid transparent;\n  color: var(--nc-ink-soft);\n  font-size: 14px;\n  font-weight: 500;\n  text-align: left;\n  transition:\n    background .14s,\n    color .14s,\n    border-color .14s;\n}\n.nc-navitem .ni {\n  width: 20px;\n  display: grid;\n  place-items: center;\n  color: var(--nc-ink-mute);\n  flex-shrink: 0;\n}\n.nc-navitem .nl {\n  flex: 1;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-navitem:hover {\n  background: var(--nc-surface);\n  color: var(--nc-ink);\n}\n.nc-navitem:hover .ni {\n  color: var(--nc-ink-soft);\n}\n.nc-navitem.active {\n  background: var(--nc-surface);\n  border-color: var(--nc-line);\n  color: var(--nc-ink);\n  font-weight: 600;\n}\n.nc-navitem.active .ni {\n  color: var(--nc-ink);\n}\n.nc-side.collapsed .nc-navitem {\n  width: 48px;\n  padding: 0;\n  justify-content: center;\n}\n.nc-side.collapsed .nc-navitem .nl {\n  display: none;\n}\n.nc-nav > * {\n  flex-shrink: 0;\n}\n.nc-nav > .nc-navitem.nc-mine {\n  position: sticky;\n  top: 0;\n  z-index: 3;\n  background: var(--nc-frame);\n  box-shadow: 0 3px 0 var(--nc-frame);\n}\n.nc-nav > .nc-navitem.nc-mine:hover,\n.nc-nav > .nc-navitem.nc-mine.active {\n  background: var(--nc-surface);\n}\n.nc-drawer .nc-nav > .nc-navitem.nc-mine {\n  background: var(--nc-surface);\n  box-shadow: 0 3px 0 var(--nc-surface);\n}\n.nc-nav .nc-group {\n  scroll-margin-top: 50px;\n}\n.nc-nav-sep {\n  height: 1px;\n  background: var(--nc-line-soft);\n  margin: 6px 12px;\n}\n.nc-navitem.nc-others .nl {\n  color: var(--nc-ink-2, inherit);\n  opacity: .8;\n}\n.nc-navitem.nc-others .ni {\n  opacity: .7;\n}\n.nc-collapse-row {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.nc-collapse-row .nc-collapse {\n  flex: 1;\n  min-width: 0;\n  margin-bottom: 0;\n}\n.nc-side.collapsed .nc-collapse-row {\n  justify-content: center;\n}\n.neocockpit .nc-customize {\n  width: 34px;\n  height: 34px;\n  flex-shrink: 0;\n  display: grid;\n  place-items: center;\n  border-radius: 10px;\n  color: var(--nc-ink-mute);\n}\n.neocockpit .nc-customize:hover {\n  background: var(--nc-surface);\n  color: var(--nc-ink);\n}\n.neocockpit .nc-customize.on {\n  background: var(--nc-accent-soft);\n  color: var(--nc-accent-deep);\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--nc-accent) 45%, transparent);\n}\n.neocockpit .nc-customize:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 1px;\n}\n.nc-custom {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 10px 6px;\n  background: var(--nc-surface);\n  border: 1px solid var(--nc-line);\n  border-radius: var(--nc-r-md);\n  box-shadow: 0 1px 2px rgba(26, 24, 23, .05);\n}\n.nc-custom-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  padding: 0 0 8px 6px;\n}\n.nc-custom-head .t {\n  min-width: 0;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--nc-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-custom .nc-custom-done {\n  background: var(--nc-ink);\n  color: var(--nc-page);\n  font-size: 12px;\n  font-weight: 600;\n  padding: 6px 10px;\n  border-radius: 9px;\n  flex-shrink: 0;\n}\n.nc-custom .nc-custom-done:hover {\n  opacity: .88;\n}\n.nc-custom-scope {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  padding: 3px;\n  margin: 0 0 4px;\n  background: var(--nc-deep);\n  border-radius: 11px;\n}\n.nc-custom .nc-custom-scope button {\n  min-width: 0;\n  height: 30px;\n  padding: 0 4px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--nc-ink-mute);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-custom .nc-custom-scope button.on {\n  background: var(--nc-surface);\n  color: var(--nc-ink);\n  box-shadow: 0 1px 2px rgba(26, 24, 23, .12);\n  cursor: default;\n}\n.nc-custom-hint {\n  margin: 0 6px 6px;\n  font-size: 11.5px;\n  line-height: 1.4;\n  color: var(--nc-ink-mute);\n}\n.nc-custom-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 40px;\n  padding: 2px 0 2px 6px;\n  border-radius: 11px;\n  color: var(--nc-ink);\n  font-size: 13.5px;\n}\n.nc-custom-row .ni {\n  width: 20px;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\n.nc-custom-name {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  line-height: 1.25;\n}\n.nc-custom-name .nl {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-custom-name small {\n  font-size: 11.5px;\n  color: var(--nc-ink-mute);\n}\n.nc-custom-row.off .nl {\n  color: var(--nc-ink-mute);\n}\n.nc-custom-row.off .ni {\n  opacity: .4;\n  filter: grayscale(1);\n}\n.nc-custom .nc-custom-eye {\n  width: 34px;\n  height: 34px;\n  flex-shrink: 0;\n  display: grid;\n  place-items: center;\n  border-radius: 9px;\n  color: var(--nc-ink);\n}\n.nc-custom .nc-custom-eye:hover {\n  background: var(--nc-deep);\n}\n.nc-custom .nc-custom-row.off .nc-custom-eye {\n  background: var(--nc-deep);\n  color: var(--nc-ink-mute);\n}\n.nc-custom .nc-custom-eye:disabled {\n  cursor: progress;\n}\n.nc-custom .nc-custom-eye[aria-busy=true] {\n  opacity: .55;\n}\n.nc-custom .nc-custom-eye:focus-visible,\n.nc-custom .nc-custom-new:focus-visible,\n.nc-custom .nc-custom-done:focus-visible,\n.nc-custom .nc-custom-scope button:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 1px;\n}\n.nc-custom-lock {\n  width: 34px;\n  height: 34px;\n  flex-shrink: 0;\n  display: grid;\n  place-items: center;\n  color: var(--nc-ink-soft);\n}\n.nc-custom .nc-custom-new {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  height: 40px;\n  margin-top: 4px;\n  padding: 0 8px;\n  border: 1px dashed var(--nc-line-strong);\n  border-radius: 11px;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--nc-accent-deep);\n  text-align: left;\n}\n.nc-custom .nc-custom-new:hover {\n  background: var(--nc-accent-tint);\n}\n.nc-custom-wait {\n  padding: 10px 8px;\n  font-size: 12.5px;\n  color: var(--nc-ink-mute);\n}\n.nc-custom-error {\n  margin: 6px 8px 0;\n  font-size: 12px;\n  line-height: 1.4;\n  color: #a33a2a;\n}\n[data-theme=dark] .nc-custom-error {\n  color: #f0a08f;\n}\n[data-theme=dark] .nc-custom .nc-custom-new {\n  color: var(--nc-accent);\n}\n.nc-custom-note {\n  display: flex;\n  gap: 8px;\n  align-items: flex-start;\n  margin: 10px 6px 0;\n  font-size: 11.5px;\n  line-height: 1.4;\n  color: var(--nc-ink-mute);\n}\n.nc-custom-note svg {\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.nc-group.nc-folded .nc-navitem {\n  padding-left: 22px;\n}\n.nc-side.collapsed .nc-group.nc-folded .nc-navitem {\n  padding-left: 0;\n}\n.nc-side.collapsed .nc-nav-sep {\n  margin: 6px 14px;\n}\n.nc-navitem .nc-caret {\n  width: 7px;\n  height: 7px;\n  margin-left: auto;\n  flex-shrink: 0;\n  border-right: 1.5px solid currentColor;\n  border-bottom: 1.5px solid currentColor;\n  transform: rotate(-45deg);\n  opacity: .45;\n  transition: transform .15s;\n}\n.nc-navitem.open .nc-caret {\n  transform: rotate(45deg);\n}\n.nc-side.collapsed .nc-navitem .nc-caret {\n  display: none;\n}\n.nc-group {\n  display: flex;\n  flex-direction: column;\n}\n.nc-sub {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  margin: 4px 0 6px;\n  padding-left: 38px;\n}\n.nc-sub::before {\n  content: "";\n  position: absolute;\n  left: 23px;\n  top: 2px;\n  bottom: 2px;\n  width: 1px;\n  background: var(--nc-line);\n}\n.nc-subitem {\n  display: block;\n  width: 100%;\n  padding: 7px 10px;\n  border-radius: var(--nc-r-sm);\n  color: var(--nc-ink-mute);\n  font-size: 13.5px;\n  text-align: left;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  transition: background .14s, color .14s;\n}\n.nc-subitem:hover {\n  background: var(--nc-surface);\n  color: var(--nc-ink);\n}\n.nc-subitem.on {\n  color: var(--nc-ink);\n  font-weight: 600;\n}\n.nc-tabbed {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n}\n.nc-tabbed > .nc-navitem {\n  grid-area: 1 / 1;\n  padding-right: 36px;\n}\n.nc-tabbed > .nc-sub {\n  grid-area: 2 / 1;\n}\n.nc-caret-btn {\n  grid-area: 1 / 1;\n  justify-self: end;\n  align-self: stretch;\n  width: 36px;\n  display: grid;\n  place-items: center;\n  padding: 0;\n  border: 0;\n  background: none;\n  color: var(--nc-ink-mute);\n  border-radius: var(--nc-r-md);\n  cursor: pointer;\n}\n.nc-caret-btn:hover {\n  color: var(--nc-ink);\n}\n.nc-caret-btn:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: -2px;\n}\n.nc-caret-btn .nc-caret {\n  width: 7px;\n  height: 7px;\n  border-right: 1.5px solid currentColor;\n  border-bottom: 1.5px solid currentColor;\n  transform: rotate(45deg);\n  margin-top: -4px;\n  transition: transform .15s;\n}\n.nc-caret-btn.open .nc-caret {\n  transform: rotate(225deg);\n  margin-top: 3px;\n}\n.nc-tablist .nc-subitem {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  scroll-margin: 44px 0;\n}\n.nc-tablist .tl {\n  flex: 1 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-tablist .nc-subitem.on {\n  background: var(--nc-hover-strong);\n}\n.nc-tablist .nc-subitem.closed {\n  opacity: .6;\n}\n.nc-tab-count {\n  flex: 0 0 auto;\n  font-size: 11.5px;\n  color: var(--nc-ink-mute);\n  font-variant-numeric: tabular-nums;\n}\n.nc-tab-new {\n  flex: 0 0 auto;\n  font-size: 10.5px;\n  font-weight: 600;\n  color: var(--nc-ink-mute);\n}\n@media (pointer: coarse) {\n  .nc-tablist .nc-subitem {\n    min-height: 44px;\n  }\n  .nc-caret-btn {\n    width: 44px;\n    min-height: 44px;\n  }\n  .nc-tabbed > .nc-navitem {\n    padding-right: 46px;\n    min-height: 44px;\n  }\n  .nc-approvals-trigger {\n    min-height: 44px;\n  }\n  .nc-tasks-trigger,\n  .nc-fav-trigger {\n    min-height: 44px;\n  }\n}\nhtml.neo-touch .nc-tablist .nc-subitem {\n  min-height: 44px;\n}\nhtml.neo-touch .nc-caret-btn {\n  width: 44px;\n  min-height: 44px;\n}\nhtml.neo-touch .nc-tabbed > .nc-navitem {\n  padding-right: 46px;\n  min-height: 44px;\n}\nhtml.neo-touch .nc-approvals-trigger {\n  min-height: 44px;\n}\n.nc-drawer .nc-approvals-trigger {\n  min-height: 44px;\n}\nhtml.neo-touch .nc-tasks-trigger,\n.nc-drawer .nc-tasks-trigger {\n  min-height: 44px;\n}\nhtml.neo-touch .nc-fav-trigger,\n.nc-drawer .nc-fav-trigger {\n  min-height: 44px;\n}\n.nc-foot {\n  margin-top: auto;\n  padding-top: 8px;\n}\n.nc-user {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  width: 100%;\n  padding: 9px 10px;\n  border-radius: var(--nc-r-md);\n  text-align: left;\n}\n.nc-user:hover {\n  background: var(--nc-surface);\n}\n.nc-user .ua {\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  display: grid;\n  place-items: center;\n  color: #fff;\n  font-weight: 700;\n  font-size: 12.5px;\n  overflow: hidden;\n}\n.nc-user .ua img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.nc-user .um {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.nc-user .um .n {\n  font-weight: 600;\n  font-size: 13px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-user .um .e {\n  font-size: 11px;\n  color: var(--nc-ink-mute);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-user .uk {\n  color: var(--nc-ink-mute);\n  flex-shrink: 0;\n}\n.nc-side.collapsed .nc-user {\n  padding: 0;\n  justify-content: center;\n}\n.nc-user {\n  position: relative;\n}\n.nc-user-pip {\n  position: absolute;\n  left: 38px;\n  top: 9px;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--nc-accent);\n  box-shadow: 0 0 0 2px var(--nc-page);\n}\n.nc-side.collapsed .nc-user-pip {\n  left: calc(50% + 9px);\n  top: 0;\n}\n.nc-side.collapsed .nc-user .um,\n.nc-side.collapsed .nc-user .uk {\n  display: none;\n}\n.nc-qs {\n  display: flex;\n  gap: 8px;\n  padding: 6px 4px;\n}\n.nc-qs button {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 7px;\n  border-radius: var(--nc-r-sm);\n  border: 1px solid var(--nc-line);\n  font-size: 12px;\n}\n.nc-qs button:hover {\n  background: var(--nc-sunken);\n}\n.nc-tooltip {\n  position: fixed;\n  transform: translateY(-50%);\n  z-index: 1300;\n  pointer-events: none;\n  background: var(--nc-ink);\n  color: var(--nc-page);\n  font-size: 12.5px;\n  font-weight: 600;\n  padding: 6px 11px;\n  border-radius: 9px;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);\n  white-space: nowrap;\n  animation: nc-tip-in 0.13s cubic-bezier(0.2, 0.7, 0.2, 1);\n}\n@keyframes nc-tip-in {\n  from {\n    opacity: 0;\n    transform: translateY(-50%) translateX(-5px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(-50%) translateX(0);\n  }\n}\n.nc-tooltip.above {\n  transform: translate(-50%, -100%);\n  animation-name: nc-tip-in-above;\n}\n@keyframes nc-tip-in-above {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -100%) translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -100%);\n  }\n}\n.nc-mobilebar {\n  display: none;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  height: 52px;\n  padding: 0 12px;\n  background: var(--nc-surface);\n  border-bottom: 1px solid var(--nc-line);\n  position: sticky;\n  top: 0;\n  z-index: 1005;\n}\n.nc-mobilebar .grow {\n  flex: 1;\n}\n.nc-mobilebar .nc-mobilesearch {\n  flex: 1 1 auto;\n  min-width: 0;\n  max-width: none;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: 38px;\n  padding: 0 12px;\n  border: 1px solid var(--nc-line);\n  border-radius: var(--nc-r-sm);\n  background: var(--nc-page);\n  color: var(--nc-ink-mute);\n  cursor: pointer;\n  overflow: hidden;\n}\n.nc-mobilebar .nc-mobilesearch:hover {\n  border-color: var(--nc-line-strong);\n  background: var(--nc-surface);\n}\n.nc-mobilebar .nc-mobilesearch svg {\n  flex-shrink: 0;\n}\n.nc-mobilebar .nc-mobilesearch .ph {\n  flex: 1;\n  min-width: 0;\n  text-align: left;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-size: 13px;\n}\n.nc-mobilebar .nc-logo-link {\n  display: none;\n}\n.nc-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, .42);\n  z-index: 1099;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity .2s;\n}\n.nc-overlay.open {\n  opacity: 1;\n  pointer-events: auto;\n}\n.nc-drawer {\n  position: fixed;\n  left: 0;\n  top: 0;\n  height: 100vh;\n  width: min(86vw, 300px);\n  z-index: 1100;\n  transform: translateX(-100%);\n  transition: transform .25s cubic-bezier(.2, .7, .2, 1);\n}\n.nc-drawer.open {\n  transform: translateX(0);\n}\n@media (max-width: 767.98px) {\n  .nc-frame {\n    flex-direction: column;\n    padding: 0;\n    gap: 0;\n  }\n  .nc-side.responsive {\n    display: none;\n  }\n  .nc-mobilebar {\n    display: flex;\n  }\n  .nc-panel {\n    border-radius: 0;\n    border: 0;\n    box-shadow: none;\n  }\n  .nc-drawer .nc-side {\n    display: flex;\n    width: 100%;\n    height: 100vh;\n    box-shadow: none;\n    background: var(--nc-surface);\n    padding: 6px 8px 8px;\n  }\n}\n.nc-spa-panel-anchor {\n  position: fixed;\n  top: 56px;\n  z-index: 1056;\n}\n.nc-spa-panel {\n  width: 400px;\n  max-width: calc(100vw - 110px);\n  max-height: min(76vh, 680px);\n  display: flex;\n  flex-direction: column;\n  background: var(--nc-surface);\n  border: 1px solid var(--nc-line);\n  border-radius: 16px;\n  box-shadow: 0 18px 50px rgba(0, 0, 0, .18);\n  overflow: hidden;\n}\n.nc-spa-panel .head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 14px 12px 10px 16px;\n  border-bottom: 1px solid var(--nc-line);\n}\n.nc-spa-panel .head .t {\n  flex: 1;\n  font-size: 17px;\n  font-weight: 700;\n  color: var(--nc-ink);\n}\n.nc-spa-panel .head .open {\n  color: var(--nc-ink-mute);\n  display: grid;\n  place-items: center;\n}\n.nc-spa-panel .head .x {\n  border: none;\n  background: transparent;\n  font-size: 20px;\n  line-height: 1;\n  color: var(--nc-ink-mute);\n  cursor: pointer;\n  flex-shrink: 0;\n  width: 30px;\n  height: 30px;\n  display: grid;\n  place-items: center;\n  border-radius: 8px;\n}\n.nc-spa-panel .head .x:hover {\n  background: var(--nc-deep);\n  color: var(--nc-ink);\n}\n.nc-spa-panel .body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 8px;\n}\n.nc-spa-panel .row {\n  margin: 0;\n}\n.nc-spa-panel .sect {\n  font-size: 10.5px;\n  font-weight: 700;\n  letter-spacing: .07em;\n  text-transform: uppercase;\n  color: var(--nc-ink-mute);\n  padding: 10px 8px 4px;\n}\n.nc-spa-panel .row {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  padding: 9px 8px;\n  border-radius: 10px;\n  color: var(--nc-ink);\n  text-decoration: none;\n  cursor: pointer;\n}\n.nc-spa-panel .row:hover {\n  background: var(--nc-page);\n  text-decoration: none;\n  color: var(--nc-ink);\n}\n.nc-spa-panel .row .av {\n  width: 32px;\n  height: 32px;\n  flex-shrink: 0;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  background: var(--nc-page);\n  color: var(--nc-ink-soft);\n  font-size: 13px;\n  font-weight: 700;\n}\n.nc-spa-panel .head .nc-app-t {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.nc-spa-panel .head .nc-app-t img {\n  width: 22px;\n  height: 22px;\n  flex-shrink: 0;\n}\n.nc-spa-panel .row .av.nc-app-av img {\n  width: 20px;\n  height: 20px;\n}\n.nc-spa-panel .row .main {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.nc-spa-panel .row .s {\n  font-size: 13.5px;\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.nc-spa-panel .row .s.link {\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  font-weight: 500;\n}\n.nc-spa-panel .row .s :is(b, strong) {\n  font-weight: 700;\n}\n.nc-spa-panel .row .m {\n  font-size: 11.5px;\n  color: var(--nc-ink-mute);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.nc-spa-panel .row .badge {\n  min-width: 19px;\n  height: 19px;\n  padding: 0 5px;\n  flex-shrink: 0;\n  border-radius: 999px;\n  background: #b4533a;\n  color: #fff;\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 19px;\n  text-align: center;\n}\n.nc-spa-panel .row .dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: transparent;\n  flex-shrink: 0;\n}\n.nc-spa-panel .row.unread .dot {\n  background: var(--nc-accent);\n}\n.nc-spa-panel .row .arr {\n  color: var(--nc-ink-mute);\n  flex-shrink: 0;\n}\n.nc-spa-panel .empty {\n  padding: 18px 10px;\n  font-size: 12.5px;\n  color: var(--nc-ink-mute);\n  text-align: center;\n}\n.nc-spa-panel .searchbox {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 6px 6px 8px;\n  padding: 9px 12px;\n  border-radius: 12px;\n  background: var(--nc-page);\n  color: var(--nc-ink-mute);\n}\n.nc-spa-panel .searchbox input {\n  flex: 1;\n  border: none;\n  background: transparent;\n  outline: none;\n  font-size: 13px;\n  color: var(--nc-ink);\n}\n.nc-spa-panel .foot {\n  padding: 10px 12px 12px;\n  border-top: 1px solid var(--nc-line);\n}\n.nc-spa-panel .foot .wiki {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 10px;\n  border: 1px solid var(--nc-line);\n  border-radius: 999px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--nc-ink);\n  text-decoration: none;\n}\n.nc-spa-panel .foot .wiki:hover {\n  background: var(--nc-page);\n  text-decoration: none;\n}\n.nc-spa-panel .foot.mail-foot {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.nc-spa-panel .foot .wiki.accent {\n  background: var(--nc-accent);\n  border-color: var(--nc-accent);\n  color: #fff;\n}\n.nc-spa-panel .foot .wiki.accent:hover {\n  background: var(--nc-accent-deep);\n  border-color: var(--nc-accent-deep);\n}\n.nc-spa-panel.nc-mini {\n  width: 300px;\n}\n.nc-spa-panel.nc-mini .row {\n  width: 100%;\n  border: none;\n  background: transparent;\n  text-align: left;\n  font-family: inherit;\n}\n.nc-spa-panel .row {\n  width: 100%;\n  border: none;\n  background: transparent;\n  text-align: left;\n  font-family: inherit;\n}\n.nc-spa-panel .empty .cta {\n  padding: 9px 18px;\n  border: 1px solid var(--nc-accent);\n  border-radius: 999px;\n  background: var(--nc-accent);\n  color: #fff;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  font-family: inherit;\n}\n.nc-spa-panel .empty .cta:hover {\n  filter: brightness(1.08);\n}\n@media (min-width: 768px) and (max-width: 1023.5px) {\n  .nc-collapse {\n    display: none;\n  }\n}\n.nc-ctx-sec {\n  margin-bottom: 6px;\n}\n.nc-ctx-label {\n  font-size: 10.5px;\n  font-weight: 700;\n  letter-spacing: .07em;\n  text-transform: uppercase;\n  color: var(--nc-ink-mute);\n  padding: 10px 12px 4px;\n}\n.nc-ctx-head {\n  display: flex;\n  align-items: center;\n}\n.nc-ctx-head .nc-ctx-label {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  text-align: left;\n}\n.nc-ctx-head .nl {\n  flex: 1;\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-ctx-head .nc-ctx-fold {\n  min-height: 32px;\n  padding: 6px 12px 4px;\n  border-radius: var(--nc-r-md);\n  cursor: pointer;\n}\n.nc-ctx-head .nc-ctx-fold:hover {\n  color: var(--nc-ink);\n}\n.nc-ctx-head .nc-caret {\n  width: 7px;\n  height: 7px;\n  margin: 0 3px 0 1px;\n  flex-shrink: 0;\n  border-right: 1.5px solid currentColor;\n  border-bottom: 1.5px solid currentColor;\n  transform: rotate(-45deg);\n  transition: transform .15s;\n}\n.nc-ctx-head .nc-ctx-fold.open .nc-caret {\n  transform: rotate(45deg);\n}\n.nc-ctx-head .nc-ctx-count {\n  flex-shrink: 0;\n  font-size: 11.5px;\n  font-weight: 500;\n  letter-spacing: 0;\n  text-transform: none;\n  font-variant-numeric: tabular-nums;\n}\n.nc-ctx-head .nc-ctx-headgear {\n  width: 32px;\n  height: 32px;\n  margin-right: 5px;\n  flex-shrink: 0;\n  display: grid;\n  place-items: center;\n  border-radius: 10px;\n  color: var(--nc-ink-mute);\n  cursor: pointer;\n}\n.nc-ctx-head .nc-ctx-headgear:hover {\n  background: var(--nc-surface);\n  color: var(--nc-ink);\n}\n.nc-ctx-head .nc-ctx-fold:focus-visible,\n.nc-ctx-head .nc-ctx-headgear:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 1px;\n}\n.nc-drawer .nc-ctx-head .nc-ctx-fold {\n  min-height: 44px;\n}\n.nc-drawer .nc-ctx-head .nc-ctx-headgear {\n  width: 44px;\n  height: 44px;\n}\n.nc-ctx-badge {\n  margin-left: auto;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: var(--nc-deep);\n  color: var(--nc-ink-soft);\n  font-size: 10.5px;\n  font-weight: 700;\n  line-height: 18px;\n  text-align: center;\n}\n.nc-ctx-badge.accent {\n  background: #c2723f;\n  color: #fff;\n}\n.nc-navitem.nc-drop {\n  background: var(--nc-deep);\n  box-shadow: inset 0 0 0 1.5px #c2723f;\n}\n.nc-navitem .nc-space-count {\n  margin-left: auto;\n  min-width: 22px;\n  height: 22px;\n  padding: 0 7px;\n  flex-shrink: 0;\n  border-radius: 999px;\n  background: #c2723f;\n  color: #fff;\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 22px;\n  text-align: center;\n  font-variant-numeric: tabular-nums;\n}\n.nc-side.collapsed .nc-navitem {\n  position: relative;\n}\n.nc-side.collapsed .nc-navitem .nc-space-count {\n  position: absolute;\n  top: 7px;\n  right: 9px;\n  min-width: 0;\n  width: 8px;\n  height: 8px;\n  padding: 0;\n  font-size: 0;\n  line-height: 0;\n  box-shadow: 0 0 0 2px var(--nc-page);\n}\n.neocockpit {\n  --nc-signal-glow: #ffd1c1;\n}\n[data-theme=dark] .neocockpit {\n  --nc-signal-glow: rgba(245, 93, 26, .46);\n}\n.nc-navitem .ni {\n  position: relative;\n}\n.nc-navitem .ni > img,\n.nc-navitem .ni > svg {\n  position: relative;\n  z-index: 1;\n}\n.nc-halo {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  width: 30px;\n  height: 30px;\n  margin: -15px 0 0 -15px;\n  border-radius: 50%;\n  background: var(--nc-signal-glow);\n  opacity: 0;\n  transform: scale(.6);\n  pointer-events: none;\n  z-index: 0;\n}\n@keyframes nc-signal-breathe {\n  0% {\n    opacity: 0;\n    transform: scale(.6);\n  }\n  12% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  21% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  33.3% {\n    opacity: .4;\n    transform: scale(.88);\n  }\n  45% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  54% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  66.6% {\n    opacity: .4;\n    transform: scale(.88);\n  }\n  78% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  87% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  100% {\n    opacity: .55;\n    transform: scale(.9);\n  }\n}\n@keyframes nc-signal-icon {\n  0%, 33.3%, 66.6%, 100% {\n    transform: scale(1);\n  }\n  12%, 21%, 45%, 54%, 78%, 87% {\n    transform: scale(1.07);\n  }\n}\n@keyframes nc-signal-once {\n  0% {\n    opacity: .55;\n    transform: scale(.9);\n  }\n  35% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  55% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  100% {\n    opacity: .55;\n    transform: scale(.9);\n  }\n}\n@keyframes nc-signal-icon-once {\n  0%, 100% {\n    transform: scale(1);\n  }\n  35%, 55% {\n    transform: scale(1.07);\n  }\n}\n@keyframes nc-signal-out {\n  from {\n    opacity: .55;\n    transform: scale(.9);\n  }\n  to {\n    opacity: 0;\n    transform: scale(.6);\n  }\n}\n.nc-halo.nc-glow-arrive {\n  animation: nc-signal-breathe 4.8s cubic-bezier(.2, 0, 0, 1) both;\n}\n.nc-halo.nc-glow-arrive ~ img,\n.nc-halo.nc-glow-arrive ~ svg {\n  animation: nc-signal-icon 4.8s cubic-bezier(.2, 0, 0, 1) both;\n}\n.nc-halo.nc-glow-remind {\n  animation: nc-signal-once 1.6s cubic-bezier(.2, 0, 0, 1) both;\n}\n.nc-halo.nc-glow-remind ~ img,\n.nc-halo.nc-glow-remind ~ svg {\n  animation: nc-signal-icon-once 1.6s cubic-bezier(.2, 0, 0, 1) both;\n}\n.nc-halo.nc-glow-out {\n  animation: nc-signal-out .32s cubic-bezier(.2, 0, 0, 1) both;\n}\n.nc-signals .nc-iconbtn .nc-count:not(:empty) {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  min-width: 0;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n  border: 0;\n  box-shadow: none;\n}\n.nc-signals .nc-iconbtn .nc-bell-pip,\n.nc-signals .nc-more .nc-more-pip,\n.nc-signals .nc-date-badge {\n  display: none !important;\n}\n.nc-signals .nc-iconbtn .nc-sms-pip {\n  width: 1px;\n  height: 1px;\n  background: none;\n  box-shadow: none;\n}\n.nc-signals .nc-iconbtn::before {\n  content: "";\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  width: 30px;\n  height: 30px;\n  margin: -15px 0 0 -15px;\n  border-radius: 50%;\n  background: var(--nc-signal-glow);\n  opacity: 0;\n  transform: scale(.6);\n  pointer-events: none;\n  z-index: 0;\n}\n.nc-signals .nc-iconbtn > svg {\n  position: relative;\n  z-index: 1;\n}\n.nc-signals .nc-iconbtn.nc-unseen::before,\n.nc-signals .nc-iconbtn.has-unseen::before,\n.nc-signals .nc-iconbtn[data-sms]::before,\n.nc-signals .nc-top.nc-actions-folded:has(.nc-iconbtn[data-sms]) .nc-more::before,\n.nc-signals .nc-top.nc-actions-folded:has(.nc-iconbtn.nc-unseen) .nc-more::before {\n  opacity: .55;\n  transform: scale(.9);\n}\n.nc-signals .nc-iconbtn.nc-breathe::before {\n  animation: nc-signal-breathe 4.8s cubic-bezier(.2, 0, 0, 1) both;\n}\n.nc-signals .nc-iconbtn.nc-breathe > svg {\n  animation: nc-signal-icon 4.8s cubic-bezier(.2, 0, 0, 1) both;\n}\n@media (prefers-reduced-motion: reduce) {\n  .nc-halo,\n  .nc-halo ~ img,\n  .nc-halo ~ svg,\n  .nc-signals .nc-iconbtn::before,\n  .nc-signals .nc-iconbtn > svg {\n    animation: none !important;\n  }\n  .nc-halo.nc-glow-arrive,\n  .nc-halo.nc-glow-remind {\n    opacity: .55;\n    transform: scale(.9);\n  }\n}\n.nc-ctx-footer {\n  margin: 0 6px 4px;\n  padding: 9px 10px;\n  border: 1px solid var(--nc-line);\n  border-radius: 12px;\n  background: var(--nc-surface);\n  flex-shrink: 0;\n}\n.nc-ctx-footer.clickable {\n  cursor: pointer;\n}\n.nc-ctx-footer.clickable:hover {\n  border-color: var(--nc-ink-mute);\n}\n.nc-ctx-footer .row {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--nc-ink);\n  font-size: 12px;\n  font-weight: 600;\n}\n.nc-ctx-footer .bar {\n  height: 4px;\n  border-radius: 999px;\n  background: var(--nc-deep);\n  margin: 7px 0 4px;\n  overflow: hidden;\n}\n.nc-ctx-footer .bar span {\n  display: block;\n  height: 100%;\n  border-radius: 999px;\n  background: var(--nc-accent);\n}\n.nc-ctx-footer .s {\n  font-size: 10.5px;\n  color: var(--nc-ink-mute);\n}\n.nc-dock {\n  display: flex;\n  gap: 4px;\n  width: 100%;\n  flex-shrink: 0;\n  margin-top: 4px;\n  padding: 6px 0 2px;\n  border-top: 1px solid var(--nc-line-soft);\n}\n.nc-dock.nc-dock-stacked {\n  flex-direction: column;\n  align-items: center;\n  width: auto;\n  gap: 3px;\n}\n.neocockpit .nc-dock-btn {\n  position: relative;\n  flex: 1 1 0;\n  min-width: 0;\n  height: 38px;\n  padding: 0;\n  display: grid;\n  place-items: center;\n  border: 1px solid transparent;\n  border-radius: var(--nc-r-sm);\n  color: var(--nc-ink-mute);\n  transition:\n    background .14s,\n    color .14s,\n    border-color .14s;\n}\n.nc-dock.nc-dock-stacked .nc-dock-btn {\n  flex: 0 0 auto;\n  width: 48px;\n  height: 40px;\n}\n.neocockpit .nc-dock-btn:hover {\n  background: var(--nc-surface);\n  color: var(--nc-ink);\n}\n.neocockpit .nc-dock-btn.active {\n  background: var(--nc-surface);\n  border-color: var(--nc-line);\n  color: var(--nc-accent-deep);\n}\n[data-theme=dark] .neocockpit .nc-dock-btn.active {\n  color: var(--nc-accent);\n}\n.nc-dock-btn.active::after {\n  content: "";\n  position: absolute;\n  left: 50%;\n  bottom: 3px;\n  width: 16px;\n  height: 2px;\n  margin-left: -8px;\n  border-radius: 1px;\n  background: currentColor;\n}\n.neocockpit .nc-dock-btn:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 1px;\n}\n.nc-dock-badge {\n  position: absolute;\n  top: 2px;\n  left: calc(50% + 4px);\n  min-width: 15px;\n  max-width: calc(50% - 2px);\n  height: 15px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: #c2723f;\n  color: #fff;\n  font-size: 9.5px;\n  font-weight: 700;\n  line-height: 15px;\n  text-align: center;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  box-shadow: 0 0 0 2px var(--nc-page);\n}\n@media (min-width: 768px) {\n  .nc-frame-host {\n    background: var(--nc-frame) !important;\n    padding: 8px !important;\n    gap: 8px !important;\n    box-sizing: border-box;\n  }\n  .nc-frame-host > *:not(.neocockpit-host):not(.nc-frame-side) {\n    background: var(--nc-surface);\n    border: 1px solid var(--nc-line);\n    border-radius: 18px;\n    overflow: hidden;\n  }\n}\n.nc-frame-host {\n  --nc-frame: #f5f3ef;\n  --nc-surface: oklch(0.995 0.003 80);\n  --nc-line: oklch(0.90 0.012 80);\n}\n[data-theme=dark] .nc-frame-host {\n  --nc-frame: #1b1917;\n  --nc-surface: #171717;\n  --nc-line: #232323;\n}\n.nc-menu .nc-app-tiles {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding: 8px 10px;\n}\n.nc-menu .nc-app-tiles .tile {\n  width: 48px;\n  height: 48px;\n  display: grid;\n  place-items: center;\n  border: 1px solid var(--nc-line);\n  border-radius: 12px;\n  background: var(--nc-surface);\n  cursor: pointer;\n}\n.nc-menu .nc-app-tiles .tile:hover {\n  border-color: var(--nc-accent);\n  background: var(--nc-accent-tint);\n}\n.nc-menu .nc-app-tiles .tile img {\n  width: 33px;\n  height: 33px;\n  object-fit: contain;\n}\n[data-theme=dark] .neocockpit img[src*="/icons/apps/"],\n[data-theme=dark] .neocockpit img[src*="/icons/streamline/"] {\n  filter: invert(1) hue-rotate(180deg);\n}\n[data-theme=dark] .nc-menu .nc-app-tiles .tile {\n  background: rgba(255, 255, 255, 0.06);\n  border-color: rgba(255, 255, 255, 0.08);\n}\n[data-theme=dark] .nc-menu .nc-app-tiles .tile:hover {\n  background: rgba(255, 255, 255, 0.12);\n  border-color: var(--nc-accent);\n}\n.nc-flyout {\n  position: fixed;\n  z-index: 1200;\n  min-width: 210px;\n  max-width: 280px;\n  max-height: 70vh;\n  overflow-y: auto;\n  background: var(--nc-surface);\n  border: 1px solid var(--nc-line);\n  border-radius: 14px;\n  box-shadow: 0 16px 44px rgba(0, 0, 0, .16);\n  padding: 6px;\n}\n.nc-flyout .fh {\n  font-size: 10.5px;\n  font-weight: 700;\n  letter-spacing: .07em;\n  text-transform: uppercase;\n  color: var(--nc-ink-mute);\n  padding: 8px 10px 5px;\n}\n.nc-flyout .fi {\n  display: block;\n  width: 100%;\n  padding: 8px 10px;\n  border: none;\n  background: transparent;\n  border-radius: 9px;\n  text-align: left;\n  font-size: 13px;\n  color: var(--nc-ink);\n  cursor: pointer;\n  font-family: inherit;\n}\n.nc-flyout .fi:hover {\n  background: var(--nc-page);\n}\n.nc-flyout .fi.on {\n  background: var(--nc-accent-tint);\n  color: var(--nc-accent-deep);\n  font-weight: 600;\n}\n.nc-side.collapsed .nc-top .nc-logo-slot {\n  padding: 2px 4px;\n}\n.nc-tooltip {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  max-width: 240px;\n}\n.nc-tooltip .tt {\n  font-weight: 600;\n  white-space: normal;\n}\n.nc-tooltip .ts {\n  font-size: 11px;\n  font-weight: 400;\n  opacity: .75;\n  white-space: normal;\n}\n.nc-rows {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  flex-shrink: 0;\n  margin-top: 6px;\n}\n.nc-side.expanded .nc-rows {\n  padding-right: var(--nc-nav-bar, 0px);\n}\n.nc-railpanel .nc-rows {\n  gap: 2px;\n}\n.neocockpit .nc-rows .nc-navitem {\n  border: 1px solid transparent;\n}\n.neocockpit .nc-rows .nc-navitem.active {\n  border-color: var(--nc-line);\n}\n.nc-side.collapsed .nc-rows {\n  align-items: center;\n}\n.nc-rows .nc-navitem .fc {\n  flex-shrink: 0;\n  min-width: 20px;\n  height: 20px;\n  padding: 0 6px;\n  border-radius: 999px;\n  background: var(--nc-deep);\n  color: var(--nc-ink-soft);\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 20px;\n  text-align: center;\n  font-variant-numeric: tabular-nums;\n}\n.nc-side.collapsed .nc-rows .nc-navitem .fc {\n  position: absolute;\n  top: calc(50% - 17px);\n  right: 6px;\n  min-width: 15px;\n  height: 15px;\n  padding: 0 4px;\n  font-size: 9.5px;\n  line-height: 15px;\n  box-shadow: 0 0 0 2px var(--nc-page);\n}\n.nc-rows .ni img {\n  display: block;\n  width: 18px;\n  height: 18px;\n  object-fit: contain;\n}\n.nc-fav-trigger .ni,\n.nc-fav-trigger:hover .ni,\n.nc-fav-trigger.active .ni {\n  color: #d9a13c;\n}\n.nc-rows .nc-approvals-trigger .fc {\n  background: #c2723f;\n  color: #fff;\n}\n.nc-rows .nc-tasks-trigger[data-tone=news] .fc {\n  background: #c2723f;\n  color: #fff;\n}\n.nc-rows .nc-tasks-trigger[data-tone=urgent] .fc {\n  background: #c2410c;\n  color: #fff;\n}\n.nc-tasks-trigger .nl {\n  flex: 0 0 auto;\n}\n.nc-row-says {\n  flex: 1 1 0;\n  min-width: 0;\n  height: 18px;\n  overflow: hidden;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  column-gap: 8px;\n  font-size: 11.5px;\n  font-weight: 600;\n  line-height: 18px;\n  white-space: nowrap;\n  color: var(--nc-ink-mute);\n}\n.nc-row-says .urgent {\n  color: #c2410c;\n}\n[data-theme=dark] .nc-row-says .urgent {\n  color: #ff9a6b;\n}\n.nc-tasks-trigger .fc {\n  margin-left: auto;\n}\n.nc-approvals-panel .row .m {\n  white-space: normal;\n}\n.nc-approvals-panel .row .amt {\n  flex-shrink: 0;\n  margin-left: auto;\n  padding-left: 8px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--nc-ink);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n@media (max-width: 480px), (pointer: coarse) {\n  .nc-approvals-panel.nc-spa-panel {\n    width: min(100vw - 24px, 340px);\n    max-width: none;\n  }\n  .nc-approvals-panel .row .s {\n    display: -webkit-box;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 2;\n    white-space: normal;\n    overflow-wrap: anywhere;\n  }\n  .nc-approvals-panel .row {\n    min-height: 44px;\n  }\n}\nhtml.neo-touch .nc-approvals-panel.nc-spa-panel {\n  width: min(100vw - 24px, 340px);\n  max-width: none;\n}\nhtml.neo-touch .nc-approvals-panel .row .s {\n  display: -webkit-box;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\nhtml.neo-touch .nc-approvals-panel .row {\n  min-height: 44px;\n}\n.nc-spa-panel .fav-row {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  padding: 0;\n}\n.nc-spa-panel .fav-row .fav-go {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n  border: none;\n  background: transparent;\n  text-align: left;\n  font-family: inherit;\n  padding: 9px 8px;\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--nc-ink);\n}\n.nc-spa-panel .fav-row .fav-go .s {\n  font-size: 13.5px;\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.nc-spa-panel .fav-row .fav-go .m {\n  font-size: 11.5px;\n  color: var(--nc-ink-mute);\n}\n.nc-spa-panel .fav-row .fav-go:hover {\n  background: var(--nc-page);\n}\n.nc-spa-panel .fav-row .fav-x {\n  border: none;\n  background: transparent;\n  color: var(--nc-ink-mute);\n  font-size: 18px;\n  cursor: pointer;\n  flex-shrink: 0;\n  margin: 0;\n  padding: 0;\n  width: 30px;\n  height: 30px;\n  display: grid;\n  place-items: center;\n  border-radius: 8px;\n}\n.nc-spa-panel .fav-row .fav-x:hover {\n  background: var(--nc-deep);\n  color: var(--nc-ink);\n}\n.nc-top.nc-simple-chrome > :not(.nc-brandrow):not(.nc-logo-slot):not(.nc-nora) {\n  display: none !important;\n}\n.nc-top.nc-simple-chrome .nc-brandrow .nc-nora {\n  margin-left: auto;\n}\n.nc-logo-link {\n  display: inline-flex;\n  color: inherit;\n  text-decoration: none;\n  cursor: pointer;\n}\n.nc-logo-link:hover,\n.nc-logo-link:focus {\n  text-decoration: none;\n}\n.nc-logo-link:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 2px;\n  border-radius: 4px;\n}\n.nc-newtab {\n  align-self: flex-start;\n  margin: -6px 0 0 -2px;\n  width: 16px;\n  height: 16px;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  border-radius: 5px;\n  color: var(--nc-ink-mute);\n  opacity: .7;\n  text-decoration: none;\n  transition:\n    opacity .14s,\n    background .14s,\n    color .14s;\n}\n.nc-newtab:hover {\n  opacity: 1;\n  color: var(--nc-ink);\n  background: var(--nc-deep);\n  text-decoration: none;\n}\n.nc-newtab:focus-visible {\n  opacity: 1;\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 1px;\n}\n.neocockpit a.nc-navitem,\n.neocockpit a.nc-subitem {\n  color: inherit;\n  text-decoration: none;\n}\n.neocockpit .nc-menu a.item {\n  text-decoration: none;\n}\n.neocockpit a.nc-navitem:hover,\n.neocockpit a.nc-subitem:hover,\n.neocockpit .nc-menu a.item:hover {\n  text-decoration: none;\n}\n.neocockpit a.nc-navitem:focus-visible,\n.neocockpit a.nc-subitem:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: -2px;\n}\n.nc-side.expanded.nc-railed .nc-top.nc-actions {\n  padding: 8px 10px 4px 10px;\n  row-gap: 4px;\n}\n.nc-side.nc-railed .nc-search,\n.nc-side.nc-railed .nc-pagesearch {\n  height: 36px;\n  margin-bottom: 10px;\n  border-radius: 12px;\n  padding: 0 11px;\n}\n.nc-railbody {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  gap: 4px;\n  position: relative;\n}\n.nc-appdock-wrap {\n  position: relative;\n  flex-shrink: 0;\n}\n.nc-appdock {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 2px;\n  height: 39px;\n  padding: 5px 4px 0;\n  margin-top: 6px;\n  border-top: 1px solid var(--nc-line-soft);\n}\n.nc-appdock-btn {\n  flex: 0 1 36px;\n  min-width: 26px;\n  height: 32px;\n  position: relative;\n  display: grid;\n  place-items: center;\n  border-radius: 9px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--nc-ink-mute);\n  text-decoration: none;\n  cursor: pointer;\n  transition:\n    background .14s,\n    border-color .14s,\n    color .14s;\n}\n.nc-appdock-btn img {\n  width: 20px;\n  height: 20px;\n  object-fit: contain;\n  filter: grayscale(1);\n  opacity: .55;\n  transition: filter .14s, opacity .14s;\n}\n.nc-appdock-btn:hover,\n.nc-appdock-btn:focus-visible {\n  background: var(--nc-surface);\n  color: var(--nc-ink);\n  text-decoration: none;\n}\n.nc-appdock-btn:hover img,\n.nc-appdock-btn:focus-visible img,\n.nc-appdock-btn.active img {\n  filter: none;\n  opacity: 1;\n}\n.nc-appdock-btn.active {\n  background: var(--nc-surface);\n  border-color: var(--nc-line);\n  color: var(--nc-ink);\n  box-shadow: 0 1px 2px rgba(26, 24, 23, .06);\n}\n.nc-appdock-btn:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: -2px;\n}\n[data-theme=dark] .neocockpit .nc-appdock-btn img[src*="/icons/"] {\n  filter: invert(1) hue-rotate(180deg) grayscale(1);\n  opacity: .6;\n}\n[data-theme=dark] .neocockpit .nc-appdock-btn:hover img[src*="/icons/"],\n[data-theme=dark] .neocockpit .nc-appdock-btn:focus-visible img[src*="/icons/"],\n[data-theme=dark] .neocockpit .nc-appdock-btn.active img[src*="/icons/"] {\n  filter: invert(1) hue-rotate(180deg);\n  opacity: 1;\n}\n.nc-appdock-sep {\n  flex: 0 0 1px;\n  width: 1px;\n  height: 16px;\n  background: var(--nc-line);\n}\n.nc-appdock-more.active {\n  background: var(--nc-surface);\n  border-color: var(--nc-line);\n  color: var(--nc-ink);\n}\n.nc-menu.nc-apps-menu,\n.nc-menu.nc-display-menu {\n  left: 0;\n  right: 0;\n  bottom: calc(100% + 6px);\n  min-width: 0;\n  max-height: calc(100vh - 150px);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n.nc-pop-head {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 6px 10px 8px;\n}\n.nc-pop-head .t {\n  font-family:\n    Forum,\n    Georgia,\n    serif;\n  font-size: 19px;\n  line-height: 1.15;\n  color: var(--nc-ink);\n}\n.nc-pop-head .s {\n  font-size: 12px;\n  line-height: 1.35;\n  color: var(--nc-ink-mute);\n}\n.nc-arow {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.nc-arow .item {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.nc-arow .item span {\n  flex: 1;\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-pin {\n  flex: 0 0 28px;\n  width: 28px;\n  height: 26px;\n  display: grid;\n  place-items: center;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--nc-ink-mute);\n  cursor: pointer;\n}\n.nc-pin:hover {\n  background: var(--nc-hover);\n  color: var(--nc-ink);\n}\n.nc-pin.on {\n  color: #aa3700;\n}\n[data-theme=dark] .nc-pin.on {\n  color: #ff8d64;\n}\n.nc-pin.on svg {\n  fill: currentColor;\n}\n.nc-pin[aria-disabled=true] {\n  opacity: .35;\n  cursor: not-allowed;\n}\n.nc-pin:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: -2px;\n}\n.nc-apps-error {\n  margin: 4px 10px 2px;\n  font-size: 12px;\n  line-height: 1.35;\n  color: var(--nc-ink);\n}\n.nc-drow {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  height: 36px;\n  padding: 0 2px 0 10px;\n}\n.nc-drow .lbl {\n  flex: 0 0 50px;\n  font-size: 12.5px;\n  color: var(--nc-ink-mute);\n}\n.nc-drow .nc-mode {\n  flex: 1 1 auto;\n  width: auto;\n  min-width: 0;\n  margin: 0;\n}\n.nc-drow .nc-mode button {\n  flex: 1 1 auto;\n  height: 26px;\n  padding: 0 5px;\n  font-size: 12px;\n}\n.nc-iface.nc-iface-one {\n  position: relative;\n  padding-top: 6px;\n}\n.nc-iface-one .nc-iface-mode button {\n  height: 26px;\n}\n.nc-display-btn {\n  flex: 0 0 34px;\n  width: 34px;\n  height: 32px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border-radius: 10px;\n  background: transparent;\n  color: var(--nc-ink);\n  cursor: pointer;\n}\n.neocockpit .nc-display-btn {\n  border: 1px solid var(--nc-line);\n}\n.nc-display-btn:hover,\n.nc-display-btn.on {\n  background: var(--nc-sunken);\n}\n.nc-display-btn.nc-display-wide {\n  flex: 1 1 auto;\n  width: auto;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n.nc-display-btn:focus-visible {\n  outline: 2px solid var(--nc-accent);\n  outline-offset: 1px;\n}\n.nc-railpanel {\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n.nc-railpanel .nc-nav {\n  gap: 2px;\n}\n.nc-railpanel .nc-navitem {\n  height: 34px;\n  gap: 9px;\n  padding: 0 7px;\n  border-radius: 10px;\n  font-size: 13.5px;\n}\n.nc-railpanel .nc-nav-sep {\n  margin: 4px 9px;\n}\n.nc-railpanel .nc-sub {\n  padding-left: 32px;\n}\n.nc-railpanel .nc-sub::before {\n  left: 18px;\n}\n.nc-railpanel .nc-ctx-footer {\n  margin-top: 6px;\n}\n.nc-panel-head {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  width: 100%;\n  height: 30px;\n  padding: 0 8px;\n  margin-bottom: 2px;\n  border-radius: 9px;\n  background: transparent;\n  text-align: left;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: .06em;\n  text-transform: uppercase;\n  color: var(--nc-ink-mute);\n}\n.nc-panel-head span {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.nc-panel-head:hover {\n  background: var(--nc-surface);\n  color: var(--nc-ink);\n}\n.nc-mode-block.nc-mode-line {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding-top: 4px;\n}\n.nc-mode-line .nc-mode-head {\n  padding: 0 2px 0 8px;\n}\n.nc-mode-line .nc-mode {\n  width: 148px;\n  margin: 0 0 0 auto;\n}\n.nc-mode-line .nc-mode button {\n  height: 24px;\n}\n.nc-foot.nc-foot-line {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  padding-top: 4px;\n}\n.nc-foot.nc-foot-line .nc-user {\n  flex: 1;\n  min-width: 0;\n  padding: 7px 8px;\n  gap: 9px;\n}\n.nc-foot.nc-foot-line .nc-user .ua {\n  width: 32px;\n  height: 32px;\n  font-size: 11.5px;\n}\n.nc-foot-collapse {\n  width: 30px;\n  height: 30px;\n  flex: 0 0 30px;\n  color: var(--nc-ink-mute);\n}\n.nc-prefs.nc-prefs-line {\n  gap: 2px;\n  padding: 2px 2px 6px;\n}\n.nc-prefs-line .nc-pref {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: 34px;\n}\n.nc-prefs-line .nc-pref .lbl {\n  padding: 0 0 0 8px;\n  flex: 1;\n  min-width: 0;\n}\n.nc-prefs-line .nc-pref .seg {\n  flex: 0 0 auto;\n}\n.nc-prefs-line .nc-pref .seg button {\n  flex: 0 0 auto;\n  min-width: 34px;\n  height: 24px;\n  padding: 0 8px;\n}\n.nc-custom-label {\n  padding: 6px 12px 4px;\n  font-size: 10.5px;\n  font-weight: 700;\n  letter-spacing: .08em;\n  text-transform: uppercase;\n  color: var(--nc-ink-mute);\n}\n.nc-size-block .nc-mode button {\n  padding: 0 3px;\n}\n.nc-iface {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding-top: 4px;\n}\n.nc-iface .nc-mode-head {\n  padding: 2px 4px 1px 6px;\n}\n.nc-iface-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.nc-iface .nc-mode {\n  width: auto;\n  margin: 0;\n}\n.nc-iface .nc-mode button {\n  height: 26px;\n  display: inline-grid;\n  place-items: center;\n  padding: 0 4px;\n}\n.nc-iface-mode {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.nc-iface-size {\n  flex: 0 0 auto;\n}\n.nc-iface-size button {\n  flex: 0 0 30px;\n  width: 30px;\n  padding: 0;\n}\n.nc-iface-icons {\n  flex: 1 1 0;\n  min-width: 0;\n}\n.nc-iface .nc-a {\n  font-weight: 700;\n  line-height: 1;\n}\n.nc-iface .nc-a-big {\n  font-size: 15px;\n}\n.nc-iface .nc-a-small {\n  font-size: 11px;\n}\n.nc-iface .nc-mode:not([data-track=mode]) button.on {\n  background: var(--nc-accent-soft);\n  color: var(--nc-accent-deep);\n  box-shadow: none;\n}\n.nc-menu .item .nc-um-count {\n  margin-left: auto;\n  min-width: 20px;\n  height: 20px;\n  padding: 0 6px;\n  flex-shrink: 0;\n  border-radius: 999px;\n  background: #f55d1a;\n  color: #141414;\n  font-size: 10.5px;\n  font-weight: 700;\n  line-height: 20px;\n  text-align: center;\n  font-variant-numeric: tabular-nums;\n}\n.nc-menu .item .nc-um-tag {\n  margin-left: auto;\n  padding: 5px 8px;\n  flex-shrink: 0;\n  border-radius: 999px;\n  background: var(--nc-accent-soft);\n  color: var(--nc-accent-deep);\n  font-size: 11.5px;\n  font-weight: 600;\n  line-height: 1;\n  white-space: nowrap;\n}\n');

// src/NeoCockpit.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var FiduciaryIcon = (props) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", ...props, children: [
  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M16 10H4V6h11a1 1 0 0 1 1 1v3z", opacity: ".5" }),
  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M21 18H4v-8h17a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1z" }),
  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M3 22a1 1 0 0 1-1-.999V3a1 1 0 0 1 2 0v18a1 1 0 0 1-.999 1H3z", opacity: ".25" })
] });
var lucideIconMap = {
  "activity": import_lucide_react2.Activity,
  "banknote": import_lucide_react2.Banknote,
  "bar-chart-2": import_lucide_react2.BarChart2,
  "bar-chart-3": import_lucide_react2.BarChart3,
  "book-open": import_lucide_react2.BookOpen,
  "briefcase": import_lucide_react2.Briefcase,
  "building-2": import_lucide_react2.Building2,
  "calculator": import_lucide_react2.Calculator,
  "calendar-days": import_lucide_react2.CalendarDays,
  "chart-pie": import_lucide_react2.PieChart,
  "credit-card": import_lucide_react2.Banknote,
  "factory": import_lucide_react2.Factory,
  "fiduciary": FiduciaryIcon,
  "file-text": import_lucide_react2.FileText,
  "globe": import_lucide_react2.Globe,
  "graduation-cap": import_lucide_react2.GraduationCap,
  "hand-coins": import_lucide_react2.HandCoins,
  "headphones": import_lucide_react2.Headphones,
  "home": import_lucide_react2.Home,
  "landmark": import_lucide_react2.Landmark,
  "layout-grid": import_lucide_react2.LayoutGrid,
  "life-buoy": import_lucide_react2.Headphones,
  "list-checks": import_lucide_react2.ListChecks,
  "package": import_lucide_react2.Package,
  "pie-chart": import_lucide_react2.PieChart,
  "receipt": import_lucide_react2.Receipt,
  "scale": import_lucide_react2.Scale,
  "settings": import_lucide_react2.Settings,
  "shopping-bag": import_lucide_react2.ShoppingBag,
  "shopping-cart": import_lucide_react2.ShoppingCart,
  "sliders-horizontal": import_lucide_react2.SlidersHorizontal,
  "star": import_lucide_react2.Star,
  "store": import_lucide_react2.Store,
  "tag": import_lucide_react2.Tag,
  "trending-up": import_lucide_react2.TrendingUp,
  "trophy": import_lucide_react2.Trophy,
  "clock": import_lucide_react2.Clock,
  "cloud": import_lucide_react2.Cloud,
  "inbox": import_lucide_react2.Inbox,
  "trash": import_lucide_react2.Trash2,
  "trash-2": import_lucide_react2.Trash2,
  "gallery-vertical-end": import_lucide_react2.GalleryVerticalEnd,
  "search": import_lucide_react2.Search,
  "building": import_lucide_react2.Building2,
  "bell": import_lucide_react2.Bell,
  "mail": import_lucide_react2.Mail,
  "route": import_lucide_react2.Route,
  "circle-help": import_lucide_react2.HelpCircle,
  "help-circle": import_lucide_react2.HelpCircle,
  "headset": import_lucide_react2.Headphones,
  "ticket": import_lucide_react2.Ticket,
  "contact": import_lucide_react2.Contact,
  "contact-2": import_lucide_react2.Contact,
  "phone": import_lucide_react2.Phone,
  "layout-dashboard": import_lucide_react2.LayoutDashboard,
  "sticky-note": import_lucide_react2.StickyNote,
  "check-square": import_lucide_react2.CheckSquare,
  "notebook": import_lucide_react2.StickyNote,
  "message-square": import_lucide_react2.MessageSquare,
  "book": import_lucide_react2.Book,
  "database": import_lucide_react2.Database,
  "database-zap": import_lucide_react2.DatabaseZap,
  "rocket": import_lucide_react2.Rocket,
  "git-branch": import_lucide_react2.GitBranch,
  "user-check": import_lucide_react2.UserCheck,
  "users": import_lucide_react2.Users,
  "wallet": import_lucide_react2.Wallet,
  "warehouse": import_lucide_react2.Warehouse,
  "wrench": import_lucide_react2.Wrench,
  // //// Neoffice: calendar/meet sidebar icons (visibility toggle, create, share) ////
  "eye": import_lucide_react2.Eye,
  "eye-off": import_lucide_react2.EyeOff,
  "plus": import_lucide_react2.Plus,
  "user-plus": import_lucide_react2.UserPlus,
  "share-2": import_lucide_react2.Share2,
  "calendar": import_lucide_react2.Calendar,
  "calendar-plus": import_lucide_react2.Plus,
  // //// Neoffice: the entries of a module drawn in the sidebar (neo_sidebar_tabs, the remote assistance boards) ////
  "screen-share": import_lucide_react2.ScreenShare,
  "server": import_lucide_react2.Server,
  "repeat": import_lucide_react2.Repeat,
  "moon": import_lucide_react2.Moon,
  "presentation": import_lucide_react2.Presentation,
  "archive": import_lucide_react2.Archive,
  "hard-drive": import_lucide_react2.HardDrive,
  "network": import_lucide_react2.Network,
  "at-sign": import_lucide_react2.AtSign,
  "send": import_lucide_react2.Send,
  "brain": import_lucide_react2.Brain,
  "message-circle": import_lucide_react2.MessageCircle,
  "camera": import_lucide_react2.Camera,
  "key-round": import_lucide_react2.KeyRound,
  "heart-pulse": import_lucide_react2.HeartPulse,
  "package-plus": import_lucide_react2.PackagePlus,
  "signpost": import_lucide_react2.Signpost,
  "sparkles": import_lucide_react2.Sparkles,
  "refresh-cw": import_lucide_react2.RefreshCw,
  "external-link": import_lucide_react2.ExternalLink,
  "map-pin": import_lucide_react2.MapPin,
  // //// Neoffice: the folders of a mailbox the webmail lends the cockpit (pageNav.ts, Neodesk plan W1) ////
  "folder": import_lucide_react2.Folder,
  "file-pen": import_lucide_react2.FilePen,
  "shield-alert": import_lucide_react2.ShieldAlert,
  // //// Neoffice: the rows of the site builder, the CRM and the shop's administration. A name that is not here is drawn as a
  // plain circle: the four first rows of the builder had no icon of their own (31.12.2026) ////
  "files": import_lucide_react2.Files,
  "image": import_lucide_react2.Image,
  "layout-template": import_lucide_react2.LayoutTemplate,
  "newspaper": import_lucide_react2.Newspaper,
  "palette": import_lucide_react2.Palette,
  "puzzle": import_lucide_react2.Puzzle,
  "house": import_lucide_react2.Home,
  "layout-panel-left": import_lucide_react2.LayoutPanelLeft,
  "target": import_lucide_react2.Target,
  "blocks": import_lucide_react2.Blocks,
  "circle": import_lucide_react2.Circle
};
var legacyIconMap = {
  "accounting": import_lucide_react2.Calculator,
  "income": import_lucide_react2.TrendingUp,
  "expenses": import_lucide_react2.TrendingDown,
  "assets": import_lucide_react2.Briefcase,
  "receivables": import_lucide_react2.ArrowRight,
  "payables": import_lucide_react2.ArrowRight,
  "money-coins-1": import_lucide_react2.DollarSign,
  "sell": import_lucide_react2.ShoppingCart,
  "selling": import_lucide_react2.ShoppingCart,
  "buying": import_lucide_react2.Package,
  "crm": import_lucide_react2.Target,
  "customer": import_lucide_react2.Users,
  "users": import_lucide_react2.Users,
  "stock": import_lucide_react2.Package,
  "organization": import_lucide_react2.Factory,
  "manufacturing": import_lucide_react2.Factory,
  "tag": import_lucide_react2.Tag,
  "hr": import_lucide_react2.Users,
  "assign": import_lucide_react2.Users,
  "project": import_lucide_react2.FolderOpen,
  "list": import_lucide_react2.ListOrdered,
  "support": import_lucide_react2.Headphones,
  "quality": import_lucide_react2.Award,
  "setting": import_lucide_react2.Settings,
  "settings": import_lucide_react2.Settings,
  "tool": import_lucide_react2.Wrench,
  "integration": import_lucide_react2.Layers,
  "getting-started": import_lucide_react2.Star,
  "file": import_lucide_react2.FileText,
  "folder-normal": import_lucide_react2.FolderOpen,
  "filter": import_lucide_react2.Filter,
  "edit": import_lucide_react2.Edit,
  "add": import_lucide_react2.Plus,
  "menu": import_lucide_react2.Menu,
  "down": import_lucide_react2.ChevronDown,
  "message-1": import_lucide_react2.MessageSquare,
  "external-link": import_lucide_react2.ExternalLink,
  "image": import_lucide_react2.Image,
  "website": import_lucide_react2.Globe,
  "web": import_lucide_react2.Globe,
  "education": import_lucide_react2.BookOpen,
  "refresh": import_lucide_react2.RefreshCw,
  "map": import_lucide_react2.MapPin,
  "star": import_lucide_react2.Star,
  "milestone": import_lucide_react2.FileCheck,
  "mark-as-read": import_lucide_react2.CheckSquare,
  "group-by": import_lucide_react2.LayoutGrid,
  "table": import_lucide_react2.LayoutGrid,
  "change": import_lucide_react2.RefreshCw,
  "non-profit": import_lucide_react2.CalendarDays,
  "default": import_lucide_react2.Circle
};
var getIcon = (iconName) => {
  if (!iconName) return import_lucide_react2.Circle;
  if (iconName.startsWith("lucide-")) return lucideIconMap[iconName.slice(7)] || import_lucide_react2.Circle;
  return legacyIconMap[iconName] || import_lucide_react2.Circle;
};
var tr = (text2, args, context) => {
  const w = window;
  let s = typeof w.__ === "function" ? w.__(text2, args, context) : text2;
  if (args && s === text2) s = text2.replace(/\{(\d+)\}/g, (_, i) => String(args[+i] ?? ""));
  return s;
};
var touchApi = () => {
  const t = window.neoffice_touch;
  if (!t) return null;
  const complet = ["on", "off", "auto", "active", "decided"].every((k) => typeof t[k] === "function");
  return complet ? t : null;
};
var sizeApi = () => {
  const t = window.neoffice_size;
  if (!t) return null;
  const complet = ["now", "set", "decided"].every((k) => typeof t[k] === "function");
  return complet ? t : null;
};
var ALL_APP = "__all__";
var csrfToken = () => {
  if (typeof window === "undefined") return "";
  const w = window;
  return w.frappe?.csrf_token || w.csrf_token || "";
};
function detectEnv() {
  if (typeof window === "undefined") return "spa";
  const w = window;
  if (w.__FRAPPE_INTEGRATION__ === true) return "spa";
  if (w.frappe?.set_route) return "desk";
  return "spa";
}
var computeAbbr = (name) => {
  if (!name) return "?";
  const words = name.trim().split(/\s+/).filter(Boolean);
  return ((words[0]?.[0] || "") + (words[1]?.[0] || "")).toUpperCase() || "?";
};
var colorFromName = (name) => {
  if (!name) return "#94a3b8";
  let h = 0;
  for (let i = 0; i < name.length; i++) h = h * 31 + name.charCodeAt(i) >>> 0;
  return `hsl(${h % 360}, 52%, 52%)`;
};
var formatTime = () => (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
var LogoLink = ({ onClick, href, mark = false, height, src, alt }) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
  "a",
  {
    href,
    className: "nc-logo-link",
    title: alt || "Neoffice",
    "aria-label": alt || "Neoffice",
    onClick: (e) => {
      if (!onClick || href && !plainClick(e)) return;
      e.preventDefault();
      onClick();
    },
    children: src ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src, alt: alt || "", style: { height: height ? height + "px" : void 0, width: "auto" } }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(NeoLogo, { mark, height })
  }
);
var linkTo = (href, go) => ({
  href,
  onClick: (e) => {
    if (!plainClick(e)) return;
    e.preventDefault();
    go();
  }
});
var THEME_ICONS = "/assets/neoffice_theme/icons/streamline/";
function ThemeIcon({ name, fallback, size }) {
  const [missing, setMissing] = (0, import_react3.useState)(false);
  return missing ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, { children: fallback }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "img",
    {
      src: `${THEME_ICONS}${name}.svg`,
      alt: "",
      onError: () => setMissing(true),
      style: size ? { width: size, height: size, objectFit: "contain" } : void 0
    }
  );
}
function DateWidget({ tr: tr2, locale, eventCount, onClick }) {
  const [now, setNow] = (0, import_react3.useState)(() => /* @__PURE__ */ new Date());
  (0, import_react3.useEffect)(() => {
    const id = setInterval(() => setNow(/* @__PURE__ */ new Date()), 2e4);
    return () => clearInterval(id);
  }, []);
  const day = now.getDate();
  const frac = (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86400;
  const R = 15, C = 2 * Math.PI * R;
  const weekday = now.toLocaleDateString(locale, { weekday: "long" });
  const month = now.toLocaleDateString(locale, { month: "short" });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const time = now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", hour12: false });
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "nc-date", onClick, title: tr2("Calendar"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "nc-date-ring", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { viewBox: "0 0 36 36", width: "30", height: "30", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "18", cy: "18", r: R, fill: "none", stroke: "var(--nc-line)", strokeWidth: "2.6" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "circle",
          {
            cx: "18",
            cy: "18",
            r: R,
            fill: "none",
            stroke: "var(--nc-accent)",
            strokeWidth: "2.6",
            strokeLinecap: "round",
            strokeDasharray: C,
            strokeDashoffset: C * (1 - frac),
            transform: "rotate(-90 18 18)"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-date-day", children: day }),
      eventCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-date-badge", children: eventCount })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "nc-date-text", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "d", children: [
        cap(weekday),
        " ",
        day,
        " ",
        month
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "t", children: time })
    ] })
  ] });
}
var decodePath = (path) => {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
};
var pagePath = () => decodePath(deskPath(location.pathname, deskRouter()));
var currentPath = () => pagePath() + location.hash;
function MenuList({ children }) {
  const list = (0, import_react3.useRef)(null);
  (0, import_react3.useEffect)(() => {
    const nav = list.current;
    if (!nav || typeof ResizeObserver === "undefined") return;
    const seen = new ResizeObserver(() => nav.parentElement?.style.setProperty("--nc-nav-bar", `${nav.offsetWidth - nav.clientWidth}px`));
    seen.observe(nav);
    return () => seen.disconnect();
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("nav", { ref: list, className: "nc-nav", style: { marginTop: 4 }, children });
}
function NeoCockpit({ env: envProp, onNavigate, homeUrl = "/app/home", onNora, onBell, onSynk, onHelp, defaultApp, surfaceApp, tabApp, utilities, contextNav, contextFooter, onSearch, searchKbd, children, layout = "shell", className } = {}) {
  const env = envProp ?? detectEnv();
  const boot = typeof window !== "undefined" ? window.frappe?.boot : void 0;
  const [pinned, setPinned] = (0, import_react3.useState)(() => {
    try {
      return JSON.parse(localStorage.getItem("neocockpit-pinned") || "true");
    } catch {
      return true;
    }
  });
  const [workspaces, setWorkspaces] = (0, import_react3.useState)([]);
  const [apps, setApps] = (0, import_react3.useState)([]);
  const [currentApp, setCurrentApp] = (0, import_react3.useState)(() => localStorage.getItem("neocockpit-app") || "");
  const [appMenuOpen, setAppMenuOpen] = (0, import_react3.useState)(false);
  const [userMenuOpen, setUserMenuOpen] = (0, import_react3.useState)(false);
  const [displayOpen, setDisplayOpen] = (0, import_react3.useState)(false);
  const [mobileOpen, setMobileOpen] = (0, import_react3.useState)(false);
  const [moreOpen, setMoreOpen] = (0, import_react3.useState)(false);
  const [narrow, setNarrow] = (0, import_react3.useState)(false);
  (0, import_react3.useEffect)(() => {
    if (typeof matchMedia === "undefined") return;
    const mq = matchMedia("(min-width: 768px) and (max-width: 1023.5px)");
    const apply = () => setNarrow(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  const [hiddenAlert, setHiddenAlert] = (0, import_react3.useState)(false);
  const [openGroup, setOpenGroup] = (0, import_react3.useState)("");
  const [flyout, setFlyout] = (0, import_react3.useState)(null);
  const flyRef = (0, import_react3.useRef)(null);
  (0, import_react3.useLayoutEffect)(() => {
    const el = flyRef.current;
    if (!el || !flyout) return;
    const over = el.getBoundingClientRect().bottom - (window.innerHeight - 12);
    if (over > 0) el.style.top = `${Math.max(60, el.getBoundingClientRect().top - over)}px`;
  }, [flyout]);
  const flyTimer = (0, import_react3.useRef)(null);
  const flyKeep = () => {
    if (flyTimer.current) {
      clearTimeout(flyTimer.current);
      flyTimer.current = null;
    }
  };
  const flyClose = () => {
    flyKeep();
    flyTimer.current = setTimeout(() => setFlyout(null), 260);
  };
  const [favorites, setFavorites] = (0, import_react3.useState)([]);
  (0, import_react3.useEffect)(() => {
    const load2 = () => {
      fetchFavorites().then(setFavorites).catch(() => {
      });
    };
    load2();
    window.addEventListener("nf-favorites-changed", load2);
    return () => window.removeEventListener("nf-favorites-changed", load2);
  }, []);
  const { queue: approvals, reread: rereadApprovals } = useApprovals();
  const tasks = useTasks();
  const taskWords = rowWords(tasks.counts, tr);
  const taskTip = rowTip(tasks.counts, tr);
  const sms = useSms(homeUrl);
  const [openPanel, setOpenPanel] = (0, import_react3.useState)(null);
  (0, import_react3.useEffect)(() => {
    if (openPanel) setMobileOpen(false);
  }, [openPanel]);
  const help = onHelp && (() => {
    setMobileOpen(false);
    onHelp();
  });
  (0, import_react3.useEffect)(() => {
    if (openPanel === "approvals" && !rowShown(approvals)) setOpenPanel(null);
  }, [openPanel, approvals]);
  (0, import_react3.useEffect)(() => {
    if (openPanel === "approvals") rereadApprovals();
  }, [openPanel, rereadApprovals]);
  const spaPanels = env === "spa";
  const { events, todayCount } = useDayEvents();
  const { reminders } = useDayReminders();
  const dateLocale = boot?.lang || (typeof navigator !== "undefined" ? navigator.language : "fr") || "fr";
  const lightMessaging = spaPanels && !onSynk && hasMessaging(boot);
  const spaSynkCount = useUnreadSynk(lightMessaging);
  const spaNotifCount = useUnreadNotifications(spaPanels && !onBell);
  const wikiUrl = boot?.neoffice_wiki_url || "https://neoservice.neoffice.me/wiki";
  const accountUrl = boot?.neoffice_account_url || "https://compte.neoffice.ch/";
  const accountLink = boot?.neoffice_account_link;
  const surfaceTiles = (0, import_react3.useMemo)(() => {
    const list = boot?.surface_apps || [];
    return list.filter((t) => t.route && t.name !== surfaceApp?.name);
  }, [boot, surfaceApp?.name]);
  const appTiles = (0, import_react3.useMemo)(() => {
    const list = boot?.surface_apps || [];
    return list.filter((t) => t.route);
  }, [boot]);
  const [time, setTime] = (0, import_react3.useState)(formatTime);
  const [route, setRoute] = (0, import_react3.useState)(() => typeof location !== "undefined" ? currentPath() : "");
  const [interfaceMode] = (0, import_react3.useState)(() => boot?.neo_mode || boot?.neoffice_settings?.interface_mode || boot?.user?.view_interface || "Advanced");
  const hasModes = Boolean(boot?.neo_mode);
  const [formWidth, setFormWidth] = (0, import_react3.useState)(() => boot?.user?.form_width || "Standard");
  const [touchMode, setTouchMode] = (0, import_react3.useState)(() => {
    const t = touchApi();
    if (!t || !t.decided()) return "auto";
    return t.active() ? "on" : "off";
  });
  const [textSize, setTextSize] = (0, import_react3.useState)(() => sizeApi()?.now() ?? "normal");
  const [colorMode, setColorMode] = (0, import_react3.useState)(() => {
    const deskTheme = boot?.user?.desk_theme;
    if (deskTheme === "Light") return "light";
    if (deskTheme === "Dark") return "dark";
    if (deskTheme === "Automatic") return "system";
    try {
      return localStorage.getItem("neocockpit-colormode") || "system";
    } catch {
      return "system";
    }
  });
  const isSimple = interfaceMode === "Simple" || interfaceMode === "Simplified";
  const [modeOnItsWay, setModeOnItsWay] = (0, import_react3.useState)(null);
  const shownSimple = modeOnItsWay ? modeOnItsWay === "Simple" : isSimple;
  const isGuest = boot?.user?.name === "Guest";
  const isPortal = !isGuest && boot?.user?.portal === true;
  const deskless = isGuest || isPortal;
  const canConfigureCompany = (() => {
    const user = boot?.user;
    if (Array.isArray(user?.can_read)) return user.can_read.includes("Neoffice Company Settings");
    return Boolean(user?.roles?.some(
      (r) => ["System Manager", "Administrator", "Admin", "Accounts Manager"].includes(r)
    ));
  })();
  const canManageDevices = canManageKiosks(boot);
  const showWebsite = hasWebsite(boot);
  const userMenu = (0, import_react3.useMemo)(() => userMenuEntries(boot), [boot]);
  const pageNav = (0, import_react3.useSyncExternalStore)(subscribePageNav, getPageNav, getPageNav);
  const lent = shownPageNav(pageNav, route, env === "desk");
  const navSections = lent ? lent.nav : contextNav;
  const navFooter = lent ? lent.footer : contextFooter;
  const pageDock = dockOf(lent);
  const pageSearch = searchOf(lent);
  const surfaceNavActive = () => Boolean(lent) || Boolean(surfaceApp && currentApp === surfaceApp.name && contextNav);
  const surfaceEntry = env !== "desk" && surfaceApp && !contextNav ? surfaceApp.name : "";
  const expanded = pinned;
  const tabAppName = surfaceApp?.name || tabApp;
  (0, import_react3.useEffect)(() => {
    if (!tabAppName || !boot) return;
    return keepNeofficeTab(document, themeIconFor(boot, tabAppName));
  }, [boot, tabAppName]);
  (0, import_react3.useEffect)(() => {
    if (!boot) return;
    const pages = (boot.sidebar_pages?.pages || []).filter((p) => !p.parent_page && (p.public === true || p.public === 1));
    setWorkspaces(pages);
    let appData = boot.app_data || [];
    if (surfaceApp && !appData.some((a) => a.app_name === surfaceApp.name)) {
      const icon = appIconOf(boot, surfaceApp);
      appData = [
        { app_name: surfaceApp.name, app_title: surfaceApp.title, app_logo_url: icon, workspaces: [] },
        ...appData
      ];
    }
    setApps(appData);
    if (appData.length) {
      const pin = defaultApp || surfaceApp && surfaceApp.name;
      if (pin && (pin === ALL_APP || appData.some((a) => a.app_name === pin))) {
        setCurrentApp(pin);
        return;
      }
      const saved = localStorage.getItem("neocockpit-app");
      const ok = saved && (saved === ALL_APP || appData.some((a) => a.app_name === saved));
      setCurrentApp(ok ? saved : appData[0].app_name);
    }
  }, [boot]);
  (0, import_react3.useEffect)(() => {
    if (currentApp) localStorage.setItem("neocockpit-app", currentApp);
  }, [currentApp]);
  (0, import_react3.useEffect)(() => {
    localStorage.setItem("neocockpit-pinned", JSON.stringify(pinned));
  }, [pinned]);
  (0, import_react3.useEffect)(() => {
    if (pinned) setMoreOpen(false);
  }, [pinned]);
  (0, import_react3.useEffect)(() => {
    const check = () => {
      const synk = document.querySelector(".nc-side .nc-synk .nc-count");
      const help2 = document.querySelector(".nc-side .nc-help");
      setHiddenAlert(!!(synk && synk.textContent || document.querySelector(".nc-side .nc-synk .nc-sms-pip") || //// Neoffice — an SMS answered, behind the folded « … » (#4282)
      help2 && (help2.querySelector(".nc-count")?.textContent || help2.classList.contains("nc-glow"))));
    };
    const top = document.querySelector(".nc-side .nc-top");
    if (!top || typeof MutationObserver === "undefined") return;
    const obs = new MutationObserver(check);
    obs.observe(top, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class"] });
    check();
    return () => obs.disconnect();
  }, []);
  (0, import_react3.useEffect)(() => {
    const id = setInterval(() => setTime(formatTime()), 6e4);
    return () => clearInterval(id);
  }, []);
  (0, import_react3.useEffect)(() => {
    void loadAssist();
  }, []);
  (0, import_react3.useEffect)(() => {
    void loadPhone();
  }, []);
  (0, import_react3.useEffect)(() => {
    document.body.classList.toggle("simplified_view", isSimple);
  }, [isSimple]);
  const applyColorModeToDom = (0, import_react3.useCallback)((mode) => {
    const html = document.documentElement;
    const sysDark = typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;
    html.setAttribute("data-theme-mode", mode === "system" ? "automatic" : mode);
    html.setAttribute("data-theme", mode === "system" ? sysDark ? "dark" : "light" : mode);
  }, []);
  (0, import_react3.useEffect)(() => {
    applyColorModeToDom(colorMode);
  }, [colorMode, applyColorModeToDom]);
  (0, import_react3.useEffect)(() => {
    document.body.classList.remove("form-width-large", "form-width-full");
    if (formWidth === "Large") document.body.classList.add("form-width-large");
    else if (formWidth === "Full Width") document.body.classList.add("form-width-full");
  }, [formWidth]);
  (0, import_react3.useEffect)(() => {
    const onStorage = (e) => {
      if (e.key !== "neocockpit-colormode" && e.key !== "theme_active") return;
      let mode = "system";
      try {
        mode = localStorage.getItem("neocockpit-colormode") || "system";
      } catch {
      }
      setColorMode(mode);
      applyColorModeToDom(mode);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [applyColorModeToDom]);
  (0, import_react3.useEffect)(() => {
    const update = () => setRoute(currentPath());
    window.addEventListener("popstate", update);
    window.addEventListener("hashchange", update);
    const fr = window.frappe?.router;
    fr?.on?.("change", update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener("hashchange", update);
      fr?.off?.("change", update);
    };
  }, []);
  const [tip, setTip] = (0, import_react3.useState)(null);
  const showTip = (text2, sub, above = false) => (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTip(above ? { text: text2, sub, x: r.left + r.width / 2, y: r.top - 8, above } : { text: text2, sub, x: r.right + 10, y: r.top + r.height / 2 });
  };
  const hideTip = () => setTip(null);
  const tipProps = (text2, sub, above = false) => ({ onMouseEnter: showTip(text2, sub, above), onMouseLeave: hideTip });
  (0, import_react3.useEffect)(() => {
    if (!appMenuOpen) setTip(null);
  }, [appMenuOpen]);
  (0, import_react3.useEffect)(() => {
    if (!displayOpen) setTip(null);
  }, [displayOpen]);
  const dockShown = Boolean(pageDock);
  const pageSearchShown = Boolean(pageSearch);
  (0, import_react3.useEffect)(() => {
    setTip(null);
  }, [dockShown, pageSearchShown]);
  const tipRef = (0, import_react3.useRef)(null);
  (0, import_react3.useLayoutEffect)(() => {
    const el = tipRef.current;
    if (!el || !tip) return;
    const r = el.getBoundingClientRect();
    const margin = 6;
    if (r.left < margin) el.style.left = `${tip.x + margin - r.left}px`;
    else if (r.right > window.innerWidth - margin) el.style.left = `${tip.x - (r.right - (window.innerWidth - margin))}px`;
  }, [tip]);
  const rootRef = (0, import_react3.useRef)(null);
  const switchRef = (0, import_react3.useRef)(null);
  const menusOpenRef = (0, import_react3.useRef)({ app: false, any: false, approvals: false });
  const approvalsRowRef = (0, import_react3.useRef)(null);
  menusOpenRef.current = { app: appMenuOpen, any: appMenuOpen || userMenuOpen || displayOpen, approvals: openPanel === "approvals" };
  (0, import_react3.useEffect)(() => {
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) {
        setAppMenuOpen(false);
        setUserMenuOpen(false);
        setDisplayOpen(false);
        setOpenPanel(null);
        setFlyout(null);
      }
    };
    const onKey = (e) => {
      if (closesOnEscape(e.key, menusOpenRef.current.approvals)) {
        const row = approvalsRowRef.current;
        setOpenPanel(null);
        setTimeout(() => giveFocusBack(row), 0);
      }
      if (!closesOnEscape(e.key, menusOpenRef.current.any)) return;
      const button = menusOpenRef.current.app ? switchRef.current : null;
      setAppMenuOpen(false);
      setUserMenuOpen(false);
      setDisplayOpen(false);
      if (button) setTimeout(() => button.focus(), 0);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  const moduleOfRoute = (slug) => {
    const fr = typeof window === "undefined" ? void 0 : window.frappe;
    if (!fr) return null;
    const page = fr.boot?.page_info;
    if (page) {
      const hit = Object.entries(page).find(([name]) => name.toLowerCase() === slug);
      if (hit && hit[1]?.module) return hit[1].module;
    }
    const doctype = doctypeOfRoute();
    if (doctype && fr.get_meta) {
      try {
        return fr.get_meta(doctype)?.module || null;
      } catch {
        return null;
      }
    }
    return null;
  };
  const doctypeOfRoute = () => {
    const fr = typeof window === "undefined" ? void 0 : window.frappe;
    const parts = fr?.get_route?.() || [];
    return parts[0] === "List" || parts[0] === "Form" || parts[0] === "Tree" ? parts[1] || null : null;
  };
  const appOfModule = (module2) => {
    const declared = apps.find((a) => a.modules?.includes(module2));
    if (declared) return declared;
    const homes = workspaces.filter((w) => w.module === module2).map((w) => w.name);
    if (!homes.length) return void 0;
    const candidates = apps.map((a) => ({ app: a, n: (a.workspaces || []).filter((w) => homes.includes(w)).length })).filter((c) => c.n > 0);
    if (!candidates.length) return void 0;
    const staying = candidates.find((c) => c.app.app_name === currentApp);
    if (staying) return staying.app;
    return candidates.sort((a, b) => b.n - a.n)[0].app;
  };
  const [metaTick, setMetaTick] = (0, import_react3.useState)(0);
  const [routeSpace, setRouteSpace] = (0, import_react3.useState)({ route: "", app: null });
  const [pageTick, setPageTick] = (0, import_react3.useState)(0);
  (0, import_react3.useEffect)(() => {
    const jq = typeof window === "undefined" ? void 0 : window.jQuery;
    if (!jq) return;
    const onPage = () => setPageTick((t) => t + 1);
    jq(document).on("page-change", onPage);
    return () => {
      jq(document).off("page-change", onPage);
    };
  }, []);
  const readSpace = () => publishedSpace(typeof window === "undefined" ? void 0 : window);
  const [tabSpaceApp, setTabSpaceApp] = (0, import_react3.useState)(readSpace);
  (0, import_react3.useEffect)(() => {
    const jq = typeof window === "undefined" ? void 0 : window.jQuery;
    if (!jq) return;
    const onSpace = (_event, space) => {
      const app = space?.app;
      setTabSpaceApp(app || null);
    };
    jq(document).on("neo_space_change", onSpace);
    setTabSpaceApp(readSpace());
    return () => {
      jq(document).off("neo_space_change", onSpace);
    };
  }, []);
  (0, import_react3.useEffect)(() => {
    if (!apps.length || !workspaces.length) return;
    const tabbed = tabSpaceApp ? apps.find((a) => a.app_name === tabSpaceApp) : void 0;
    if (tabbed) {
      setRouteSpace({ route, app: tabbed.app_name });
      if (tabbed.app_name !== currentApp) setCurrentApp(tabbed.app_name);
      return;
    }
    const pathname = typeof location === "undefined" ? "" : pagePath();
    const slug = (pathname.replace(/^\/app\/?/, "").split("/")[0] || "").toLowerCase();
    if (!slug) {
      setRouteSpace({ route, app: null });
      return;
    }
    const toSlug = (n) => n.toLowerCase().replace(/\s+/g, "-");
    const workspace = workspaces.find((w) => toSlug(w.name) === slug);
    const ownerOf = (name) => name ? apps.find((a) => a.workspaces?.includes(name)) : void 0;
    const isDoctypeRoute = Boolean(doctypeOfRoute());
    const workspaceSpace = workspace ? ownerOf(workspace.name) : void 0;
    const breadcrumbSpace = !workspace && !isDoctypeRoute ? ownerOf(breadcrumbWorkspace(typeof window === "undefined" ? void 0 : window.frappe)) : void 0;
    let moduleSpace;
    if (!workspaceSpace && !breadcrumbSpace) {
      const module2 = moduleOfRoute(slug);
      if (module2) {
        moduleSpace = appOfModule(module2);
      } else {
        const doctype = doctypeOfRoute();
        const fr = typeof window === "undefined" ? void 0 : window.frappe;
        if (doctype && fr?.model?.with_doctype && !fr.get_meta?.(doctype)) {
          Promise.resolve(fr.model.with_doctype(doctype)).then(() => setMetaTick((t) => t + 1)).catch(() => {
          });
        }
      }
    }
    const found = spaceOfPage({
      isDoctypeRoute,
      workspaceSpace: workspaceSpace?.app_name,
      breadcrumbSpace: breadcrumbSpace?.app_name,
      moduleSpace: moduleSpace?.app_name
    });
    setRouteSpace({ route, app: found });
    if (!found || found === currentApp) return;
    setCurrentApp(found);
  }, [route, apps, workspaces, metaTick, tabSpaceApp, pageTick]);
  const mySpace = boot?.neo_my_space;
  const mySpaceActive = Boolean(mySpace) && /^\/app\/?(home)?\/?$/.test(route.split(/[?#]/)[0]);
  const twoLevels = Boolean(boot?.neocockpit_two_levels);
  const tabbedApps = (0, import_react3.useMemo)(
    () => new Set(boot?.neo_tabbed_apps || []),
    [boot]
  );
  const unfolds = (appName) => !(twoLevels && tabbedApps.has(appName));
  const tabsHost = env === "desk" || Boolean(surfaceEntry && typeof window !== "undefined" && menuTabsApi(window));
  const tabsApi = tabsHost && typeof window !== "undefined" ? menuTabsApi(window) : null;
  const [tabsPlace, setTabsPlace] = (0, import_react3.useState)(() => tabsApi?.now() ?? "top");
  const [tabsHere, setTabsHere] = (0, import_react3.useState)(() => tabsApi?.here() ?? null);
  const [tabLists, setTabLists] = (0, import_react3.useState)({});
  const [tabsOpen, setTabsOpen] = (0, import_react3.useState)("");
  const [phone, setPhone] = (0, import_react3.useState)(false);
  (0, import_react3.useEffect)(() => {
    if (env !== "desk" || typeof matchMedia === "undefined") return;
    const mq = matchMedia("(max-width: 767.98px)");
    const apply = () => {
      setPhone(mq.matches);
      if (!mq.matches) setMobileOpen(false);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [env]);
  (0, import_react3.useEffect)(() => {
    if (!tabsHost || typeof window === "undefined") return;
    const onChange = () => {
      const api2 = menuTabsApi(window);
      if (api2) setTabsPlace(api2.now());
    };
    const onHere = () => {
      const api2 = menuTabsApi(window);
      if (api2) setTabsHere(api2.here());
    };
    const onList = (e) => {
      const list = e.detail;
      if (list && list.entry) setTabLists((known) => ({ ...known, [list.entry]: list }));
    };
    onChange();
    onHere();
    window.addEventListener("neo-tabs-change", onChange);
    window.addEventListener("neo-tabs-here", onHere);
    window.addEventListener("neo-tabs-list", onList);
    return () => {
      window.removeEventListener("neo-tabs-change", onChange);
      window.removeEventListener("neo-tabs-here", onHere);
      window.removeEventListener("neo-tabs-list", onList);
    };
  }, [tabsHost]);
  (0, import_react3.useEffect)(() => {
    if (!tabsOpen || tabsPlace === "top") return;
    const api2 = menuTabsApi(window);
    if (!api2 || api2.here()?.entry === tabsOpen) return;
    let stay = true;
    api2.of(tabsOpen).then((list) => {
      if (stay && list) setTabLists((known) => ({ ...known, [list.entry]: list }));
    }).catch(() => {
    });
    return () => {
      stay = false;
    };
  }, [tabsOpen, tabsPlace]);
  const bootCounts = boot?.neo_space_counts;
  const [spaceCounts, setSpaceCounts] = (0, import_react3.useState)(() => bootCounts || {});
  const keepsCounts = env === "desk" && Boolean(bootCounts && Object.keys(bootCounts).length);
  const refreshCounts = (0, import_react3.useCallback)(() => {
    if (!keepsCounts || typeof document !== "undefined" && document.visibilityState === "hidden") return;
    const countsPoll = "neoffice_theme.workspace_tabs.get_space_counts";
    if (!refusedPolls.allows(countsPoll)) return;
    fetch("/api/method/" + countsPoll, {
      credentials: "same-origin",
      headers: { Accept: "application/json" }
    }).then((r) => {
      if (isRefusal(r.status)) refusedPolls.refuse(countsPoll);
      return r.ok ? r.json() : null;
    }).then((r) => {
      if (r && r.message && typeof r.message === "object") setSpaceCounts(r.message);
    }).catch(() => {
    });
  }, [keepsCounts]);
  (0, import_react3.useEffect)(() => {
    if (!keepsCounts) return;
    const timer = setInterval(refreshCounts, 6e4);
    return () => clearInterval(timer);
  }, [keepsCounts, refreshCounts]);
  const countsRoute = (0, import_react3.useRef)(route);
  (0, import_react3.useEffect)(() => {
    if (countsRoute.current === route) return;
    countsRoute.current = route;
    refreshCounts();
  }, [route, refreshCounts]);
  const countOf = (name) => spaceCounts[name]?.count || 0;
  const glowOn = env === "desk" && Boolean(boot?.neo_sidebar_signal);
  const bootSignals = boot?.neo_space_signals;
  const [signals, setSignals] = (0, import_react3.useState)(() => glowOn && bootSignals || {});
  const [glows, setGlows] = (0, import_react3.useState)(() => glowOn ? afterSignals({}, bootSignals, Date.now(), true) : {});
  const takeSignals = (0, import_react3.useCallback)((answer) => {
    if (!answer || typeof answer !== "object") return;
    setSignals(answer);
    setGlows((prev) => afterSignals(prev, answer, Date.now()));
  }, []);
  const refreshSignals = (0, import_react3.useCallback)(() => {
    if (!glowOn || typeof document !== "undefined" && document.visibilityState === "hidden") return;
    const signalsPoll = "neoffice_theme.workspace_tabs.get_space_signals";
    if (!refusedPolls.allows(signalsPoll)) return;
    fetch("/api/method/" + signalsPoll, {
      credentials: "same-origin",
      headers: { Accept: "application/json" }
    }).then((r) => {
      if (isRefusal(r.status)) refusedPolls.refuse(signalsPoll);
      return r.ok ? r.json() : null;
    }).then((r) => {
      if (r) takeSignals(r.message);
    }).catch(() => {
    });
  }, [glowOn, takeSignals]);
  (0, import_react3.useEffect)(() => {
    if (!glowOn) return;
    const timer = setInterval(refreshSignals, 6e4);
    return () => clearInterval(timer);
  }, [glowOn, refreshSignals]);
  const haloOf = (name) => {
    const glow = glowOn ? glows[name] : void 0;
    return glow ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: cn("nc-halo", "nc-glow-" + glow.glow), "aria-hidden": "true" }, "halo:" + glow.run) : null;
  };
  const wordsOf = (name) => glowOn && lit(glows[name]) && signals[name]?.words || void 0;
  const titleOf = (name, title) => glowOn && lit(glows[name]) ? glowWords(title, signals[name]) : title;
  const sidebarTabs = env === "desk" && Boolean(boot?.neo_sidebar_tabs);
  const [spaceNav, setSpaceNav] = (0, import_react3.useState)(() => (typeof window === "undefined" ? null : window.frappe?.neo_space_nav) || null);
  const [spacesShown, setSpacesShown] = (0, import_react3.useState)(false);
  (0, import_react3.useEffect)(() => {
    if (!sidebarTabs) return;
    const jq = typeof window === "undefined" ? void 0 : window.jQuery;
    if (!jq) return;
    const onNav = (_event, nav) => setSpaceNav(nav || null);
    jq(document).on("neo_space_nav", onNav);
    return () => {
      jq(document).off("neo_space_nav", onNav);
    };
  }, [sidebarTabs]);
  (0, import_react3.useEffect)(() => {
    setSpacesShown(false);
  }, [route]);
  const moduleMode = sidebarTabs && !isSimple && !spacesShown && Boolean(spaceNav && spaceNav.items && spaceNav.items.length);
  const moduleApp = moduleMode ? apps.find((a) => a.app_name === spaceNav.app) : void 0;
  const lentCard = moduleCardOf({
    lent,
    surfaceApp: surfaceEntry ? void 0 : surfaceApp,
    currentApp,
    tabApp,
    tiles: boot?.surface_apps || [],
    iconOf: (name) => themeIconFor(boot, name)
  });
  const railOn = !isSimple && !deskless && twoLevels && appTiles.length > 0;
  const canPin = Boolean(boot) && Object.prototype.hasOwnProperty.call(boot, "neo_dock_pins");
  const [dockPins, setDockPins] = (0, import_react3.useState)(() => {
    const pins = boot?.neo_dock_pins;
    return Array.isArray(pins) ? pins.filter((p) => typeof p === "string") : null;
  });
  const [dockError, setDockError] = (0, import_react3.useState)("");
  const dock = dockTiles(appTiles, dockPins, lentCard);
  const dockSave = (0, import_react3.useRef)({ busy: false, next: null, kept: dockPins });
  const saveDockPins = (next) => {
    setDockPins(next);
    setDockError("");
    const q = dockSave.current;
    q.next = next;
    if (q.busy) return;
    const send = () => {
      const pins = q.next;
      q.next = null;
      q.busy = true;
      fetch("/api/method/neoffice_theme.space_layout.set_dock_pins", {
        method: "POST",
        credentials: "include",
        body: JSON.stringify({ pins }),
        headers: { "Content-Type": "application/json", "X-Frappe-CSRF-Token": csrfToken() }
      }).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        q.kept = pins;
      }).catch(() => {
        q.next = null;
        setDockPins(q.kept);
        setDockError(tr("The dock could not be kept. Try again."));
      }).finally(() => {
        q.busy = false;
        if (q.next) send();
      });
    };
    send();
  };
  const [menuOpened, setMenuOpened] = (0, import_react3.useState)(null);
  (0, import_react3.useEffect)(() => {
    setMenuOpened(appMenuOpen ? { pinned: dock.pinned.map((t) => t.name), others: dock.others.map((t) => t.name) } : null);
  }, [appMenuOpen]);
  const goSpaceTab = (key) => {
    const w = window;
    if (typeof w.frappe?.neo_go_tab === "function") w.frappe.neo_go_tab(key);
  };
  const allMode = currentApp === ALL_APP || twoLevels;
  const currentAppData = (0, import_react3.useMemo)(() => apps.find((a) => a.app_name === currentApp), [apps, currentApp]);
  const appGroups = (0, import_react3.useMemo)(
    () => apps.map((app) => ({ app, items: workspaces.filter((w) => app.workspaces?.includes(w.name)) })).filter((g) => g.items.length > 0 || !!g.app.app_route),
    [apps, workspaces]
  );
  const isWsActive = (ws) => route.includes("/" + ws.name.toLowerCase().replace(/\s+/g, "-"));
  const activeGroupName = (0, import_react3.useMemo)(() => {
    const byRoute = appGroups.find((g) => g.items.some(isWsActive))?.app.app_name;
    const listed = (name) => appGroups.some((g) => g.app.app_name === name);
    return activeSpace({
      twoLevels,
      mySpaceActive,
      tabSpace: tabSpaceApp,
      byRoute,
      routeSpace: routeSpace.route === route ? routeSpace.app : null,
      listed
    });
  }, [appGroups, route, twoLevels, tabSpaceApp, mySpaceActive, routeSpace]);
  const settingsApp = boot?.neo_settings_app || "";
  const businessApps = (0, import_react3.useMemo)(
    () => new Set(boot?.neo_business_apps || []),
    [boot]
  );
  const ownApp = (name) => !tabbedApps.has(name) || businessApps.has(name);
  const leadApps = (0, import_react3.useMemo)(
    () => new Set(boot?.neo_lead_apps || []),
    [boot]
  );
  const folds = (name) => twoLevels && leadApps.size > 0 && tabbedApps.has(name) && !businessApps.has(name) && !leadApps.has(name);
  const kindOf = (name) => !twoLevels ? 0 : name === settingsApp ? 2 : ownApp(name) ? 0 : folds(name) ? 1.5 : 1;
  const menuGroups = (0, import_react3.useMemo)(
    () => twoLevels ? [...appGroups].sort((a, b) => kindOf(a.app.app_name) - kindOf(b.app.app_name)) : appGroups,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [appGroups, twoLevels, tabbedApps, businessApps, settingsApp]
  );
  const sepBefore = (i) => i > 0 && kindOf(menuGroups[i].app.app_name) !== kindOf(menuGroups[i - 1].app.app_name);
  const [othersOpen, setOthersOpen] = (0, import_react3.useState)(() => {
    try {
      return window.localStorage.getItem("neocockpit-other-spaces") === "1";
    } catch {
      return false;
    }
  });
  const othersShown = othersOpen || menuGroups.some((g) => folds(g.app.app_name) && g.app.app_name === activeGroupName);
  const firstFolded = (i) => folds(menuGroups[i].app.app_name) && (i === 0 || !folds(menuGroups[i - 1].app.app_name));
  const toggleOthers = () => {
    const next = !othersOpen;
    setOthersOpen(next);
    try {
      window.localStorage.setItem("neocockpit-other-spaces", next ? "1" : "0");
    } catch {
    }
  };
  const newSpace = () => {
    const w = window;
    const create = w.frappe?.neo_atelier?.create;
    return env === "desk" && typeof create === "function" ? create : null;
  };
  const menuCustom = boot?.neo_menu_custom;
  const canCustomize = env === "desk" && twoLevels && !isSimple && !deskless && Boolean(menuCustom);
  const [customizing, setCustomizing] = (0, import_react3.useState)(false);
  const [menuScope, setMenuScope] = (0, import_react3.useState)("user");
  const [menuRows, setMenuRows] = (0, import_react3.useState)(null);
  const [menuBusy, setMenuBusy] = (0, import_react3.useState)("");
  const [menuChanged, setMenuChanged] = (0, import_react3.useState)(false);
  const [menuError, setMenuError] = (0, import_react3.useState)("");
  const menuCall = async (method, args, post = false) => {
    const base = "/api/method/neoffice_theme.space_layout." + method;
    const r = await fetch(post ? base : base + "?" + new URLSearchParams(args).toString(), post ? {
      method: "POST",
      credentials: "include",
      body: JSON.stringify(args),
      headers: { "Content-Type": "application/json", "X-Frappe-CSRF-Token": csrfToken() }
    } : { credentials: "include" });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      let said = "";
      try {
        said = JSON.parse(JSON.parse(data._server_messages || "[]")[0] || "{}").message || "";
      } catch {
      }
      throw new Error(said || tr("Something went wrong"));
    }
    return data.message || [];
  };
  const loadMenu = (scope) => {
    setMenuRows(null);
    setMenuError("");
    const hidden = boot?.neo_hidden_entries || [];
    const names = [...apps, ...hidden].map((a) => a.app_name || "").filter((n) => n && !n.startsWith("neo-space-"));
    menuCall("get_menu_spaces", { scope, apps: JSON.stringify(names) }).then((rows) => setMenuRows(rows)).catch((e) => setMenuError(e.message));
  };
  const openCustomize = () => {
    setCustomizing(true);
    setMenuScope("user");
    setMenuChanged(false);
    loadMenu("user");
  };
  const closeCustomize = () => {
    setCustomizing(false);
    if (menuChanged) window.location.reload();
  };
  const pickMenuScope = (scope) => {
    if (scope === menuScope || menuBusy) return;
    setMenuScope(scope);
    loadMenu(scope);
  };
  const toggleMenuRow = (row) => {
    if (menuBusy) return;
    setMenuBusy(row.space);
    setMenuError("");
    menuCall("set_menu_spaces", { states: JSON.stringify({ [row.space]: !row.shown }), scope: menuScope }, true).then((rows) => {
      const fresh = new Map(rows.map((r) => [r.space, r]));
      setMenuRows((prev) => (prev || []).map((r) => ({ ...r, ...fresh.get(r.space) || {} })));
      setMenuChanged(true);
    }).catch((e) => setMenuError(e.message)).finally(() => setMenuBusy(""));
  };
  const menuCaption = (row) => {
    const company = menuScope === "company";
    if (!row.shown) {
      if (row.own) return company ? tr("Hidden for the whole company") : tr("Hidden", void 0, "Menu customizing");
      if (row.hidden_by === "activity") return tr("Hidden by your activity");
      if (row.hidden_by === "website") return tr("Hidden: the company has no website");
      if (row.hidden_by === "alone") return tr("Hidden: one person in the company");
      if (row.hidden_by === "unused") return tr("Hidden until someone uses it");
      if (row.hidden_by === "role") return tr("Hidden for your role");
      return tr("Hidden by the company");
    }
    if (row.own && row.hidden_under) return company ? tr("Shown again for the whole company") : tr("Shown again for you");
    return "";
  };
  const opensAList = (items, appName) => items.length > 1 && unfolds(appName);
  (0, import_react3.useEffect)(() => {
    if (env === "desk") setOpenGroup(activeGroupName || "");
  }, [env, activeGroupName, route]);
  const filteredWorkspaces = (0, import_react3.useMemo)(() => {
    if (!currentAppData?.workspaces) return workspaces.slice(0, 20);
    return workspaces.filter((w) => currentAppData.workspaces.includes(w.name)).slice(0, 20);
  }, [workspaces, currentAppData]);
  const cleanSimpleLabel = (s) => (s || "").replace(/\s*simplifi(?:ées|ée|és|é)/gi, "").trim();
  const stripModulePrefix = (label, appTitle) => {
    if (!label || !appTitle) return label;
    const re = new RegExp("^" + appTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s+", "i");
    const out = label.replace(re, "").trim();
    return out || label;
  };
  const simpleWorkspaces = (0, import_react3.useMemo)(
    () => workspaces.filter((w) => w.name.startsWith("Simple ")).map((w) => ({ ...w, label: cleanSimpleLabel(w.label || w.title || w.name) })),
    [workspaces]
  );
  const simpleSpaces = (0, import_react3.useMemo)(() => {
    const list = boot?.neo_simple_spaces;
    return Array.isArray(list) && list.length ? list : null;
  }, [boot]);
  const simpleChrome = isSimple && Boolean(simpleSpaces);
  const messaging = messagingOn({ host: onSynk, embedded: spaPanels, apps: appTiles, here: tabApp });
  const messagingUnread = useMessagingUnread(simpleChrome && messaging && userMenuOpen);
  const pressMessaging = () => {
    if (!onSynk) {
      setOpenPanel("synk");
      return;
    }
    setOpenPanel(null);
    openMessaging(onSynk, document, (address) => {
      window.location.href = address;
    });
  };
  const goSimpleSpace = (sp) => {
    closeMenus();
    setMobileOpen(false);
    const w = window;
    if (env === "desk" && typeof w.frappe?.neo_open_space === "function" && w.frappe.neo_open_space(sp.space)) return;
    navigate(sp.route);
  };
  const appsMenu = (twoLevels || Boolean(isSimple && simpleSpaces)) && !moduleMode;
  const homeLabel = isSimple && simpleSpaces ? tr("Home") : tr("My space");
  const customizePanel = () => {
    const shownAt = new Map(menuGroups.map((g, i) => [g.app.app_name, i]));
    const rows = (menuRows || []).map((r, i) => ({ r, at: shownAt.has(r.app) ? shownAt.get(r.app) : 1e4 + i })).sort((a, b) => a.at - b.at).map((x) => x.r);
    const own = rows.filter((r) => r.kind !== "tile" && (r.kind === "app" || businessApps.has(r.app)));
    const spaces = rows.filter((r) => r.kind !== "app" && r.kind !== "tile" && !businessApps.has(r.app) && r.app !== settingsApp);
    const tiles = rows.filter((r) => r.kind === "tile");
    const settings = rows.find((r) => r.kind !== "app" && r.app === settingsApp);
    const icon = (row) => row.icon ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: row.icon, alt: "", style: { width: 18, height: 18, objectFit: "contain" } }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 18, strokeWidth: 1.6 });
    const locked = (key, label, img) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-custom-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: img }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-custom-name", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: label }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-custom-lock", role: "img", "aria-label": tr("Always in the menu"), ...tipProps(tr("Always in the menu")), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Lock, { size: 14, strokeWidth: 1.75 }) })
    ] }, key);
    const line = (row) => {
      const caption = menuCaption(row);
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cn("nc-custom-row", !row.shown && "off"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: icon(row) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "nc-custom-name", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: row.label }),
          caption && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: caption })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            className: "nc-custom-eye",
            disabled: Boolean(menuBusy),
            "aria-busy": menuBusy === row.space,
            "aria-pressed": !row.shown,
            "aria-label": row.shown ? tr("Hide {0} from the menu", [row.label]) : tr("Show {0} in the menu", [row.label]),
            onClick: () => toggleMenuRow(row),
            children: row.shown ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Eye, { size: 17, strokeWidth: 1.75 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.EyeOff, { size: 17, strokeWidth: 1.75 })
          }
        )
      ] }, row.space);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-custom", role: "group", "aria-label": tr("Customize the menu"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-custom-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "t", children: tr("Customize the menu") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "nc-custom-done", onClick: closeCustomize, children: tr("Done", void 0, "Menu customizing") })
      ] }),
      menuCustom?.company && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-custom-scope", role: "group", "aria-label": tr("For whom"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              className: cn(menuScope === "user" && "on"),
              "aria-pressed": menuScope === "user",
              onClick: () => pickMenuScope("user"),
              children: tr("For me")
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              className: cn(menuScope === "company" && "on"),
              "aria-pressed": menuScope === "company",
              onClick: () => pickMenuScope("company"),
              children: tr("For the company")
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "nc-custom-hint", children: menuScope === "company" ? tr("The whole company's menu. Each person can then show a space again for themselves.") : tr("Your own menu. What the company hides, you can show again.") })
      ] }),
      mySpace && locked("__my_space__", homeLabel, mySpace.icon ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: mySpace.icon, alt: "", style: { width: 18, height: 18, objectFit: "contain" } }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Home, { size: 18, strokeWidth: 1.6 })),
      !menuRows && !menuError && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-custom-wait", children: tr("Loading...") }),
      own.map(line),
      own.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-nav-sep", role: "separator" }),
      spaces.map(line),
      newSpace() && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "nc-custom-new", onClick: () => {
        setMobileOpen(false);
        newSpace()?.();
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Plus, { size: 17, strokeWidth: 2 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("New space") })
      ] }),
      settings && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-nav-sep", role: "separator" }),
      settings && (settings.shown ? locked(settings.space, settings.label, icon(settings)) : line(settings)),
      tiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-nav-sep", role: "separator" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-custom-label", children: tr("Apps") }),
        tiles.map(line)
      ] }),
      menuError && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "nc-custom-error", role: "alert", children: menuError }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "nc-custom-note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Search, { size: 13, strokeWidth: 1.75 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("A hidden space still opens from the search or a link. Rights do not change.") })
      ] })
    ] });
  };
  const modeHelp = tr("Simple shows the essentials of every day, without distraction: a few spaces in everyday words, short lists and forms. Advanced shows all of Neoffice, for the settings and the rare cases. Your choice is kept on your account.");
  const simpleSpaceActive = (sp) => surfaceEntry ? sp.app === surfaceEntry : !mySpaceActive && (tabSpaceApp ? tabSpaceApp === sp.app : route.split(/[?#]/)[0] === sp.route);
  const glowActive = !glowOn ? null : isSimple ? (simpleSpaces || []).find(simpleSpaceActive)?.app ?? null : activeGroupName || null;
  const tabsListed = Boolean(tabsApi) && tabsPlace !== "top" && !moduleMode;
  const entryOnScreen = surfaceEntry || (isSimple ? (simpleSpaces || []).find(simpleSpaceActive)?.app : activeGroupName) || "";
  const tabbedCandidates = !tabsListed ? [] : surfaceEntry ? menuGroups.filter((g) => g.app.app_name === surfaceEntry).map((g) => g.app.app_name) : isSimple ? (simpleSpaces || []).filter((sp) => sp.kind !== "application").map((sp) => sp.app) : !twoLevels ? [] : menuGroups.filter((g) => tabbedApps.has(g.app.app_name) && (!folds(g.app.app_name) || othersShown)).map((g) => g.app.app_name);
  const [noList, setNoList] = (0, import_react3.useState)({});
  const askedLists = (0, import_react3.useRef)(/* @__PURE__ */ new Set());
  const candidatesKey = tabbedCandidates.join("\n");
  (0, import_react3.useEffect)(() => {
    if (!tabsApi || tabsPlace !== "auto") return;
    for (const entry of candidatesKey ? candidatesKey.split("\n") : []) {
      if (askedLists.current.has(entry)) continue;
      askedLists.current.add(entry);
      tabsApi.of(entry).then((list) => {
        if (list) setTabLists((known) => ({ ...known, [list.entry]: list }));
        else setNoList((none) => ({ ...none, [entry]: true }));
      }).catch(() => setNoList((none) => ({ ...none, [entry]: true })));
    }
  }, [tabsApi, tabsPlace, candidatesKey]);
  const listsRead = tabsPlace !== "auto" || allListsRead(tabbedCandidates.filter((entry) => !noList[entry]), tabsHere, tabLists);
  const listsTabs = tabsListed && listsRead;
  const tabbedEntries = listsTabs ? tabbedCandidates : [];
  const tabsArmed = (0, import_react3.useRef)(0);
  const scrollToOpened = (0, import_react3.useRef)(false);
  const restoreScroll = (0, import_react3.useRef)(0);
  const restoredOnce = (0, import_react3.useRef)(false);
  const hasTabList = (entry) => tabbedEntries.includes(entry);
  (0, import_react3.useEffect)(() => {
    const kept = tabsPlace === "auto" ? keptOpenTabs(typeof localStorage === "undefined" ? null : localStorage) : "";
    if (kept && !restoredOnce.current) {
      restoredOnce.current = true;
      restoreScroll.current = Date.now();
    }
    setTabsOpen(tabsPlace === "auto" ? kept : entryOnScreen);
  }, [entryOnScreen, listsTabs, tabsPlace]);
  (0, import_react3.useLayoutEffect)(() => {
    const restoring = restoreScrollPending(restoreScroll.current, Date.now());
    if (!scrollToOpened.current && !restoring || !tabsOpen || typeof document === "undefined") return;
    const group = document.querySelector("aside.nc-side.responsive .nc-caret-btn.open")?.closest(".nc-group");
    if (!group || !group.querySelector(".nc-tablist")) return;
    scrollToOpened.current = false;
    restoreScroll.current = 0;
    group.scrollIntoView({ block: "nearest" });
  }, [tabsOpen, tabLists, tabsHere]);
  const tabsDrawn = unfoldable({ place: tabsPlace, menuOpen: !narrow && expanded, phone, ownNav: surfaceNavActive(), entries: tabbedEntries }).join("\n");
  (0, import_react3.useEffect)(() => {
    const api2 = tabsHost ? menuTabsApi(window) : null;
    if (api2) api2.drawn(tabsDrawn ? tabsDrawn.split("\n") : []);
  }, [tabsHost, tabsDrawn]);
  const litTab = tabsHere && tabsHere.entry === tabsOpen ? tabsHere.items.find((it) => it.active)?.key || "" : "";
  (0, import_react3.useEffect)(() => {
    if (!listsTabs || !litTab || typeof document === "undefined") return;
    const timer = setTimeout(() => {
      document.querySelector("aside.nc-side.responsive .nc-tablist .nc-subitem.on")?.scrollIntoView({ block: "nearest" });
    }, 60);
    return () => clearTimeout(timer);
  }, [listsTabs, litTab, tabsOpen]);
  const closeMenus = () => {
    setDisplayOpen(false);
    setAppMenuOpen(false);
    setUserMenuOpen(false);
  };
  const openTab = (e, space, key) => {
    if (!plainClick(e)) return;
    e.preventDefault();
    e.stopPropagation();
    if (tabClickGuarded(tabsArmed.current, Date.now())) return;
    closeMenus();
    setMobileOpen(false);
    tabsApi?.go(space, key);
  };
  const tabsAutoOn = Boolean(boot?.neo_tabs_auto);
  const tabsChoices = [
    ...tabsAutoOn ? [["auto", tr("Auto", void 0, "Place of the tabs"), tr("The tabs of a space stay above its page. A caret in the menu unfolds them there too.")]] : [],
    ["top", tr("Above", void 0, "Place of the tabs"), tr("The tabs of a space are above its page.")],
    ["menu", tr("Menu", void 0, "Place of the tabs"), tr("The tabs of a space unfold in the menu, and leave its page. On a phone or with the menu folded, they come back above the page.")],
    ...tabsAutoOn ? [] : [["both", tr("Both", void 0, "Place of the tabs"), tr("The tabs of a space are above its page and unfold in the menu.")]]
  ];
  const tabCaret = (entry, label) => {
    const open = tabsOpen === entry;
    const says = open ? tr("Hide the tabs of {0}", [label]) : tr("Show the tabs of {0}", [label]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "button",
      {
        type: "button",
        className: cn("nc-caret-btn", open && "open"),
        "aria-expanded": open,
        "aria-label": says,
        title: says,
        onClick: () => {
          closeMenus();
          tabsArmed.current = Date.now();
          scrollToOpened.current = !open;
          setTabsOpen(open ? "" : entry);
          if (tabsPlace === "auto") keepOpenTabs(typeof localStorage === "undefined" ? null : localStorage, open ? "" : entry);
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-caret", "aria-hidden": "true" })
      }
    );
  };
  const tabList = (entry, label) => {
    const list = tabsOpen === entry ? tabsOf(entry, tabsHere, tabLists) : null;
    if (!list || !list.items.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-sub nc-tablist", role: "group", "aria-label": label, children: list.items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "a",
      {
        className: cn("nc-subitem", it.active && "on", it.closed && "closed"),
        title: it.closed || it.label,
        "aria-current": it.active ? "page" : void 0,
        "aria-disabled": it.closed ? true : void 0,
        href: it.href || "#",
        onClick: (e) => openTab(e, list.space, it.key),
        children: [
          it.closed && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Lock, { size: 12, strokeWidth: 1.8, "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tl", children: it.label }),
          it.isNew && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-tab-new", children: tr("new", void 0, "Space news") }),
          it.count && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-tab-count", "data-tone": it.tone, children: it.count })
        ]
      },
      it.key
    )) });
  };
  const glowRoute = (0, import_react3.useRef)(route);
  (0, import_react3.useEffect)(() => {
    if (!glowOn || glowRoute.current === route) return;
    glowRoute.current = route;
    setGlows((prev) => afterPageChange(prev, Date.now(), glowActive));
    refreshSignals();
  }, [glowOn, route, glowActive, refreshSignals]);
  const glowMarked = (0, import_react3.useRef)({});
  const glowPending = (0, import_react3.useRef)(null);
  (0, import_react3.useEffect)(() => {
    if (!glowOn) return;
    const todo = toMarkSeen(glows, glowActive);
    const run = todo ? glows[todo.entry].run : 0;
    const key = todo ? `${todo.entry}:${run}` : "";
    if (glowPending.current && glowPending.current.key !== key) {
      clearTimeout(glowPending.current.timer);
      glowPending.current = null;
    }
    if (!todo || glowPending.current || glowMarked.current[todo.entry] === run) return;
    glowPending.current = {
      key,
      timer: setTimeout(() => {
        glowPending.current = null;
        glowMarked.current[todo.entry] = run;
        apiPost("neoffice_theme.workspace_tabs.mark_space_seen", { entry: todo.entry }).then(takeSignals);
      }, todo.after)
    };
  }, [glowOn, glows, glowActive, takeSignals]);
  (0, import_react3.useEffect)(() => () => {
    if (glowPending.current) clearTimeout(glowPending.current.timer);
  }, []);
  (0, import_react3.useEffect)(() => {
    if (!glowOn || typeof MutationObserver === "undefined") return;
    const top = document.querySelector(".nc-side .nc-top");
    if (!top) return;
    const KINDS = ["nc-help", "nc-synk", "nc-bell"];
    const kindOf2 = (button) => KINDS.find((kind) => button.classList.contains(kind));
    const STORE = "neocockpit-seen-top";
    let seen = {};
    try {
      seen = JSON.parse(localStorage.getItem(STORE) || "{}") || {};
    } catch {
      seen = {};
    }
    const keep = () => {
      try {
        localStorage.setItem(STORE, JSON.stringify(seen));
      } catch {
      }
    };
    const firstVisit = new Set(KINDS.filter((kind) => seen[kind] === void 0));
    const settledAt = Date.now() + 1e4;
    const phaseOf = (kind) => Date.now() >= settledAt ? "live" : firstVisit.has(kind) ? "first" : "settling";
    const settle = setTimeout(() => check(), 10100);
    const last = {};
    const timers = /* @__PURE__ */ new Set();
    const breathe = (button) => {
      button.classList.remove("nc-breathe");
      void button.offsetWidth;
      button.classList.add("nc-breathe");
      const timer = setTimeout(() => {
        button.classList.remove("nc-breathe");
        timers.delete(timer);
      }, ARRIVAL_MS);
      timers.add(timer);
    };
    const check = () => {
      top.querySelectorAll(".nc-iconbtn").forEach((element) => {
        const button = element;
        const kind = kindOf2(button);
        if (!kind) return;
        const count = countIn(button.querySelector(".nc-count")?.textContent);
        const state = topUnseen(seen[kind], count, phaseOf(kind));
        if (seen[kind] !== state.seen) {
          seen[kind] = state.seen;
          keep();
        }
        const before = last[kind];
        last[kind] = count;
        button.classList.toggle("nc-unseen", state.unseen);
        if (state.unseen && before !== void 0 && count > before) breathe(button);
      });
    };
    const opened = (event) => {
      const button = event.target?.closest?.(".nc-iconbtn");
      const kind = button && kindOf2(button);
      if (!button || !kind) return;
      seen[kind] = countIn(button.querySelector(".nc-count")?.textContent);
      keep();
      button.classList.remove("nc-unseen", "nc-breathe");
    };
    top.addEventListener("click", opened, true);
    const observer = new MutationObserver(check);
    observer.observe(top, { subtree: true, childList: true, characterData: true });
    check();
    return () => {
      observer.disconnect();
      top.removeEventListener("click", opened, true);
      timers.forEach(clearTimeout);
      clearTimeout(settle);
    };
  }, [glowOn]);
  const navigate = (0, import_react3.useCallback)((route2) => {
    if (onNavigate) return onNavigate(route2);
    const w = window;
    if (env === "desk" && w.frappe?.set_route) {
      const path = route2.replace(/^https?:\/\/[^/]+/, "").replace(/^\/app\/?/, "");
      w.frappe.set_route(path || "home");
    } else {
      window.location.href = route2;
    }
  }, [env, onNavigate]);
  const userMenuItem = (it) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
    setUserMenuOpen(false);
    setMobileOpen(false);
    if (it.route) navigate(it.route);
    else void runUserMenuEntry(it).catch(() => void 0);
  }, children: [
    it.icon === "mail" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Mail, { size: 16 }) : it.icon === "credit-card" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.CreditCard, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Circle, { size: 16 }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: it.label }),
    it.tag && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-um-tag", children: it.tag }),
    it.badge > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-um-count", "aria-label": tr("{0} waiting", [it.badge]), children: it.badge })
  ] }, it.key);
  const homeOfItsOwn = ownHome(boot);
  const homeHref = isPortal ? "/me" : homeOfItsOwn || homeUrl;
  const goHome = () => {
    if (isPortal || homeOfItsOwn) window.location.href = homeHref;
    else navigate(homeUrl);
  };
  const openCompanyConfig = (0, import_react3.useCallback)(() => {
    const f = window.frappe;
    if (env === "desk" && f?.db?.get_list && f?.set_route) {
      f.db.get_list("Neoffice Company Settings", { fields: ["name"], limit: 2 }).then((rows) => {
        if (rows && rows.length === 1) f.set_route("Form", "Neoffice Company Settings", rows[0].name);
        else navigate("/app/neoffice-company-settings");
      }).catch(() => navigate("/app/neoffice-company-settings"));
    } else {
      navigate("/app/neoffice-company-settings");
    }
  }, [env, navigate]);
  const openMobileApp = (0, import_react3.useCallback)(() => {
    const w = window;
    if (w.showMobileAppsDialog) w.showMobileAppsDialog();
    else console.warn("[cockpit] showMobileAppsDialog missing \u2014 neoffice_theme not loaded?");
  }, []);
  const openBornes = (0, import_react3.useCallback)(() => {
    navigate("/app/neoffice-devices");
  }, [navigate]);
  const goWorkspace = (ws) => {
    setMobileOpen(false);
    navigate("/app/" + ws.name.toLowerCase().replace(/\s+/g, "-"));
  };
  const reachable = (route2) => {
    const m = route2.match(/^\/app\/([^/?#]+)\/?$/);
    if (!m) return true;
    const slug = decodeURIComponent(m[1]).toLowerCase();
    return slug === "home" || workspaces.some((w) => w.name.toLowerCase().replace(/\s+/g, "-") === slug);
  };
  const goApp = (app) => {
    setCurrentApp(app.app_name);
    setAppMenuOpen(false);
    setMobileOpen(false);
    if (app.app_route) navigate(reachable(app.app_route) ? app.app_route : homeUrl);
  };
  const frappeSetValue = (0, import_react3.useCallback)((doctype, name, field, value) => {
    return fetch("/api/method/frappe.client.set_value", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Frappe-CSRF-Token": csrfToken() },
      body: JSON.stringify({ doctype, name, fieldname: field, value })
    }).then((r) => {
      if (!r.ok) throw new Error(`set_value ${field}: HTTP ${r.status}`);
      return r;
    });
  }, []);
  const currentUser = () => {
    const w = window;
    return w.frappe?.session?.user || boot?.user?.name || "";
  };
  const setUserUiPref = (0, import_react3.useCallback)((field, value) => {
    if (!hasModes) return frappeSetValue("User", currentUser(), field, value);
    return fetch("/api/method/neoffice_theme.boot_override.set_user_ui_pref", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Frappe-CSRF-Token": csrfToken() },
      body: JSON.stringify({ field, value })
    }).then((r) => {
      if (!r.ok) throw new Error(`set_user_ui_pref ${field}: HTTP ${r.status}`);
      return r;
    });
  }, [frappeSetValue, hasModes]);
  const MODE_SWITCH_NOTICE = "neocockpit-mode-switch-notice";
  const MODE_SWITCH_ATTEMPT = "neocockpit-mode-switch-attempt";
  (0, import_react3.useEffect)(() => {
    if (!isSimple) return;
    const advancedOnly = boot?.neoffice_advanced_only_workspaces || [];
    if (!advancedOnly.length) return;
    const pathname = typeof location === "undefined" ? "" : pagePath();
    const slug = (pathname.replace(/^\/app\/?/, "").split("/")[0] || "").toLowerCase();
    if (!slug) return;
    const toSlug = (n) => n.toLowerCase().replace(/\s+/g, "-");
    const target = advancedOnly.find((n) => toSlug(n) === slug);
    if (!target) return;
    const attempt = `${target}|${Date.now()}`;
    try {
      const [last, at] = (sessionStorage.getItem(MODE_SWITCH_ATTEMPT) || "").split("|");
      if (last === target && Date.now() - Number(at) < 6e4) return;
      sessionStorage.setItem(MODE_SWITCH_ATTEMPT, attempt);
    } catch {
    }
    try {
      sessionStorage.setItem(MODE_SWITCH_NOTICE, target);
    } catch {
    }
    const w0 = window;
    try {
      w0.frappe?.hide_msgprint?.();
    } catch {
    }
    document.body.classList.remove("simplified_view");
    setUserUiPref("view_interface", "Advanced").then(() => window.location.reload()).catch(() => {
      document.body.classList.add("simplified_view");
      try {
        sessionStorage.removeItem(MODE_SWITCH_NOTICE);
      } catch {
      }
    });
  }, [route, isSimple, boot]);
  (0, import_react3.useEffect)(() => {
    let switchedFor = boot?.neoffice_mode_switched || null;
    if (!switchedFor) {
      try {
        switchedFor = sessionStorage.getItem(MODE_SWITCH_NOTICE);
        if (switchedFor) sessionStorage.removeItem(MODE_SWITCH_NOTICE);
      } catch {
      }
    }
    if (!switchedFor) return;
    const w = window;
    const message = tr("We switched to advanced mode: \u201C{0}\u201D does not exist in simplified mode.", [switchedFor]);
    if (typeof w.frappe?.show_alert === "function") w.frappe.show_alert({ message, indicator: "blue" }, 10);
    else console.info(message);
  }, [boot]);
  const switchMode = (0, import_react3.useCallback)((mode) => {
    const dbMode = mode === "Simple" ? "Simplified" : "Advanced";
    setModeOnItsWay(mode);
    let onWorkspace = false;
    try {
      onWorkspace = mode === "Simple" && window.frappe?.get_route?.()?.[0] === "Workspaces";
    } catch {
    }
    setUserUiPref("view_interface", dbMode).then(() => {
      if (onWorkspace) window.location.href = "/app/home";
      else window.location.reload();
    }).catch(() => {
      window.location.reload();
    });
  }, [setUserUiPref]);
  const applyColorMode = (0, import_react3.useCallback)((mode) => {
    setColorMode(mode);
    try {
      localStorage.setItem("neocockpit-colormode", mode);
    } catch {
    }
    const sysDark = typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = mode === "system" ? sysDark ? "dark" : "light" : mode;
    applyColorModeToDom(mode);
    try {
      localStorage.setItem("theme_active", theme);
    } catch {
    }
    const deskTheme = mode === "system" ? "Automatic" : mode[0].toUpperCase() + mode.slice(1);
    setUserUiPref("desk_theme", deskTheme).catch(() => {
    });
  }, [setUserUiPref, applyColorModeToDom]);
  const openCalculator = () => {
    setMobileOpen(false);
    window.frappe?.ui?.NeofficeCalculatorDialog?.show?.();
  };
  const triggerNora = () => {
    if (onNora) onNora();
    else openNoraQuickChat();
  };
  const triggerBell = () => {
    setMobileOpen(false);
    if (onBell) onBell();
    else navigate("/app/notification-log");
  };
  const switchFormWidth = (0, import_react3.useCallback)((value) => {
    setFormWidth(value);
    setUserUiPref("form_width", value).catch(() => {
    });
  }, [setUserUiPref]);
  const switchTouch = (0, import_react3.useCallback)((value) => {
    const t = touchApi();
    if (!t) return;
    if (value === "on") t.on();
    else if (value === "off") t.off();
    else t.auto();
    setTouchMode(value);
  }, []);
  (0, import_react3.useEffect)(() => {
    const suivre = () => {
      const t = touchApi();
      if (!t) return;
      setTouchMode(!t.decided() ? "auto" : t.active() ? "on" : "off");
    };
    window.addEventListener("neo-touch-change", suivre);
    return () => window.removeEventListener("neo-touch-change", suivre);
  }, []);
  const switchSize = (0, import_react3.useCallback)((value) => {
    const t = sizeApi();
    if (!t) return;
    t.set(value);
    setTextSize(value);
  }, []);
  (0, import_react3.useEffect)(() => {
    const suivre = () => {
      const t = sizeApi();
      if (t) setTextSize(t.now());
    };
    const stored = (e) => {
      if (e.key === "neo_size") suivre();
    };
    window.addEventListener("neo-size-change", suivre);
    window.addEventListener("storage", stored);
    return () => {
      window.removeEventListener("neo-size-change", suivre);
      window.removeEventListener("storage", stored);
    };
  }, []);
  const searchRef = (0, import_react3.useRef)(null);
  const barOpens = env !== "desk" && !deskless;
  const [searchLoading, setSearchLoading] = (0, import_react3.useState)(false);
  const openSearchBar = (0, import_react3.useCallback)((fallback) => {
    if (!barOpens) return fallback();
    setSearchLoading(true);
    openNoraSearchBar().then((opened) => {
      if (!opened) fallback();
    }, fallback).finally(() => setSearchLoading(false));
  }, [barOpens]);
  (0, import_react3.useEffect)(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "g") {
        e.preventDefault();
        setMobileOpen(false);
        if (onSearch) onSearch();
        else openSearchBar(() => searchRef.current?.focus());
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onSearch, openSearchBar]);
  const submitSearch = (q) => {
    if (q.trim()) navigate("/app/search?q=" + encodeURIComponent(q.trim()));
  };
  const [pageQuery, setPageQuery] = (0, import_react3.useState)("");
  const [searchPeek, setSearchPeek] = (0, import_react3.useState)(false);
  const pageSearchRef = (0, import_react3.useRef)(null);
  const drawerPageSearchRef = (0, import_react3.useRef)(null);
  const pageRelay = (0, import_react3.useRef)(null);
  const shownSearch = (0, import_react3.useRef)(null);
  shownSearch.current = pageSearch;
  const lender = pageNav ? (pageNav.app?.name || "") + "\n" + (pageNav.route || "") : "";
  (0, import_react3.useEffect)(() => {
    const relay = createQueryRelay((query) => {
      const search = shownSearch.current;
      if (!search) return false;
      search.onQuery(query);
    });
    pageRelay.current = relay;
    setPageQuery("");
    return () => {
      relay.dispose();
      if (pageRelay.current === relay) pageRelay.current = null;
    };
  }, [lender]);
  const searchShown = Boolean(pageSearch);
  (0, import_react3.useEffect)(() => {
    if (searchShown) return;
    const relay = pageRelay.current;
    if (relay) {
      relay.dispose();
      setPageQuery(relay.heard());
    }
    setSearchPeek(false);
  }, [searchShown]);
  (0, import_react3.useEffect)(() => {
    if (!searchPeek) return;
    const inside = (node) => Boolean(node?.closest?.(".nc-side.responsive"));
    let pressing = false;
    let fold = null;
    const onDown = () => {
      pressing = true;
    };
    const onUp = () => {
      setTimeout(() => {
        pressing = false;
      }, 0);
    };
    const onClick = (e) => {
      pressing = false;
      if (!inside(e.target)) fold = setTimeout(() => setSearchPeek(false), 0);
    };
    const onFocusOut = (e) => {
      if (!pressing && inside(e.target) && !inside(e.relatedTarget)) setSearchPeek(false);
    };
    const onBlur = () => setSearchPeek(false);
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("pointerup", onUp, true);
    document.addEventListener("pointercancel", onUp, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("focusout", onFocusOut, true);
    window.addEventListener("blur", onBlur);
    return () => {
      if (fold !== null) clearTimeout(fold);
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("pointerup", onUp, true);
      document.removeEventListener("pointercancel", onUp, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("focusout", onFocusOut, true);
      window.removeEventListener("blur", onBlur);
    };
  }, [searchPeek]);
  const focusPageSearch = () => {
    hideTip();
    const shown = pageSearchRef.current;
    if (shown && shown.getClientRects().length) {
      shown.focus();
      return;
    }
    const phone2 = typeof matchMedia !== "undefined" && matchMedia("(max-width: 767.98px)").matches;
    if (phone2) {
      setMobileOpen(true);
      drawerPageSearchRef.current?.focus({ preventScroll: true });
      return;
    }
    setSearchPeek(true);
    setTimeout(() => pageSearchRef.current?.focus(), 0);
  };
  const pageSearchOn = (0, import_react3.useRef)(null);
  pageSearchOn.current = pageSearch ? focusPageSearch : null;
  (0, import_react3.useEffect)(() => {
    const root = document.documentElement;
    const onKey = (e) => {
      const focus = pageSearchOn.current;
      if (!focus || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "g") return;
      e.preventDefault();
      e.stopPropagation();
      focus();
    };
    root.addEventListener("keydown", onKey);
    return () => root.removeEventListener("keydown", onKey);
  }, []);
  const pagePlaceholder = pageSearch?.placeholder || tr("Search\u2026");
  const logout = () => {
    const w = window;
    if (w.frappe?.app?.logout) {
      w.frappe.app.logout();
      return;
    }
    fetch("/api/method/logout", { method: "POST", headers: { "X-Frappe-CSRF-Token": csrfToken() } }).finally(() => {
      window.location.href = "/login";
    });
  };
  const myEmail = boot?.user?.email || boot?.user?.name || "";
  const myInfo = boot?.user_info && boot.user_info[myEmail] || {};
  const userName = myInfo.fullname || boot?.user?.full_name || boot?.user?.email || tr("User");
  const userImage = myInfo.image || boot?.user?.user_image || "";
  const userAbbr = myInfo.abbr || computeAbbr(userName);
  const isMac = typeof navigator !== "undefined" && /Mac/.test(navigator.platform);
  const appLogoUrl = currentAppData?.app_logo_url;
  const showUtil = (k) => !isPortal && (!utilities || utilities.includes(k));
  const sidebarBody = (forceExpanded = false) => {
    const exp = forceExpanded || searchPeek || (narrow ? false : expanded);
    const sizeOn = env === "desk" && Boolean(sizeApi());
    const ifaceInFoot = !deskless && exp;
    const prefsInMenu = !ifaceInFoot || !deskless && !hasModes;
    const noraButton = showUtil("nora") ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "nc-iconbtn nc-nora", ...!exp ? tipProps(tr("Ask NORA")) : {}, title: exp ? tr("Ask NORA") : void 0, onClick: triggerNora, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(NoraOrbIcon, { fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Sparkles, { size: 17, strokeWidth: 1.7 }) }) }) : null;
    const appDock = () => {
      const home = deskOnScreen(env, lentCard);
      const pinnedNames = dock.pinned.map((t) => t.name);
      const rows = pinRows(dock, menuOpened);
      const full = pinnedNames.length >= DOCK_MAX;
      const others = dock.others.length;
      const moreLabel = others === 1 ? tr("1 more application, and the tools") : others > 1 ? tr("{0} more applications, and the tools", [others]) : tr("The applications and the tools");
      const openTile = (t, here) => () => {
        hideTip();
        setAppMenuOpen(false);
        setMobileOpen(false);
        if (!here && t.route) window.location.href = t.route;
      };
      const dockButton = (t) => {
        const here = lentCard?.name === t.name;
        const title = tr(t.title);
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "a",
          {
            className: cn("nc-appdock-btn", here && "active"),
            "aria-current": here ? "page" : void 0,
            "aria-label": title,
            ...tipProps(title, t.description, true),
            ...t.route ? linkTo(t.route, openTile(t, here)) : { onClick: openTile(t, here) },
            children: t.logo ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: t.logo, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 18, strokeWidth: 1.6 })
          },
          t.name
        );
      };
      const appRow = (t, isPinned) => {
        const here = lentCard?.name === t.name;
        const title = tr(t.title);
        const refused = !isPinned && full;
        const pinLabel = isPinned ? tr("Unpin {0} from the dock", [title]) : refused ? tr("The dock is full: six applications at most") : tr("Pin {0} in the dock", [title]);
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-arow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "a",
            {
              className: cn("item", here && "active"),
              "aria-current": here ? "page" : void 0,
              ...t.description ? tipProps(title, t.description) : {},
              ...t.route ? linkTo(t.route, openTile(t, here)) : { onClick: openTile(t, here) },
              children: [
                t.logo ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: t.logo, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 16 }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: title })
              ]
            }
          ),
          canPin && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              className: cn("nc-pin", isPinned && "on"),
              "aria-pressed": isPinned,
              "aria-disabled": refused || void 0,
              "aria-label": pinLabel,
              ...tipProps(pinLabel),
              onClick: (e) => {
                if (e.detail > 1) return;
                const next = nextPins(pinnedNames, t.name);
                if (next) {
                  hideTip();
                  saveDockPins(next);
                }
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Pin, { size: 15, strokeWidth: 1.8 })
            }
          )
        ] }, t.name);
      };
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-appdock-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("nav", { className: "nc-appdock", "aria-label": tr("Apps"), children: [
          !home && !homeOfItsOwn && //// Neoffice — no house for an account with no desk (22.12)
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "a",
            {
              className: "nc-appdock-btn",
              "aria-label": "Neoffice",
              ...tipProps("Neoffice", tr("Home"), true),
              ...linkTo(homeHref, () => {
                hideTip();
                setMobileOpen(false);
                goHome();
              }),
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "house", size: 20, fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Home, { size: 19, strokeWidth: 1.6 }) })
            }
          ),
          dock.pinned.map(dockButton),
          dock.extra && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-appdock-sep", "aria-hidden": "true" }),
          dock.extra && dockButton(dock.extra),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              className: cn("nc-appdock-btn nc-appdock-more", appMenuOpen && "active"),
              "aria-haspopup": "dialog",
              "aria-expanded": appMenuOpen,
              "aria-label": moreLabel,
              ...tipProps(tr("Apps"), moreLabel, true),
              onClick: (e) => {
                hideTip();
                switchRef.current = e.currentTarget;
                setUserMenuOpen(false);
                setDisplayOpen(false);
                setAppMenuOpen((o) => !o);
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.MoreHorizontal, { size: 18, strokeWidth: 1.7 })
            }
          )
        ] }),
        appMenuOpen && //// Neoffice — `Apps`, not `Applications`: the bare msgid is LMS's (« Candidatures », job applications) and its
        //// translation won on the desk (seen on osiris, 19.11); the cockpit's own word is `Apps` (« Applications »).
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-menu nc-apps-menu", role: "dialog", "aria-label": tr("Apps"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-pop-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "t", children: tr("Apps") }),
            canPin && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "s", children: tr("Pin the ones you want at hand, six at most. Your choice follows your account.") })
          ] }),
          !homeOfItsOwn && //// Neoffice — as the dock's house (22.12)
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "a",
            {
              className: cn("item", home && "active"),
              "aria-current": home ? "page" : void 0,
              ...linkTo(homeHref, () => {
                hideTip();
                setAppMenuOpen(false);
                setMobileOpen(false);
                goHome();
              }),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "house", fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Home, { size: 16 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Neoffice" })
              ]
            }
          ),
          rows.pinned.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-custom-label", children: tr("In the dock \xB7 {0} of {1}", [dock.pinned.length, DOCK_MAX]) }),
          rows.pinned.map((t) => appRow(t, pinnedNames.includes(t.name))),
          rows.others.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-custom-label", children: tr("Other applications") }),
          rows.others.map((t) => appRow(t, pinnedNames.includes(t.name))),
          dockError && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-apps-error", role: "alert", children: dockError }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sep" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-custom-label", children: tr("Tools") }),
          env === "desk" && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
            setAppMenuOpen(false);
            openMobileApp();
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "smartphone", fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Smartphone, { size: 16 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Mobile App") })
          ] }),
          env === "desk" && canManageDevices && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
            setAppMenuOpen(false);
            openBornes();
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "monitor", fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.MonitorSmartphone, { size: 16 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Bornes") })
          ] }),
          showWebsite && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("a", { className: "item", href: "/", target: "_blank", rel: "noopener", onClick: () => setAppMenuOpen(false), children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "globe", fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Globe, { size: 16 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("View Website") })
          ] }),
          canConfigureCompany && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
            setAppMenuOpen(false);
            openCompanyConfig();
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "gear", fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Settings, { size: 16 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Company Configuration") })
          ] }),
          canCustomize && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
            setAppMenuOpen(false);
            if (!customizing) openCustomize();
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.SlidersHorizontal, { size: 16 }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Customize the menu") })
          ] })
        ] })
      ] });
    };
    const panelHead = () => moduleMode ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        className: "nc-panel-head",
        ...tipProps(tr("All")),
        onClick: () => {
          hideTip();
          setSpacesShown(true);
          setCurrentApp(ALL_APP);
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.ChevronLeft, { size: 15, strokeWidth: 1.8 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: moduleApp?.app_title || spaceNav.label })
        ]
      }
    ) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cn("nc-top nc-actions", !exp && !moreOpen && "nc-actions-folded", simpleChrome && "nc-simple-chrome"), children: [
        exp ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-brandrow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "nc-logo-slot", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LogoLink, { onClick: goHome, href: homeHref, mark: false, height: 20 }),
            !isGuest && !homeOfItsOwn && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "a",
              {
                className: "nc-newtab",
                href: homeHref,
                target: "_blank",
                rel: "noopener",
                "aria-label": tr("Open Neoffice in a new tab"),
                ...tipProps(tr("Open Neoffice in a new tab")),
                onClick: hideTip,
                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Plus, { size: 11, strokeWidth: 2.4 })
              }
            )
          ] }),
          !simpleChrome && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            DateWidget,
            {
              tr,
              locale: dateLocale,
              eventCount: todayCount,
              onClick: () => setOpenPanel((p) => p === "events" ? null : "events")
            }
          ),
          simpleChrome && noraButton
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-logo-slot", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LogoLink, { onClick: goHome, href: homeHref, mark: true, height: 32 }) }),
        !simpleChrome && showUtil("help") && (help || spaPanels) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            className: "nc-iconbtn nc-help",
            ...!exp ? tipProps(tr("Help & Training")) : {},
            title: exp ? tr("Help & Training") : void 0,
            onClick: help || (() => setOpenPanel((p) => p === "help" ? null : "help")),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LifeBuoy, { size: 17, strokeWidth: 1.7 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-count" })
            ]
          }
        ),
        !simpleChrome && showUtil("mail") && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            className: "nc-iconbtn nc-synk",
            ...!exp ? tipProps(tr("Messages")) : {},
            title: exp ? tr("Messages") : void 0,
            "data-sms": sms.unread || void 0,
            onClick: () => setOpenPanel((p) => p === "mailmenu" || p === "mail" || p === "synk" ? null : "mailmenu"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Mail, { size: 17, strokeWidth: 1.7 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-count", children: spaPanels && !onSynk && spaSynkCount > 0 ? spaSynkCount : void 0 }),
              sms.unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "pip nc-sms-pip", role: "img", "aria-label": sms.unread === 1 ? tr("1 reply to read") : tr("{0} replies to read", [sms.unread]) })
            ]
          }
        ),
        !simpleChrome && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-phone-slot", style: { display: "contents" } }),
        !simpleChrome && showUtil("bell") && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            className: cn("nc-iconbtn nc-bell", spaPanels && !onBell && spaNotifCount > 0 && "has-unseen"),
            ...!exp ? tipProps(tr("Notifications")) : {},
            title: exp ? tr("Notifications") : void 0,
            onClick: onBell ? triggerBell : spaPanels ? () => setOpenPanel((p) => p === "bell" ? null : "bell") : triggerBell,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Bell, { size: 17, strokeWidth: 1.7 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "pip nc-bell-pip" })
            ]
          }
        ),
        !simpleChrome && showUtil("notes") && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "nc-iconbtn nc-notes", ...!exp ? tipProps(tr("Notes")) : {}, title: exp ? tr("Notes") : void 0, onClick: () => navigate("/app/notes"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.NotebookPen, { size: 17, strokeWidth: 1.7 }) }),
        (!simpleChrome || !exp) && noraButton,
        !forceExpanded && !simpleChrome && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            className: "nc-iconbtn nc-more",
            ...!exp ? tipProps(moreOpen ? tr("Less") : tr("More")) : {},
            onClick: () => setMoreOpen((o) => !o),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.MoreHorizontal, { size: 17, strokeWidth: 1.7 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: cn("pip nc-more-pip", hiddenAlert && "show") })
            ]
          }
        )
      ] }),
      !isSimple && !deskless && !(railOn && exp) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { position: "relative" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            className: cn("nc-switch", (moduleMode || lentCard) && "nc-module"),
            ...!exp ? tipProps(lentCard ? lentCard.title : moduleMode ? moduleApp?.app_title || spaceNav.label : appsMenu ? tr("Apps") : allMode ? tr("All") : currentAppData?.app_title || tr("Switch module")) : {},
            title: exp ? appsMenu ? tr("Apps") : tr("Switch module") : void 0,
            onClick: (e) => {
              switchRef.current = e.currentTarget;
              setAppMenuOpen((o) => !o);
            },
            "aria-haspopup": "true",
            "aria-expanded": appMenuOpen,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "sq", children: lentCard ? lentCard.logo ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { className: lentCard.mono ? void 0 : "raw", src: lentCard.logo, alt: "" }) : lent ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Mail, { size: 19, strokeWidth: 1.6 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 19, strokeWidth: 1.6 }) : moduleMode ? moduleApp?.app_logo_url ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: moduleApp.app_logo_url, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Briefcase, { size: 19, strokeWidth: 1.6 }) : allMode || appsMenu ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 17, strokeWidth: 1.6 }) : appLogoUrl ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: appLogoUrl, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Briefcase, { size: 17, strokeWidth: 1.6 }) }),
              exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "meta nc-hide-collapsed", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "n", children: lentCard ? lentCard.title : moduleMode ? moduleApp?.app_title || spaceNav.label : appsMenu ? tr("Apps") : allMode ? tr("All") : currentAppData?.app_title || "ERPNext" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "s", children: lentCard || moduleMode ? tr("Active module") : appsMenu ? tr("Tools") : allMode ? tr("All Modules") : tr("Active module") })
              ] }),
              exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ch nc-hide-collapsed", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.ChevronsUpDown, { size: 15 }) })
            ]
          }
        ),
        appMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-menu", style: { top: "100%", left: 0, right: 0, marginTop: 0 }, children: [
          appsMenu && !homeOfItsOwn && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "a",
              {
                className: cn("item", deskOnScreen(env, lentCard) && "active"),
                "aria-current": deskOnScreen(env, lentCard) ? "true" : void 0,
                ...tipProps("Neoffice", tr("Home")),
                ...linkTo(homeHref, () => {
                  setAppMenuOpen(false);
                  setMobileOpen(false);
                  goHome();
                }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "house", fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Home, { size: 16 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { flex: 1 }, children: "Neoffice" })
                ]
              }
            ),
            appTiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sep" })
          ] }),
          appsMenu && appTiles.map((t) => {
            const here = lentCard?.name === t.name;
            return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "a",
              {
                className: cn("item", here && "active"),
                "aria-current": here ? "true" : void 0,
                ...t.description ? tipProps(tr(t.title), t.description) : {},
                ...linkTo(t.route, () => {
                  setAppMenuOpen(false);
                  if (!here) window.location.href = t.route;
                }),
                children: [
                  t.logo ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: t.logo, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { flex: 1 }, children: tr(t.title) })
                ]
              },
              t.name
            );
          }),
          !appsMenu && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                className: cn("item", allMode && !moduleMode && "active"),
                onClick: () => {
                  if (moduleMode) setSpacesShown(true);
                  setCurrentApp(ALL_APP);
                  setAppMenuOpen(false);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { flex: 1 }, children: tr("All") })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sep" }),
            apps.map((app) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: cn("item", app.app_name === currentApp && "active"), onClick: () => goApp(app), children: [
              app.app_logo_url ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: app.app_logo_url, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Circle, { size: 14 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { flex: 1 }, children: app.app_title })
            ] }, app.app_name))
          ] }),
          !appsMenu && surfaceTiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sep" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-app-tiles", children: surfaceTiles.map((t) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                className: "tile",
                ...tipProps(t.title, t.description),
                onClick: () => {
                  setAppMenuOpen(false);
                  if (t.route) window.location.href = t.route;
                },
                children: t.logo ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: t.logo, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 18 })
              },
              t.name
            )) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sep" }),
          env === "desk" && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
            setAppMenuOpen(false);
            openMobileApp();
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "smartphone", fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Smartphone, { size: 16 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Mobile App") })
          ] }),
          env === "desk" && canManageDevices && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
            setAppMenuOpen(false);
            openBornes();
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "monitor", fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.MonitorSmartphone, { size: 16 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Bornes") })
          ] }),
          showWebsite && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
            setAppMenuOpen(false);
            window.open("/", "_blank", "noopener");
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "globe", fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Globe, { size: 16 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("View Website") })
          ] }),
          canConfigureCompany && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
            setAppMenuOpen(false);
            openCompanyConfig();
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "gear", fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Settings, { size: 16 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Company Configuration") })
          ] })
        ] })
      ] }),
      pageSearch && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "div",
        {
          className: "nc-pagesearch",
          ...exp ? { role: "search" } : {
            role: "button",
            tabIndex: 0,
            "aria-label": pagePlaceholder,
            ...tipProps(pagePlaceholder),
            onFocus: showTip(pagePlaceholder),
            onBlur: hideTip,
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                focusPageSearch();
              }
            }
          },
          onClick: (e) => {
            const input = e.currentTarget.querySelector("input");
            if (input) input.focus();
            else focusPageSearch();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "si", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Search, { size: 16, strokeWidth: 1.7 }) }),
            exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                ref: forceExpanded ? drawerPageSearchRef : pageSearchRef,
                type: "text",
                value: pageQuery,
                placeholder: pagePlaceholder,
                "aria-label": pagePlaceholder,
                enterKeyHint: "search",
                autoComplete: "off",
                spellCheck: false,
                onChange: (e) => {
                  const query = e.target.value;
                  setPageQuery(query);
                  if (!e.nativeEvent.isComposing) pageRelay.current?.input(query);
                },
                onCompositionEnd: (e) => pageRelay.current?.input(e.currentTarget.value),
                onKeyDown: (e) => {
                  if (e.nativeEvent.isComposing) return;
                  if (e.key === "Enter") {
                    e.preventDefault();
                    pageRelay.current?.enter(e.currentTarget.value);
                  } else if (e.key === "Escape") {
                    if (!e.currentTarget.value) {
                      e.currentTarget.blur();
                      setSearchPeek(false);
                    }
                    setPageQuery("");
                    pageRelay.current?.escape();
                  }
                }
              }
            ),
            exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "kbd", children: searchKbd || (isMac ? "\u2318G" : "Ctrl G") })
          ]
        }
      ),
      (!isPortal || onSearch) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "div",
        {
          className: "nc-search",
          ...onSearch ? { onClick: () => onSearch() } : {},
          ...!exp ? tipProps(tr("Search\u2026")) : {},
          style: pageSearch ? { display: "none" } : void 0,
          onMouseEnter: !onSearch && barOpens ? () => {
            void warmNoraBar();
          } : void 0,
          onClick: (e) => {
            if (env === "desk") return;
            const input = e.currentTarget.querySelector("input");
            if (input && !onSearch && barOpens) return openSearchBar(() => input.focus());
            if (input) input.focus();
            else setPinned(true);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "si", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Search, { size: 16, strokeWidth: 1.7 }) }),
            exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                ref: forceExpanded ? void 0 : searchRef,
                placeholder: tr("Search\u2026"),
                readOnly: !!onSearch,
                style: searchLoading ? { cursor: "progress" } : onSearch ? { cursor: "pointer" } : void 0,
                onClick: onSearch ? () => onSearch() : void 0,
                onKeyDown: onSearch || env === "desk" ? void 0 : (e) => {
                  if (e.key === "Enter") submitSearch(e.target.value);
                }
              }
            ),
            exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "kbd", children: searchKbd || (isMac ? "\u2318G" : "Ctrl G") })
          ]
        }
      ),
      (() => {
        const navBlock = /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
          (rowShown(approvals) || tasks.on || favorites.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-rows", children: [
            rowShown(approvals) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                className: cn("nc-navitem", "nc-approvals-trigger", openPanel === "approvals" && "active"),
                ...!exp ? tipProps(tr("To validate")) : {},
                title: exp ? tr("To validate") : void 0,
                "aria-label": `${tr("To validate")} (${approvals ? approvals.count : 0})`,
                "aria-expanded": openPanel === "approvals",
                onClick: (e) => {
                  approvalsRowRef.current = forceExpanded ? null : e.currentTarget;
                  setOpenPanel((p) => p === "approvals" ? null : "approvals");
                  if (forceExpanded) setMobileOpen(false);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "check-circle", size: 18, fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.FileCheck, { size: 16, strokeWidth: 1.7 }) }) }),
                  exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: tr("To validate") }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "fc", children: badgeText(approvals ? approvals.count : 0) })
                ]
              }
            ),
            tasks.on && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                className: "nc-navitem nc-tasks-trigger",
                "data-tone": toneOf(tasks.counts),
                ...!exp ? tipProps(tr("Tasks"), taskTip) : {},
                title: exp ? `${taskTip} (${isMac ? "\u2325K" : "Alt+K"})` : void 0,
                "aria-label": `${tr("Tasks")}: ${taskTip}`,
                onClick: () => {
                  tasks.press();
                  if (forceExpanded) setMobileOpen(false);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "checklist", size: 18, fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.ListChecks, { size: 16, strokeWidth: 1.7 }) }) }),
                  exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: tr("Tasks") }),
                  exp && taskWords.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-row-says", children: taskWords.map((one) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: one.tone, children: one.text }, one.tone)) }),
                  tasks.counts.waiting > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "fc", children: badgeText(tasks.counts.waiting) })
                ]
              }
            ),
            favorites.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                className: cn("nc-navitem", "nc-fav-trigger", openPanel === "favorites" && "active"),
                ...!exp ? tipProps(tr("Favorites")) : {},
                title: exp ? tr("Favorites") : void 0,
                onClick: () => setOpenPanel((p) => p === "favorites" ? null : "favorites"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Star, { size: 16, strokeWidth: 1.7 }) }),
                  exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: tr("Favorites") }),
                  exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "fc", children: favorites.length })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(MenuList, { children: [
            customizing && exp && customizePanel(),
            !(customizing && exp) && (!isSimple || simpleSpaces) && !surfaceNavActive() && !moduleMode && mySpace && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "a",
              {
                className: cn("nc-navitem", "nc-mine", mySpaceActive && "active"),
                title: exp ? homeLabel : void 0,
                ...!exp ? tipProps(homeLabel) : {},
                ...linkTo(mySpace.route, () => {
                  setMobileOpen(false);
                  navigate(mySpace.route);
                }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: mySpace.icon ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: mySpace.icon, alt: "", style: { width: 18, height: 18, objectFit: "contain" } }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Home, { size: 18, strokeWidth: 1.6 }) }),
                  exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: homeLabel })
                ]
              }
            ),
            isSimple && !homeOfItsOwn && surfaceNavActive() && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "a",
                {
                  className: "nc-navitem",
                  title: exp ? tr("Home") : void 0,
                  ...!exp ? tipProps("Neoffice", tr("Home")) : {},
                  ...linkTo(homeHref, () => {
                    hideTip();
                    setMobileOpen(false);
                    goHome();
                  }),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemeIcon, { name: "house", size: 18, fallback: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Home, { size: 18, strokeWidth: 1.6 }) }) }),
                    exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: "Neoffice" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-nav-sep", role: "separator" })
            ] }),
            isSimple && simpleSpaces && !surfaceNavActive() && simpleSpaces.map((sp) => {
              const active = simpleSpaceActive(sp);
              const row = /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "a",
                {
                  className: cn("nc-navitem", active && "active"),
                  title: exp ? titleOf(sp.app, sp.label) : void 0,
                  ...!exp ? tipProps(sp.label, wordsOf(sp.app)) : {},
                  "aria-label": wordsOf(sp.app) ? titleOf(sp.app, sp.label) : void 0,
                  href: sp.route,
                  onClick: (e) => {
                    if (takenByTheMenu(e)) goSimpleSpace(sp);
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "ni", children: [
                      haloOf(sp.app),
                      sp.icon ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: sp.icon, alt: "", style: { width: 18, height: 18, objectFit: "contain" } }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Briefcase, { size: 18, strokeWidth: 1.6 })
                    ] }),
                    exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: sp.label }),
                    countOf(sp.app) > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-space-count", children: countOf(sp.app) })
                  ]
                },
                sp.app
              );
              return exp && hasTabList(sp.app) ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-group nc-tabbed", children: [
                row,
                tabCaret(sp.app, sp.label),
                tabList(sp.app, sp.label)
              ] }, sp.app) : row;
            }),
            isSimple && !simpleSpaces && !surfaceNavActive() && simpleWorkspaces.map((ws) => {
              const Icon = getIcon(ws.icon);
              const active = route.includes("/" + ws.name.toLowerCase().replace(/\s+/g, "-"));
              return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "button",
                {
                  className: cn("nc-navitem", active && "active"),
                  title: exp ? ws.label : void 0,
                  ...!exp ? tipProps(ws.label) : {},
                  onClick: () => goWorkspace(ws),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { size: 19, strokeWidth: 1.6 }) }),
                    exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: ws.label })
                  ]
                },
                ws.name
              );
            }),
            surfaceNavActive() && navSections && navSections.map((sec, si) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-ctx-sec", children: [
              sec.label && exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-ctx-head", children: [
                sec.onToggle ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: cn("nc-ctx-label", "nc-ctx-fold", !sec.collapsed && "open"),
                    "aria-expanded": !sec.collapsed,
                    onClick: sec.onToggle,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-caret", "aria-hidden": "true" }),
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: tr(sec.label) }),
                      sec.count && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-ctx-count", children: sec.count })
                    ]
                  }
                ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-ctx-label", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: tr(sec.label) }),
                  sec.count && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-ctx-count", children: sec.count })
                ] }),
                sec.onGear && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "nc-ctx-headgear",
                    title: sec.gearTitle || tr("Settings"),
                    "aria-label": sec.gearTitle || tr("Settings"),
                    onClick: sec.onGear,
                    children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Settings, { size: 16, strokeWidth: 1.6 })
                  }
                )
              ] }),
              !(sec.onToggle && sec.collapsed) && sec.items.map((it, ii) => {
                const Icon = getIcon(it.icon);
                return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                  "button",
                  {
                    className: cn("nc-navitem", it.active && "active"),
                    ...!exp ? tipProps(it.label) : {},
                    title: exp ? it.label : void 0,
                    style: exp && it.depth ? { paddingLeft: 12 + it.depth * 14 } : void 0,
                    onContextMenu: it.onContextMenu ? (e) => {
                      e.preventDefault();
                      it.onContextMenu(e.nativeEvent);
                    } : void 0,
                    onDragOver: it.onDrop ? (e) => {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = "move";
                      e.currentTarget.classList.add("nc-drop");
                    } : void 0,
                    onDragLeave: it.onDrop ? (e) => e.currentTarget.classList.remove("nc-drop") : void 0,
                    onDrop: it.onDrop ? (e) => {
                      e.preventDefault();
                      e.currentTarget.classList.remove("nc-drop");
                      it.onDrop(e.nativeEvent);
                    } : void 0,
                    onClick: () => {
                      if (it.onClick) it.onClick();
                      else if (it.route) navigate(it.route);
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: it.color ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { display: "inline-block", width: 12, height: 12, borderRadius: "50%", border: `2px solid ${it.color}`, backgroundColor: it.dim ? "transparent" : it.color } }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { size: 18, strokeWidth: 1.6 }) }),
                      exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: it.label }),
                      exp && it.shared && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-ctx-shared", title: it.sharedTitle, style: { marginLeft: "auto", display: "inline-flex", opacity: 0.7 }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Users, { size: 13, strokeWidth: 1.6 }) }),
                      exp && it.readOnly && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-ctx-shared", title: it.readOnlyTitle, style: { marginLeft: it.shared ? "6px" : "auto", display: "inline-flex", opacity: 0.7 }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Eye, { size: 13, strokeWidth: 1.6 }) }),
                      exp && it.onGear && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                        "span",
                        {
                          role: "button",
                          title: tr("Settings"),
                          className: "nc-ctx-gear",
                          style: { marginLeft: it.shared || it.readOnly ? "6px" : "auto", display: "inline-flex", opacity: 0.55, cursor: "pointer" },
                          onClick: (e) => {
                            e.stopPropagation();
                            it.onGear();
                          },
                          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Settings, { size: 14, strokeWidth: 1.6 })
                        }
                      ),
                      exp && it.badge != null && it.badge !== "" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: cn("nc-ctx-badge", it.badgeTone === "accent" && "accent"), children: it.badge })
                    ]
                  },
                  ii
                );
              })
            ] }, si)),
            moduleMode && !(customizing && exp) && !surfaceNavActive() && spaceNav.items.map((it) => {
              const Icon = getIcon("lucide-" + (it.icon || "circle"));
              const count = it.count || 0;
              return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "button",
                {
                  className: cn("nc-navitem", it.active && "active"),
                  title: exp ? it.label : void 0,
                  ...!exp ? tipProps(it.label) : {},
                  onClick: () => {
                    setMobileOpen(false);
                    goSpaceTab(it.key);
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { size: 18, strokeWidth: 1.6 }) }),
                    exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: it.label }),
                    count > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-space-count", "aria-label": String(count), children: exp ? count : null })
                  ]
                },
                it.key
              );
            }),
            !isSimple && !customizing && !surfaceNavActive() && !moduleMode && allMode && exp && menuGroups.map(({ app, items }, gi) => {
              const groupActive = env === "spa" ? openGroup === app.app_name || app.app_name === surfaceEntry : app.app_name === activeGroupName;
              const listOpen = openGroup === app.app_name;
              return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react3.Fragment, { children: [
                sepBefore(gi) && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-nav-sep", role: "separator" }),
                firstFolded(gi) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                  "button",
                  {
                    className: cn("nc-navitem", "nc-others", othersShown && "open"),
                    title: tr("Other spaces"),
                    "aria-expanded": othersShown,
                    onClick: toggleOthers,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 18, strokeWidth: 1.6 }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: tr("Other spaces") }),
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-caret", "aria-hidden": "true" })
                    ]
                  }
                ),
                (!folds(app.app_name) || othersShown) && (() => {
                  const unfoldsHere = Boolean(env === "spa" && items.length && unfolds(app.app_name) || opensAList(items, app.app_name));
                  const href = unfoldsHere ? void 0 : app.app_route ? reachable(app.app_route) ? app.app_route : homeUrl : items.length ? "/app/" + items[0].name.toLowerCase().replace(/\s+/g, "-") : void 0;
                  const RowTag = href ? "a" : "button";
                  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cn("nc-group", folds(app.app_name) && "nc-folded", hasTabList(app.app_name) && "nc-tabbed"), children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                      RowTag,
                      {
                        ...href ? { href } : {},
                        className: cn("nc-navitem", groupActive && "active", listOpen && "open"),
                        title: titleOf(app.app_name, app.app_title),
                        "aria-label": wordsOf(app.app_name) ? titleOf(app.app_name, app.app_title) : void 0,
                        "aria-expanded": opensAList(items, app.app_name) ? listOpen : void 0,
                        onClick: (e) => {
                          if (href) {
                            if (!plainClick(e)) return;
                            e.preventDefault();
                          }
                          if (env === "spa" && items.length && unfolds(app.app_name) || opensAList(items, app.app_name)) {
                            const opening = openGroup !== app.app_name;
                            setOpenGroup((g) => g === app.app_name ? "" : app.app_name);
                            const group = e.currentTarget.closest(".nc-group");
                            if (opening && group) setTimeout(() => group.scrollIntoView({ block: "nearest", behavior: "smooth" }), 30);
                            return;
                          }
                          app.app_route ? goApp(app) : items.length ? goWorkspace(items[0]) : goApp(app);
                        },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "ni", children: [
                            haloOf(app.app_name),
                            app.app_logo_url ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: app.app_logo_url, alt: "", style: { width: 18, height: 18, objectFit: "contain" } }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 18, strokeWidth: 1.6 })
                          ] }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: app.app_title }),
                          countOf(app.app_name) > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-space-count", children: countOf(app.app_name) }),
                          opensAList(items, app.app_name) && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-caret", "aria-hidden": "true" })
                        ]
                      }
                    ),
                    hasTabList(app.app_name) && tabCaret(app.app_name, app.app_title),
                    hasTabList(app.app_name) && tabList(app.app_name, app.app_title),
                    listOpen && items.length > 0 && unfolds(app.app_name) && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-sub", children: items.map((ws) => {
                      const wsLabel = stripModulePrefix(ws.label || tr(ws.title || ws.name), app.app_title);
                      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                        "a",
                        {
                          className: cn("nc-subitem", isWsActive(ws) && "on"),
                          title: wsLabel,
                          ...linkTo("/app/" + ws.name.toLowerCase().replace(/\s+/g, "-"), () => goWorkspace(ws)),
                          children: wsLabel
                        },
                        ws.name
                      );
                    }) })
                  ] });
                })()
              ] }, app.app_name);
            }),
            !isSimple && !surfaceNavActive() && !moduleMode && allMode && !exp && menuGroups.map(({ app, items }, gi) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react3.Fragment, { children: [
              sepBefore(gi) && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-nav-sep", role: "separator" }),
              firstFolded(gi) && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  className: cn("nc-navitem", "nc-others", othersShown && "open"),
                  ...tipProps(tr("Other spaces")),
                  "aria-expanded": othersShown,
                  onClick: toggleOthers,
                  children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 18, strokeWidth: 1.6 }) })
                }
              ),
              (!folds(app.app_name) || othersShown) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "button",
                {
                  className: cn("nc-navitem", app.app_name === (surfaceEntry || activeGroupName) && "active"),
                  "aria-label": (
                    /* //// Neoffice — folded, what waits is the tip's second line and the button's label (20.11.2026) */
                    wordsOf(app.app_name) ? titleOf(app.app_name, app.app_title) : void 0
                  ),
                  ...items.length && unfolds(app.app_name) ? {} : tipProps(app.app_title, wordsOf(app.app_name)),
                  onMouseEnter: items.length && unfolds(app.app_name) ? (e) => {
                    flyKeep();
                    const r = e.currentTarget.getBoundingClientRect();
                    setFlyout({ app, items, top: r.top });
                  } : void 0,
                  onMouseLeave: items.length && unfolds(app.app_name) ? flyClose : void 0,
                  onClick: (e) => {
                    if (opensAList(items, app.app_name)) {
                      flyKeep();
                      const r = e.currentTarget.getBoundingClientRect();
                      setFlyout({ app, items, top: r.top });
                      return;
                    }
                    setFlyout(null);
                    app.app_route ? goApp(app) : items.length ? goWorkspace(items[0]) : goApp(app);
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "ni", children: [
                      haloOf(app.app_name),
                      app.app_logo_url ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: app.app_logo_url, alt: "", style: { width: 18, height: 18, objectFit: "contain" } }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LayoutGrid, { size: 18, strokeWidth: 1.6 })
                    ] }),
                    countOf(app.app_name) > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-space-count", "aria-label": String(countOf(app.app_name)) })
                  ]
                }
              )
            ] }, app.app_name)),
            !isSimple && !surfaceNavActive() && !allMode && filteredWorkspaces.map((ws) => {
              const Icon = getIcon(ws.icon);
              const slug = ws.name.toLowerCase().replace(/\s+/g, "-");
              const active = route.includes("/" + slug);
              const wsLabel = stripModulePrefix(ws.label || tr(ws.title || ws.name), currentAppData?.app_title);
              return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                "button",
                {
                  className: cn("nc-navitem", active && "active"),
                  title: exp ? wsLabel : void 0,
                  ...!exp ? tipProps(wsLabel) : {},
                  onClick: () => goWorkspace(ws),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ni", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { size: 19, strokeWidth: 1.6 }) }),
                    exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nl", children: wsLabel })
                  ]
                },
                ws.name
              );
            })
          ] }),
          navFooter && exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "div",
            {
              className: cn("nc-ctx-footer", navFooter.onClick && "clickable"),
              onClick: navFooter.onClick,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "row", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Cloud, { size: 14, strokeWidth: 1.7 }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "l", children: navFooter.label })
                ] }),
                navFooter.percent != null && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { width: Math.min(100, navFooter.percent) + "%" } }) }),
                navFooter.sub && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "s", children: navFooter.sub })
              ]
            }
          )
        ] });
        return railOn && exp && !customizing ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-railbody", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-railpanel", children: [
          panelHead(),
          navBlock
        ] }) }) : navBlock;
      })(),
      pageDock && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: cn("nc-dock", !exp && "nc-dock-stacked"), role: "group", "aria-label": lent?.app?.title, children: pageDock.map((it, _i, row) => {
        const Icon = getIcon("lucide-" + it.icon);
        const badge = it.badge != null && it.badge !== "" ? String(it.badge) : "";
        const before = row.slice(0, _i).filter((other) => other.id === it.id).length;
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            type: "button",
            className: cn("nc-dock-btn", it.active && "active"),
            "aria-current": it.active ? "true" : void 0,
            "aria-label": badge ? `${it.title} (${badge})` : it.title,
            ...forceExpanded ? {} : { ...tipProps(it.title, void 0, exp), onFocus: showTip(it.title, void 0, exp), onBlur: hideTip },
            onClick: () => {
              hideTip();
              setMobileOpen(false);
              it.onClick();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { size: 18, strokeWidth: 1.6 }),
              badge && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-dock-badge", "aria-hidden": "true", children: badge })
            ]
          },
          before ? `${it.id}\0${before}` : it.id
        );
      }) }),
      railOn && exp && !customizing && appDock(),
      ifaceInFoot ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-mode-block nc-iface nc-iface-one", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-iface-row", children: [
          hasModes && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-mode nc-iface-mode", "data-track": "mode", role: "group", "aria-label": tr("Interface"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                className: cn(shownSimple && "on", modeOnItsWay && "busy"),
                "aria-pressed": shownSimple,
                "aria-busy": Boolean(modeOnItsWay),
                ...tipProps(tr("Simple"), modeHelp, true),
                onClick: () => {
                  hideTip();
                  if (!modeOnItsWay && !isSimple) switchMode("Simple");
                },
                children: tr("Simple")
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                className: cn(!shownSimple && "on", modeOnItsWay && "busy"),
                "aria-pressed": !shownSimple,
                "aria-busy": Boolean(modeOnItsWay),
                ...tipProps(tr("Advanced"), modeHelp, true),
                onClick: () => {
                  hideTip();
                  if (!modeOnItsWay && isSimple) switchMode("Advanced");
                },
                children: tr("Advanced")
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              type: "button",
              className: cn("nc-display-btn", displayOpen && "on", !hasModes && "nc-display-wide"),
              "aria-haspopup": "dialog",
              "aria-expanded": displayOpen,
              "aria-label": tr("Display", void 0, "Sidebar settings"),
              ...tipProps(tr("Display", void 0, "Sidebar settings"), tabsApi ? tr("The size of the text, the theme, the width, the touch screen and the tabs.") : tr("The size of the text, the theme, the width and the touch screen."), true),
              onClick: () => {
                hideTip();
                setUserMenuOpen(false);
                setAppMenuOpen(false);
                setDisplayOpen((o) => !o);
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.SlidersHorizontal, { size: 16, strokeWidth: 1.7 }),
                !hasModes && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Display", void 0, "Sidebar settings") })
              ]
            }
          )
        ] }),
        displayOpen && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-menu nc-display-menu", role: "dialog", "aria-label": tr("Display", void 0, "Sidebar settings"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-pop-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "t", children: tr("Display", void 0, "Sidebar settings") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "s", children: tabsApi ? tr("The text, the theme, the width of the forms, the touch screen and the tabs, in one place.") : tr("The text, the theme, the width of the forms and the touch screen, in one place.") })
          ] }),
          sizeOn && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-drow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "lbl", children: tr("Text", void 0, "Sidebar settings") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-mode", "data-track": "size", role: "group", "aria-label": tr("Text size"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  className: cn(textSize === "normal" && "on"),
                  "aria-pressed": textSize === "normal",
                  ...tipProps(tr("Readable", void 0, "Text size"), tr("Larger text and rows, easy to read."), true),
                  onClick: () => {
                    hideTip();
                    switchSize("normal");
                  },
                  children: tr("Readable", void 0, "Text size")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  className: cn(textSize === "compact" && "on"),
                  "aria-pressed": textSize === "compact",
                  ...tipProps(tr("Compact", void 0, "Text size"), tr("Smaller text, more rows on the screen."), true),
                  onClick: () => {
                    hideTip();
                    switchSize("compact");
                  },
                  children: tr("Compact", void 0, "Text size")
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-drow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "lbl", children: tr("Theme", void 0, "Sidebar settings") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-mode", "data-track": "color", role: "group", "aria-label": tr("Color mode"), children: [
              ["system", tr("System"), tr("Light or dark, as your computer is set.")],
              ["light", tr("Light"), void 0],
              ["dark", tr("Dark"), void 0]
            ].map(([value, label, sub]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                className: cn(colorMode === value && "on"),
                "aria-pressed": colorMode === value,
                ...sub ? tipProps(label, sub, true) : {},
                onClick: () => {
                  hideTip();
                  applyColorMode(value);
                },
                children: label
              },
              value
            )) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-drow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "lbl", children: tr("Width") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-mode", "data-track": "width", role: "group", "aria-label": tr("Width"), children: [
              ["Standard", tr("Standard"), tr("Forms and lists keep a comfortable reading width.")],
              ["Large", tr("Large"), tr("Forms and lists take more of the screen.")],
              ["Full Width", tr("Full", void 0, "Width"), tr("Forms and lists take the whole width of the screen.")]
            ].map(([value, label, sub]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                className: cn(formWidth === value && "on"),
                "aria-pressed": formWidth === value,
                ...tipProps(label, sub, true),
                onClick: () => {
                  hideTip();
                  switchFormWidth(value);
                },
                children: label
              },
              value
            )) })
          ] }),
          env === "desk" && touchApi() && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-drow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "lbl", children: tr("Touch", void 0, "Sidebar settings") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-mode", "data-track": "touch", role: "group", "aria-label": tr("Touch mode"), children: [
              ["auto", tr("Auto", void 0, "Touch mode"), tr("Follows the screen and your role.")],
              ["on", tr("Yes", void 0, "Touch mode"), void 0],
              ["off", tr("No", void 0, "Touch mode"), void 0]
            ].map(([value, label, sub]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                className: cn(touchMode === value && "on"),
                "aria-pressed": touchMode === value,
                ...sub ? tipProps(label, sub, true) : {},
                onClick: () => {
                  hideTip();
                  switchTouch(value);
                },
                children: label
              },
              value
            )) })
          ] }),
          tabsApi && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-drow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "lbl", children: tr("Tabs", void 0, "Sidebar settings") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "nc-mode", "data-track": "tabs", role: "group", "aria-label": tr("Place of the tabs"), children: tabsChoices.map(([value, label, sub]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                className: cn(tabsPlace === value && "on"),
                "aria-pressed": tabsPlace === value,
                ...tipProps(label, sub, true),
                onClick: () => {
                  hideTip();
                  tabsApi.set(value);
                  setTabsPlace(value);
                },
                children: label
              },
              value
            )) })
          ] })
        ] })
      ] }) : !deskless && hasModes && !exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          className: "nc-mode-pip",
          ...tipProps(isSimple ? tr("Simple mode") : tr("Advanced mode"), modeHelp),
          "aria-label": isSimple ? tr("Switch to advanced mode") : tr("Switch to simple mode"),
          onClick: () => {
            if (!modeOnItsWay) switchMode(isSimple ? "Advanced" : "Simple");
          },
          children: (shownSimple ? tr("Simple") : tr("Advanced")).charAt(0).toUpperCase()
        }
      ),
      (!forceExpanded || exp && canCustomize) && !(railOn && exp) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-collapse-row", children: [
        !forceExpanded && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            className: "nc-collapse",
            ...!exp ? tipProps(tr("Expand")) : {},
            onMouseLeave: hideTip,
            title: exp ? void 0 : tr("Expand"),
            onClick: () => {
              hideTip();
              if (customizing) closeCustomize();
              setPinned(!pinned);
            },
            children: [
              pinned ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.PanelLeftClose, { size: 16, strokeWidth: 1.7 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.PanelLeftOpen, { size: 16, strokeWidth: 1.7 }),
              exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-hide-collapsed", children: pinned ? tr("Collapse menu") : tr("Expand") })
            ]
          }
        ),
        exp && canCustomize && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            className: cn("nc-customize", customizing && "on"),
            "aria-pressed": customizing,
            "aria-label": tr("Customize the menu"),
            ...tipProps(tr("Customize the menu")),
            onClick: () => customizing ? closeCustomize() : openCustomize(),
            children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.SlidersHorizontal, { size: 16, strokeWidth: 1.7 })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cn("nc-foot", railOn && exp && "nc-foot-line"), style: { position: "relative" }, children: [
        userMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-menu", style: { bottom: "100%", left: 0, right: 0, marginBottom: 6 }, children: [
          !isGuest && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "uhead", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "n", children: userName }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "e", children: boot?.user?.email || "" })
          ] }),
          prefsInMenu && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cn("nc-prefs", railOn && "nc-prefs-line"), children: [
            !ifaceInFoot && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-pref", role: "group", "aria-label": tr("Color mode"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "lbl", children: tr("Color mode") }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "seg", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "button",
                  {
                    className: cn(colorMode === "system" && "on"),
                    "aria-pressed": colorMode === "system",
                    onClick: () => applyColorMode("system"),
                    ...railOn ? { "aria-label": tr("System"), title: tr("System") } : {},
                    children: railOn ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Monitor, { size: 14, strokeWidth: 1.8 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("System") })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "button",
                  {
                    className: cn(colorMode === "light" && "on"),
                    "aria-pressed": colorMode === "light",
                    onClick: () => applyColorMode("light"),
                    ...railOn ? { "aria-label": tr("Light"), title: tr("Light") } : {},
                    children: railOn ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Sun, { size: 14, strokeWidth: 1.8 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Light") })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "button",
                  {
                    className: cn(colorMode === "dark" && "on"),
                    "aria-pressed": colorMode === "dark",
                    onClick: () => applyColorMode("dark"),
                    ...railOn ? { "aria-label": tr("Dark"), title: tr("Dark") } : {},
                    children: railOn ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Moon, { size: 14, strokeWidth: 1.8 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Dark") })
                  }
                )
              ] })
            ] }),
            !deskless && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
              !hasModes && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-pref", role: "group", "aria-label": tr("Interface"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "lbl", children: tr("Interface") }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "seg", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: cn(shownSimple && "on"), "aria-pressed": shownSimple, onClick: () => {
                    if (!modeOnItsWay && !isSimple) switchMode("Simple");
                  }, children: tr("Simple") }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: cn(!shownSimple && "on"), "aria-pressed": !shownSimple, onClick: () => {
                    if (!modeOnItsWay && isSimple) switchMode("Advanced");
                  }, children: tr("Advanced") })
                ] })
              ] }),
              !ifaceInFoot && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-pref", role: "group", "aria-label": tr("Width"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "lbl", children: tr("Width") }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "seg", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: cn(formWidth === "Standard" && "on"), "aria-pressed": formWidth === "Standard", title: tr("Standard"), onClick: () => switchFormWidth("Standard"), children: "S" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: cn(formWidth === "Large" && "on"), "aria-pressed": formWidth === "Large", title: tr("Large"), onClick: () => switchFormWidth("Large"), children: "M" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: cn(formWidth === "Full Width" && "on"), "aria-pressed": formWidth === "Full Width", title: tr("Full Width"), onClick: () => switchFormWidth("Full Width"), children: "L" })
                ] })
              ] }),
              env === "desk" && touchApi() && !ifaceInFoot && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-pref", role: "group", "aria-label": tr("Touch mode"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "lbl", children: tr("Touch mode") }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "seg", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: cn(touchMode === "auto" && "on"), "aria-pressed": touchMode === "auto", onClick: () => switchTouch("auto"), children: tr("Auto", void 0, "Touch mode") }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: cn(touchMode === "on" && "on"), "aria-pressed": touchMode === "on", onClick: () => switchTouch("on"), children: railOn ? tr("Yes", void 0, "Touch mode") : tr("On", void 0, "Touch mode") }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: cn(touchMode === "off" && "on"), "aria-pressed": touchMode === "off", onClick: () => switchTouch("off"), children: railOn ? tr("No", void 0, "Touch mode") : tr("Off", void 0, "Touch mode") })
                ] })
              ] })
            ] })
          ] }),
          !deskless && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            prefsInMenu && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sep" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
              setUserMenuOpen(false);
              setMobileOpen(false);
              navigate(accountPage(currentUser()));
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Settings, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Account settings") })
            ] }),
            userMenu.filter((it) => it.place === "apps").map(userMenuItem),
            simpleChrome && messaging && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
              setUserMenuOpen(false);
              setMobileOpen(false);
              pressMessaging();
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.MessagesSquare, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Business messaging") }),
              messagingUnread > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-um-count", "aria-label": tr("{0} waiting", [messagingUnread]), children: messagingUnread })
            ] }),
            simpleChrome && sms.on && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
              setUserMenuOpen(false);
              setMobileOpen(false);
              sms.press();
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.MessageSquareText, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("SMS") }),
              sms.unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-um-count", "aria-label": tr("{0} waiting", [sms.unread]), children: sms.unread })
            ] }),
            !railOn && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
              setUserMenuOpen(false);
              if (help) {
                help();
              } else {
                setOpenPanel("help");
              }
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.BookOpen, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Documentation") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
              setUserMenuOpen(false);
              openCalculator();
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Calculator, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Calculator") })
            ] }),
            !railOn && !homeOfItsOwn && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => navigate(homeUrl), children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Home, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Home") })
            ] }),
            !railOn && showWebsite && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
              setUserMenuOpen(false);
              window.open("/", "_blank", "noopener");
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Globe, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("View Website") })
            ] }),
            userMenu.filter((it) => it.place === "client-area").map(userMenuItem),
            canConfigureCompany && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
              setUserMenuOpen(false);
              window.open(accountLink || accountUrl, "_blank", "noopener");
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.ExternalLink, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Client area") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sep" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: logout, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LogOut, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Logout") })
            ] })
          ] }),
          isPortal && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sep" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
              window.location.href = "/me";
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.User, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("My Account") })
            ] }),
            showWebsite && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
              setUserMenuOpen(false);
              window.open("/", "_blank", "noopener");
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Globe, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("View Website") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sep" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: logout, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LogOut, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Logout") })
            ] })
          ] }),
          isGuest && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sep" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "item", onClick: () => {
              window.location.href = "/login?redirect-to=" + encodeURIComponent(window.location.pathname);
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LogIn, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tr("Log in") })
            ] })
          ] })
        ] }),
        isGuest ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            className: "nc-user",
            title: exp ? tr("Log in") : void 0,
            ...!exp ? tipProps(tr("Log in")) : {},
            onClick: () => setUserMenuOpen((o) => !o),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ua", style: { background: "transparent" }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.LogIn, { size: 17, strokeWidth: 1.7 }) }),
              exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "um nc-hide-collapsed", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "n", children: tr("Log in") }) }),
              exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "uk nc-hide-collapsed", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.MoreVertical, { size: 16 }) })
            ]
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "nc-user", title: exp ? userName : void 0, ...!exp ? tipProps(userName) : {}, onClick: () => {
          setDisplayOpen(false);
          setAppMenuOpen(false);
          setUserMenuOpen((o) => !o);
        }, "aria-haspopup": "true", "aria-expanded": userMenuOpen, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ua", style: { background: userImage ? "transparent" : colorFromName(userName) }, children: userImage ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: userImage, alt: "" }) : userAbbr }),
          simpleChrome && sms.unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "nc-user-pip", role: "img", "aria-label": sms.unread === 1 ? tr("1 reply to read") : tr("{0} replies to read", [sms.unread]) }),
          exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "um nc-hide-collapsed", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "n", children: userName }),
            !ifaceInFoot && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "e", children: boot?.user?.email || "" })
          ] }),
          exp && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "uk nc-hide-collapsed", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.MoreVertical, { size: 16 }) })
        ] }),
        railOn && exp && !forceExpanded && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            className: "nc-iconbtn nc-foot-collapse",
            "aria-label": pinned ? tr("Collapse menu") : tr("Expand"),
            ...tipProps(pinned ? tr("Collapse menu") : tr("Expand"), void 0, true),
            onClick: () => {
              hideTip();
              if (customizing) closeCustomize();
              setPinned(!pinned);
            },
            children: pinned ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.PanelLeftClose, { size: 16, strokeWidth: 1.7 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.PanelLeftOpen, { size: 16, strokeWidth: 1.7 })
          }
        )
      ] })
    ] });
  };
  const effExpanded = searchPeek || (narrow ? false : expanded);
  const sideClass = cn("nc-side", effExpanded ? "expanded" : "collapsed", "responsive", railOn && effExpanded && "nc-railed");
  const mobileBar = /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-mobilebar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: cn("nc-iconbtn", glowOn && Object.values(glows).some(lit) && "nc-unseen"), "aria-label": tr("Open navigation"), onClick: () => setMobileOpen(true), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Menu, { size: 20 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LogoLink, { onClick: goHome, href: homeHref, height: 18 }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        className: "nc-mobilesearch",
        "aria-label": pageSearch ? pagePlaceholder : tr("Search\u2026"),
        onClick: () => {
          if (pageSearch) focusPageSearch();
          else if (onSearch) onSearch();
          else openSearchBar(() => setMobileOpen(true));
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Search, { size: 16, strokeWidth: 1.7 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ph", children: pageSearch ? pagePlaceholder : tr("Search\u2026") })
        ]
      }
    ),
    !simpleChrome && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "nc-iconbtn nc-bell", title: tr("Notifications"), onClick: triggerBell, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Bell, { size: 18 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "pip nc-bell-pip" })
    ] })
  ] });
  const desktopAside = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("aside", { className: sideClass, style: { width: effExpanded ? railOn ? "var(--nc-w-railed)" : "var(--nc-w-expanded)" : "var(--nc-w-collapsed)" }, children: sidebarBody() });
  const drawer = /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: cn("nc-overlay", mobileOpen && "open"), onClick: () => setMobileOpen(false) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: cn("nc-drawer", mobileOpen && "open"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("aside", { className: cn("nc-side expanded", railOn && "nc-railed"), children: sidebarBody(true) }) })
  ] });
  const tooltipNode = tip ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref: tipRef, className: cn(
    "nc-tooltip",
    tip.above && "above"
    /* //// Neoffice — over its icon, kept in the window (21.10.2026) */
  ), style: { left: tip.x, top: tip.y }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tt", children: tip.text }),
    tip.sub && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ts", children: tip.sub })
  ] }, tip.text + ":" + Math.round(tip.y)) : null;
  const showPanels = openPanel && (spaPanels || openPanel === "mailmenu" || openPanel === "mail" || openPanel === "favorites" || openPanel === "events" || openPanel === "approvals");
  const anchorLeft = (() => {
    if (typeof document === "undefined") return expanded ? 268 : 90;
    const aside = document.querySelector(".nc-side");
    return aside ? Math.round(aside.getBoundingClientRect().right) + 10 : effExpanded ? 268 : 90;
  })();
  const flyoutNode = flyout ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "div",
    {
      className: "nc-flyout",
      ref: flyRef,
      style: { left: anchorLeft, top: Math.max(60, flyout.top - 8) },
      onMouseEnter: flyKeep,
      onMouseLeave: flyClose,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "fh", children: flyout.app.app_title }),
        flyout.items.map((ws) => {
          const wsLabel = stripModulePrefix(ws.label || tr(ws.title || ws.name), flyout.app.app_title);
          return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              className: cn("fi", isWsActive(ws) && "on"),
              onClick: () => {
                setFlyout(null);
                goWorkspace(ws);
              },
              children: wsLabel
            },
            ws.name
          );
        })
      ]
    }
  ) : null;
  const panelsNode = showPanels ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "nc-spa-panel-anchor", style: { left: anchorLeft }, children: [
    openPanel === "bell" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(NotificationsPanel, { tr, onClose: () => setOpenPanel(null) }),
    openPanel === "synk" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      SynkPanel,
      {
        tr,
        userInfo: boot?.user_info || {},
        onClose: () => setOpenPanel(null)
      }
    ),
    openPanel === "help" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(HelpPanel, { tr, wikiUrl, onClose: () => setOpenPanel(null) }),
    openPanel === "mailmenu" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      MailMenu,
      {
        tr,
        sms,
        onSynk: onSynk || lightMessaging ? pressMessaging : null,
        onMail: () => setOpenPanel("mail"),
        onConfigure: () => {
          setOpenPanel(null);
          navigate("/app/webmail");
        },
        onClose: () => setOpenPanel(null)
      }
    ),
    openPanel === "favorites" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      FavoritesPanel,
      {
        tr,
        favorites,
        onNavigate: (r) => {
          setOpenPanel(null);
          navigate(r);
        },
        onRemove: (f) => {
          apiPost("neoffice_theme.cockpit_favorites.toggle_favorite", { route: f.route }).then(() => window.dispatchEvent(new CustomEvent("nf-favorites-changed")));
        },
        onClose: () => setOpenPanel(null)
      }
    ),
    openPanel === "approvals" && rowShown(approvals) && approvals && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      ApprovalsPanel,
      {
        tr,
        queue: approvals,
        locale: dateLocale,
        onNavigate: (r) => {
          setOpenPanel(null);
          navigate(r);
        },
        onClose: () => setOpenPanel(null)
      }
    ),
    openPanel === "mail" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      MailPanel,
      {
        tr,
        onOpenWebmail: (q) => {
          setOpenPanel(null);
          if (q) window.location.href = "/app/webmail" + q;
          else navigate("/app/webmail");
        },
        onClose: () => setOpenPanel(null)
      }
    ),
    openPanel === "events" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      EventsPanel,
      {
        tr,
        events,
        reminders,
        onNavigate: (r) => {
          setOpenPanel(null);
          navigate(r);
        },
        onClose: () => setOpenPanel(null)
      }
    )
  ] }) : null;
  if (layout === "sidebar") {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cn("neocockpit", glowOn && "nc-signals", className), ref: rootRef, style: { display: "contents" }, children: [
      mobileBar,
      desktopAside,
      drawer,
      tooltipNode,
      panelsNode,
      flyoutNode
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cn("neocockpit nc-frame", className), ref: rootRef, children: [
    mobileBar,
    desktopAside,
    children !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("main", { className: "nc-panel", children }),
    drawer,
    tooltipNode,
    panelsNode,
    flyoutNode
  ] });
}
var NeoCockpit_default = NeoCockpit;

// src/FrappeSidebar.tsx
var import_react4 = require("react");
var import_lucide_react3 = require("lucide-react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var FiduciaryIcon2 = (props) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", ...props, children: [
  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M16 10H4V6h11a1 1 0 0 1 1 1v3z", opacity: ".5" }),
  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M21 18H4v-8h17a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1z" }),
  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M3 22a1 1 0 0 1-1-.999V3a1 1 0 0 1 2 0v18a1 1 0 0 1-.999 1H3z", opacity: ".25" })
] });
var lucideIconMap2 = {
  "activity": import_lucide_react3.Activity,
  "banknote": import_lucide_react3.Banknote,
  "bar-chart-2": import_lucide_react3.BarChart2,
  "bar-chart-3": import_lucide_react3.BarChart3,
  "book-open": import_lucide_react3.BookOpen,
  "briefcase": import_lucide_react3.Briefcase,
  "building-2": import_lucide_react3.Building2,
  "calculator": import_lucide_react3.Calculator,
  "calendar-days": import_lucide_react3.CalendarDays,
  "chart-pie": import_lucide_react3.PieChart,
  "credit-card": import_lucide_react3.Banknote,
  "factory": import_lucide_react3.Factory,
  "fiduciary": FiduciaryIcon2,
  "file-text": import_lucide_react3.FileText,
  "globe": import_lucide_react3.Globe,
  "graduation-cap": import_lucide_react3.GraduationCap,
  "hand-coins": import_lucide_react3.HandCoins,
  "headphones": import_lucide_react3.Headphones,
  "home": import_lucide_react3.Home,
  "landmark": import_lucide_react3.Landmark,
  "layout-grid": import_lucide_react3.LayoutGrid,
  "life-buoy": import_lucide_react3.Headphones,
  "list-checks": import_lucide_react3.ListChecks,
  "package": import_lucide_react3.Package,
  "pie-chart": import_lucide_react3.PieChart,
  "receipt": import_lucide_react3.Receipt,
  "scale": import_lucide_react3.Scale,
  "settings": import_lucide_react3.Settings,
  "shopping-bag": import_lucide_react3.ShoppingBag,
  "shopping-cart": import_lucide_react3.ShoppingCart,
  "sliders-horizontal": import_lucide_react3.SlidersHorizontal,
  "star": import_lucide_react3.Star,
  "store": import_lucide_react3.Store,
  "tag": import_lucide_react3.Tag,
  "trending-up": import_lucide_react3.TrendingUp,
  "trophy": import_lucide_react3.Trophy,
  "user-check": import_lucide_react3.UserCheck,
  "users": import_lucide_react3.Users,
  "wallet": import_lucide_react3.Wallet,
  "warehouse": import_lucide_react3.Warehouse,
  "wrench": import_lucide_react3.Wrench,
  // //// Neoffice: calendar/meet sidebar icons (visibility toggle, create, share) ////
  "eye": import_lucide_react3.Eye,
  "eye-off": import_lucide_react3.EyeOff,
  "plus": import_lucide_react3.Plus,
  "user-plus": import_lucide_react3.UserPlus,
  "share-2": import_lucide_react3.Share2,
  "calendar": import_lucide_react3.Calendar,
  "calendar-plus": import_lucide_react3.Plus
};
var legacyIconMap2 = {
  "accounting": import_lucide_react3.Calculator,
  "income": import_lucide_react3.TrendingUp,
  "expenses": import_lucide_react3.TrendingDown,
  "assets": import_lucide_react3.Briefcase,
  "receivables": import_lucide_react3.ArrowRight,
  "payables": import_lucide_react3.ArrowLeft,
  "money-coins-1": import_lucide_react3.DollarSign,
  "sell": import_lucide_react3.ShoppingCart,
  "selling": import_lucide_react3.ShoppingCart,
  "buying": import_lucide_react3.Package,
  "crm": import_lucide_react3.Target,
  "customer": import_lucide_react3.Users,
  "users": import_lucide_react3.Users,
  "stock": import_lucide_react3.Package,
  "organization": import_lucide_react3.Factory,
  "manufacturing": import_lucide_react3.Factory,
  "tag": import_lucide_react3.Tag,
  "hr": import_lucide_react3.Users,
  "assign": import_lucide_react3.Users,
  "project": import_lucide_react3.FolderOpen,
  "list": import_lucide_react3.ListOrdered,
  "support": import_lucide_react3.Headphones,
  "quality": import_lucide_react3.Award,
  "setting": import_lucide_react3.Settings,
  "settings": import_lucide_react3.Settings,
  "tool": import_lucide_react3.Wrench,
  "integration": import_lucide_react3.Layers,
  "getting-started": import_lucide_react3.Star,
  "file": import_lucide_react3.FileText,
  "folder-normal": import_lucide_react3.FolderOpen,
  "filter": import_lucide_react3.Filter,
  "edit": import_lucide_react3.Edit,
  "add": import_lucide_react3.Plus,
  "menu": import_lucide_react3.Menu,
  "down": import_lucide_react3.ChevronDown,
  "message-1": import_lucide_react3.MessageSquare,
  "external-link": import_lucide_react3.ExternalLink,
  "image": import_lucide_react3.Image,
  "website": import_lucide_react3.Globe,
  "web": import_lucide_react3.Globe,
  "education": import_lucide_react3.BookOpen,
  "refresh": import_lucide_react3.RefreshCw,
  "map": import_lucide_react3.MapPin,
  "star": import_lucide_react3.Star,
  "milestone": import_lucide_react3.FileCheck,
  "mark-as-read": import_lucide_react3.CheckSquare,
  "group-by": import_lucide_react3.LayoutGrid,
  "table": import_lucide_react3.LayoutGrid,
  "change": import_lucide_react3.RefreshCw,
  "non-profit": import_lucide_react3.Calendar,
  "default": import_lucide_react3.Circle
};
var SidebarButton = ({
  className,
  style,
  children,
  ...props
}) => {
  const [isHovered, setIsHovered] = (0, import_react4.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    "button",
    {
      className,
      style: {
        backgroundColor: isHovered ? "#f3f4f6" : "transparent",
        border: "none",
        outline: "none",
        boxShadow: "none",
        borderRadius: "0.65rem",
        padding: "calc(0.25rem * 2)",
        ...style
      },
      onMouseEnter: (e) => {
        setIsHovered(true);
        props.onMouseEnter?.(e);
      },
      onMouseLeave: (e) => {
        setIsHovered(false);
        props.onMouseLeave?.(e);
      },
      ...props,
      children
    }
  );
};
var FrappeSidebar = ({ defaultAppFilter, className, logoUrl, fixed = true, homeUrl = "/app" } = {}) => {
  const [pinned, setPinned] = (0, import_react4.useState)(() => {
    const saved = localStorage.getItem("frappe-sidebar-pinned");
    return saved ? JSON.parse(saved) : false;
  });
  const [hoverExpanded, setHoverExpanded] = (0, import_react4.useState)(false);
  const [workspaces, setWorkspaces] = (0, import_react4.useState)([]);
  const [apps, setApps] = (0, import_react4.useState)([]);
  const [currentApp, setCurrentApp] = (0, import_react4.useState)(() => {
    return localStorage.getItem("frappe-sidebar-current-app") || "";
  });
  const [appMenuOpen, setAppMenuOpen] = (0, import_react4.useState)(false);
  const [interfaceMode, setInterfaceMode] = (0, import_react4.useState)(() => {
    const boot = window.frappe?.boot;
    return boot?.neoffice_settings?.interface_mode || boot?.user?.view_interface || "Advanced";
  });
  const [isDark, setIsDark] = (0, import_react4.useState)(() => {
    return document.documentElement.getAttribute("data-theme") === "dark";
  });
  const [isFullscreen, setIsFullscreen] = (0, import_react4.useState)(false);
  const isSimple = interfaceMode === "Simple" || interfaceMode === "Simplified";
  const expanded = pinned || hoverExpanded;
  (0, import_react4.useEffect)(() => {
    const boot = window.frappe?.boot;
    if (boot) {
      const pages = boot.sidebar_pages?.pages || [];
      const appData = boot.app_data || [];
      const parentPages = pages.filter(
        (p) => !p.parent_page && (p.public === true || p.public === 1)
      );
      setWorkspaces(parentPages);
      setApps(appData);
      if (appData.length > 0) {
        const savedApp = localStorage.getItem("frappe-sidebar-current-app");
        const savedAppExists = savedApp && appData.some((app) => app.app_name === savedApp);
        if (savedAppExists) {
          setCurrentApp(savedApp);
        } else {
          setCurrentApp(appData[0].app_name);
        }
      }
    }
  }, [defaultAppFilter]);
  (0, import_react4.useEffect)(() => {
    if (currentApp) {
      localStorage.setItem("frappe-sidebar-current-app", currentApp);
    }
  }, [currentApp]);
  (0, import_react4.useEffect)(() => {
    localStorage.setItem("frappe-sidebar-pinned", JSON.stringify(pinned));
  }, [pinned]);
  const getIcon2 = (iconName) => {
    if (!iconName) return import_lucide_react3.Circle;
    if (iconName.startsWith("lucide-")) {
      const name = iconName.slice(7);
      return lucideIconMap2[name] || import_lucide_react3.Circle;
    }
    return legacyIconMap2[iconName] || import_lucide_react3.Circle;
  };
  const currentAppData = (0, import_react4.useMemo)(() => {
    return apps.find((a) => a.app_name === currentApp);
  }, [apps, currentApp]);
  const filteredWorkspaces = (0, import_react4.useMemo)(() => {
    if (!currentAppData?.workspaces) return workspaces.slice(0, 20);
    return workspaces.filter(
      (w) => currentAppData.workspaces.includes(w.name)
    ).slice(0, 20);
  }, [workspaces, currentAppData]);
  const navigateToWorkspace = (workspace) => {
    const slug = workspace.name.toLowerCase().replace(/\s+/g, "-");
    window.location.href = `/app/${slug}`;
  };
  const navigateToApp = (app) => {
    setCurrentApp(app.app_name);
    setAppMenuOpen(false);
    if (app.app_route) {
      window.location.href = app.app_route;
    }
  };
  const navigateToDesk = () => {
    window.location.href = homeUrl;
  };
  const handleCollapseClick = () => {
    if (pinned) {
      setPinned(false);
      setHoverExpanded(false);
    } else {
      setPinned(true);
    }
  };
  const frappeSetValue = (0, import_react4.useCallback)((doctype, name, field, value) => {
    return fetch("/api/method/frappe.client.set_value", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        //// The desk keeps its token on `frappe.csrf_token`; only the SPA pages set `window.csrf_token`.
        "X-Frappe-CSRF-Token": window.frappe?.csrf_token || window.csrf_token || ""
      },
      body: JSON.stringify({ doctype, name, fieldname: field, value })
    });
  }, []);
  const switchMode = (0, import_react4.useCallback)((mode) => {
    const dbMode = mode === "Simple" ? "Simplified" : "Advanced";
    setInterfaceMode(mode);
    if (mode === "Simple") {
      document.body.classList.add("simplified_view");
    } else {
      document.body.classList.remove("simplified_view");
    }
    const user = window.frappe?.session?.user || window.frappe?.boot?.user?.name || "";
    frappeSetValue("User", user, "view_interface", dbMode).then(() => {
      window.location.href = "/app/home";
    });
  }, [frappeSetValue]);
  const toggleTheme = (0, import_react4.useCallback)(() => {
    const newTheme = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    setIsDark(!isDark);
    localStorage.setItem("theme_active", newTheme);
    const cap = newTheme.charAt(0).toUpperCase() + newTheme.slice(1);
    const user = window.frappe?.session?.user || window.frappe?.boot?.user?.name || "";
    frappeSetValue("User", user, "desk_theme", cap).then(() => {
      window.location.reload();
    });
  }, [isDark, frappeSetValue]);
  const toggleFullscreen = (0, import_react4.useCallback)(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);
  const appLogoUrl = logoUrl || currentAppData?.app_logo_url;
  const sidebarContent = /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "p-2 relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: cn(
        "w-full flex items-center gap-2 p-1.5 rounded-lg",
        expanded ? "justify-start" : "justify-center"
      ), children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "div",
          {
            className: "w-8 h-8 flex items-center justify-center flex-shrink-0",
            onClick: navigateToDesk,
            style: { cursor: "pointer" },
            children: appLogoUrl ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "img",
              {
                src: appLogoUrl,
                alt: "",
                className: "w-8 h-8 object-contain",
                style: { pointerEvents: "none" }
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Briefcase, { className: "w-8 h-8 text-gray-600", strokeWidth: 1.5, style: { pointerEvents: "none" } })
          }
        ),
        expanded && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          SidebarButton,
          {
            onClick: () => setAppMenuOpen(!appMenuOpen),
            className: "flex items-center gap-2 flex-1",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "span",
                {
                  className: "truncate flex-1 text-left",
                  style: { fontWeight: 500, lineHeight: "16.1px" },
                  children: currentAppData?.app_title || "ERPNext"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.ChevronDown, { className: cn(
                "w-4 h-4 text-gray-400 transition-transform",
                appMenuOpen && "rotate-180"
              ), strokeWidth: 1.5 })
            ]
          }
        )
      ] }),
      appMenuOpen && expanded && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "div",
        {
          className: "absolute right-2 top-14 bg-white border border-gray-200 shadow-lg z-50 py-1 overflow-y-auto",
          style: { left: "8px", borderRadius: "0.65em" },
          children: [
            apps.map((app) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              SidebarButton,
              {
                onClick: () => navigateToApp(app),
                className: "w-full flex items-center gap-2 px-3 py-2 text-left",
                style: app.app_name === currentApp ? { backgroundColor: "#f9fafb" } : void 0,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "w-5 h-5 flex items-center justify-center flex-shrink-0", children: app.app_logo_url ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { src: app.app_logo_url, alt: "", className: "w-4 h-4 object-contain" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Circle, { className: "w-3 h-3", strokeWidth: 1.5 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "truncate", children: app.app_title })
                ]
              },
              app.app_name
            )),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "border-t border-gray-200 my-1" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              SidebarButton,
              {
                onClick: () => {
                  window.location.href = "/";
                },
                className: "w-full flex items-center gap-2 px-3 py-2 text-left",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Globe, { className: "w-4 h-4", strokeWidth: 1.5 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "Website" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "border-t border-gray-200 my-1" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "px-3 pt-2 pb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { fontSize: "11px", fontWeight: 600, color: "#6b7280", textTransform: "uppercase", marginBottom: "6px" }, children: "Interface Mode" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex rounded-lg overflow-hidden", style: { border: "2px solid #3b82f6" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      switchMode("Simple");
                    },
                    className: "flex-1 py-1.5 text-center",
                    style: {
                      fontSize: "12px",
                      fontWeight: 600,
                      backgroundColor: isSimple ? "#3b82f6" : "transparent",
                      color: isSimple ? "white" : "#3b82f6",
                      border: "none",
                      cursor: "pointer"
                    },
                    children: "Simple"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      switchMode("Advanced");
                    },
                    className: "flex-1 py-1.5 text-center",
                    style: {
                      fontSize: "12px",
                      fontWeight: 600,
                      backgroundColor: !isSimple ? "#3b82f6" : "transparent",
                      color: !isSimple ? "white" : "#3b82f6",
                      border: "none",
                      cursor: "pointer"
                    },
                    children: "Advanced"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex gap-2 px-3 pb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                SidebarButton,
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    toggleTheme();
                  },
                  className: "flex-1 flex items-center justify-center gap-2 py-1.5",
                  children: [
                    isDark ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Sun, { className: "w-4 h-4", strokeWidth: 1.5 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Moon, { className: "w-4 h-4", strokeWidth: 1.5 }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: { fontSize: "12px" }, children: isDark ? "Light" : "Dark" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                SidebarButton,
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    toggleFullscreen();
                  },
                  className: "flex items-center justify-center py-1.5 px-3",
                  children: isFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Minimize, { className: "w-4 h-4", strokeWidth: 1.5 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Maximize, { className: "w-4 h-4", strokeWidth: 1.5 })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "border-t border-gray-200 my-1" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              SidebarButton,
              {
                onClick: () => {
                  window.location.href = "/app/settings";
                },
                className: "w-full flex items-center gap-2 px-3 py-2 text-left",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Settings, { className: "w-4 h-4", strokeWidth: 1.5 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "Settings" })
                ]
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex-1 overflow-y-auto overflow-x-hidden py-1", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex flex-col gap-0.5 px-2", children: filteredWorkspaces.map((workspace) => {
      const Icon = getIcon2(workspace.icon);
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        SidebarButton,
        {
          onClick: () => navigateToWorkspace(workspace),
          className: cn(
            "w-full flex items-center gap-2 p-2 rounded-lg transition-colors text-gray-600 hover:text-gray-900",
            expanded ? "justify-start" : "justify-center"
          ),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { className: "w-4 h-4 flex-shrink-0", strokeWidth: 1.5 }),
            expanded && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "truncate", children: workspace.title || workspace.name })
          ]
        },
        workspace.name
      );
    }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "p-2 border-t border-gray-100", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      SidebarButton,
      {
        onClick: handleCollapseClick,
        className: cn(
          "w-full flex items-center gap-2 p-2 rounded-lg transition-colors text-gray-400",
          expanded ? "justify-start" : "justify-center"
        ),
        children: [
          pinned ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.ArrowLeft, { className: "w-4 h-4", strokeWidth: 1.5 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.ArrowRight, { className: "w-4 h-4", strokeWidth: 1.5 }),
          expanded && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: pinned ? "Collapse" : "Expand" })
        ]
      }
    ) })
  ] });
  const sidebarFontStyle = {
    fontFamily: '"Manrope", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif',
    fontSize: "13px",
    fontWeight: 420
  };
  if (fixed) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      !pinned && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex-shrink-0", style: { width: "50px" } }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "div",
        {
          className: cn(
            "h-screen bg-white border-r border-gray-200 flex flex-col transition-all duration-200 flex-shrink-0",
            !pinned && "fixed left-0 top-0 z-50",
            !pinned && !expanded && "shadow-none",
            !pinned && expanded && "shadow-lg",
            className
          ),
          style: {
            ...sidebarFontStyle,
            width: pinned ? "208px" : expanded ? "208px" : "50px"
          },
          onMouseEnter: () => !pinned && setHoverExpanded(true),
          onMouseLeave: () => {
            if (!pinned) {
              setHoverExpanded(false);
              setAppMenuOpen(false);
            }
          },
          children: sidebarContent
        }
      )
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    "div",
    {
      className: cn(
        "h-screen bg-white border-r border-gray-200 flex flex-col transition-all duration-200 flex-shrink-0",
        className
      ),
      style: {
        ...sidebarFontStyle,
        width: expanded ? "208px" : "50px"
      },
      onMouseEnter: () => !pinned && setHoverExpanded(true),
      onMouseLeave: () => {
        if (!pinned) {
          setHoverExpanded(false);
          setAppMenuOpen(false);
        }
      },
      children: sidebarContent
    }
  );
};
var FrappeSidebar_default = FrappeSidebar;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  FrappeSidebar,
  NeoCockpit,
  cn
});
//# sourceMappingURL=index.js.map