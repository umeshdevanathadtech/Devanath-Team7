const { useState, useEffect, useRef, useMemo, useCallback } = React;
const cx = (...a) => a.filter(Boolean).join(" ");

/* ================= Icons ================= */
const IC = {
  side: "M4 5h16v14H4zM9 5v14", chat: "M5 5h14a1 1 0 011 1v9a1 1 0 01-1 1H10l-5 4v-4a1 1 0 01-1-1V6a1 1 0 011-1z",
  meet: "M3 7h11v10H3zM14 10l6-3v10l-6-3", dash: "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z", hist: "M4 12a8 8 0 108-8 8 8 0 00-6 2.7M4 4v4h4M12 8v4l3 2",
  down: "M6 9l6 6 6-6", chev: "M9 6l6 6-6 6", x: "M6 6l12 12M18 6L6 18", dl: "M12 4v11M7 11l5 5 5-5M5 20h14", send: "M12 19V5M6 11l6-6 6 6",
  up: "M12 16V5M7 9l5-5 5 5M5 20h14", check: "M5 12.5l4.5 4.5L19 7.5", info: "M12 8v.01M11 11h1v5h1M12 3a9 9 0 100 18 9 9 0 000-18z", arrow: "M5 12h14M13 6l6 6-6 6",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", funnel: "M4 5h16l-6 7v6l-4 2v-8z", gauge: "M4 17a8 8 0 1116 0M12 17l4-5", coin: "M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v8M9.5 10h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3H14",
  link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1", mail: "M3 6h18v12H3zM3 7l9 7 9-7", copy: "M9 9h11v11H9zM5 15V4h11", undo: "M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3", search: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4", book: "M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11", bot: "M12 3v3M7 6h10a3 3 0 013 3v7a3 3 0 01-3 3H7a3 3 0 01-3-3V9a3 3 0 013-3zM9 12v1.5M15 12v1.5M9 20v1M15 20v1", folder: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z", edit: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4", share: "M12 4v11M8 8l4-4 4 4M5 13v6h14v-6", merge: "M6 4v4a4 4 0 004 4h4a4 4 0 004-4V4M12 12v8M9 17l3 3 3-3", flag: "M6 4v17M6 5h11l-2 4 2 4H6", plus: "M12 5v14M5 12h14", shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", doc: "M7 3h7l4 4v14H7zM14 3v4h4",
};
const Icon = ({ n, s = 18, c = "currentColor", w = 1.8 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={IC[n]} /></svg>;

/* ================= Data ================= */
const GROUPS = ["Environments", "Data & Security", "Finance & Ops", "Workplace"];
const PERSONAS = [
  { id: "admin", name: "Vikramaditya Nair", role: "Admin", title: "VP Engineering", city: "Bengaluru", ini: "VN" },
  { id: "user", name: "Ananya Sharma", role: "User", title: "QA Lead", city: "Hyderabad", ini: "AS" },
];
const IDEAS0 = [
  { id: "IDEA-001", who: "Rohan Kulkarni", city: "Pune", ini: "RK", title: "Slack bot to book a staging server in 2-hour blocks", topic: "Environments", src: "Link", score: 72, cluster: true, desc: "A Slack bot that books a staging server in 2-hour blocks so QA stops colliding with Dev.", keep: "Slack 2-hr booking", problem: "QA and Dev book staging servers by shouting in chat, so two teams deploy onto the same server.", solution: "A Slack bot that books a staging server in 2-hour blocks and shows who holds it." },
  { id: "IDEA-002", who: "Meera Krishnan", city: "Chennai", ini: "MK", title: "Teams calendar lock for test environments", topic: "Environments", src: "Email", score: 68, cluster: true, desc: "Lock a test environment on a Teams calendar before deploying, so everyone can see who has it.", keep: "Teams calendar lock", problem: "Nobody can see in one place who holds a test environment before a release.", solution: "A Teams calendar entry that locks the environment before deploying." },
  { id: "IDEA-003", who: "Karthik Reddy", city: "Hyderabad", ini: "KR", title: "CI/CD test guard with nightly container teardown", topic: "Environments", src: "File", score: 79, cluster: true, desc: "A CI/CD guard that blocks deploys onto a locked server and tears idle containers down every night.", keep: "CI/CD test guard & nightly container teardown", problem: "Idle staging containers keep running overnight and deploys overwrite each other.", solution: "A CI/CD guard that blocks deploys onto a locked server and tears idle containers down every night." },
  { id: "IDEA-004", who: "Siddharth Verma", city: "Bengaluru", ini: "SV", title: "Catch Risky Database Changes Before Deploy", topic: "Data & Security", src: "File", score: 76, status: "Ready for Review", problem: "Risky SQL migrations reach production because reviewers miss table locks and destructive changes.", solution: "A pull-request check that flags dangerous migrations and drafts the rollback script automatically." },
  { id: "IDEA-005", who: "Priya Deshmukh", city: "Mumbai", ini: "PD", title: "Sync Leave Records with Client Billing", topic: "Finance & Ops", src: "Email", score: 71, status: "Quick Win", problem: "Approved leave and client billing calendars drift apart, so Finance corrects invoices by hand every month.", solution: "Sync approved leave records into client billing calendars with one data feed and no new platform." },
  { id: "IDEA-006", who: "Arjun Menon", city: "Kochi", ini: "AM", title: "Free Coffee Machine on 3rd Floor", topic: "Workplace", src: "Link", score: 9, noscore: true, attention: "admin", status: "Needs Attention", problem: "Staff on the 3rd floor have no coffee machine.", solution: "Install a free coffee machine on the 3rd floor.", note: "Workplace perks fall outside AI technical scoring. This needs an Admin / HR decision on budget." },
  { id: "IDEA-007", who: "Divya Sundaram", city: "Chennai", ini: "DS", title: "Hide Customer Personal Data in Test Copies", topic: "Data & Security", src: "Chat", score: 84, status: "Ready for Review", problem: "Production customer data (emails, phones, PAN, Aadhaar) is copied into QA test environments unmasked.", solution: "Automatically find the private columns in every test copy and replace their values with realistic fake data before QA gets access." },
  { id: "IDEA-008", who: "Nikhil Joshi", city: "Hyderabad", ini: "NJ", title: "AI Unit Tests for Old Code", topic: "Environments", src: "Chat", score: 34, attention: "clarify", status: "Needs Attention", problem: "Input was only \"App Idea\": no user, no target and no success measure.", solution: "Not stated.", note: "The input is too vague for autonomous scoring. A person needs to clarify the spec." },
].map((x, i) => ({ ...x, t: i }));
const FID = "IDEA-FUSION-01", FTITLE = "Unified Test Server Booking & Auto-Lock", FSCORE = 86, SHARED = ["Staging server", "Booking slots", "Environment lock", "Idle teardown"];
const FPROBLEM = "QA and Dev squads overwrite each other's test branches while idle staging servers burn cloud budget overnight.";
const FSOLUTION = "Unified Slack/Teams 2-hour booking bot integrated with CI/CD deployment locks and automated nightly container teardown.";
const RQ8 = [["Who will use the generated tests?", ["QA engineers", "Developers", "Both teams"]], ["Which legacy code comes first?", ["Billing service", "Release gate", "Reporting jobs"]], ["What counts as success?", ["Coverage 12% to 60%", "Fewer regression defects", "Faster code reviews"]]];
const RQG = [["Who will use this?", ["Engineers", "Business teams", "Customers"]], ["Which team or system comes first?", ["QA and staging", "Finance and billing", "Data and databases"]], ["What counts as success?", ["Hours saved each month", "Fewer incidents", "Lower cost"]]];
const DECISIONS = ["Approve budget", "Decline request", "Route to Facilities"];
const DEFAULT_PROJECT = { id: "p1", name: "InnovateX 2026", obj: "Collect, merge and rank engineering and operations ideas for the InnovateX 2026 sprint.", slug: "innovatex", link: "raba7.adtechcorp.io/innovatex", email: "ideas@adtechcorp.io" };
const slugOf = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "") || "project";
const INCOMING = [
  { via: "Email", who: "Sanjay Iyer", city: "Coimbatore", ini: "SI", subject: "Slack alert for staging server downtime", text: "Slack alert for staging server downtime", score: 61, keep: "Slack alert when a staging server goes down", desc: "Post a Slack alert the moment a staging server goes down, so QA does not lose a test run." },
  { via: "Email", who: "Lakshmi Pillai", city: "Chennai", ini: "LP", subject: "Weekly patch report", text: "Weekly security patch status report for every server, sent to the platform team to reduce audit risk" },
  { via: "Email", who: "Imran Sheikh", city: "Pune", ini: "IS", subject: "Release notes", text: "Auto-generate release notes from merged pull requests to save hours for the release team every sprint" },
];
const MEETING = [
  ["Karthik Reddy", "Nightly regression fails on staging and nobody sees it until stand-up."],
  ["Meera Krishnan", "A short summary in Teams each morning would save the first hour of the day."],
  ["Karthik Reddy", "Group the failures by owner, link the failing test and flag repeat failures."],
  ["Priya Deshmukh", "Agreed. Can RABA 7 log that as an idea?"],
];
const MEETING_IDEA = { text: "Morning Teams digest of failed nightly regression runs, grouped by owner, to save the first hour of every day", who: "Karthik Reddy", city: "Hyderabad", ini: "KR", score: 68 };
const LIB = [
  { id: "adtech-pii-masker", kind: "Code module", title: "adtech-pii-masker", desc: "Finds private columns in a database copy and swaps the values for realistic fake data.", tags: ["pii", "masking", "test data"], rel: ["IDEA-007"] },
  { id: "erplens-sync", kind: "Code module", title: "erplens-sync", desc: "Scheduled sync between ERP leave records and billing calendars.", tags: ["erp", "leave", "billing"], rel: ["IDEA-005"] },
  { id: "adtech-migration-linter", kind: "Code module", title: "adtech-migration-linter", desc: "Static checks for risky SQL migrations: table locks, drops, missing indexes.", tags: ["sql", "migration"], rel: ["IDEA-004"] },
  { id: "JIRA-DB-412", kind: "Jira ticket", title: "JIRA-DB-412", desc: "Production hotfix after an unreviewed schema migration locked a large table.", tags: ["database", "hotfix"], rel: ["IDEA-004"] },
  { id: "SEC-AUDIT-109", kind: "Jira ticket", title: "SEC-AUDIT-109", desc: "Audit finding: unmasked customer data found in a QA snapshot.", tags: ["audit", "pii"], rel: ["IDEA-007"] },
  { id: "OPS-884", kind: "Jira ticket", title: "OPS-884", desc: "Staging server overwritten during release week; two teams lost a day of testing.", tags: ["staging", "release"], rel: ["IDEA-001", "IDEA-002", "IDEA-003"] },
  { id: "Project Meridian", kind: "Client project", title: "Project Meridian", desc: "Retail ERP migration. Reusable lesson: lock test environments before cut-over rehearsals.", tags: ["erp", "migration", "staging"], rel: ["IDEA-001", "IDEA-003"] },
  { id: "Project Harbor", kind: "Client project", title: "Project Harbor", desc: "Logistics booking portal. Slot-booking patterns that map to server booking.", tags: ["booking", "calendar"], rel: ["IDEA-002"] },
  { id: "Project Lumen", kind: "Client project", title: "Project Lumen", desc: "Payroll and leave sync for a services client; feeds the billing calendar.", tags: ["payroll", "leave", "billing"], rel: ["IDEA-005"] },
];
LIB.push(
  { id: "Oct 14 DevOps & Vendor Sync", kind: "Meeting note", title: "Oct 14 DevOps & Vendor Sync", desc: "CloudOps vendor missed its SLA twice. QA also complained about deployment freezes in release week. Action: look at booking and auto-lock.", tags: ["vendor", "sla", "cloudops", "deployment freeze", "staging"], rel: ["IDEA-001", "IDEA-002", "IDEA-003"] },
  { id: "Q3 DevOps MS Teams Sync", kind: "Meeting note", title: "Q3 DevOps MS Teams Sync", desc: "DevOps agreed booking needs a calendar view and an emergency override. Vendor hand-offs are still manual.", tags: ["devops", "teams", "vendor", "override"], rel: ["IDEA-001", "IDEA-002"] },
  { id: "Oct 9 Privacy & Compliance Review", kind: "Meeting note", title: "Oct 9 Privacy & Compliance Review", desc: "Legal asked for masking on every non-production copy. Follow-up on SEC-AUDIT-109.", tags: ["pii", "privacy", "audit", "masking"], rel: ["IDEA-007"] },
  { id: "Oct 21 Release Retro", kind: "Meeting note", title: "Oct 21 Release Retro", desc: "Retro blamed an unreviewed schema change for the billing stall (JIRA-DB-412) and asked for earlier database checks.", tags: ["database", "migration", "release", "retro"], rel: ["IDEA-004"] },
  { id: "CloudOps Vendor", kind: "Vendor", title: "CloudOps Vendor", desc: "Approved CloudOps partner (POL-VEN-02). SLA review is pending after two missed targets.", tags: ["vendor", "sla", "cloudops", "partner"], rel: ["IDEA-001", "IDEA-003"] },
);
const SRC_ICON = { File: "doc", Email: "mail", Link: "link", Chat: "chat", Meeting: "meet" };
const srcOf = (via) => (/^Email/.test(via) ? "Email" : /^Link/.test(via) ? "Link" : /^File/.test(via) ? "File" : /^Meeting/.test(via) ? "Meeting" : "Chat");
const isHeld = (c) => !c.fusion && !!c.attention && !c.resolved;
/* ================= Helpers ================= */
const STOP = new Set("a an the and or of to in on for with by from at as is are be it its this that we you our can will should would could do not so if then than into per via also have has had was were been being".split(" "));
const toks = (t) => [...new Set(String(t || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w)))];
const jac = (a, b) => { const A = toks(a), B = toks(b); const sh = A.filter((w) => B.includes(w)); const un = new Set([...A, ...B]).size || 1; return { pct: sh.length / un, shared: sh }; };
const GKEY = [[GROUPS[1], ["database", "sql", "pii", "privacy", "security", "schema", "mask", "compliance", "audit", "encrypt", "migration"]], [GROUPS[2], ["leave", "holiday", "billing", "invoice", "payroll", "finance", "timesheet", "client"]], [GROUPS[3], ["coffee", "office", "floor", "canteen", "desk", "parking", "cafeteria", "pantry"]], [GROUPS[0], ["staging", "server", "deploy", "release", "test", "qa", "pipeline", "environment", "regression", "nightly", "build"]]];
function quickEstimate(text) {
  const t = toks(text).join(" "); const n = String(text).trim().split(/\s+/).length;
  const has = (list) => list.filter((x) => t.includes(x)).length;
  const imp = has(["sav", "hour", "cost", "reduc", "prevent", "complian", "audit", "fast", "client", "risk", "outage", "defect", "manual"]);
  const fit = has(["qa", "test", "stag", "deploy", "release", "pipeline", "databas", "privacy", "security", "cloud", "billing", "regression"]);
  const score = Math.max(8, Math.min(82, 34 + imp * 8 + fit * 6 + (n >= 10 ? 6 : 0) - (n < 6 ? 14 : 0)));
  let group = GROUPS[0], best = 0; GKEY.forEach(([g, ws]) => { const h = has(ws); if (h > best) { best = h; group = g; } });
  return { score, group, vague: score < 40 };
}
const redact = (s) => String(s).replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]").replace(/\b[A-Z]{5}\d{4}[A-Z]\b/g, "[ID-NUMBER]").replace(/(?<!\d)(?:\d[ -]?){13,16}(?!\d)/g, "[CARD]").replace(/\b(?:password|passwd|pwd|token|secret|api[_ -]?key)\s*[:=]\s*\S+/gi, "[SECRET]");
const sortConcepts = (list) => {
  const held = list.filter((c) => c.rescue && !c.rescued), live = list.filter((c) => !(c.rescue && !c.rescued));
  const sorted = [...live].sort((a, b) => b.score - a.score); const out = [...sorted.slice(0, 3), ...held, ...sorted.slice(3)]; return out;
};
const useChanged = (v) => { const [f, setF] = useState(false); const p = useRef(v); useEffect(() => { if (p.current !== v) { p.current = v; setF(true); const t = setTimeout(() => setF(false), 1100); return () => clearTimeout(t); } }, [v]); return f; };
const useCount = (to, ms = 600) => { const [v, setV] = useState(to); const from = useRef(to); useEffect(() => { if (typeof to !== "number") { setV(to); return; } const a = from.current, t0 = performance.now(); let raf; const step = (t) => { const k = Math.min(1, (t - t0) / ms); setV(Math.round(a + (to - a) * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(step); else from.current = to; }; raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf); }, [to]); return v; };

/* ================= Small UI ================= */
const Pill = ({ tone = "slate", children, className = "" }) => <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 h-[24px] text-[11.5px] font-semibold whitespace-nowrap", { orange: "bg-tangerine text-white", tint: "bg-tangerine/12 text-tangerine-hover", ink: "bg-ink text-white", slate: "bg-ink/[.07] text-slate2", amber: "bg-[#FFFAEB] border border-[#D97706]/30 text-[#B45309]", line: "border border-line text-slate2 bg-white" }[tone], className)}>{children}</span>;
const Avatar = ({ ini, size = 30, dark }) => <span className={cx("inline-grid place-items-center rounded-full font-semibold shrink-0 border-2 border-white", dark ? "bg-ink text-white" : "bg-gradient-to-br from-[#FFD9C4] to-[#FFB48C] text-ink")} style={{ width: size, height: size, fontSize: size * 0.36 }}>{ini}</span>;
function Tip({ label, children }) { return <span className="relative group inline-flex">{children}<span role="tooltip" className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 whitespace-nowrap rounded-lg bg-ink text-white text-[12px] font-medium px-2.5 py-1.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition z-50 shadow-lg">{label}</span></span>; }
function Toast({ t }) { return t ? <div className="fixed left-1/2 -translate-x-1/2 bottom-24 z-[80] pop" role="status"><div className="rounded-full bg-ink text-white text-[13px] font-medium px-5 py-3 shadow-2xl flex items-center gap-2.5"><Icon n="check" s={16} c="#F26522" />{t}</div></div> : null; }


/* ================= Shared: Sample Prototype simulator (used by Page 1 and Page 2) ================= */
Object.assign(IC, { lock: "M6 11h12v9H6zM8 11V8a4 4 0 018 0v3", users: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 19a6 6 0 0112 0M16 6a3 3 0 010 6M18 19a5 5 0 00-3-4.5", play: "M7 5l12 7-12 7z", server: "M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01", trend: "M4 17l5-5 4 3 7-8M15 7h5v5", ext: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6", clock: "M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v4l3 2", warn: "M12 4l9 16H3zM12 10v4M12 17v.01", target: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z" });
const PROTO = {
  "IDEA-FUSION-01": { title: "Staging Lock & CI/CD Guard Simulator", sub: "Book a test server, try a deploy, and watch the guard step in.", kind: "lock" },
  "IDEA-007": { title: "PII Masking Previewer", sub: "See private customer data swapped for safe fake data before it reaches QA.", kind: "mask" },
  "IDEA-004": { title: "Risky Migration Checker", sub: "Paste-free demo: pick a database change and see what the linter flags.", kind: "sql" },
};
const protoFor = (id) => PROTO[id] || PROTO["IDEA-FUSION-01"];

function LockSim({ me }) {
  const first = (me || "You").split(" ")[0];
  const [srv, setSrv] = useState([{ n: "stg-qa-01", by: null, left: 0, idle: false }, { n: "stg-qa-02", by: "Dev Squad", left: 95, idle: false }, { n: "stg-qa-03", by: null, left: 0, idle: true }]);
  const [log, setLog] = useState([["info", "Ready. 3 test servers. stg-qa-02 is already booked by Dev Squad."]]);
  const add = (k, t) => setLog((l) => [[k, t], ...l].slice(0, 7));
  const set = (n, f) => setSrv((s) => s.map((x) => (x.n === n ? { ...x, ...f } : x)));
  const book = (n) => { set(n, { by: first, left: 120, idle: false }); add("ok", n + " booked by " + first + " for 2 hours. Calendar lock created on Teams and Slack."); };
  const deploy = (x) => { if (x.by && x.by !== first) add("bad", "CI/CD guard blocked the deploy: " + x.n + " is locked by " + x.by + " for " + x.left + " more minutes."); else if (!x.by) add("warn", "No booking found for " + x.n + ". Book it first, then deploy."); else add("ok", "Deploy to " + x.n + " allowed. Lock holder is " + first + "."); };
  const lose = (x) => { set(x.n, { by: null, left: 0 }); add("warn", "Heartbeat lost for 30 minutes on " + x.n + ". Lock released automatically so nobody is stuck."); };
  const teardown = () => { const idle = srv.filter((x) => x.idle && !x.by); if (!idle.length) { add("info", "Nothing idle to stop right now."); return; } setSrv((s) => s.map((x) => (x.idle && !x.by ? { ...x, idle: false } : x))); add("ok", "Nightly teardown stopped " + idle.length + " idle container set" + (idle.length > 1 ? "s" : "") + " (" + idle.map((x) => x.n).join(", ") + "). Cloud spend drops."); };
  const tone = { ok: "text-[#15803D]", bad: "text-[#B42318]", warn: "text-[#B45309]", info: "text-slate2" };
  return (<div className="space-y-3">
    <div className="grid sm:grid-cols-3 gap-2.5">{srv.map((x) => <div key={x.n} className={cx("rounded-xl border p-3.5 bg-white", x.by ? "border-tangerine/40" : "border-line")}>
      <div className="flex items-center gap-2"><Icon n="server" s={16} c={x.by ? "#F26522" : "#6B7280"} /><span className="font-mono text-[12.5px] font-semibold flex-1">{x.n}</span><span className={cx("h-2.5 w-2.5 rounded-full", x.by ? "bg-tangerine" : "bg-[#15803D]")} /></div>
      <div className="text-[12px] text-slate2 mt-1.5 min-h-[34px] leading-snug">{x.by ? <><b className="text-ink">Locked by {x.by}</b><br />{x.left} min left</> : x.idle ? "Free, but containers are idle" : "Free"}</div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {!x.by && <button onClick={() => book(x.n)} className="h-8 px-3 rounded-full bg-tangerine text-white text-[12px] font-semibold hover:bg-tangerine-hover">Book 2h</button>}
        <button onClick={() => deploy(x)} className="h-8 px-3 rounded-full border border-ink/15 text-[12px] font-semibold hover:border-tangerine bg-white">Deploy</button>
        {x.by === first && <button onClick={() => lose(x)} className="h-8 px-3 rounded-full border border-ink/15 text-[12px] font-semibold hover:border-tangerine bg-white">Lose heartbeat</button>}
      </div></div>)}</div>
    <button onClick={teardown} className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 inline-flex items-center gap-1.5"><Icon n="clock" s={14} c="#F26522" />Run nightly teardown</button>
    <div className="rounded-xl bg-stone p-3 space-y-1.5 min-h-[96px]" aria-live="polite">{log.map(([k, t], i) => <div key={i} className={cx("text-[12.5px] leading-snug", tone[k])}>{t}</div>)}</div>
  </div>);
}
function MaskSim() {
  const [on, setOn] = useState(false);
  const rows = [["Neha Rao", "neha.rao@example.com", "98450 12345", "ABCDE1234F", "2345 6789 1234"], ["Imran Sheikh", "imran.s@example.com", "99001 22334", "PQRST5678K", "4567 8901 2345"], ["Lakshmi Iyer", "lakshmi.i@example.com", "98860 55667", "LMNOP9012Q", "6789 0123 4567"]];
  const fake = (i) => ["Asha Verma", "user" + (4821 + i) + "@test.example", "90000 4" + (821 + i), "XXXXX0000X", "XXXX XXXX " + (4821 + i)];
  const heads = ["Name", "Email", "Phone", "PAN", "Aadhaar"];
  return (<div className="space-y-3">
    <div className="flex items-center gap-3 flex-wrap"><button role="switch" aria-checked={on} onClick={() => setOn(!on)} className={cx("h-10 pl-4 pr-1.5 rounded-full border text-[13px] font-semibold inline-flex items-center gap-3 transition", on ? "bg-ink text-white border-ink" : "bg-white border-ink/15 hover:border-tangerine")}>Mask private data<span className={cx("h-7 min-w-[50px] px-2.5 rounded-full grid place-items-center text-[11px] font-bold", on ? "bg-tangerine text-white" : "bg-ink/[.08] text-slate2")}>{on ? "ON" : "OFF"}</span></button><span className="text-[12.5px] text-slate2">{on ? "15 of 15 private values replaced. Row shapes are kept so tests still run." : "5 private columns found in this copy. Sample data only."}</span></div>
    <div className="overflow-x-auto rounded-xl border border-line bg-white"><table className="w-full text-[12.5px] min-w-[560px]"><thead><tr className="text-left text-silver text-[10.5px] uppercase tracking-[.08em]">{heads.map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i} className="border-t border-line">{(on ? fake(i) : r).map((v, j) => <td key={j} className={cx("px-3 py-2 font-mono whitespace-nowrap", on ? "text-[#15803D]" : "text-ink")}>{v}</td>)}</tr>)}</tbody></table></div>
  </div>);
}
function SqlSim() {
  const Q = [
    { sql: "ALTER TABLE orders ADD COLUMN note TEXT;", risk: "Low", f: ["Adds a nullable column. Safe to run online.", "Suggestion: none."] },
    { sql: "ALTER TABLE invoices ALTER COLUMN amount TYPE NUMERIC(12,2);", risk: "High", f: ["Rewrites the whole table and holds a lock while it runs.", "Invoices is a large table, so billing would stall.", "Suggestion: add a new column, copy in batches, then switch."] },
    { sql: "DROP TABLE customer_notes;", risk: "High", f: ["Permanent data loss with no backup step in the change.", "Two services still read this table (found in code search).", "Suggestion: rename first, drop after 30 days."] },
  ];
  const [i, setI] = useState(1); const [done, setDone] = useState(false); const q = Q[i];
  return (<div className="space-y-3">
    <div className="space-y-1.5" role="radiogroup" aria-label="Database change">{Q.map((x, k) => <button key={k} role="radio" aria-checked={i === k} onClick={() => { setI(k); setDone(false); }} className={cx("w-full text-left rounded-xl border px-3.5 py-2.5 font-mono text-[12px] transition", i === k ? "border-tangerine bg-tangerine/[.06]" : "border-line bg-white hover:border-ink/30")}>{x.sql}</button>)}</div>
    <button onClick={() => setDone(true)} className="h-10 px-5 rounded-full bg-tangerine text-white text-[13px] font-semibold hover:bg-tangerine-hover">Scan this change</button>
    {done && <div className={cx("rounded-xl border p-3.5 pop", q.risk === "High" ? "border-[#D92D20]/35 bg-[#FEF3F2]" : "border-[#15803D]/35 bg-[#F0FDF4]")}><div className="text-[13px] font-semibold">Risk: {q.risk}</div><ul className="mt-1.5 space-y-1">{q.f.map((t, k) => <li key={k} className="text-[12.5px] leading-snug text-slate2">• {t}</li>)}</ul></div>}
  </div>);
}
function Prototype({ ideaId, me, onClose }) {
  const p = protoFor(ideaId);
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  return (<div className="fixed inset-0 z-[90] grid place-items-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={p.title}>
    <div className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={onClose} />
    <div className="relative w-full max-w-[720px] max-h-[92vh] overflow-y-auto rounded-2xl glass-strong shadow-2xl pop p-5 sm:p-6">
      <div className="flex items-start gap-3"><span className="h-11 w-11 rounded-xl bg-tangerine grid place-items-center shrink-0"><Icon n="play" s={18} c="#fff" /></span><div className="flex-1 min-w-0"><div className="flex items-center gap-2 flex-wrap"><span className="font-mono text-[11px] text-silver">{ideaId}</span><Pill tone="tint">Sample prototype</Pill></div><h2 className="text-[19px] font-semibold leading-snug mt-0.5">{p.title}</h2><p className="text-[13px] text-slate2 mt-0.5">{p.sub}</p></div><button onClick={onClose} aria-label="Close prototype" className="h-9 w-9 rounded-full hover:bg-ink/[.07] grid place-items-center"><Icon n="x" s={16} /></button></div>
      <div className="mt-4">{p.kind === "lock" ? <LockSim me={me} /> : p.kind === "mask" ? <MaskSim /> : <SqlSim />}</div>
      <p className="mt-4 text-[11px] text-silver leading-snug">Demo with sample data. Nothing is deployed or changed. AI-generated by RABA 7; verify before building.</p>
    </div></div>);
}

/* ================= Page 2 · Executive review ================= */
const WTS = [["Policy Alignment", 0.3], ["Business Impact", 0.3], ["Technical Feasibility", 0.25], ["3-Year Longevity", 0.15]];
const FWTS = [["Market durability", 0.35], ["Tool independence", 0.25], ["Scalability", 0.25], ["Upkeep effort", 0.15]];
const MSN = ["Policy & Lock", "Code Reuse & Refactor", "QA & Override Test", "Release"];
const ROST = {
  "Karthik Reddy": { role: "Lead DevOps", ini: "KR", av: "Available now", m: { F: 94, 7: 70, 4: 85 } },
  "Meera Krishnan": { role: "Full-Stack Dev", ini: "MK", av: "From Monday", m: { F: 89, 7: 76, 4: 71 } },
  "Rohan Kulkarni": { role: "QA Automation", ini: "RK", av: "Available now", m: { F: 91, 7: 82, 4: 79 } },
  "Kavya Iyer": { role: "UI/UX Designer", ini: "KI", av: "60% free", m: { F: 84, 7: 58, 4: 40 } },
  "Siddharth Verma": { role: "Database Reliability", ini: "SV", av: "Available now", m: { F: 62, 7: 88, 4: 96 } },
  "Divya Sundaram": { role: "Data Privacy Engineer", ini: "DS", av: "From Monday", m: { F: 48, 7: 95, 4: 74 } },
  "Priya Deshmukh": { role: "Finance Systems Analyst", ini: "PD", av: "50% free", m: { F: 41, 7: 52, 4: 66 } },
};
const MK = (id) => (id === "IDEA-FUSION-01" ? "F" : id.replace("IDEA-00", ""));
const EX = {
  "IDEA-FUSION-01": {
    short: "Unified Test Server Booking & Auto-Lock", title: "Unified Test Server Booking & Auto-Lock", topic: "Environments", lineage: "Fused from 3 Ideas (001+002+003)", by: "Co-authors: Rohan Kulkarni, Meera Krishnan, Karthik Reddy", src: "Merged on Page 1",
    v0: [80, 92, 88, 84], v1: [94, 92, 92, 94], f0: [8.6, 8, 8.4, 8.4], f1: [9.6, 9.2, 9.4, 9.4],
    why: [["Mostly follows POL-ENV-02. Two gaps: no admin override (POL-ACC-04) and no idle shutdown (POL-FIN-01).", "Both gaps are closed by the break-glass override and the 30-minute heartbeat timeout."], ["Ends the staging collisions that cost QA about a day per release; saves 5 hrs/wk of QA time.", "Same impact. Fewer stuck locks means fewer escalations."], ["Builds on adtech-slack-lock-v2 and ci-cd-guard-hook, so most code already exists.", "Heartbeat and calendar sync are small additions to the same code."], ["Slack and Teams both stay in the plan; booking bots have been stable for years.", "Calendar sync removes dependence on one chat tool."]],
    models: [["Groq", "Overlap & Speed", "3 ideas say the same thing. Merged result is faster to build than three tools."], ["Gemini", "3-Yr Market Longevity", "Environment booking is a lasting need as teams and servers grow."], ["Claude", "Policy & Risk Check", "Aligned with POL-ENV-02. Flags 2 policy gaps and 2 medium risks."]],
    aligned: [["POL-ENV-02", "Test Environment Governance"], ["POL-AI-01", "AI Transparency"], ["POL-SEC-01", "Data Handling"]],
    gaps: [["POL-ACC-04", "Access Control", "Needs break-glass admin override"], ["POL-FIN-01", "Cloud Cost", "Needs nightly idle shutdown rule"]],
    risks: [["A crashed job can leave a server locked", "Medium", "Admin frees it by hand", "30-minute heartbeat timeout frees it automatically"], ["Admins cannot free a lock in an emergency", "Medium", "No override path", "Break-glass override, logged and approved (POL-ACC-04)"]],
    imp: [["Add a 30-minute heartbeat timeout", "A lock with no sign of life for 30 minutes is released, so servers never stay stuck. Also stops idle spend (POL-FIN-01)."], ["Enforce the POL-ACC-04 break-glass override", "A named admin can free any lock in an emergency. Every use is logged."], ["Sync Slack and MS Teams booking calendars", "One booking shows in both tools, so nobody double-books."]],
    db: { ds: ["ADTECH Glass UI Kit v2", "Reusable modal and status components"], code: ["adtech-slack-lock-v2", "ci-cd-guard-hook"], refs: [["OPS-884", "Jira ticket", "Staging overwritten in release week; two teams lost a day of testing."], ["JIRA-DB-412", "Jira ticket", "Hotfix after a locked table; shows why locks need an owner and timeout."], ["Q3 DevOps MS Teams Sync", "Past meeting", "DevOps agreed booking needs a calendar view and an emergency override."]] },
    live: [88, "Possible add-on to ERPLens Core", "Extend Existing System"], vendor: [76, "Approved CloudOps Partner (POL-VEN-02)"],
    base: 4.5, scratch: 10, ends: [1, 3, 4, 4.5], need: 4, pod: ["Karthik Reddy", "Meera Krishnan", "Rohan Kulkarni", "Kavya Iyer"],
    plan: [25, 5], real: [27, 5.5], bundle: "OPS-884", proto: "Staging Lock & CI/CD Guard Simulator",
  },
  "IDEA-007": {
    short: "Hide Customer Personal Data", title: "Hide Customer Personal Data in Test Copies", topic: "Data & Security", lineage: "Submitted via RABA 7 Chat", by: "Divya Sundaram, Chennai", src: "RABA 7 Chat",
    v0: [78, 90, 86, 82], v1: [92, 90, 90, 92], f0: [8, 7.6, 8, 7.8], f1: [9, 8.6, 9, 8.8],
    why: [["Fits POL-SEC-01. Two gaps: masked copies have no expiry, and the lookup table has no access rule.", "Expiry and the access rule close both gaps."], ["Audit SEC-AUDIT-109 already found unmasked data in a QA snapshot. This removes that exposure.", "Same impact, lower audit risk."], ["adtech-pii-masker already finds private columns and swaps values.", "Expiry job and access rule are small additions."], ["Privacy rules keep tightening; masking stays useful for years.", "A policy-driven rule list adapts to new laws."]],
    models: [["Groq", "Overlap & Speed", "No overlap with other ideas. Existing masker makes this fast."], ["Gemini", "3-Yr Market Longevity", "Data privacy rules are growing, so demand will too."], ["Claude", "Policy & Risk Check", "Aligned with data policy. Flags 2 gaps and 2 medium risks."]],
    aligned: [["POL-SEC-01", "Data Handling"], ["POL-AI-01", "AI Transparency"], ["POL-ENV-02", "Test Environment Governance"]],
    gaps: [["POL-DAT-05", "Data Retention", "Masked copies need a 30-day expiry"], ["POL-ACC-04", "Access Control", "Mapping table needs a privacy-officer-only rule"]],
    risks: [["A new private column is missed", "Medium", "Manual column review", "Scan runs on every refresh and flags new columns"], ["Masked data is linked back to a person", "Medium", "Mapping table open to engineers", "Mapping table limited to privacy officers (POL-ACC-04)"]],
    imp: [["Expire every masked copy after 30 days", "Old copies are deleted on schedule, in line with POL-DAT-05."], ["Limit the mapping table to privacy officers", "Only named privacy officers can read it. Every read is logged."], ["Scan for new private columns on every refresh", "New columns are flagged before they reach QA."]],
    db: { ds: ["ADTECH Glass UI Kit v2", "Reusable status and review components"], code: ["adtech-pii-masker", "adtech-column-scanner"], refs: [["SEC-AUDIT-109", "Jira ticket", "Unmasked customer data found in a QA snapshot."], ["JIRA-DB-412", "Jira ticket", "Hotfix after an unreviewed data change."], ["Q2 Privacy Review (MS Teams)", "Past meeting", "Legal asked for masking on every non-production copy."]] },
    live: [81, "Possible add-on to ERPLens Core", "Extend Existing System"], vendor: [64, "Approved Data Privacy Partner (POL-VEN-03)"],
    base: 3.5, scratch: 8, ends: [1, 2, 3, 3.5], need: 4, pod: ["Divya Sundaram", "Siddharth Verma", "Rohan Kulkarni", "Meera Krishnan"],
    plan: [0, 6], real: [0, 6.5], bundle: "SEC-AUDIT-109", proto: "PII Masking Previewer",
  },
  "IDEA-004": {
    short: "Catch Risky DB Changes", title: "Catch Risky Database Changes Before Deploy", topic: "Data & Security", lineage: "Submitted via Batch File", by: "Siddharth Verma, Bengaluru", src: "Batch File",
    v0: [74, 80, 76, 72], v1: [88, 80, 84, 84], f0: [7.8, 7.2, 7.8, 7.6], f1: [8.8, 8.2, 8.8, 8.6],
    why: [["Fits change-management rules except high-risk changes have no sign-off step (POL-CHG-03).", "A sign-off step is added for high-risk changes."], ["JIRA-DB-412 shows one bad change can stall billing. This catches that earlier.", "Same impact, plus fewer false alarms."], ["adtech-migration-linter already covers lock and drop checks.", "Sign-off and tuning are small additions."], ["Database change tools age slowly, but new engines need new rules.", "A rule pack per engine keeps it current."]],
    models: [["Groq", "Overlap & Speed", "No overlap. Linter exists, so first version is quick."], ["Gemini", "3-Yr Market Longevity", "Database change safety stays a core need."], ["Claude", "Policy & Risk Check", "Flags a missing sign-off and a risk of false alarms."]],
    aligned: [["POL-ENV-02", "Test Environment Governance"], ["POL-AI-01", "AI Transparency"], ["POL-SEC-01", "Data Handling"]],
    gaps: [["POL-CHG-03", "Change Management", "High-risk changes need a named sign-off"], ["POL-ACC-04", "Access Control", "Override of a block needs admin approval"]],
    risks: [["Too many false alarms make people ignore it", "Medium", "One rule set for every table", "Rules tuned per table size, reviewed monthly"], ["Engineers bypass a block under deadline", "Medium", "Anyone can override", "Override needs admin approval and is logged"]],
    imp: [["Add a sign-off step for high-risk changes", "A named reviewer approves any change rated High (POL-CHG-03)."], ["Require admin approval to override a block", "Overrides are rare, approved and logged (POL-ACC-04)."], ["Tune rules by table size", "Large tables get stricter checks, small ones stay quiet."]],
    db: { ds: ["ADTECH Glass UI Kit v2", "Reusable review and status components"], code: ["adtech-migration-linter", "ci-cd-guard-hook"], refs: [["JIRA-DB-412", "Jira ticket", "Hotfix after an unreviewed schema change locked a large table."], ["OPS-884", "Jira ticket", "Release-week incident; shows value of earlier checks."], ["Q3 DevOps MS Teams Sync", "Past meeting", "Team asked for database checks inside the deploy pipeline."]] },
    live: [79, "Possible add-on to ERPLens Core", "Extend Existing System"], vendor: [72, "Approved CloudOps Partner (POL-VEN-02)"],
    base: 3, scratch: 7, ends: [1, 2, 2.5, 3], need: 4, pod: ["Siddharth Verma", "Karthik Reddy", "Rohan Kulkarni", "Divya Sundaram"],
    plan: [0, 4], real: [0, 4.5], bundle: "JIRA-DB-412", proto: "Risky Migration Checker",
  },
};
const PSOL = (id) => { if (id === FID) return [FPROBLEM, FSOLUTION]; const i = IDEAS0.find((x) => x.id === id) || {}; return [i.problem, i.solution]; };
Object.assign(EX["IDEA-FUSION-01"], { pulse: [["Article", "Why shared test environments quietly slow every release", "Engineering blog · 6 min read", "Backs the case for booking and locking test servers."], ["Article", "Calendar-based environment booking: patterns that scale", "DevOps weekly · 5 min read", "Shows how other teams avoid double-booking."], ["Video", "Environment locking in CI/CD pipelines, explained", "Conference talk · 14 min", "Walks through the guard-and-teardown pattern."]], pain: ["Solves the deployment freeze complaint raised in “Oct 14 DevOps & Vendor Sync” (CloudOps Vendor SLA issue).", "88% fit for ERPLens Core & CloudOps Vendor workflow."] });
Object.assign(EX["IDEA-007"], { pulse: [["Article", "Test data privacy: masking versus synthetic data", "Data engineering blog · 7 min read", "Compares the two ways to keep QA data safe."], ["Article", "What India's data protection rules mean for QA copies", "Compliance digest · 5 min read", "Explains why non-production copies are in scope."], ["Video", "Building a PII masking pipeline step by step", "Conference talk · 18 min", "A walk-through close to adtech-pii-masker."]], pain: ["Solves the audit follow-up raised in “Oct 9 Privacy & Compliance Review” (SEC-AUDIT-109).", "81% fit for ERPLens Core & Data Privacy Partner workflow."] });
Object.assign(EX["IDEA-004"], { pulse: [["Article", "How risky schema changes cause production lockups", "Database reliability blog · 8 min read", "Matches the failure behind JIRA-DB-412."], ["Article", "Online migrations without downtime", "Engineering blog · 6 min read", "Gives the safe patterns the linter should suggest."], ["Video", "Reviewing database migrations at scale", "Conference talk · 12 min", "Shows review gates used by larger teams."]], pain: ["Solves the billing-stall retro point raised in “Oct 21 Release Retro” (JIRA-DB-412 hotfix).", "79% fit for ERPLens Core & CloudOps Vendor workflow."] });
Object.keys(EX).forEach((k) => { const [pr, so] = PSOL(k); EX[k].prob = pr; EX[k].sol = so; });
const IDS = Object.keys(EX);
const SKEY = "raba7.exec", RKEY = "raba7.role";
const readS = () => { try { return JSON.parse(localStorage.getItem(SKEY)) || {}; } catch (e) { return {}; } };
const fmtW = (x) => String(+(Math.round(x * 4) / 4).toFixed(2));
const fmt1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
const sumW = (W, v) => W.reduce((a, [, w], i) => a + w * v[i], 0);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

function K2({ icon, label, value, sub, tone, onClick, flash, hint }) {
  return (<button onClick={onClick} title={hint} className={cx("text-left rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3.5 py-2.5 min-w-[172px] flex-1 transition hover:border-tangerine/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tangerine/50", flash && "kpi-flash")}>
    <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[.08em] text-slate2"><Icon n={icon} s={13} />{label}</div>
    <div className="dot-font text-[26px] sm:text-[28px] leading-none mt-1.5 whitespace-nowrap">{value}</div>
    <div className={cx("text-[11.5px] mt-1 leading-snug", tone === "green" ? "text-[#15803D]" : tone === "amber" ? "text-[#B45309]" : "text-slate2")}>{sub}</div></button>);
}
const Sec = ({ n, title, sub, children, id }) => <section id={id} className="rounded-2xl glass p-5 sm:p-6 md:scroll-mt-[260px]" aria-label={title}><div className="flex items-start gap-3 mb-4">{n ? <span className="h-8 w-8 rounded-full bg-ink text-white text-[13px] font-semibold grid place-items-center shrink-0">{n}</span> : null}<div><h2 className="text-[17px] sm:text-[19px] font-semibold leading-tight">{title}</h2>{sub && <p className="text-[12.5px] text-slate2 mt-0.5">{sub}</p>}</div></div>{children}</section>;
const Hitl = () => <Pill tone="amber"><Icon n="flag" s={11} />Needs Attention • Human-in-the-Loop</Pill>;
const DISC = "Generated by RABA 7 AI — scores, external matches, and suggestions may contain inaccuracies and require human verification.";
const STEPS = ["Overview", "Scoring & Future-Proof", "Database Pull & Push", "Pod & Kickoff"];
const Cap = ({ children }) => <div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver mb-2">{children}</div>;

function ScoreSheet({ e, kind, applied, onClose }) {
  const idea = kind === "idea"; const v = idea ? (applied ? e.v1 : e.v0) : (applied ? e.f1 : e.f0); const W = idea ? WTS : FWTS;
  const tot = sumW(W, v); const shown = idea ? Math.round(tot) : fmt1(tot); const unit = idea ? "100" : "10"; const gaps = applied ? 0 : e.gaps.length;
  const f = (x) => (idea ? x : fmt1(x)); const pts = (i) => fmt1(W[i][1] * v[i]);
  const gapIds = e.gaps.map((g) => g[0]).join(" and ");
  const steps = idea ? [
    ["Policy Check", "Locked ADTECH policy pass/gap", [e.aligned.length + " policies aligned (" + e.aligned.map((a) => a[0]).join(", ") + ").", gaps ? gaps + " gaps open: " + gapIds + "." : "Gaps closed through improvisations: " + gapIds + ".", e.why[0][applied ? 1 : 0]], "30% · " + v[0] + " → " + pts(0) + " pts"],
    ["Problem Overlap & Demand", "Fused demand across teams", [e.why[1][applied ? 1 : 0], e.lineage + ". " + e.by], "30% · " + v[1] + " → " + pts(1) + " pts"],
    ["Technical Feasibility & Effort", "Code reuse versus scratch build", [e.why[2][applied ? 1 : 0], "Reuse: " + e.db.code.join(", ") + " saves " + fmtW(e.scratch - e.base) + " of " + e.scratch + " weeks."], "25% · " + v[2] + " → " + pts(2) + " pts"],
    ["3-Year Longevity & AI Readiness", "Future-proofing check", [e.why[3][applied ? 1 : 0]], "15% · " + v[3] + " → " + pts(3) + " pts"],
    ["Final Weighted Formula", "Exact math", ["30% × " + v[0] + " + 30% × " + v[1] + " + 25% × " + v[2] + " + 15% × " + v[3] + " = " + fmt1(tot) + " → " + shown + " / 100."], null],
  ] : [
    ["Policy Check", "Does a policy gap shorten its life?", [gaps ? gaps + " open gaps would force rework later (" + gapIds + ")." : "No open gaps, so no policy rework expected.", "Policy fit feeds the Idea Score; here it only explains upkeep."], "Context only"],
    ["Market Demand & Durability", "Will the need last?", [e.models[1][2], "Durability " + f(v[0]) + " / 10."], "35% · " + f(v[0]) + " → " + pts(0)],
    ["Tool Independence & Scalability", "Reuse versus lock-in", ["Independence " + f(v[1]) + " / 10, scalability " + f(v[2]) + " / 10.", "Reuses " + e.db.code.join(", ") + "."], "25% + 25% · " + f(v[1]) + " and " + f(v[2]) + " → " + fmt1(W[1][1] * v[1] + W[2][1] * v[2]) + " pts"],
    ["3-Year Longevity & AI Readiness", "Cost to keep alive", ["Upkeep effort " + f(v[3]) + " / 10." + (applied ? " Improvisations remove manual clean-up." : "")], "15% · " + f(v[3]) + " → " + pts(3)],
    ["Final Weighted Formula", "Exact math", ["35% × " + f(v[0]) + " + 25% × " + f(v[1]) + " + 25% × " + f(v[2]) + " + 15% × " + f(v[3]) + " = " + (Math.round(tot * 100) / 100) + " → " + shown + " / 10."], null],
  ];
  useEffect(() => { const k = (ev) => ev.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  return (<div className="fixed inset-0 z-[90] flex justify-end" role="dialog" aria-modal="true" aria-label={idea ? "Idea Score: 5-step derivation" : "Future-Proof Score: 5-step derivation"}>
    <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} />
    <div className="relative w-full max-w-[520px] h-full overflow-y-auto glass-strong shadow-2xl p-5 sm:p-6 pop">
      <div className="flex items-start gap-3"><div className="flex-1"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine-hover">{idea ? "Idea Score" : "Future-Proof Score"} · 5-step derivation</div><div className="flex items-baseline gap-2 mt-1"><span className="dot-font text-[44px] leading-none">{shown}</span><span className="text-slate2 text-[14px]">/ {unit}</span>{applied && <Pill tone="orange">With improvisations</Pill>}</div><p className="text-[12.5px] text-slate2 mt-1.5">{e.short}</p></div><button onClick={onClose} aria-label="Close" className="h-9 w-9 rounded-full hover:bg-ink/[.07] grid place-items-center"><Icon n="x" s={16} /></button></div>
      <ol className="mt-5 space-y-3">{steps.map(([h, sub, bl, chip], i) => <li key={i} className={cx("rounded-xl border p-3.5", i === 4 ? "bg-ink text-white border-ink" : "bg-white border-line")}><div className="flex items-start gap-3"><span className={cx("h-7 w-7 rounded-full text-[12px] font-semibold grid place-items-center shrink-0", i === 4 ? "bg-tangerine text-white" : "bg-ink text-white")}>{i + 1}</span><div className="min-w-0 flex-1"><div className="flex items-center gap-2 flex-wrap"><span className="text-[13.5px] font-semibold">{h}</span>{chip && <Pill tone="slate">{chip}</Pill>}</div><div className={cx("text-[11.5px]", i === 4 ? "text-white/60" : "text-silver")}>{sub}</div><ul className="mt-1.5 space-y-1">{bl.map((b, k) => <li key={k} className={cx("text-[12.5px] leading-snug", i === 4 ? "text-white font-mono" : "text-slate2")}>• {b}</li>)}</ul></div></div></li>)}</ol>
      <div className="mt-3"><Hitl /></div>
      <p className="mt-4 rounded-xl bg-[#FFFAEB] border border-[#D97706]/25 px-3.5 py-2.5 text-[12px] leading-snug text-[#92400E]">{DISC}</p>
    </div></div>);
}

function ExecApp() {
  const init = readS();
  const startId = (location.hash || "").replace("#", "");
  const [role, setRole] = useState(localStorage.getItem(RKEY) || "admin"); const [roleOpen, setRoleOpen] = useState(false);
  const [id, setId] = useState(EX[startId] ? startId : EX[init.id] ? init.id : "IDEA-FUSION-01"); const [swOpen, setSwOpen] = useState(false);
  const [per, setPer] = useState(init.per || {});
  const [step, setStep] = useState(1); const [confirmPush, setConfirmPush] = useState(false); const [sheet, setSheet] = useState(null); const [proto, setProto] = useState(false); const [toast, setToast] = useState(null);
  const [ref, setRef] = useState(null); const [addOpen, setAddOpen] = useState(false); const [editP, setEditP] = useState(false); const [sentCard, setSentCard] = useState(false);
  const e = EX[id]; const me = PERSONAS.find((p) => p.id === role); const isAdmin = role === "admin";
  const st = { applied: false, pod: e.pod, status: "Under Review", comment: "", wk: 0, prompt: null, sent: false, pushed: false, ...(per[id] || {}) };
  const upd = (o) => setPer((p) => ({ ...p, [id]: { ...st, ...o } }));
  useEffect(() => { try { localStorage.setItem(SKEY, JSON.stringify({ id, per })); } catch (x) {} }, [id, per]);
  useEffect(() => { try { localStorage.setItem(RKEY, role); } catch (x) {} }, [role]);
  useEffect(() => { history.replaceState(null, "", "#" + id); setRef(null); setSheet(null); setSentCard(false); setEditP(false); setStep(1); setConfirmPush(false); }, [id]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [step]);
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(null), 2800); };

  const { applied, pod, status } = st;
  const score = Math.round(sumW(WTS, applied ? e.v1 : e.v0)); const base0 = Math.round(sumW(WTS, e.v0)); const fut = Math.round(sumW(FWTS, applied ? e.f1 : e.f0) * 10) / 10; const fut0 = Math.round(sumW(FWTS, e.f0) * 10) / 10;
  const openR = applied ? 0 : e.risks.length; const gapsOpen = applied ? 0 : e.gaps.length;
  const n = pod.length; const w = n < e.need ? e.base + 0.75 * (e.need - n) : Math.max(e.base - 0.25 * (n - e.need), e.base - 1); const faster = Math.max(0, Math.round(((e.scratch - w) / e.scratch) * 100));
  const scoreA = useCount(score), futA = useCount(Math.round(fut * 10)) / 10;
  const fl = [useChanged(score), useChanged(fut), useChanged(openR), useChanged(fmtW(w)), useChanged(n)];
  const goStep = (s, sel) => { setStep(s); setTimeout(() => go(sel), 120); };
  const go = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const names = pod; const prompt = st.prompt != null ? st.prompt : "@RABA7 Create MS Teams channel '" + id + "-Pod' and invite " + (names.length ? names.slice(0, -1).join(", ") + (names.length > 1 ? ", and " : "") + names[names.length - 1] : "the pod") + " with the " + fmtW(w) + "-week plan and " + e.bundle + " code bundle.";
  const decide = (s) => { if (!isAdmin) { say("Only the Admin can record a decision. Switch the account in the header."); return; } if (s === "Approved" && n < 1) { say("Assign at least one pod member before approving."); return; } upd({ status: s, wk: 0, sent: false, prompt: null }); setSentCard(false); say(s === "Approved" ? "Approved. Tracker and Teams kickoff are unlocked." : s === "Needs Revision" ? "Sent back for revision." : "Idea parked."); };
  const reset = () => { if (!isAdmin) return; upd({ status: "Under Review" }); say("Back to Under Review."); };
  const addMember = (nm) => { upd({ pod: [...pod, nm] }); setAddOpen(false); say(nm + " added to the pod."); };
  const rmMember = (nm) => { upd({ pod: pod.filter((x) => x !== nm) }); say(nm + " removed from the pod."); };
  const send = () => { upd({ sent: true }); setSentCard(true); say("Sent via Microsoft Teams. " + n + " people invited to " + id + "-Pod."); };

  const ms = []; { let s = 0; e.ends.forEach((end, i) => { const sc = end * (w / e.base); ms.push({ name: MSN[i], s, end: sc }); s = sc; }); }
  const label = (m) => (m.end - m.s <= 1.01 ? "Wk " + fmtW(m.end) : "Wk " + fmtW(m.s + 1) + "–" + fmtW(m.end));
  const frac = clamp(st.wk / w, 0, 1); const maxWk = Math.ceil(w);
  const steps = [["Submitted", "done"], ["Under Review", status === "Under Review" ? "now" : "done"], [status === "Under Review" ? "Approved / Needs Revision / Parked" : status, status === "Under Review" ? "next" : status]];
  const stTone = { Approved: "bg-[#15803D] text-white border-[#15803D]", "Needs Revision": "bg-[#D97706] text-white border-[#D97706]", Parked: "bg-slate2 text-white border-slate2" };
  const avail = Object.keys(ROST).filter((x) => !pod.includes(x)).sort((a, b) => ROST[b].m[MK(id)] - ROST[a].m[MK(id)]);
  const decided = status !== "Under Review";

  const roleBtn = (<div className="relative"><button onClick={() => setRoleOpen(!roleOpen)} aria-haspopup="listbox" aria-expanded={roleOpen} className="h-10 pl-1.5 pr-3 rounded-full bg-white border border-white/90 hover:bg-white flex items-center gap-2"><Avatar ini={me.ini} size={30} dark /><span className="text-left leading-tight hidden md:block"><span className="block text-[12.5px] font-semibold whitespace-nowrap">{me.role}: {me.name}</span><span className="block text-[10.5px] text-slate2">{me.title}, {me.city}</span></span><span className="md:hidden text-[12.5px] font-semibold">{me.role}</span><Icon n="down" s={14} c="#8E8E8A" /></button>
    {roleOpen && <><div className="fixed inset-0 z-40" onClick={() => setRoleOpen(false)} /><div className="absolute right-0 top-12 w-[300px] rounded-2xl glass-strong p-1.5 pop z-50 shadow-2xl" role="listbox">{PERSONAS.map((p) => <button key={p.id} role="option" aria-selected={p.id === role} onClick={() => { setRole(p.id); setRoleOpen(false); say("Switched to " + p.name + " (" + p.role + ")."); }} className={cx("w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-stone", p.id === role && "bg-stone")}><Avatar ini={p.ini} size={32} dark /><span className="leading-tight flex-1"><span className="block text-[13px] font-semibold">{p.role}: {p.name}</span><span className="block text-[11px] text-slate2">{p.title}, {p.city}</span></span>{p.id === role && <Icon n="check" s={16} c="#F26522" />}</button>)}</div></>}</div>);

  return (
    <div className="min-h-screen">
      <header className="relative z-40 bg-[#F7F6F2]/90 backdrop-blur-md">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="h-16 flex items-center gap-2 sm:gap-3">
            <a href="raba7-page1.html" className="h-9 px-2.5 sm:px-3 rounded-full hover:bg-ink/[.07] inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-slate2 hover:text-ink shrink-0" aria-label="Back to Page 1 (Idea Funnel)"><span className="rotate-180 inline-block"><Icon n="arrow" s={15} /></span><span className="hidden lg:inline">Back to Page 1 (Idea Funnel)</span><span className="lg:hidden hidden sm:inline">Page 1</span></a>
            <img src="assets/adtech-logo.svg" alt="ADTECH" className="shrink-0 hidden min-[460px]:block" style={{ height: 22 }} />
            <span className="rounded-full bg-white border border-white/80 px-3 h-8 inline-flex items-center dot-font text-[15px] sm:text-[17px] leading-none shadow-sm whitespace-nowrap shrink-0">RABA 7</span>
            <div className="relative min-w-0">
              <button onClick={() => setSwOpen(!swOpen)} aria-haspopup="listbox" aria-expanded={swOpen} className="h-10 px-3 rounded-full bg-white border border-white/90 hover:bg-white flex items-center gap-2 min-w-0 max-w-[40vw] sm:max-w-[360px]"><span className="font-mono text-[11px] font-medium bg-ink text-white rounded-full px-2 h-[22px] inline-flex items-center shrink-0">{id}</span><span className="truncate text-[13px] font-semibold hidden sm:block">{e.short}</span><Icon n="down" s={14} c="#8E8E8A" /></button>
              {swOpen && <><div className="fixed inset-0 z-40" onClick={() => setSwOpen(false)} /><div className="absolute left-0 top-12 w-[min(92vw,430px)] rounded-2xl glass-strong p-1.5 pop z-50 shadow-2xl" role="listbox" aria-label="Choose idea">{IDS.map((k) => <button key={k} role="option" aria-selected={k === id} onClick={() => { setId(k); setSwOpen(false); }} className={cx("w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-stone", k === id && "bg-stone")}><span className="font-mono text-[11px] bg-ink text-white rounded-full px-2 h-[22px] inline-flex items-center shrink-0">{k}</span><span className="flex-1 min-w-0 text-[13px] font-semibold leading-snug">{EX[k].short}</span>{k === id && <Icon n="check" s={16} c="#F26522" />}</button>)}</div></>}
            </div>
            <div className="flex-1" />{roleBtn}
            <button onClick={() => setProto(true)} className="h-10 px-4 rounded-full bg-tangerine text-white text-[13px] font-semibold hover:bg-tangerine-hover inline-flex items-center gap-2 shadow-[0_6px_20px_rgba(242,101,34,.3)] shrink-0"><Icon n="play" s={14} c="#fff" /><span className="hidden sm:inline">Build Sample Prototype</span><span className="sm:hidden">Prototype</span></button>
          </div>
          <div className="pb-2.5 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-5">
            <div className="flex items-center gap-2 min-w-0 text-[12.5px]"><Pill tone="tint"><Icon n={id === "IDEA-FUSION-01" ? "merge" : "spark"} s={12} />{e.lineage}</Pill><span className="text-slate2 truncate">{e.by}</span></div>
            <ol className="flex items-center gap-1.5 lg:ml-auto flex-wrap" aria-label="Workflow status">{steps.map(([t, k], i) => <li key={i} className="flex items-center gap-1.5"><span className={cx("h-8 px-3 rounded-full border text-[12px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap", k === "done" ? "bg-ink text-white border-ink" : k === "now" ? "bg-tangerine text-white border-tangerine" : stTone[k] || "bg-white text-silver border-line")} aria-current={k === "now" ? "step" : undefined}>{k === "done" && <Icon n="check" s={12} c="#fff" />}{t}</span>{i < 2 && <span className="text-silver"><Icon n="chev" s={13} /></span>}</li>)}</ol>
          </div>
        </div>
        </header>
      <div className="md:sticky md:top-0 z-30 bg-[#F7F6F2]/90 backdrop-blur-md border-b border-line">
        <div className="border-t border-line"><div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-2 flex items-center gap-2"><nav className="flex gap-1.5 overflow-x-auto no-scrollbar min-w-0 flex-1" aria-label="Idea flow steps">{STEPS.map((s, i) => <button key={s} onClick={() => setStep(i + 1)} aria-current={step === i + 1 ? "step" : undefined} className={cx("shrink-0 h-9 pl-1.5 pr-3.5 rounded-full text-[12.5px] font-semibold border inline-flex items-center gap-2 transition", step === i + 1 ? "bg-ink text-white border-ink" : step > i + 1 ? "bg-white border-ink/15 text-ink" : "bg-white border-white/80 text-slate2 hover:bg-white")}><span className={cx("h-6 w-6 rounded-full grid place-items-center text-[11px] font-bold", step === i + 1 ? "bg-tangerine text-white" : step > i + 1 ? "bg-[#15803D] text-white" : "bg-ink/[.08]")}>{step > i + 1 ? <Icon n="check" s={12} c="#fff" /> : i + 1}</span><span className={cx(step === i + 1 ? "" : "hidden md:inline")}>{s}</span></button>)}</nav>
          {step > 1 && <button onClick={() => setStep(step - 1)} className="h-9 px-3.5 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine shrink-0">Back</button>}
          {step < 4 ? <button onClick={() => setStep(step + 1)} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover inline-flex items-center gap-1.5 shrink-0 shadow-[0_6px_16px_rgba(242,101,34,.28)]">Next Step<Icon n="arrow" s={14} c="#fff" /></button> : <a href="raba7-page1.html" className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 inline-flex items-center shrink-0">Back to Page 1</a>}</div></div>
        <div className="border-t border-line">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-2.5 flex gap-2.5 overflow-x-auto no-scrollbar" role="region" aria-label="Executive KPIs">
            <K2 icon="gauge" label="Idea Confidence" value={<>{scoreA}<span className="text-[15px] text-slate2"> / 100</span></>} sub={applied ? "+" + (score - base0) + " pts from improvisations" : "Click to inspect criteria"} tone={applied ? "green" : null} flash={fl[0]} onClick={() => setSheet("idea")} hint="Open the score breakdown" />
            <K2 icon="trend" label="Future-Proof Rating" value={<>{fmt1(futA)}<span className="text-[15px] text-slate2"> / 10</span></>} sub={applied ? "+" + fmt1(fut - fut0) + " from improvisations" : "Click to inspect criteria"} tone={applied ? "green" : null} flash={fl[1]} onClick={() => setSheet("future")} hint="Open the rating breakdown" />
            <K2 icon="shield" label="Open Risks" value={applied ? <>0<span className="text-[15px] text-slate2"> Open</span></> : <>{openR}<span className="text-[15px] text-slate2"> Medium</span></>} sub={applied ? "All Mitigated" : "Apply improvisations to close"} tone={applied ? "green" : "amber"} flash={fl[2]} onClick={() => goStep(2, "#sec-risk")} hint="Go to risks" />
            <K2 icon="clock" label="Delivery Timeline" value={<>{fmtW(w)}<span className="text-[15px] text-slate2"> Wks</span></>} sub={"vs " + e.scratch + " Wks without AdTech DB · " + faster + "% Faster"} tone="green" flash={fl[3]} onClick={() => goStep(3, "#sec-db")} hint="Go to timeline" />
            <K2 icon="users" label="Pod Readiness" value={<>{n}<span className="text-[15px] text-slate2"> / {e.need} Assigned</span></>} sub={n === e.need ? "Pod is full" : n < e.need ? e.need - n + " more needed" : n - e.need + " extra member" + (n - e.need > 1 ? "s" : "")} tone={n >= e.need ? "green" : "amber"} flash={fl[4]} onClick={() => goStep(4, "#sec-pod")} hint="Go to the pod" />
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 pt-6 pb-28 space-y-6">
        {step === 1 && <>
          <Sec n="1" title="Idea overview" sub="What the idea is, and whether it fits company policy." id="sec-over">
            <div className="grid md:grid-cols-2 gap-3"><div className="rounded-2xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-5"><Cap>Problem</Cap><p className="text-[14px] leading-snug">{e.prob}</p></div><div className="rounded-2xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-5"><Cap>Proposed solution</Cap><p className="text-[14px] leading-snug">{e.sol}</p></div></div>
            <div className="mt-4"><div className="flex items-center gap-2 flex-wrap mb-2"><span className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver inline-flex items-center gap-1.5"><Icon n="lock" s={12} />Company Policies — Locked &amp; Read-Only</span>{gapsOpen > 0 && <Hitl />}</div>
              <div className="grid md:grid-cols-2 gap-2">{e.aligned.map(([pid, nm]) => <div key={pid} className="flex items-center gap-2.5 rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3 py-2"><Icon n="check" s={15} c="#15803D" /><span className="font-mono text-[11.5px] font-semibold">{pid}</span><span className="text-[12.5px] flex-1 min-w-0 truncate">{nm}</span><Pill tone="line">Aligned</Pill></div>)}
                {e.gaps.map(([pid, nm, gap]) => <div key={pid} className={cx("flex items-start gap-2.5 rounded-xl border px-3 py-2 transition-colors", applied ? "bg-[#F0FDF4] border-[#15803D]/30" : "bg-[#FFFAEB] border-[#D97706]/35")}><span className="mt-0.5"><Icon n={applied ? "check" : "warn"} s={15} c={applied ? "#15803D" : "#D97706"} /></span><div className="flex-1 min-w-0"><div className="text-[12.5px]"><span className="font-mono text-[11.5px] font-semibold">{pid}</span> {nm}</div><div className={cx("text-[12px] leading-snug", applied ? "text-[#15803D]" : "text-[#92400E]")}>{applied ? "Aligned via Improvisation" : "Gap: " + gap}</div></div></div>)}</div></div>
          </Sec>
          <section className="rounded-2xl glass p-5 sm:p-6" aria-label="Live Market and Learning Pulse"><div className="flex items-start gap-3 mb-3"><span className="h-8 w-8 rounded-full bg-tangerine grid place-items-center shrink-0"><Icon n="trend" s={15} c="#fff" /></span><div className="flex-1"><h2 className="text-[16px] sm:text-[17px] font-semibold leading-tight">Live Market &amp; Learning Pulse <span className="text-slate2 font-medium">(via Groq)</span></h2><p className="text-[12px] text-slate2 mt-0.5">2 articles and 1 video matched to {e.topic}. Sample headlines for the demo; the live feed needs the Groq connection.</p></div></div>
            <div className="grid md:grid-cols-3 gap-2.5">{e.pulse.map(([kind, t, src, why], i) => <div key={i} className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3.5 flex flex-col"><div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[.08em] text-tangerine-hover"><Icon n={kind === "Video" ? "play" : "doc"} s={12} />{kind}</div><div className="text-[13.5px] font-semibold leading-snug mt-1.5">{t}</div><div className="text-[11.5px] text-slate2 mt-1">{src}</div><p className="text-[12px] text-slate2 leading-snug mt-1.5">{why}</p></div>)}</div></section>
        </>}

        {step === 2 && <>
          <Sec n="2" title="Scoring and future-proofing" sub="Click either score to see exactly how it was worked out." id="sec-score">
            <div className="grid lg:grid-cols-[1fr_1.1fr] gap-4">
              <div className="grid grid-cols-2 gap-3 content-start"><button onClick={() => setSheet("idea")} className="text-left rounded-2xl bg-ink text-white px-4 py-4 hover:bg-ink/90 focus-visible:ring-2 focus-visible:ring-tangerine/60 outline-none"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-white/60">Idea Score</div><div className="dot-font text-[40px] leading-none mt-1.5 text-tangerine">{scoreA}<span className="text-[15px] text-white/60"> / 100</span></div><div className="text-[11.5px] text-white/70 mt-1.5">Click to see the 5 steps</div></button>
                <button onClick={() => setSheet("future")} className="text-left rounded-2xl bg-ink text-white px-4 py-4 hover:bg-ink/90 focus-visible:ring-2 focus-visible:ring-tangerine/60 outline-none"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-white/60">Future-Proof Score</div><div className="dot-font text-[40px] leading-none mt-1.5 text-tangerine">{fmt1(futA)}<span className="text-[15px] text-white/60"> / 10</span></div><div className="text-[11.5px] text-white/70 mt-1.5">Click to see the 5 steps</div></button>
                <div className="col-span-2 space-y-1.5">{e.models.map(([m, role2, t]) => <div key={m} className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3 py-2"><div className="flex items-center gap-2"><Pill tone="ink">{m}</Pill><span className="text-[12.5px] font-semibold">{role2}</span></div><p className="text-[12px] text-slate2 leading-snug mt-1">{t}</p></div>)}</div></div>
              <div><div className="flex items-center gap-2 flex-wrap mb-2"><Cap>1-click boost</Cap><Hitl /></div>
                <div className="space-y-2">{e.imp.map(([t, d], i) => <div key={i} className={cx("flex gap-3 rounded-xl border px-3.5 py-3 transition-colors", applied ? "bg-[#F0FDF4] border-[#15803D]/30" : "bg-white border-line")}><span className={cx("h-6 w-6 rounded-full text-[11.5px] font-semibold grid place-items-center shrink-0 mt-0.5", applied ? "bg-[#15803D] text-white" : "bg-ink text-white")}>{applied ? <Icon n="check" s={12} c="#fff" /> : i + 1}</span><div><div className="text-[13.5px] font-semibold leading-snug">{t}</div><p className="text-[12.5px] text-slate2 leading-snug mt-0.5">{d}</p></div></div>)}</div>
                <div className="mt-3 flex items-center gap-2.5 flex-wrap"><button role="switch" aria-checked={applied} onClick={() => { upd({ applied: !applied }); say(applied ? "Improvisations removed." : "Improvisations applied: score " + score + " to " + Math.round(sumW(WTS, e.v1)) + ", all risks mitigated."); }} className={cx("h-11 pl-5 pr-1.5 rounded-full border text-[13.5px] font-semibold inline-flex items-center gap-3 transition", applied ? "bg-ink text-white border-ink" : "bg-tangerine text-white border-tangerine hover:bg-tangerine-hover")}>{applied ? "Improvisations applied" : "Apply Improvisations"}<span className={cx("h-8 min-w-[52px] px-2.5 rounded-full grid place-items-center text-[11px] font-bold", applied ? "bg-tangerine text-white" : "bg-white/25")}>{applied ? "ON" : "OFF"}</span></button>
                  {applied && <button onClick={() => { upd({ applied: false }); say("Improvisations undone."); }} className="h-11 px-4 rounded-full border border-ink/15 bg-white text-[13px] font-semibold hover:border-tangerine inline-flex items-center gap-1.5"><Icon n="undo" s={14} />Undo</button>}</div></div>
            </div>
          </Sec>
          <Sec n="" title="Live risk reduction" sub="Before and after the improvisations." id="sec-risk">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-3">{[["Idea Score", base0 + " → " + Math.round(sumW(WTS, e.v1)), "+" + (Math.round(sumW(WTS, e.v1)) - base0) + " pts"], ["Future-Proof", fmt1(fut0) + " → " + fmt1(sumW(FWTS, e.f1)), "+" + fmt1(sumW(FWTS, e.f1) - fut0)], ["Policy watchouts", e.gaps.length + " Gaps → Aligned", "via improvisation"], ["Open risks", e.risks.length + " → 0", "All mitigated"]].map(([a, b, c]) => <div key={a} className={cx("rounded-xl border px-3 py-2.5 transition-colors", applied ? "bg-[#F0FDF4] border-[#15803D]/30" : "bg-white border-line")}><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">{a}</div><div className="dot-font text-[17px] leading-tight mt-1">{b}</div><div className={cx("text-[11.5px]", applied ? "text-[#15803D] font-semibold" : "text-slate2")}>{applied ? c : "after applying"}</div></div>)}</div>
            <div className="grid md:grid-cols-2 gap-2.5">{e.risks.map(([t, lv, before, after]) => <div key={t} className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3.5 py-2.5"><div className="flex items-center gap-2 flex-wrap"><span className="text-[13px] font-semibold flex-1 min-w-[160px]">{t}</span><Pill tone={applied ? "ink" : "amber"}>{applied ? "Mitigated" : lv + " · Open"}</Pill></div><div className="grid gap-y-1 mt-1.5 text-[12px] leading-snug"><div className={cx(applied && "line-through text-silver")}><b className="text-slate2">Before:</b> {before}</div><div className={cx(applied ? "text-[#15803D]" : "text-silver")}><b>After:</b> {after}</div></div></div>)}</div>
          </Sec>
        </>}

        {step === 3 && <Sec n="3" title="AdTech database and library: pull and push" sub="Pull what AdTech already has. Push this idea to where it helps elsewhere." id="sec-db">
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-5 space-y-3"><div className="flex items-center gap-2"><span className="h-7 w-7 rounded-full bg-ink grid place-items-center"><Icon n="dl" s={14} c="#fff" /></span><h3 className="text-[15px] font-semibold">Pull from AdTech Database</h3></div>
              <div className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3.5"><Cap>Design system kit</Cap><div className="text-[13.5px] font-semibold">{e.db.ds[0]}</div><p className="text-[12px] text-slate2">{e.db.ds[1]}</p></div>
              <div className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3.5"><Cap>Reusable code</Cap><div className="flex flex-wrap gap-1.5">{e.db.code.map((c) => <span key={c} className="font-mono text-[11.5px] bg-ink/[.07] rounded-full px-2.5 h-7 inline-flex items-center">{c}</span>)}</div><p className="text-[12px] mt-2"><b className="text-[#15803D]">Saves {fmtW(e.scratch - e.base)} weeks</b></p></div>
              <div className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3.5"><Cap>Jira tickets and past meetings</Cap><div className="flex flex-wrap gap-1.5">{e.db.refs.map((r) => <button key={r[0]} onClick={() => setRef(ref === r[0] ? null : r[0])} aria-pressed={ref === r[0]} className={cx("text-[11.5px] rounded-full px-2.5 h-7 inline-flex items-center border transition", ref === r[0] ? "bg-ink text-white border-ink" : "bg-white border-ink/15 hover:border-tangerine")}>{r[0]}</button>)}</div>
                {ref ? (() => { const r = e.db.refs.find((x) => x[0] === ref); return <div className="mt-2 rounded-xl bg-stone px-3 py-2 text-[12px] leading-snug pop"><b>{r[1]}:</b> {r[2]}</div>; })() : <p className="text-[12px] text-slate2 mt-2">Click one to preview.</p>}</div>
              <div className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3.5"><Cap>Timeline</Cap>
                <div className="space-y-2.5">{[["Without AdTech Database", e.scratch, "From scratch", "bg-ink/25"], ["With AdTech Database", w, faster + "% saved", "bg-tangerine"]].map(([l, v, t, c]) => <div key={l}><div className="flex items-center gap-2 text-[12.5px] mb-1"><span className="font-semibold flex-1">{l}</span><span className="text-slate2">{t}</span><span className="dot-font text-[17px] leading-none w-[72px] text-right">{fmtW(v)} Wks</span></div><div className="h-3 rounded-full bg-stone overflow-hidden"><div className={cx("h-full rounded-full transition-all duration-700", c)} style={{ width: (v / e.scratch) * 100 + "%" }} /></div></div>)}</div>
                <div className="mt-3 grid grid-cols-2 gap-2" aria-label="4-step pipeline">{ms.map((m, i) => <div key={i} className="rounded-xl bg-stone px-3 py-2"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-tangerine-hover">{label(m)}</div><div className="text-[12px] font-semibold leading-snug">{m.name}</div></div>)}</div></div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-tangerine/[.08] to-white/60 border border-tangerine/25 p-4 space-y-3"><div className="flex items-center gap-2"><span className="h-7 w-7 rounded-full bg-tangerine grid place-items-center"><Icon n="up" s={14} c="#fff" /></span><h3 className="text-[15px] font-semibold flex-1">Push and ecosystem resonance</h3><span className="text-[10.5px] text-slate2">RABA 7 cross-match</span></div>
              <div className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3.5"><Cap>1 · Meeting pain point match</Cap><p className="text-[13px] leading-snug">{e.pain[0]}</p><div className="mt-2"><Hitl /></div></div>
              <div className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3.5"><Cap>2 · Live project and vendor match</Cap><div className="flex items-center gap-3"><span className="dot-font text-[30px] leading-none">{e.live[0]}%</span><div className="min-w-0"><div className="text-[13px] font-semibold leading-snug">{e.pain[1]}</div><div className="mt-1 flex flex-wrap gap-1.5"><Pill tone="tint">{e.live[2]}</Pill><Pill tone="line">{e.vendor[0]}% vendor fit · {e.vendor[1]}</Pill></div></div></div></div>
              <div className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3.5"><div className="flex items-center gap-2 flex-wrap"><Cap>Push idea</Cap><Pill tone="amber"><Icon n="flag" s={11} />Human-in-the-Loop Approval</Pill></div>
                {st.pushed ? <div className="rounded-xl bg-[#F0FDF4] border border-[#15803D]/25 px-3.5 py-2.5 text-[12.5px] text-[#15803D] pop"><b>Pushed.</b> Posted to the ERPLens Core project thread and the vendor thread. Approved by {PERSONAS[0].name}. <button onClick={() => { if (isAdmin) { upd({ pushed: false }); say("Push withdrawn."); } }} disabled={!isAdmin} className="underline underline-offset-2 ml-1 disabled:opacity-50">Withdraw</button></div>
                  : confirmPush ? <div className="rounded-xl bg-[#FFFAEB] border border-[#D97706]/30 p-3 pop"><p className="text-[12.5px] leading-snug text-[#92400E]">Confirm: share “{e.short}” with the ERPLens Core project thread and the vendor thread? Others outside this workspace will see it.</p><div className="mt-2 flex gap-2"><button onClick={() => { upd({ pushed: true }); setConfirmPush(false); say("Pushed to the project and vendor threads."); }} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover">Confirm push</button><button onClick={() => setConfirmPush(false)} className="h-9 px-4 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold">Cancel</button></div></div>
                  : <><button onClick={() => (isAdmin ? setConfirmPush(true) : say("Only the Admin can approve a push. Switch the account in the header."))} aria-disabled={!isAdmin} className={cx("h-11 px-5 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-2", isAdmin ? "bg-tangerine text-white hover:bg-tangerine-hover" : "bg-ink/[.08] text-slate2")}><Icon n="ext" s={15} c="currentColor" />Push Idea to Project / Vendor Thread</button><p className="text-[12px] text-slate2 mt-2">{isAdmin ? "Nothing is sent until you confirm." : "Admin approval needed. Nothing is sent without it."}</p></>}</div>
            </div>
          </div>
        </Sec>}

        {step === 4 && <Sec n="4" title="Pod, approval and kickoff" sub="Pick the pod, decide, then run the work on Microsoft Teams." id="sec-pod">
          <Cap>Pod matched from AdTech skills and project history</Cap>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">{pod.map((nm) => { const r = ROST[nm]; const mt = r.m[MK(id)]; return <div key={nm} className="rounded-2xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-4 relative"><div className="flex items-center gap-2.5"><Avatar ini={r.ini} size={36} dark /><div className="min-w-0 flex-1"><div className="text-[13.5px] font-semibold leading-tight truncate">{nm}</div><div className="text-[11.5px] text-slate2 truncate">{r.role}</div></div></div>
            <div className="mt-2.5 flex items-center gap-2"><div className="flex-1 h-2 rounded-full bg-ink/[.07] overflow-hidden"><div className="h-full bg-tangerine rounded-full" style={{ width: mt + "%" }} /></div><span className="dot-font text-[16px] leading-none">{mt}%</span></div>
            <div className="text-[11.5px] text-slate2 mt-1 flex items-center justify-between"><span>Skill and history match</span><span className={cx("font-semibold", r.av === "Available now" ? "text-[#15803D]" : "text-[#B45309]")}>{r.av}</span></div>
            <button onClick={() => rmMember(nm)} aria-label={"Remove " + nm} className="mt-2.5 h-8 px-3 rounded-full border border-ink/15 text-[12px] font-semibold text-slate2 hover:border-[#D92D20] hover:text-[#B42318] inline-flex items-center gap-1"><Icon n="x" s={12} />Remove</button></div>; })}
            <div className="rounded-2xl border-2 border-dashed border-ink/15 p-3.5 flex flex-col justify-center relative min-h-[150px]">
              <button onClick={() => setAddOpen(!addOpen)} aria-expanded={addOpen} disabled={!avail.length} className="h-10 rounded-full bg-ink text-white text-[13px] font-semibold hover:bg-ink/85 inline-flex items-center justify-center gap-1.5 disabled:opacity-40"><Icon n="plus" s={14} c="#fff" />Add</button>
              {addOpen && <div className="mt-2 rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-1 pop max-h-[220px] overflow-y-auto" role="listbox" aria-label="Add a member">{avail.map((nm) => <button key={nm} role="option" onClick={() => addMember(nm)} className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-stone text-left"><Avatar ini={ROST[nm].ini} size={26} dark /><span className="flex-1 min-w-0"><span className="block text-[12.5px] font-semibold truncate">{nm}</span><span className="block text-[11px] text-slate2 truncate">{ROST[nm].role}</span></span><span className="dot-font text-[14px]">{ROST[nm].m[MK(id)]}%</span></button>)}</div>}
              {!addOpen && <p className="text-[11.5px] text-slate2 text-center mt-2">{n} of {e.need} slots filled</p>}</div></div>

          <div className="mt-5 rounded-2xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-5"><div className="flex items-center gap-2 flex-wrap mb-2"><Cap>Governance decision</Cap><Hitl /></div>
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => decide("Approved")} disabled={!isAdmin} className={cx("h-11 px-5 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-1.5 disabled:opacity-45", status === "Approved" ? "bg-[#15803D] text-white" : "bg-tangerine text-white hover:bg-tangerine-hover")}><Icon n="check" s={15} c="#fff" />Approve Idea</button>
              <button onClick={() => decide("Needs Revision")} disabled={!isAdmin} className={cx("h-11 px-5 rounded-full border text-[13.5px] font-semibold disabled:opacity-45", status === "Needs Revision" ? "bg-[#D97706] text-white border-[#D97706]" : "bg-white border-ink/15 hover:border-tangerine")}>Needs Revision</button>
              <button onClick={() => decide("Parked")} disabled={!isAdmin} className={cx("h-11 px-5 rounded-full border text-[13.5px] font-semibold disabled:opacity-45", status === "Parked" ? "bg-slate2 text-white border-slate2" : "bg-white border-ink/15 hover:border-tangerine")}>Park Idea</button>
              {decided && isAdmin && <button onClick={reset} className="h-11 px-4 rounded-full text-[12.5px] font-semibold text-slate2 underline underline-offset-2">Reopen</button>}
            </div>
            <input value={st.comment} onChange={(ev) => upd({ comment: ev.target.value })} disabled={!isAdmin} placeholder="Committee comment (optional)" aria-label="Committee comment" className="mt-3 w-full h-11 rounded-xl border border-ink/12 bg-white px-3.5 text-[13px] outline-none focus:border-tangerine disabled:bg-stone" />
            <p className="mt-2 text-[12px] text-slate2">{!isAdmin ? "You are signed in as a User. Only the Admin can decide. Switch the account in the header to try it." : decided ? "Recorded as " + status + " by " + me.name + (st.comment ? ": “" + st.comment + "”" : ".") : "Waiting for a decision from " + PERSONAS[0].name + "."}</p></div>

          <div className="mt-5 grid lg:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-5"><Cap>Planned vs realised impact</Cap>
              <div className="grid gap-2"><div className="rounded-xl bg-stone px-3.5 py-2.5 text-[12.5px]"><b>Planned:</b> {e.plan[0] ? e.plan[0] + "% Cloud Cut & " : ""}{e.plan[1]} hrs/wk {id === "IDEA-FUSION-01" ? "QA Saved" : "Saved"}</div>
                {status === "Approved" ? <div className="rounded-xl bg-[#F0FDF4] border border-[#15803D]/25 px-3.5 py-2.5 text-[12.5px] text-[#15803D]"><b>Realised (Simulated):</b> {e.real[0] ? e.real[0] + "% Cloud Cut & " : ""}{e.real[1]} hrs/wk Saved<div className="text-[11.5px] mt-0.5 opacity-80">To date: {e.real[0] ? fmt1(e.real[0] * frac) + "% & " : ""}{fmt1(e.real[1] * frac)} hrs/wk</div></div> : <div className="rounded-xl border border-dashed border-ink/15 px-3.5 py-2.5 text-[12.5px] text-slate2">Realised impact appears here once the idea is approved.</div>}</div>
              {status === "Approved" && <><div className="flex items-center gap-1.5 flex-wrap mt-3">{pod.map((nm) => <span key={nm} className="inline-flex items-center gap-1.5 rounded-full bg-stone pl-1 pr-2.5 h-7 text-[11.5px] font-semibold"><Avatar ini={ROST[nm].ini} size={22} dark />{nm.split(" ")[0]}</span>)}</div>
                <div className="mt-3 space-y-2.5">{ms.map((m, i) => { const f = clamp((st.wk - m.s) / (m.end - m.s), 0, 1); return <div key={i}><div className="flex items-center text-[12px] mb-1"><span className="font-semibold flex-1">{label(m)} · {m.name}</span><span className="text-slate2">{Math.round(f * 100)}%</span></div><div className="h-2.5 rounded-full bg-ink/[.07] overflow-hidden"><div className={cx("h-full rounded-full transition-all duration-500", f >= 1 ? "bg-[#15803D]" : "bg-tangerine")} style={{ width: f * 100 + "%" }} /></div></div>; })}</div>
                <div className="mt-3 flex items-center gap-2 flex-wrap"><button onClick={() => upd({ wk: Math.min(maxWk, st.wk + 1) })} disabled={st.wk >= maxWk} className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 disabled:opacity-40">Simulate next week</button><span className="text-[12px] text-slate2">Week {Math.min(st.wk, maxWk)} of {fmtW(w)}</span>{st.wk > 0 && <button onClick={() => upd({ wk: 0 })} className="text-[12px] text-slate2 underline underline-offset-2">Reset</button>}</div></>}</div>
            {status === "Approved" ? <div className="rounded-2xl bg-gradient-to-br from-[#EEF0FF] via-white to-white border border-[#5B5FC7]/25 p-4 rise"><div className="flex items-center gap-2 mb-2"><span className="h-8 w-8 rounded-lg bg-[#5B5FC7] grid place-items-center text-white text-[13px] font-bold">T</span><div><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-[#4B4FB5]">Microsoft Teams kickoff</div><div className="text-[14px] font-semibold leading-tight">Idea Approved! Ready to start execution on Microsoft Teams.</div></div></div>
              {editP ? <textarea value={prompt} onChange={(ev) => upd({ prompt: ev.target.value })} rows={5} aria-label="Teams prompt" className="w-full rounded-xl border border-[#5B5FC7]/40 bg-white px-3.5 py-2.5 text-[13px] leading-snug outline-none focus:border-[#5B5FC7]" /> : <p className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3.5 py-3 text-[13px] leading-snug">{prompt}</p>}
              <div className="mt-3 flex flex-wrap gap-2"><button onClick={send} disabled={st.sent || !n} className="h-10 px-4 rounded-full bg-[#5B5FC7] text-white text-[13px] font-semibold hover:bg-[#4B4FB5] disabled:opacity-60">{st.sent ? "Sent via Microsoft Teams" : "Send & Invite via MS Teams"}</button><button onClick={() => setEditP(!editP)} className="h-10 px-4 rounded-full border border-ink/15 bg-white text-[13px] font-semibold hover:border-tangerine">{editP ? "Done editing" : "Edit Prompt Manually"}</button></div>
              {(sentCard || st.sent) && <div className="mt-3 rounded-xl bg-white border border-[#5B5FC7]/25 p-3 pop" aria-live="polite"><div className="flex items-center gap-2 text-[11.5px] text-slate2"><span className="h-2 w-2 rounded-full bg-[#15803D]" />Posted in Microsoft Teams · #{id}-Pod</div><p className="text-[12.5px] mt-1.5 leading-snug"><b>RABA 7:</b> Channel created. Invited {pod.join(", ") || "no one yet"}. Shared the {fmtW(w)}-week plan and the {e.bundle} code bundle.</p></div>}</div>
            : status === "Needs Revision" ? <p className="rounded-2xl bg-[#FFFAEB] border border-[#D97706]/30 px-4 py-3 text-[12.5px] text-[#92400E] self-start">Sent back to the author{st.comment ? " with the note: “" + st.comment + "”" : ""}. Apply improvisations and ask for another review.</p>
            : status === "Parked" ? <p className="rounded-2xl bg-stone px-4 py-3 text-[12.5px] text-slate2 self-start">Parked for now. It stays on Page 1 and can be reopened at any time.</p>
            : <div className="rounded-2xl border-2 border-dashed border-ink/15 p-4 text-[12.5px] text-slate2 flex items-center gap-3"><span className="h-8 w-8 rounded-lg bg-[#5B5FC7]/15 grid place-items-center text-[#5B5FC7] font-bold">T</span>The Microsoft Teams kickoff invite unlocks after approval.</div>}
          </div>
        </Sec>}
      </main>
      <div className="fixed bottom-0 inset-x-0 z-30 border-t border-line bg-[#F7F6F2]/90 backdrop-blur-md px-4 sm:px-6 lg:px-10 py-3"><p className="mx-auto max-w-[1360px] text-center text-[12px] text-slate2 leading-snug">Generated by RABA 7 AI — scores, external matches, and suggestions may contain inaccuracies and require human verification. <span className="font-mono">POL-AI-01</span></p></div>
      {sheet && <ScoreSheet e={e} kind={sheet} applied={applied} onClose={() => setSheet(null)} />}
      {proto && <Prototype ideaId={id} me={me.name} onClose={() => setProto(false)} />}
      <Toast t={toast} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<ExecApp />);
