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
  { id: "admin", name: "Vikram", role: "Admin", title: "VP Engineering", city: "Hyderabad", ini: "V" },
];
const IDEAS0 = [
  { id: "IDEA-001", who: "Rohan Kulkarni", city: "Pune", ini: "RK", title: "Slack bot to book a staging server in 2-hour blocks", topic: "Environments", src: "Link", score: 72, cluster: true, desc: "A Slack bot that books a staging server in 2-hour blocks so QA stops colliding with Dev.", keep: "Slack 2-hr booking", problem: "QA and Dev book staging servers by shouting in chat, so two teams deploy onto the same server.", solution: "A Slack bot that books a staging server in 2-hour blocks and shows who holds it." },
  { id: "IDEA-002", who: "Meera Krishnan", city: "Chennai", ini: "MK", title: "Teams calendar lock for test environments", topic: "Environments", src: "Email", score: 68, cluster: true, desc: "Lock a test environment on a Teams calendar before deploying, so everyone can see who has it.", keep: "Teams calendar lock", problem: "Nobody can see in one place who holds a test environment before a release.", solution: "A Teams calendar entry that locks the environment before deploying." },
  { id: "IDEA-003", who: "Karthik Reddy", city: "Hyderabad", ini: "KR", title: "CI/CD test guard with nightly container teardown", topic: "Environments", src: "File", score: 79, cluster: true, desc: "A CI/CD guard that blocks deploys onto a locked server and tears idle containers down every night.", keep: "CI/CD test guard & nightly container teardown", problem: "Idle staging containers keep running overnight and deploys overwrite each other.", solution: "A CI/CD guard that blocks deploys onto a locked server and tears idle containers down every night." },
  { id: "IDEA-004", who: "Siddharth Verma", city: "Bengaluru", ini: "SV", title: "Catch Risky Database Changes Before Deploy", topic: "Data & Security", src: "File", score: 76, status: "Ready for Review", problem: "Risky SQL migrations reach production because reviewers miss table locks and destructive changes.", solution: "A pull-request check that flags dangerous migrations and drafts the rollback script automatically." },
  { id: "IDEA-005", who: "Priya Deshmukh", city: "Mumbai", ini: "PD", title: "Sync Leave Records with Client Billing", topic: "Finance & Ops", src: "Email", score: 71, status: "Review pending", problem: "Approved leave and client billing calendars drift apart, so Finance corrects invoices by hand every month.", solution: "Sync approved leave records into client billing calendars with one data feed and no new platform." },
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
const SRC_ICON = { Form: "doc", File: "doc", Email: "mail", Link: "link", Chat: "chat", Meeting: "meet" };
const srcOf = (via) => (/^Form/.test(via) ? "Form" : /^Email/.test(via) ? "Email" : /^Link/.test(via) ? "Link" : /^File/.test(via) ? "File" : /^Meeting/.test(via) ? "Meeting" : "Chat");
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
const Pill = ({ tone = "slate", children, className = "" }) => <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 h-[24px] text-[11.5px] font-semibold whitespace-nowrap", { orange: "bg-tangerine text-white", tint: "bg-tangerine/12 text-tangerine-hover", ink: "bg-ink text-white", slate: "bg-ink/[.07] text-slate2", amber: "bg-stone border border-line text-[#C2410C]", line: "border border-line text-slate2 bg-white" }[tone], className)}>{children}</span>;
/* Illustrated portraits (SVG, no files): one look per person, keyed by initials. Unknown initials fall back to a letter badge. */
const FACES = {
  V:  { s: "#B9784A", h: "#3A3330", st: "side", x: "glass beard", c: "#3F4654", b: "#EFE6DA" },
  RK: { s: "#A8693F", h: "#1F1A17", st: "short", x: "", c: "#8A93A6", b: "#F1EAE0" },
  MK: { s: "#C98A5B", h: "#1F1A17", st: "long", x: "f bindi ring", c: "#B5654A", b: "#F3E8DD" },
  KR: { s: "#8D5A36", h: "#1A1513", st: "short", x: "beard", c: "#57534E", b: "#E9E2D6" },
  SV: { s: "#C48A5C", h: "#1F1A17", st: "side", x: "glass", c: "#6B7A8F", b: "#EEE7DC" },
  PD: { s: "#D2996A", h: "#241C18", st: "bob", x: "f bindi glass", c: "#A8836B", b: "#F4EBE1" },
  AM: { s: "#96603A", h: "#1A1513", st: "short", x: "stache", c: "#857F78", b: "#EDE5D9" },
  DS: { s: "#B87A4E", h: "#1F1A17", st: "long", x: "f bindi glass", c: "#4B5563", b: "#F1E9DF" },
  NJ: { s: "#D0A075", h: "#2B221D", st: "side", x: "", c: "#7A6F66", b: "#F0E8DD" },
  SI: { s: "#AE7248", h: "#1F1A17", st: "short", x: "stache glass", c: "#5C6B7A", b: "#EAE3D8" },
  LP: { s: "#A56B43", h: "#1A1513", st: "bun", x: "f bindi ring", c: "#9B7B66", b: "#F3EADF" },
  IS: { s: "#C79468", h: "#1F1A17", st: "short", x: "beard", c: "#667085", b: "#EEE6DB" },
  KI: { s: "#CF9764", h: "#2B2019", st: "wavy", x: "f glass ring", c: "#8E6F5C", b: "#F4EBE0" },
  AR: { s: "#C28558", h: "#1F1A17", st: "bob", x: "f bindi", c: "#6B7280", b: "#F2E9DE" },
  SP: { s: "#9A6339", h: "#4A4440", st: "side", x: "stache", c: "#4B5563", b: "#ECE4D8" },
  HS: { s: "#BF8052", h: "#1F1A17", st: "bun", x: "f bindi glass", c: "#A1887F", b: "#F3EADF" },
  VR: { s: "#B27545", h: "#1F1A17", st: "short", x: "beard-lite", c: "#78716C", b: "#EFE7DC" },
};
const FaceSvg = ({ f }) => {
  const x = f.x.split(" "), has = (k) => x.includes(k), fem = has("f"), H = f.h;
  const back = f.st === "long" ? "M19 29 C16 11 27 8 32 8 C38 8 48 11 45 29 L46.5 47 L17.5 47Z" : f.st === "wavy" ? "M19 29 C16 11 27 8 32 8 C38 8 48 11 45 29 C47 36 46 41 44 43 L20 43 C18 41 17 36 19 29Z" : f.st === "bob" ? "M19.5 29 C17 12 27 9 32 9 C38 9 47 12 44.5 29 L45 38 C43 41 21 41 19 38Z" : "";
  const front = { short: "M20.6 27 C19 15 26 11.5 32 11.5 C38 11.5 45 15 43.4 27 C41.5 21.5 38 19.5 32 19.5 C26 19.5 22.5 21.5 20.6 27Z", side: "M20.6 28 C18 14 28 10 33.5 11 C41 11.5 46 17 43.4 28 C42 22.5 39 18 34 17.2 C28 18 23 21 20.6 28Z", long: "M20.8 28 C20 17 26 13.5 32 13.5 C38 13.5 44 17 43.2 28 C40.5 21.5 36.5 19 32 19 C27.5 19 23.5 21.5 20.8 28Z", wavy: "M20.8 28 C20 17 26 13 32 13 C38 13 44 17 43.2 28 C40.5 21 36.5 18.5 32 18.5 C27.5 18.5 23.5 21 20.8 28Z", bob: "M20.5 28 C19.5 16 26 12.5 32 12.5 C38 12.5 44.5 16 43.5 28 C40.5 21 36.5 18.5 32 18.5 C27.5 18.5 23.5 21 20.5 28Z", bun: "M20.8 27.5 C19.6 16 26 12.5 32 12.5 C38 12.5 44.4 16 43.2 27.5 C40.5 21.5 36.5 19 32 19 C27.5 19 23.5 21.5 20.8 27.5Z" }[f.st];
  return <svg viewBox="0 0 64 64" width="100%" height="100%" style={{ display: "block" }} aria-hidden="true">
    <rect width="64" height="64" fill={f.b} />
    {back && <path d={back} fill={H} />}
    {f.st === "bun" && <circle cx="32" cy="8.5" r="5.2" fill={H} />}
    <path d="M5 64 C6 51 18 46.5 32 46.5 C46 46.5 58 51 59 64Z" fill={f.c} />
    <path d="M25.5 46.7 L32 55 L38.5 46.7 C36 48 28 48 25.5 46.7Z" fill={f.s} />
    <rect x="27" y="37" width="10" height="11" rx="3" fill={f.s} /><rect x="27" y="37" width="10" height="11" rx="3" fill="#000" opacity=".12" />
    {!(f.st === "long" || f.st === "wavy") && <><circle cx="20.8" cy="29.5" r="2.3" fill={f.s} /><circle cx="43.2" cy="29.5" r="2.3" fill={f.s} /></>}
    {has("ring") && <><circle cx="20.6" cy="33.6" r="1.1" fill="#D9A441" /><circle cx="43.4" cy="33.6" r="1.1" fill="#D9A441" /></>}
    <ellipse cx="32" cy="28" rx="11.2" ry="13.2" fill={f.s} />
    <circle cx="25" cy="32.5" r="3" fill="#C2410C" opacity=".1" /><circle cx="39" cy="32.5" r="3" fill="#C2410C" opacity=".1" />
    {front && <path d={front} fill={H} />}
    {(has("beard") || has("beard-lite")) && <path d="M20.8 30 C20.5 42 26 46.2 32 46.2 C38 46.2 43.5 42 43.2 30 C41.5 37 37.5 38.4 32 38.4 C26.5 38.4 22.5 37 20.8 30Z" fill={H} opacity={has("beard-lite") ? 0.4 : 0.95} />}
    {(has("stache") || has("beard")) && <path d="M26.6 34.2 Q32 31.6 37.4 34.2 Q32 35.6 26.6 34.2Z" fill={H} />}
    <path d="M23.8 24.2 Q27.2 22.6 30.2 24" stroke={H} strokeWidth="1.5" strokeLinecap="round" fill="none" /><path d="M33.8 24 Q36.8 22.6 40.2 24.2" stroke={H} strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <circle cx="27.4" cy="27.8" r="1.35" fill="#241812" /><circle cx="36.6" cy="27.8" r="1.35" fill="#241812" />
    <path d="M32 28.8 Q33.2 32 31.6 32.6" stroke="#000" strokeOpacity=".22" strokeWidth="1" strokeLinecap="round" fill="none" />
    {fem ? <path d="M28.6 36 Q32 38.6 35.4 36 Q32 37.2 28.6 36Z" fill="#B4534A" stroke="#B4534A" strokeWidth=".9" strokeLinejoin="round" /> : <path d="M28.8 36.4 Q32 38.4 35.2 36.4" stroke="#6B2F26" strokeWidth="1.2" strokeLinecap="round" fill="none" />}
    {has("bindi") && <circle cx="32" cy="22.4" r="1.15" fill="#C2410C" />}
    {has("glass") && <g stroke="#3A3430" strokeWidth=".85" fill="#fff" fillOpacity=".15"><rect x="23.2" y="25" width="8.2" height="5.6" rx="2.6" /><rect x="32.6" y="25" width="8.2" height="5.6" rx="2.6" /><path d="M31.4 27.4 H32.6" fill="none" /></g>}
  </svg>;
};
const Avatar = ({ ini, size = 30, dark }) => FACES[ini] ? <span role="img" aria-label={"Portrait " + ini} className="inline-block rounded-full overflow-hidden shrink-0 border-2 border-white bg-white" style={{ width: size, height: size }}><FaceSvg f={FACES[ini]} /></span> : <span className={cx("inline-grid place-items-center rounded-full font-semibold shrink-0 border-2 border-white", dark ? "bg-ink text-white" : "bg-white text-ink")} style={{ width: size, height: size, fontSize: Math.max(9.5, size * 0.4) }}>{ini}</span>;
function Tip({ label, children }) { return <span className="relative group inline-flex">{children}<span role="tooltip" className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 whitespace-nowrap rounded-lg bg-ink text-white text-[12px] font-medium px-2.5 py-1.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition z-50 shadow-lg">{label}</span></span>; }
function Toast({ t }) { return t ? <div className="fixed left-1/2 -translate-x-1/2 bottom-24 z-[80] pop" role="status"><div className="rounded-full bg-ink text-white text-[13px] font-medium px-5 py-3 shadow-2xl flex items-center gap-2.5"><Icon n="check" s={16} c="#F26522" />{t}</div></div> : null; }

IC.plus = IC.plus || "M12 5v14M5 12h14"; IC.clip = IC.clip || "M20 11l-8 8a5 5 0 01-7-7l8-8a3.5 3.5 0 015 5l-8 8a2 2 0 01-3-3l7-7";
const LAB = "block text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5";
const getSession = () => { try { return JSON.parse(localStorage.getItem("raba7.session")); } catch (e) { return null; } };
const signOut = () => { try { localStorage.removeItem("raba7.session"); } catch (e) {} location.reload(); };
function Login({ onPick }) {
  const first = useRef(null); useEffect(() => { first.current && first.current.focus(); }, []);
  const can = { admin: "Add ideas, run the executive review, approve, push to a project manager and send the kickoff." };
  return (<div className="min-h-screen grid place-items-center px-4 py-10" style={{ background: "#F7F6F2", backgroundImage: "radial-gradient(rgba(68,64,60,.10) 1px,transparent 1px)", backgroundSize: "22px 22px" }}>
    <main className="w-full max-w-[460px] rise">
      <div className="flex items-center justify-center gap-3 mb-6"><img src="assets/adtech-logo.svg" alt="ADTECH" style={{ height: 26 }} /><span className="raba-badge lg" aria-label="RABA 7"><b>RABA</b><i>7</i></span></div>
      <div className="rounded-2xl bg-white border border-line shadow-card p-6 sm:p-7">
        <h1 className="text-[22px] font-semibold leading-tight">Sign in</h1>
        <p className="text-[13px] text-slate2 mt-1">Continue to open the idea workspace.</p>
        <div className="mt-5 space-y-2.5">{PERSONAS.map((p, i) => <button key={p.id} ref={i === 0 ? first : null} onClick={() => onPick(p)} className="w-full flex items-center gap-3.5 rounded-xl border border-line bg-white p-4 text-left hov focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tangerine/50"><Avatar ini={p.ini} size={44} dark /><span className="flex-1 min-w-0"><span className="block text-[14px] font-semibold leading-tight">{p.name}</span><span className="block text-[12px] text-slate2">{p.role} · {p.city}</span><span className="block text-[11.5px] text-silver mt-1 leading-snug">{can[p.id]}</span></span><span className="text-slate2"><Icon n="arrow" s={16} /></span></button>)}</div>
        <p className="mt-4 text-[11.5px] text-silver leading-snug">Demo sign-in: no password is needed. In production, company single sign-on replaces this screen.</p>
      </div>
      <p className="text-center text-[11.5px] text-silver mt-4">InnovateX 2026 · Team 7</p>
    </main>
  </div>);
}
function Gate({ children }) {
  const [s, setS] = useState(getSession);
  const go = (p) => { const v = { id: p.id, at: Date.now() }; try { localStorage.setItem("raba7.session", JSON.stringify(v)); localStorage.setItem("raba7.role", p.id); } catch (e) {} setS(v); };
  if (s && PERSONAS.some((q) => q.id === s.id)) return children;
  return <Login onPick={go} />;
}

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
  const tone = { ok: "text-[#44403C]", bad: "text-[#C2410C]", warn: "text-[#C2410C]", info: "text-slate2" };
  return (<div className="space-y-3">
    <div className="grid sm:grid-cols-3 gap-2.5">{srv.map((x) => <div key={x.n} className={cx("rounded-xl border p-3.5 bg-white", x.by ? "border-tangerine/40" : "border-line")}>
      <div className="flex items-center gap-2"><Icon n="server" s={16} c={x.by ? "#F26522" : "#57534E"} /><span className="font-mono text-[12.5px] font-semibold flex-1">{x.n}</span><span className={cx("h-2.5 w-2.5 rounded-full", x.by ? "bg-tangerine" : "bg-[#44403C]")} /></div>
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
    <div className="overflow-x-auto rounded-xl border border-line bg-white"><table className="w-full text-[12.5px] min-w-[560px]"><thead><tr className="text-left text-silver text-[10.5px] uppercase tracking-[.08em]">{heads.map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i} className="border-t border-line">{(on ? fake(i) : r).map((v, j) => <td key={j} className={cx("px-3 py-2 font-mono whitespace-nowrap", on ? "text-[#44403C]" : "text-ink")}>{v}</td>)}</tr>)}</tbody></table></div>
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
    <div className="space-y-1.5" role="radiogroup" aria-label="Database change">{Q.map((x, k) => <button key={k} role="radio" aria-checked={i === k} onClick={() => { setI(k); setDone(false); }} className={cx("w-full text-left rounded-xl border px-3.5 py-2.5 font-mono text-[12px] transition", i === k ? "border-tangerine/45 bg-tangerine/[.06]" : "border-line bg-white hover:border-ink/30")}>{x.sql}</button>)}</div>
    <button onClick={() => setDone(true)} className="h-10 px-5 rounded-full bg-tangerine text-white text-[13px] font-semibold hover:bg-tangerine-hover">Scan this change</button>
    {done && <div className={cx("rounded-xl border p-3.5 pop", q.risk === "High" ? "border-line bg-stone" : "border-[#44403C]/35 bg-[#F1EFEA]")}><div className="text-[13px] font-semibold">Risk: {q.risk}</div><ul className="mt-1.5 space-y-1">{q.f.map((t, k) => <li key={k} className="text-[12.5px] leading-snug text-slate2">• {t}</li>)}</ul></div>}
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

const fmtW = (x) => String(+(Math.round(x * 4) / 4).toFixed(2));
const fmt1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ================= Shared visuals: gauge, sparkline, ring, risk grid, loop, pipeline, merge flow ================= */
Object.assign(IC, { db: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6", user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0", pencil: "M4 20h4L19 9l-4-4L4 16z", flagx: "M6 4v17M6 5h11l-2 4 2 4H6" });
const useMounted = () => { const [m, setM] = useState(false); useEffect(() => { const t = requestAnimationFrame(() => setM(true)); return () => cancelAnimationFrame(t); }, []); return m; };

function Gauge({ value, max, label, sub, size = 168, decimals = 0, onClick }) {
  const r = 62, c = Math.PI * r; const pct = clamp(value / max, 0, 1);
  const Tag = onClick ? "button" : "div";
  return (<Tag onClick={onClick} className={cx("text-left rounded-2xl bg-ink text-white p-5 w-full", onClick && "hov focus-visible:ring-2 focus-visible:ring-tangerine/60 outline-none")}>
    <div className="text-[10.5px] font-semibold uppercase tracking-[.1em] text-white/55">{label}</div>
    <div className="relative mx-auto mt-2" style={{ width: size, height: size * 0.62 }}>
      <svg viewBox="0 0 150 92" width="100%" height="100%" aria-hidden="true">
        {Array.from({ length: 21 }).map((_, i) => { const a = Math.PI + (i / 20) * Math.PI; const x1 = 75 + Math.cos(a) * 70, y1 = 80 + Math.sin(a) * 70, x2 = 75 + Math.cos(a) * (i % 5 === 0 ? 63 : 66), y2 = 80 + Math.sin(a) * (i % 5 === 0 ? 63 : 66); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,.28)" strokeWidth="1" />; })}
        <path d="M13 80a62 62 0 0 1 124 0" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="7" strokeLinecap="round" />
        <path d="M13 80a62 62 0 0 1 124 0" fill="none" stroke="#F26522" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} style={{ transition: "stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)" }} />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center"><span className="dot-font text-[34px] leading-none">{decimals ? fmt1(value) : Math.round(value)}</span><span className="text-[13px] text-white/55"> / {max}</span></div>
    </div>
    {sub && <div className="text-[11.5px] text-white/65 mt-2 text-center">{sub}</div>}
  </Tag>);
}
function Spark({ data, w = 72, h = 22 }) {
  const d = data.length > 1 ? data : [data[0], data[0]]; const mn = Math.min(...d), mx = Math.max(...d); const rg = mx - mn || 1;
  const pts = d.map((v, i) => [(i / (d.length - 1)) * (w - 6) + 3, h - 4 - ((v - mn) / rg) * (h - 8)]);
  const last = pts[pts.length - 1];
  return (<svg width={w} height={h} viewBox={"0 0 " + w + " " + h} aria-hidden="true" className="shrink-0"><polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#44403C" strokeOpacity=".35" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" /><circle cx={last[0]} cy={last[1]} r="3" fill="#F26522" /></svg>);
}
function Ring({ pct, size = 52, stroke = 4, children }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r; const m = useMounted();
  return (<span className="relative inline-grid place-items-center shrink-0" style={{ width: size, height: size }}><svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden="true"><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E4E2DD" strokeWidth={stroke} /><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F26522" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={m ? c * (1 - pct / 100) : c} style={{ transition: "stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)" }} /></svg>{children}</span>);
}
function RiskGrid({ items }) {
  const cell = (L, I) => 0.04 + 0.075 * (L * I) / 1;
  return (<div className="flex gap-3 items-stretch"><div className="flex flex-col justify-between text-[11px] uppercase tracking-[.08em] text-silver py-1 text-right"><span>High</span><span className="-rotate-90 origin-center whitespace-nowrap translate-y-0">Impact</span><span>Low</span></div>
    <div className="flex-1 min-w-0"><div className="relative aspect-[1.35/1] max-w-[300px] rounded-xl overflow-hidden border border-line">
      {[3, 2, 1].map((I) => [1, 2, 3].map((L) => <div key={I + "-" + L} className="absolute" style={{ left: (L - 1) * 33.333 + "%", top: (3 - I) * 33.333 + "%", width: "33.333%", height: "33.333%", background: "rgba(242,101,34," + cell(L, I) + ")", borderRight: L < 3 ? "1px solid #E4E2DD" : "0", borderBottom: I > 1 ? "1px solid #E4E2DD" : "0" }} />))}
      {items.map((it, i) => { const L = it.done ? 1 : it.L, I = it.done ? Math.max(1, it.I - 1) : it.I; return <span key={i} title={it.n} className={cx("absolute h-7 w-7 -ml-3.5 -mt-3.5 rounded-full grid place-items-center text-[11px] font-bold border-2 transition-all duration-[900ms]", it.done ? "bg-white text-ink border-ink" : "bg-tangerine text-white border-white")} style={{ left: (L - 1) * 33.333 + 16.666 + (i ? 7 : -7) + "%", top: (3 - I) * 33.333 + 16.666 + "%", transitionTimingFunction: "cubic-bezier(.2,.8,.2,1)" }}>{i + 1}</span>; })}
    </div><div className="flex justify-between text-[11px] uppercase tracking-[.08em] text-silver mt-1 max-w-[300px]"><span>Unlikely</span><span>Likelihood</span><span>Likely</span></div></div></div>);
}
function LoopDiagram({ idea, target }) {
  return (<svg viewBox="0 0 640 150" width="100%" className="max-h-[170px]" role="img" aria-label="Database loop: reuse flows in, impact flows out to the project manager, learnings return to the database">
    <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#44403C" /></marker><marker id="ao" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#F26522" /></marker></defs>
    <g><rect x="12" y="38" width="150" height="62" rx="14" fill="#fff" stroke="#E4E2DD" /><g transform="translate(28 55)"><path d="M2 5c0-2 4-3.5 9-3.5S20 3 20 5s-4 3.5-9 3.5S2 7 2 5zM2 5v8c0 2 4 3.5 9 3.5s9-1.5 9-3.5V5" fill="none" stroke="#44403C" strokeWidth="1.6" /></g><text x="60" y="66" fontSize="12.5" fontWeight="700" fill="#44403C">AdTech Database</text><text x="60" y="82" fontSize="11.5" fill="#57534E">code · tickets · meetings</text></g>
    <g><circle cx="320" cy="69" r="44" fill="#F26522" /><circle cx="320" cy="69" r="52" fill="none" stroke="#F26522" strokeOpacity=".3" strokeDasharray="3 5" className="spin" style={{ transformOrigin: "320px 69px" }} /><text x="320" y="65" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#fff">THIS IDEA</text><text x="320" y="82" textAnchor="middle" fontSize="11.5" fill="#fff" fillOpacity=".85">{idea}</text></g>
    <g><rect x="478" y="38" width="150" height="62" rx="14" fill="#44403C" /><g transform="translate(494 54)"><circle cx="10" cy="6" r="4.5" fill="none" stroke="#fff" strokeWidth="1.6" /><path d="M2 20a8 8 0 0116 0" fill="none" stroke="#fff" strokeWidth="1.6" /></g><text x="526" y="66" fontSize="12.5" fontWeight="700" fill="#fff">Project Manager</text><text x="526" y="82" fontSize="11.5" fill="#fff" fillOpacity=".7">{target}</text></g>
    <path d="M164 69 H262" stroke="#44403C" strokeWidth="1.6" className="flow" markerEnd="url(#ah)" fill="none" /><text x="213" y="58" textAnchor="middle" fontSize="11" fill="#57534E">REUSE IN</text>
    <path d="M378 69 H474" stroke="#F26522" strokeWidth="1.8" className="flow" markerEnd="url(#ao)" fill="none" /><text x="426" y="58" textAnchor="middle" fontSize="11" fill="#C2410C">IMPACT OUT</text>
    <path d="M553 104 C553 146 87 146 87 106" stroke="#44403C" strokeOpacity=".4" strokeWidth="1.4" className="flow slow" markerEnd="url(#ah)" fill="none" /><text x="320" y="142" textAnchor="middle" fontSize="11" fill="#57534E">LEARNINGS RETURN TO THE DATABASE</text>
  </svg>);
}
const PHT = [["Lock rules and policy mapping", "Map each policy gate to a booking rule and get Admin sign-off."], ["Reuse and refactor", "Pull the existing module from the AdTech database and adapt it."], ["QA and override testing", "Test booking, deploy guard and the break-glass override end to end."], ["Release", "Roll out to the first squads and start tracking realised impact."]];
const PHC = ["#B8B2AA", "#9C958C", "#7D776F", "#F26522"];
function Gantt({ rows, total, scratch, wk = 0, owners = [], saved, reuse = [] }) {
  const m = useMounted(); const [sel, setSel] = useState(0); const pct = (x) => (x / scratch) * 100;
  const ticks = Array.from({ length: Math.floor(scratch) + 1 }, (_, i) => i); const done = Math.min(wk, total);
  const cur = rows.findIndex((r) => done < r.end); const active = wk > 0 ? (cur < 0 ? rows.length - 1 : cur) : -1;
  return (<div>
    <div className="grid grid-cols-3 gap-3 mb-5"><div className="rounded-xl bg-stone px-4 py-3"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">With AdTech database</div><div className="text-[22px] font-semibold leading-tight mt-0.5">{fmtW(total)} weeks</div></div><div className="rounded-xl bg-stone px-4 py-3"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">From scratch</div><div className="text-[22px] font-semibold leading-tight mt-0.5 text-silver line-through decoration-1">{fmtW(scratch)} weeks</div></div><div className="rounded-xl bg-stone border border-line px-4 py-3"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-[#C2410C]">Time saved</div><div className="text-[22px] font-semibold leading-tight mt-0.5 text-[#C2410C]">{fmtW(scratch - total)} weeks · {saved}%</div></div></div>
    <div className="overflow-x-auto"><div className="min-w-[680px]">
      <div className="grid grid-cols-[190px_1fr] gap-x-4"><span />
        <div className="relative h-6 border-b border-line">{ticks.map((t) => <span key={t} className="absolute bottom-0 -translate-x-1/2 text-[10.5px] text-silver pb-1" style={{ left: pct(t) + "%" }}>{t === 0 ? "Start" : "Wk " + t}</span>)}</div></div>
      <div className="relative">
        <div className="absolute inset-y-0 left-[206px] right-0 pointer-events-none">{ticks.map((t) => <span key={t} className="absolute inset-y-0 border-l border-line/80" style={{ left: pct(t) + "%" }} />)}
          <span className="absolute inset-y-0 border-l-2 border-dashed border-tangerine/60 z-10" style={{ left: pct(total) + "%" }}><span className="absolute bottom-1 left-1.5 text-[10.5px] font-semibold text-[#C2410C] whitespace-nowrap">Go-live · Wk {fmtW(total)}</span></span>
          {wk > 0 && <span className="absolute inset-y-0 border-l-2 border-tangerine/45 z-20 transition-all duration-700" style={{ left: pct(done) + "%" }}><span className="absolute top-1 left-1/2 -translate-x-1/2 bg-tangerine text-white text-[11px] font-semibold rounded-full px-2 py-0.5 whitespace-nowrap">Today · Wk {fmtW(done)}</span></span>}</div>
        <div className="relative divide-y divide-line/70">
          {rows.map((r, i) => { const f = clamp((done - r.s) / (r.end - r.s), 0, 1); const on = sel === i; const c = PHC[i % 4]; return (
            <button key={i} onClick={() => setSel(i)} aria-pressed={on} className={cx("w-full grid grid-cols-[190px_1fr] gap-x-4 items-center py-3 text-left transition-colors focus-visible:outline-none focus-visible:bg-stone", on ? "bg-stone/70" : "hover:bg-stone/40")}>
              <div className="flex items-center gap-2.5 min-w-0 pl-1"><span className="h-7 w-7 rounded-full grid place-items-center text-[12px] font-semibold shrink-0 text-white" style={{ background: c }}>{i === active || f >= 1 ? (f >= 1 ? <Icon n="check" s={13} c="#fff" /> : i + 1) : i + 1}</span><div className="min-w-0"><div className="text-[13px] font-semibold leading-tight truncate">{r.name}</div><div className="text-[11px] text-silver">{r.label}</div></div></div>
              <div className="relative h-10"><div className="absolute inset-y-1 rounded-xl overflow-hidden transition-all duration-[900ms]" style={{ left: pct(r.s) + "%", width: m ? pct(r.end - r.s) + "%" : "0%", transitionDelay: i * 140 + "ms", background: c + "40", boxShadow: "inset 0 0 0 1px " + c }}>
                <div className="absolute inset-y-0 left-0 transition-all duration-700" style={{ width: f * 100 + "%", background: c }} />
                <span className="absolute inset-0 flex items-center px-3 text-[11.5px] font-semibold whitespace-nowrap" style={{ color: f > 0.5 ? "#fff" : "#44403C" }}>{fmtW(r.end - r.s)} wk{r.end - r.s > 1.01 ? "s" : ""}</span></div>
                {owners[i] && owners[i].length > 0 && <span className="absolute top-1/2 -translate-y-1/2 flex -space-x-1.5 transition-all duration-[900ms]" style={{ left: m ? "calc(" + pct(r.end) + "% + 8px)" : "0%", transitionDelay: i * 140 + "ms" }}>{owners[i].map((o) => <Avatar key={o} ini={o} size={24} dark />)}</span>}</div>
            </button>); })}
          <div className="grid grid-cols-[190px_1fr] gap-x-4 items-center py-3"><div className="pl-1 text-[12.5px] text-slate2">Without AdTech database</div><div className="relative h-8"><div className="absolute inset-y-1.5 left-0 rounded-lg border border-dashed border-silver transition-all duration-[1100ms]" style={{ width: m ? "100%" : "0%", backgroundImage: "repeating-linear-gradient(135deg,transparent 0 6px,rgba(133,127,120,.18) 6px 7px)" }}><span className="absolute inset-0 grid place-items-center text-[11px] text-slate2">{fmtW(scratch)} weeks building everything again</span></div></div></div>
        </div></div></div></div>
    {rows[sel] && <div className="mt-4 rounded-xl border border-line bg-white p-5 grid sm:grid-cols-3 gap-4 pop" key={sel}>
      <div className="sm:col-span-2"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Phase {sel + 1} · {rows[sel].label}</div><div className="text-[15px] font-semibold mt-0.5">{PHT[sel][0]}</div><p className="text-[12.5px] text-slate2 leading-snug mt-1">{PHT[sel][1]}</p></div>
      <div className="space-y-2"><div><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Reuses</div><div className="text-[12.5px] font-medium">{reuse[sel % Math.max(1, reuse.length)] || "AdTech design system"}</div></div><div><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Owners</div><div className="flex -space-x-1.5 mt-1">{(owners[sel] || []).length ? owners[sel].map((o) => <Avatar key={o} ini={o} size={26} dark />) : <span className="text-[12px] text-silver">Not assigned</span>}</div></div></div>
    </div>}
  </div>);
}
function MergeFlow({ members, score, name }) {
  const n = members.length; const H = 20 + n * 40; const cy = H / 2;
  return (<svg viewBox={"0 0 500 " + H} width="100%" className="max-w-[500px]" role="img" aria-label={"Merge flow: " + n + " ideas combine into one fused idea scoring " + score}>
    <defs><marker id="mf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#F26522" /></marker></defs>
    {members.map((m, i) => { const y = 10 + i * 40 + 17; return (<g key={m.id}><path d={"M226 " + y + " C300 " + y + " 316 " + cy + " 378 " + cy} fill="none" stroke="#F26522" strokeWidth="1.5" className="flow" markerEnd="url(#mf)" />
      <rect x="2" y={y - 16} width="224" height="32" rx="9" fill="#fff" stroke="#E4E2DD" /><rect x="8" y={y - 10} width="68" height="20" rx="10" fill="#44403C" /><text x="42" y={y + 4} textAnchor="middle" fontSize="10.5" fill="#fff">{m.id.replace("IDEA-", "")}</text><text x="86" y={y + 4} fontSize="11.5" fill="#44403C">{m.who}</text><text x="214" y={y + 5} textAnchor="end" fontSize="14" fontWeight="600" fill="#57534E">{m.score}</text></g>); })}
    <circle cx="430" cy={cy} r="42" fill="#F26522" /><text x="430" y={cy - 6} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#fff" fillOpacity=".9" letterSpacing=".8">FUSED SCORE</text><text x="430" y={cy + 20} textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff">{score}</text>
  </svg>);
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
const RX = { "Karthik Reddy": [["Docker", "CI/CD", "Terraform"], 55], "Meera Krishnan": [["React", "Node", "Slack API"], 40], "Rohan Kulkarni": [["Playwright", "Pipelines", "Test design"], 65], "Kavya Iyer": [["Figma", "Design systems", "Prototyping"], 40], "Siddharth Verma": [["PostgreSQL", "Migrations", "Query tuning"], 50], "Divya Sundaram": [["Data masking", "Privacy law", "Python"], 35], "Priya Deshmukh": [["ERP sync", "Billing", "SQL"], 50] };
Object.entries(RX).forEach(([k, [s, l]]) => { ROST[k].skills = s; ROST[k].load = l; });
const PMS = [["Anjali Rao", "Project Manager", "ERPLens Core", "AR"], ["Suresh Pillai", "Program Lead", "ERPLens Core", "SP"], ["Harini Subramanian", "Project Manager", "Project Meridian", "HS"], ["Vivek Raman", "Delivery Lead", "Project Harbor", "VR"]];
const IMPX = { "IDEA-FUSION-01": [{ ls: 3, lf: 0.4, g: [1], r: [0] }, { ls: 2, lf: 0.3, g: [0], r: [1] }, { ls: 2, lf: 0.3, g: [], r: [] }], "IDEA-007": [{ ls: 3, lf: 0.4, g: [0], r: [] }, { ls: 2, lf: 0.3, g: [1], r: [1] }, { ls: 2, lf: 0.3, g: [], r: [0] }], "IDEA-004": [{ ls: 3, lf: 0.4, g: [0], r: [] }, { ls: 3, lf: 0.3, g: [1], r: [1] }, { ls: 2, lf: 0.3, g: [], r: [0] }] };
const RISKLI = { F: [[3, 2], [2, 3]], 7: [[2, 3], [2, 2]], 4: [[3, 2], [2, 3]] };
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
Object.assign(EX["IDEA-FUSION-01"], { pulse: [["Article", "Why shared test environments quietly slow every release", "Engineering blog · 6 min read", "Backs the case for booking and locking test servers."], ["Article", "Calendar-based environment booking: patterns that scale", "DevOps weekly · 5 min read", "Shows how other teams avoid double-booking."], ["Video", "Environment locking in CI/CD pipelines, explained", "Conference talk · 14 min", "Walks through the guard-and-teardown pattern."]], pain: ["Solves the deployment freeze complaint raised in “Oct 14 DevOps & Vendor Sync” (CloudOps Vendor SLA issue).", "88% fit for the ERPLens Core workflow."] });
Object.assign(EX["IDEA-007"], { pulse: [["Article", "Test data privacy: masking versus synthetic data", "Data engineering blog · 7 min read", "Compares the two ways to keep QA data safe."], ["Article", "What India's data protection rules mean for QA copies", "Compliance digest · 5 min read", "Explains why non-production copies are in scope."], ["Video", "Building a PII masking pipeline step by step", "Conference talk · 18 min", "A walk-through close to adtech-pii-masker."]], pain: ["Solves the audit follow-up raised in “Oct 9 Privacy & Compliance Review” (SEC-AUDIT-109).", "81% fit for the ERPLens Core workflow."] });
Object.assign(EX["IDEA-004"], { pulse: [["Article", "How risky schema changes cause production lockups", "Database reliability blog · 8 min read", "Matches the failure behind JIRA-DB-412."], ["Article", "Online migrations without downtime", "Engineering blog · 6 min read", "Gives the safe patterns the linter should suggest."], ["Video", "Reviewing database migrations at scale", "Conference talk · 12 min", "Shows review gates used by larger teams."]], pain: ["Solves the billing-stall retro point raised in “Oct 21 Release Retro” (JIRA-DB-412 hotfix).", "79% fit for the ERPLens Core workflow."] });
Object.keys(EX).forEach((k) => { const [pr, so] = PSOL(k); EX[k].prob = pr; EX[k].sol = so; });
const IDS = Object.keys(EX);
const DEM = { "IDEA-FUSION-01": 3, "IDEA-007": 1, "IDEA-004": 1 }; IDS.forEach((k) => { EX[k].demand = DEM[k]; });
const COMPX = {
  "IDEA-FUSION-01": { lvl: 1, cover: "Partly covered", move: "Extend", rows: [["Azure Deployment Environments", "Creates test and staging environments from project templates, with governance and cost controls.", "No booking calendar for the staging servers you already have, and no test-aware lock."], ["Workflows in Teams (Power Automate)", "Posts and routes Teams messages.", "No booking rules or deploy guard behind the message."]], ours: "A booking calendar, a test-aware lock and a night switch-off tied to regression runs.", edge: ["Goes past Deployment Environments: a stuck lock frees itself.", "Microsoft tools do not offer a logged emergency override for a test lock.", "Goes past Power Automate: two-way sync, not just posting messages.", "Extends Microsoft instead of rebuilding it; booking and lock stay ours."], extra: ["Use Deployment Environments templates for new servers", "New environments come from approved Microsoft templates (if ADTECH runs on Azure). Booking and the lock stay ADTECH's own."] },
  "IDEA-007": { lvl: 2, cover: "Mostly covered", move: "Reuse and extend", rows: [["Static data masking for Azure SQL (preview)", "Makes a masked copy of a database for non-production use.", "Covers Azure SQL only, with no refresh schedule and no proof log."], ["Dynamic data masking", "Hides values from users without rights.", "Stored data stays unmasked, so it does not protect lower-environment copies."], ["Microsoft Purview", "Finds and labels sensitive data.", "Labels data but does not fix the test copy."]], ours: "One flow across ADTECH's own databases: find private fields, refresh the test copy, block unclassified columns, log proof.", edge: ["Adds the deletion schedule Microsoft masking does not provide.", "Adds a named-reader rule and read log on the mapping table.", "Catches new columns that Purview has not labelled yet.", "Reuses Purview labels, so only unlabelled columns need scanning."], extra: ["Reuse Purview labels to find private columns", "Read existing sensitivity labels first, then scan only what is unlabelled."] },
  "IDEA-004": { lvl: 1, cover: "Partly covered", move: "Extend", rows: [["Copilot in the SQL extension for VS Code (preview)", "Assesses SQL Server for Azure targets and flags unsupported features.", "Checks general compatibility, not ADTECH's own past incidents."], ["Azure Database Migration Service", "Runs the migration itself.", "Moves data but does not review the script first."], ["GitHub Copilot app modernization", "Helps convert SQL and client code in some paths.", "Does not know which of your changes caused earlier hotfixes."]], ours: "Reviewing ADTECH's own scripts against its past hotfixes and incidents.", edge: ["A named reviewer step that Microsoft tools leave to the team.", "A logged approval path for overrides, which general tools do not keep.", "Rules that adapt to ADTECH's own table sizes.", "The part Microsoft tools do not have: ADTECH's incident history."], extra: ["Feed past hotfixes and incidents into the review", "The reviewer compares each script with ADTECH's earlier failed changes and warns on repeats."] }
};
Object.entries(COMPX).forEach(([k, c]) => { EX[k].comp = c; EX[k].edge = c.edge; EX[k].imp.push(c.extra); IMPX[k].push({ ls: 1, lf: 0.1, g: [], r: [] }); });

const SKEY = "raba7.exec", RKEY = "raba7.role";
const readS = () => { try { return JSON.parse(localStorage.getItem(SKEY)) || {}; } catch (e) { return {}; } };
const sumW = (W, v) => W.reduce((a, [, w], i) => a + w * v[i], 0);

function K2({ icon, label, value, sub, tone, onClick, flash, hint, spark }) {
  return (<button onClick={onClick} title={hint} className={cx("text-left rounded-xl bg-white border border-line shadow-card hov px-3.5 py-3 min-w-[184px] flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tangerine/50", flash && "kpi-flash")}>
    <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[.08em] text-slate2"><Icon n={icon} s={13} />{label}</div>
    <div className="mt-1.5"><div className="dot-font text-[26px] sm:text-[28px] leading-none whitespace-nowrap">{value}</div></div>
    <div className={cx("text-[11.5px] mt-1 leading-snug", tone === "amber" ? "text-[#C2410C]" : tone === "green" ? "text-ink font-medium" : "text-slate2")}>{sub}</div></button>);
}
const Sec = ({ n, title, sub, children, id, d = 0 }) => <section id={id} className="rounded-2xl glass p-5 sm:p-6 md:scroll-mt-[260px] rise" style={{ animationDelay: d + "ms" }} aria-label={title}><div className="flex items-start gap-3 mb-5">{n ? <span className="h-8 w-8 rounded-full bg-ink text-white text-[13px] font-semibold grid place-items-center shrink-0">{n}</span> : <span className="h-8 w-8 rounded-full bg-tangerine grid place-items-center shrink-0"><span className="h-2 w-2 rounded-full bg-white" /></span>}<div><h2 className="text-[17px] sm:text-[19px] font-semibold leading-tight">{title}</h2>{sub && <p className="text-[12.5px] text-slate2 mt-0.5">{sub}</p>}</div></div>{children}</section>;
const Hitl = () => <Pill tone="amber"><Icon n="flag" s={11} />Needs Attention • Human-in-the-Loop</Pill>;
const DISC = "Generated by RABA 7 AI — scores, external matches, and suggestions may contain inaccuracies and require human verification.";
const STEPS = ["Overview", "Scoring & Future-Proof", "Database Loop", "Pod & Kickoff"];
const Cap = ({ children }) => <div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver mb-2">{children}</div>;

function ScoreSheet({ e, kind, applied, vv, extra, gapsOpen, onClose }) {
  const idea = kind === "idea"; const v = vv; const W = idea ? WTS : FWTS;
  const tot = sumW(W, v) + extra; const shown = idea ? Math.round(tot) : fmt1(tot); const unit = idea ? "100" : "10"; const gaps = gapsOpen;
  const f = (x) => (idea ? x : fmt1(x)); const pts = (i) => fmt1(W[i][1] * v[i]);
  const gapIds = e.gaps.map((g) => g[0]).join(" and ");
  const steps = idea ? [
    ["Policy Check", "Locked ADTECH policy pass/gap", [e.aligned.length + " policies aligned (" + e.aligned.map((a) => a[0]).join(", ") + ").", gaps ? gaps + " gaps open: " + gapIds + "." : "Gaps closed through improvisations: " + gapIds + ".", e.why[0][applied ? 1 : 0]], "30% · " + v[0] + " → " + pts(0) + " pts"],
    ["Problem Overlap & Demand", "Fused demand across teams", [e.why[1][applied ? 1 : 0], e.lineage + ". " + e.by], "30% · " + v[1] + " → " + pts(1) + " pts"],
    ["Technical Feasibility & Effort", "Code reuse versus scratch build", [e.why[2][applied ? 1 : 0], "Reuse: " + e.db.code.join(", ") + " saves " + fmtW(e.scratch - e.base) + " of " + e.scratch + " weeks."], "25% · " + v[2] + " → " + pts(2) + " pts"],
    ["3-Year Longevity & AI Readiness", "Future-proofing check", [e.why[3][applied ? 1 : 0]], "15% · " + v[3] + " → " + pts(3) + " pts"],
    ["Final Weighted Formula", "Exact math", ["30% × " + v[0] + " + 30% × " + v[1] + " + 25% × " + v[2] + " + 15% × " + v[3] + (extra ? " + " + extra + " human-added" : "") + " = " + fmt1(tot) + " → " + shown + " / 100."], null],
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
      <p className="mt-4 rounded-xl bg-stone border border-line px-3.5 py-2.5 text-[12px] leading-snug text-slate2">{DISC}</p>
    </div></div>);
}

function ExecApp() {
  const init = readS();
  const startId = (location.hash || "").replace("#", "");
  const [role, setRole] = useState(localStorage.getItem(RKEY) || "admin"); const [roleOpen, setRoleOpen] = useState(false);
  const [id, setId] = useState(EX[startId] ? startId : EX[init.id] ? init.id : "IDEA-FUSION-01"); const [swOpen, setSwOpen] = useState(false);
  const [per, setPer] = useState(init.per || {});
  const [step, setStep] = useState(1); const [confirmPush, setConfirmPush] = useState(false); const [sheet, setSheet] = useState(null); const [proto, setProto] = useState(false); const [toast, setToast] = useState(null);
  const [route, setRoute] = useState("public"); const [pmSel, setPmSel] = useState(0); const [editK, setEditK] = useState(null); const [draft, setDraft] = useState({ t: "", d: "" }); const [addImp, setAddImp] = useState(false); const [newImp, setNewImp] = useState({ t: "", d: "" }); const [hist, setHist] = useState({});
  const [ref, setRef] = useState(null); const [addOpen, setAddOpen] = useState(false); const [editP, setEditP] = useState(false); const [sentCard, setSentCard] = useState(false);
  const e = EX[id]; const me = PERSONAS[0]; const isAdmin = true;
  const st = { applied: false, pod: e.pod, status: "Under Review", comment: "", wk: 0, prompt: null, sent: false, pushed: false, ...(per[id] || {}) };
  const upd = (o) => setPer((p) => ({ ...p, [id]: { ...st, ...o } }));
  useEffect(() => { try { localStorage.setItem(SKEY, JSON.stringify({ id, per })); } catch (x) {} }, [id, per]);
  useEffect(() => { try { localStorage.setItem(RKEY, role); } catch (x) {} }, [role]);
  useEffect(() => { history.replaceState(null, "", "#" + id); setRef(null); setSheet(null); setSentCard(false); setEditP(false); setStep(1); setConfirmPush(false); setEditK(null); setAddImp(false); }, [id]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [step]);
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(null), 2800); };

  const { applied, pod, status } = st;
  const imps = st.imps || e.imp.map(([tt, dd], i) => ({ k: "d" + i, t: tt, d: dd, on: true, custom: false, by: null }));
  const X = IMPX[id]; const dIdx = (m) => (m.custom ? -1 : +m.k.slice(1));
  const onD = applied ? imps.filter((m) => m.on && !m.custom) : []; const onC = applied ? imps.filter((m) => m.on && m.custom) : [];
  const TS = X.reduce((a, x) => a + x.ls, 0), TF = X.reduce((a, x) => a + x.lf, 0);
  const rS = onD.reduce((a, m) => a + X[dIdx(m)].ls, 0) / TS, rF = onD.reduce((a, m) => a + X[dIdx(m)].lf, 0) / TF;
  const vNow = e.v0.map((x, i) => Math.round(x + (e.v1[i] - x) * rS)), fNow = e.f0.map((x, i) => Math.round((x + (e.f1[i] - x) * rF) * 10) / 10);
  const extraS = onC.length, extraF = onC.length * 0.1;
  const score = Math.min(100, Math.round(sumW(WTS, vNow) + extraS)); const base0 = Math.round(sumW(WTS, e.v0)); const fut = Math.min(10, Math.round((sumW(FWTS, fNow) + extraF) * 10) / 10); const fut0 = Math.round(sumW(FWTS, e.f0) * 10) / 10;
  const cg = new Set(onD.flatMap((m) => X[dIdx(m)].g)), cr = new Set(onD.flatMap((m) => X[dIdx(m)].r));
  const openR = e.risks.length - cr.size; const gapsOpen = e.gaps.length - cg.size; const policyPct = ((e.aligned.length + cg.size) / (e.aligned.length + e.gaps.length)) * 100;
  const n = pod.length; const w = n < e.need ? e.base + 0.75 * (e.need - n) : Math.max(e.base - 0.25 * (n - e.need), e.base - 1); const faster = Math.max(0, Math.round(((e.scratch - w) / e.scratch) * 100));
  const scoreA = useCount(score), futA = useCount(Math.round(fut * 10)) / 10;
  const fl = [useChanged(score), useChanged(fut), useChanged(openR), useChanged(fmtW(w)), useChanged(n)];
  useEffect(() => { setHist((h) => { const c = h[id] || { s: [], f: [], r: [], w: [], p: [] }; const push = (a, v) => (a.length && a[a.length - 1] === v ? a : [...a, v].slice(-10)); return { ...h, [id]: { s: push(c.s, score), f: push(c.f, fut), r: push(c.r, openR), w: push(c.w, w), p: push(c.p, n) } }; }); }, [id, score, fut, openR, w, n]);
  const H = hist[id] || { s: [score], f: [fut], r: [openR], w: [w], p: [n] };
  const updF = (f) => setPer((p) => ({ ...p, [id]: f({ ...st, ...(p[id] || {}) }) }));
  const logIt = (msg) => [...(st.log || []), msg].slice(-6);
  const setImps = (arr, msg) => { upd({ imps: arr, log: logIt(msg) }); say(msg); };
  const toggleImp = (k) => { const m = imps.find((q) => q.k === k); setImps(imps.map((q) => (q.k === k ? { ...q, on: !q.on } : q)), me.name + (m.on ? " switched off: " : " switched on: ") + m.t); };
  const saveImp = (k) => { const tt = draft.t.trim(), dd = draft.d.trim(); if (!tt) { say("Give the improvisation a title."); return; } setImps(imps.map((q) => (q.k === k ? { ...q, t: tt, d: dd, by: me.name, edited: true } : q)), me.name + " edited: " + tt); setEditK(null); };
  const addImpl = () => { const tt = newImp.t.trim(); if (!tt) { say("Give the improvisation a title."); return; } setImps([...imps, { k: "c" + Date.now(), t: tt, d: newImp.d.trim() || "Added by " + me.name + ".", on: true, custom: true, by: me.name }], me.name + " added: " + tt); setNewImp({ t: "", d: "" }); setAddImp(false); };
  const rmImp = (k) => { const m = imps.find((q) => q.k === k); setImps(imps.filter((q) => q.k !== k), me.name + " removed: " + m.t); };
  const confN = pod.filter((nm) => (st.conf || {})[nm]).length;
  const confirmM = (nm) => { upd({ conf: { ...(st.conf || {}), [nm]: true } }); say(nm + " confirmed."); };
  const reqAll = () => { say("Confirmation requested from " + pod.length + " people."); pod.forEach((nm, i) => setTimeout(() => updF((s) => ({ ...s, conf: { ...(s.conf || {}), [nm]: true } })), 500 + i * 650)); };
  const doPush = () => { const q = PMS[pmSel]; upd({ pushed: { to: q[0], role: q[1], project: q[2], ini: q[3], seen: false, accepted: false } }); setConfirmPush(false); say("Sent to " + q[0] + " (" + q[2] + ")."); setTimeout(() => updF((s) => (s.pushed ? { ...s, pushed: { ...s.pushed, seen: true } } : s)), 1800); };
  const pmReply = () => { updF((s) => (s.pushed ? { ...s, pushed: { ...s.pushed, accepted: true } } : s)); say("Project manager accepted the idea."); };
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
  const stTone = { Approved: "bg-[#44403C] text-white border-[#44403C]", "Needs Revision": "bg-[#F26522] text-white border-[#F26522]", Parked: "bg-slate2 text-white border-slate2" };
  const owners = [[0], [1, 2], [2, 3], [0]].map((a) => a.filter((i) => pod[i]).map((i) => ROST[pod[i]].ini));
  const avail = Object.keys(ROST).filter((x) => !pod.includes(x)).sort((a, b) => ROST[b].m[MK(id)] - ROST[a].m[MK(id)]);
  const decided = status !== "Under Review";

  const roleBtn = (<div className="relative"><button onClick={() => setRoleOpen(!roleOpen)} aria-haspopup="listbox" aria-expanded={roleOpen} className="h-10 pl-1.5 pr-3 rounded-full bg-white border border-white/90 hover:bg-white flex items-center gap-2"><Avatar ini={me.ini} size={30} dark /><span className="text-left leading-tight hidden md:block"><span className="block text-[12.5px] font-semibold whitespace-nowrap">{me.role}: {me.name}</span><span className="block text-[10.5px] text-slate2">{me.city}</span></span><span className="md:hidden text-[12.5px] font-semibold">{me.role}</span><Icon n="down" s={14} c="#8E8E8A" /></button>
    {roleOpen && <><div className="fixed inset-0 z-40" onClick={() => setRoleOpen(false)} /><div className="absolute right-0 top-12 w-[300px] rounded-2xl glass-strong p-1.5 pop z-50 shadow-2xl" role="listbox">{PERSONAS.map((p) => <button key={p.id} role="option" aria-selected={p.id === role} onClick={() => { setRole(p.id); setRoleOpen(false); say("Switched to " + p.name + " (" + p.role + ")."); }} className={cx("w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-stone", p.id === role && "bg-stone")}><Avatar ini={p.ini} size={32} dark /><span className="leading-tight flex-1"><span className="block text-[13px] font-semibold">{p.role}: {p.name}</span><span className="block text-[11px] text-slate2">{p.city}</span></span>{p.id === role && <Icon n="check" s={16} c="#F26522" />}</button>)}<div className="my-1 h-px bg-line" /><button onClick={signOut} className="w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-stone text-[13px] font-semibold text-slate2">Sign out</button></div></>}</div>);

  return (
    <div className="min-h-screen">
      <header className="relative z-40 bg-[#F7F6F2]/90 backdrop-blur-md">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="h-16 flex items-center gap-2 sm:gap-3">
            <a href="index.html" className="h-9 px-2.5 sm:px-3 rounded-full hover:bg-ink/[.07] inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-slate2 hover:text-ink shrink-0" aria-label="Back to Page 1 (Idea Funnel)"><span className="rotate-180 inline-block"><Icon n="arrow" s={15} /></span><span className="hidden lg:inline">Back to Page 1 (Idea Funnel)</span><span className="lg:hidden hidden sm:inline">Page 1</span></a>
            <img src="assets/adtech-logo.svg" alt="ADTECH" className="shrink-0 hidden min-[460px]:block" style={{ height: 22 }} />
            <span className="raba-badge" aria-label="RABA 7"><b>RABA</b><i>7</i></span>
            <div className="relative min-w-0">
              <button onClick={() => setSwOpen(!swOpen)} aria-haspopup="listbox" aria-expanded={swOpen} className="h-10 px-3 rounded-full bg-white border border-white/90 hover:bg-white flex items-center gap-2 min-w-0 max-w-[40vw] sm:max-w-[360px]"><span className="font-mono text-[11px] font-medium bg-ink text-white rounded-full px-2 h-[22px] inline-flex items-center shrink-0">{id}</span><span className="truncate text-[13px] font-semibold hidden sm:block">{e.short}</span><Icon n="down" s={14} c="#8E8E8A" /></button>
              {swOpen && <><div className="fixed inset-0 z-40" onClick={() => setSwOpen(false)} /><div className="absolute left-0 top-12 w-[min(92vw,430px)] rounded-2xl glass-strong p-1.5 pop z-50 shadow-2xl" role="listbox" aria-label="Choose idea">{IDS.map((k) => <button key={k} role="option" aria-selected={k === id} onClick={() => { setId(k); setSwOpen(false); }} className={cx("w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-stone", k === id && "bg-stone")}><span className="font-mono text-[11px] bg-ink text-white rounded-full px-2 h-[22px] inline-flex items-center shrink-0">{k}</span><span className="flex-1 min-w-0 text-[13px] font-semibold leading-snug">{EX[k].short}</span>{k === id && <Icon n="check" s={16} c="#F26522" />}</button>)}</div></>}
            </div>
            <div className="flex-1" />{roleBtn}
            <button onClick={() => setProto(true)} className="h-10 px-4 rounded-full bg-tangerine text-white text-[13px] font-semibold hover:bg-tangerine-hover inline-flex items-center gap-2 shrink-0"><Icon n="play" s={14} c="#fff" /><span className="hidden sm:inline">Build Sample Prototype</span><span className="sm:hidden">Prototype</span></button>
          </div>
          <div className="pb-2.5 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-5">
            <div className="flex items-center gap-2 min-w-0 text-[12.5px]"><Pill tone="tint"><Icon n={id === "IDEA-FUSION-01" ? "merge" : "spark"} s={12} />{e.lineage}</Pill><span className="text-slate2 truncate">{e.by}</span></div>
            <ol className="flex items-center gap-1.5 lg:ml-auto flex-wrap" aria-label="Workflow status">{steps.map(([t, k], i) => <li key={i} className="flex items-center gap-1.5"><span className={cx("h-8 px-3 rounded-full border text-[12px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap", k === "done" ? "bg-ink text-white border-ink" : k === "now" ? "bg-tangerine text-white border-tangerine/45" : stTone[k] || "bg-white text-silver border-line")} aria-current={k === "now" ? "step" : undefined}>{k === "done" && <Icon n="check" s={12} c="#fff" />}{t}</span>{i < 2 && <span className="text-silver"><Icon n="chev" s={13} /></span>}</li>)}</ol>
          </div>
        </div>
        </header>
      <div className="md:sticky md:top-0 z-30 bg-[#F7F6F2]/90 backdrop-blur-md border-b border-line">
        <div className="border-t border-line"><div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-2 flex items-center gap-2"><nav className="flex gap-1.5 overflow-x-auto no-scrollbar min-w-0 flex-1" aria-label="Idea flow steps">{STEPS.map((s, i) => <button key={s} onClick={() => setStep(i + 1)} aria-label={"Step " + (i + 1) + ": " + s} aria-current={step === i + 1 ? "step" : undefined} className={cx("shrink-0 h-9 pl-1.5 pr-3.5 rounded-full text-[12.5px] font-semibold border inline-flex items-center gap-2 transition", step === i + 1 ? "bg-ink text-white border-ink" : step > i + 1 ? "bg-white border-ink/15 text-ink" : "bg-white border-white/80 text-slate2 hover:bg-white")}><span className={cx("h-6 w-6 rounded-full grid place-items-center text-[11px] font-bold", step === i + 1 ? "bg-tangerine text-white" : step > i + 1 ? "bg-[#44403C] text-white" : "bg-ink/[.08]")}>{step > i + 1 ? <Icon n="check" s={12} c="#fff" /> : i + 1}</span><span className={cx(step === i + 1 ? "" : "hidden md:inline")}>{s}</span></button>)}</nav>
          <button onClick={() => { setRoute(route === "public" ? "private" : "public"); say(route === "public" ? "Routing: AdTech Copilot Suite only." : "Routing: public council (Groq, Gemini, Claude)."); }} title="Switch model routing" className="hidden lg:inline-flex h-9 px-3 rounded-full border border-ink/15 bg-white text-[11.5px] font-semibold hover:border-tangerine items-center gap-1.5 shrink-0"><Icon n={route === "public" ? "users" : "lock"} s={13} />Routing: {route === "public" ? "Public Council · Groq + Gemini + Claude" : "AdTech Copilot Suite only"}</button>
          {step > 1 && <button onClick={() => setStep(step - 1)} className="h-9 px-3.5 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine shrink-0">Back</button>}
          {step < 4 ? <button onClick={() => setStep(step + 1)} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover inline-flex items-center gap-1.5 shrink-0">Next Step<Icon n="arrow" s={14} c="#fff" /></button> : <a href="index.html" className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 inline-flex items-center shrink-0">Back to Page 1</a>}</div></div>
        <div className="border-t border-line">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-2.5 flex gap-2.5 overflow-x-auto no-scrollbar" role="region" aria-label="Executive KPIs">
            <K2 icon="gauge" label="Idea Confidence" value={<>{scoreA}<span className="text-[15px] text-slate2"> / 100</span></>} sub={applied ? "+" + (score - base0) + " pts from improvisations" : "Click to inspect criteria"} tone={applied ? "green" : null} flash={fl[0]} onClick={() => setSheet("idea")} hint="Open the score breakdown" spark={<Spark data={H.s} />} />
            <K2 icon="trend" label="Future-Proof Rating" value={<>{fmt1(futA)}<span className="text-[15px] text-slate2"> / 10</span></>} sub={applied ? "+" + fmt1(fut - fut0) + " from improvisations" : "Click to inspect criteria"} tone={applied ? "green" : null} flash={fl[1]} onClick={() => setSheet("future")} hint="Open the rating breakdown" spark={<Spark data={H.f} />} />
            <K2 icon="shield" label="Open Risks" value={<>{openR}<span className="text-[15px] text-slate2"> {openR ? "Medium" : "Open"}</span></>} sub={openR ? "Apply improvisations to close" : "All Mitigated"} tone={openR ? "amber" : "green"} flash={fl[2]} onClick={() => goStep(2, "#sec-risk")} hint="Go to risks" spark={<Spark data={H.r} />} />
            <K2 icon="clock" label="Delivery Timeline" value={<>{fmtW(w)}<span className="text-[15px] text-slate2"> Wks</span></>} sub={"vs " + e.scratch + " Wks without AdTech DB · " + faster + "% Faster"} tone="green" flash={fl[3]} onClick={() => goStep(3, "#sec-pipe")} hint="Go to timeline" spark={<Spark data={H.w} />} />
            <K2 icon="users" label="Pod Readiness" value={<>{n}<span className="text-[15px] text-slate2"> / {e.need} Assigned</span></>} sub={n === e.need ? "Pod is full" : n < e.need ? e.need - n + " more needed" : n - e.need + " extra member" + (n - e.need > 1 ? "s" : "")} tone={n >= e.need ? "green" : "amber"} flash={fl[4]} onClick={() => goStep(4, "#sec-pod")} hint="Go to the pod" spark={<Spark data={H.p} />} />
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 pt-6 pb-28">
        <div key={step + id} className="space-y-6">
        {step === 1 && <>
          <Sec n="1" title="Idea overview" sub="What the idea is, and whether it fits company policy." id="sec-over" d={0}>
            <div className="grid lg:grid-cols-12 gap-4">
              <div className="lg:col-span-8 grid md:grid-cols-2 gap-4 content-start"><div className="rounded-xl bg-white border border-line shadow-card p-5"><Cap>Problem</Cap><p className="text-[14px] leading-normal">{e.prob}</p></div><div className="rounded-xl bg-white border border-line shadow-card p-5"><Cap>Proposed solution</Cap><p className="text-[14px] leading-normal">{e.sol}</p></div></div>
              <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
                <div className="rounded-xl bg-white border border-line shadow-card hov p-4 flex items-center gap-4"><Ring pct={policyPct} size={58} stroke={5}><span className="dot-font text-[15px]">{Math.round(policyPct)}</span></Ring><div className="min-w-0"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Policy fit</div><div className="text-[12.5px] leading-snug">{e.aligned.length + cg.size} of {e.aligned.length + e.gaps.length} aligned</div></div></div>
                <div className="rounded-xl bg-white border border-line shadow-card hov p-4 flex items-center gap-4"><Ring pct={((e.scratch - e.base) / e.scratch) * 100} size={58} stroke={5}><span className="dot-font text-[15px]">{fmtW(e.scratch - e.base)}</span></Ring><div className="min-w-0"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Weeks reused</div><div className="text-[12.5px] leading-snug">{e.db.code.length} modules ready</div></div></div>
                <div className="rounded-xl bg-white border border-line shadow-card hov p-4 flex items-center gap-4"><Ring pct={Math.min(100, e.demand * 33.3)} size={58} stroke={5}><span className="dot-font text-[15px]">{e.demand}</span></Ring><div className="min-w-0"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Demand</div><div className="text-[12.5px] leading-snug">{e.demand} {e.demand > 1 ? "people raised it" : "person raised it"}</div></div></div>
              </div>
            </div>
            <div className="mt-5"><div className="flex items-center gap-2 flex-wrap mb-2"><span className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver inline-flex items-center gap-1.5"><Icon n="lock" s={12} />Company Policies — Locked &amp; Read-Only</span>{gapsOpen > 0 && <Hitl />}</div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-2.5">{e.aligned.map(([pid, nm]) => <div key={pid} className="flex items-center gap-2.5 rounded-xl bg-white border border-line px-3.5 py-2.5"><span className="h-5 w-5 rounded-full bg-ink grid place-items-center shrink-0"><Icon n="check" s={11} c="#fff" /></span><span className="font-mono text-[11.5px] font-semibold">{pid}</span><span className="text-[12.5px] flex-1 min-w-0 truncate">{nm}</span></div>)}
                {e.gaps.map(([pid, nm, gap], gi) => <div key={pid} className={cx("flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 transition-colors duration-500", cg.has(gi) ? "bg-white border-line" : "bg-stone border-line")}><span className={cx("h-5 w-5 rounded-full grid place-items-center shrink-0 mt-0.5", cg.has(gi) ? "bg-ink" : "bg-tangerine")}>{cg.has(gi) ? <Icon n="check" s={11} c="#fff" /> : <span className="text-white text-[11px] font-bold leading-none">!</span>}</span><div className="flex-1 min-w-0"><div className="text-[12.5px]"><span className="font-mono text-[11.5px] font-semibold">{pid}</span> {nm}</div><div className={cx("text-[12px] leading-snug", cg.has(gi) ? "text-slate2" : "text-[#C2410C]")}>{cg.has(gi) ? "Aligned via Improvisation" : "Gap: " + gap}</div></div></div>)}</div></div>
          </Sec>
          <Sec n="" title="Competitive analysis" sub="What Microsoft already offers for this idea, and what stays ours." id="sec-comp" d={90}>
            <div className="flex items-center gap-2 flex-wrap mb-4"><Pill tone="slate">Move: {e.comp.move}</Pill><Hitl /></div>
            <div className="rounded-xl bg-stone border border-line px-4 py-4"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver mb-2.5">How much Microsoft already covers</div><div className="flex gap-2" role="img" aria-label={"Coverage: " + e.comp.cover}>{["Not covered", "Partly covered", "Mostly covered"].map((l, i) => <div key={l} className="flex-1"><div className={cx("h-2 rounded-full transition-colors duration-700", i <= e.comp.lvl ? "bg-tangerine" : "bg-line")} /><div className={cx("text-[12px] mt-1.5", i === e.comp.lvl ? "font-semibold text-ink" : "text-silver")}>{l}</div></div>)}</div></div>
            <div className="mt-4 grid md:grid-cols-2 xl:grid-cols-3 gap-3">{e.comp.rows.map(([pr, does, gap], i) => <div key={pr} className="rounded-xl bg-white border border-line shadow-card hov p-5 rise" style={{ animationDelay: 120 + i * 80 + "ms" }}><div className="text-[13.5px] font-semibold leading-snug">{pr}</div><div className="mt-3 text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Does today</div><p className="text-[12.5px] text-slate2 leading-snug mt-0.5">{does}</p><div className="mt-3 text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Falls short for us</div><p className="text-[12.5px] leading-snug mt-0.5">{gap}</p></div>)}</div>
            <div className="mt-3 rounded-xl bg-white border border-line px-4 py-3 flex items-start gap-3"><span className="h-8 w-8 rounded-full bg-tangerine grid place-items-center shrink-0"><Icon n="target" s={15} c="#fff" /></span><div className="min-w-0"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">What stays ADTECH's</div><p className="text-[13px] leading-snug mt-0.5">{e.comp.ours}</p></div></div>
            <p className="mt-3 text-[11.5px] text-silver">Based on public Microsoft pages (snapshot Dec 2026). Preview features change. A person checks current availability before deciding. The improvisations in step 2 are tuned to these gaps.</p>
          </Sec>
          <section className="rounded-2xl glass p-5 sm:p-6 rise" style={{ animationDelay: "120ms" }} aria-label="Live Market and Learning Pulse"><div className="flex items-start gap-3 mb-4"><span className="h-8 w-8 rounded-full bg-tangerine grid place-items-center shrink-0"><Icon n="trend" s={15} c="#fff" /></span><div className="flex-1"><div className="flex items-center gap-2 flex-wrap"><h2 className="text-[16px] sm:text-[17px] font-semibold leading-tight">Live Market &amp; Learning Pulse <span className="text-slate2 font-medium">(via Groq)</span></h2></div><p className="text-[12px] text-slate2 mt-0.5">2 articles and 1 video matched to {e.topic}. Sample headlines for the demo; the live feed needs the Groq connection.</p></div></div>
            <div className="grid md:grid-cols-3 gap-3">{e.pulse.map(([kind, t, src, why], i) => <div key={i} className="rounded-xl bg-white border border-line shadow-card hov p-5 flex flex-col rise" style={{ animationDelay: 200 + i * 90 + "ms" }}><div className={cx("h-20 -mx-1 -mt-1 mb-3 rounded-lg grid place-items-center", kind === "Video" ? "bg-ink" : "bg-stone")} style={{ backgroundImage: kind === "Video" ? "radial-gradient(rgba(255,255,255,.18) 1px,transparent 1px)" : "radial-gradient(rgba(17,17,17,.12) 1px,transparent 1px)", backgroundSize: "10px 10px" }}><span className={cx("h-10 w-10 rounded-full grid place-items-center", kind === "Video" ? "bg-tangerine" : "bg-white border border-line")}><Icon n={kind === "Video" ? "play" : "doc"} s={16} c={kind === "Video" ? "#fff" : "#44403C"} /></span></div><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-tangerine-hover">{kind}</div><div className="text-[14px] font-semibold leading-snug mt-1">{t}</div><div className="text-[11.5px] text-slate2 mt-1">{src}</div><p className="text-[12px] text-slate2 leading-snug mt-2">{why}</p></div>)}</div></section>
        </>}

        {step === 2 && <>
          <Sec n="2" title="Scoring and future-proofing" sub="Click a gauge to see exactly how the score was worked out." id="sec-score" d={0}>
            <div className="grid lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 space-y-4">
                <div className="grid grid-cols-2 gap-3"><Gauge value={scoreA} max={100} label="Idea Score" sub="Click for the 5 steps" onClick={() => setSheet("idea")} /><Gauge value={futA} max={10} decimals={1} label="Future-Proof" sub="Click for the 5 steps" onClick={() => setSheet("future")} /></div>
                <div className="rounded-xl bg-white border border-line shadow-card p-5"><Cap>Score breakdown</Cap><div className="space-y-3">{WTS.map(([nm, wt], i) => <div key={nm}><div className="flex items-center text-[12px] mb-1"><span className="flex-1 font-medium">{nm}</span><span className="font-mono text-silver mr-2">{Math.round(wt * 100)}%</span><span className="dot-font text-[15px] leading-none w-7 text-right">{Math.round(vNow[i])}</span></div><div className="h-2 rounded-full bg-stone overflow-hidden"><div className="h-full rounded-full bg-tangerine transition-all duration-700" style={{ width: vNow[i] + "%" }} /></div></div>)}</div></div>
                <div className="space-y-2">{e.models.map(([m, role2, t]) => <div key={m} className="rounded-xl bg-white border border-line px-4 py-3"><div className="flex items-center gap-2"><Pill tone="ink">{m}</Pill><span className="text-[12.5px] font-semibold">{role2}</span></div><p className="text-[12px] text-slate2 leading-snug mt-1">{t}</p></div>)}</div>
              </div>
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 flex-wrap mb-1"><h3 className="text-[15px] font-semibold">AI improvisations</h3><Hitl /></div>
                <p className="text-[12.5px] text-slate2 leading-snug mb-3">AI drafts these. A human can reword each one, switch it on or off, or add their own. Scores and risks follow what stays on. Every change is logged. Each one is tuned to a gap in the <button onClick={() => setStep(1)} className="underline underline-offset-2 font-medium text-ink">competitive analysis</button>.</p>
                <ul className="space-y-2.5">{imps.map((m, idx) => { const di = dIdx(m); const xi = di >= 0 ? X[di] : null; return (
                  <li key={m.k} className={cx("rounded-xl border p-4 transition-colors duration-300 rise", "bg-white border-line")} style={{ animationDelay: idx * 70 + "ms" }}>
                    {editK === m.k ? <div className="space-y-2.5"><input value={draft.t} onChange={(ev) => setDraft({ ...draft, t: ev.target.value })} aria-label="Improvisation title" className="w-full h-10 rounded-xl border border-ink/25 bg-white px-3 text-[13.5px] font-semibold outline-none focus:border-tangerine" /><textarea value={draft.d} onChange={(ev) => setDraft({ ...draft, d: ev.target.value })} rows={3} aria-label="Improvisation detail" className="w-full rounded-xl border border-ink/25 bg-white px-3 py-2 text-[12.5px] leading-snug outline-none focus:border-tangerine" /><div className="flex gap-2"><button onClick={() => saveImp(m.k)} className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85">Save</button><button onClick={() => setEditK(null)} className="h-9 px-4 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold">Cancel</button></div></div>
                    : <div className="flex items-start gap-3"><button role="checkbox" aria-checked={m.on} aria-label={"Switch " + (m.on ? "off: " : "on: ") + m.t} onClick={() => toggleImp(m.k)} className={cx("h-6 w-6 rounded-md border-2 grid place-items-center shrink-0 mt-0.5 transition-colors", m.on ? "bg-ink border-ink" : "bg-white border-ink/25")}>{m.on && <span className="tick"><Icon n="check" s={13} c="#fff" /></span>}</button>
                      <div className="flex-1 min-w-0"><div className="flex items-center gap-2 flex-wrap"><span className={cx("text-[13.5px] font-semibold leading-snug", !m.on && "text-silver line-through")}>{m.t}</span>{m.custom && <Pill tone="ink">Human-added</Pill>}{m.edited && <Pill tone="line">Edited by {m.by.split(" ")[0]}</Pill>}</div><p className="text-[12.5px] text-slate2 leading-snug mt-0.5">{m.d}</p>{!m.custom && e.edge && e.edge[dIdx(m)] && <div className="mt-1.5 text-[12px] text-slate2 flex gap-1.5 items-start"><span className="text-tangerine shrink-0 mt-0.5"><Icon n="target" s={12} /></span><span><b className="text-ink font-medium">Competitive edge:</b> {e.edge[dIdx(m)]}</span></div>}
                        <div className="mt-2 flex flex-wrap gap-1.5">{(xi ? ["+" + xi.ls + " score", "+" + xi.lf + " future-proof"].concat(xi.g.map((g) => "Closes " + e.gaps[g][0])) : ["+1 score (human estimate)"]).map((c2) => <span key={c2} className="text-[11px] rounded-md bg-stone text-slate2 px-2 h-6 inline-flex items-center">{c2}</span>)}</div></div>
                      <div className="flex gap-1 shrink-0"><button onClick={() => { setEditK(m.k); setDraft({ t: m.t, d: m.d }); }} aria-label={"Edit: " + m.t} title="Edit" className="h-8 w-8 rounded-full hover:bg-stone grid place-items-center text-slate2"><Icon n="pencil" s={14} /></button>{m.custom && <button onClick={() => rmImp(m.k)} aria-label={"Remove: " + m.t} title="Remove" className="h-8 w-8 rounded-full hover:bg-stone grid place-items-center text-slate2"><Icon n="x" s={14} /></button>}</div></div>}
                  </li>); })}</ul>
                {addImp ? <div className="mt-2.5 rounded-xl border border-dashed border-ink/30 bg-white p-4 space-y-2.5 pop"><input value={newImp.t} onChange={(ev) => setNewImp({ ...newImp, t: ev.target.value })} placeholder="Your improvisation, in one line" aria-label="New improvisation title" className="w-full h-10 rounded-xl border border-ink/25 px-3 text-[13.5px] font-semibold outline-none focus:border-tangerine" /><textarea value={newImp.d} onChange={(ev) => setNewImp({ ...newImp, d: ev.target.value })} rows={2} placeholder="Why it helps (optional)" aria-label="New improvisation detail" className="w-full rounded-xl border border-ink/25 px-3 py-2 text-[12.5px] outline-none focus:border-tangerine" /><div className="flex gap-2"><button onClick={addImpl} className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold">Add</button><button onClick={() => setAddImp(false)} className="h-9 px-4 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold">Cancel</button></div></div>
                  : <button onClick={() => setAddImp(true)} className="mt-2.5 h-10 px-4 rounded-full border border-dashed border-ink/30 bg-white text-[12.5px] font-semibold hover:border-tangerine inline-flex items-center gap-1.5"><Icon n="plus" s={14} />Add your own improvisation</button>}
                <div className="mt-4 flex items-center gap-2.5 flex-wrap"><button role="switch" aria-checked={applied} onClick={() => { upd({ applied: !applied, log: [...(st.log || []), me.name + (applied ? " removed the improvisations" : " applied the improvisations")].slice(-6) }); say(applied ? "Improvisations removed." : "Improvisations applied: score " + Math.min(100, Math.round(sumW(WTS, e.v0.map((x, i) => x + (e.v1[i] - x) * (imps.filter((q) => q.on && !q.custom).reduce((a, q) => a + X[dIdx(q)].ls, 0) / TS))) + imps.filter((q) => q.on && q.custom).length)) + ".") }} className={cx("h-11 pl-5 pr-1.5 rounded-full border text-[13.5px] font-semibold inline-flex items-center gap-3 transition", applied ? "bg-ink text-white border-ink" : "bg-tangerine text-white border-tangerine/45 hover:bg-tangerine-hover")}>{applied ? "Improvisations applied" : "Apply Improvisations"}<span className={cx("h-8 min-w-[52px] px-2.5 rounded-full grid place-items-center text-[11px] font-bold", applied ? "bg-tangerine text-white" : "bg-white/25")}>{applied ? "ON" : "OFF"}</span></button>
                  {applied && <button onClick={() => { upd({ applied: false }); say("Improvisations undone."); }} className="h-11 px-4 rounded-full border border-ink/15 bg-white text-[13px] font-semibold hover:border-tangerine inline-flex items-center gap-1.5"><Icon n="undo" s={14} />Undo</button>}
                  {(st.imps || []).length > 0 && <button onClick={() => { upd({ imps: null }); say("Back to the AI draft."); }} className="h-11 px-3 text-[12.5px] font-semibold text-slate2 underline underline-offset-2">Reset to AI draft</button>}</div>
                {(st.log || []).length > 0 && <div className="mt-3 rounded-xl bg-stone px-4 py-3"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver mb-1">Human edit log</div><ul className="space-y-0.5">{(st.log || []).slice(-3).reverse().map((l, i) => <li key={i} className="text-[12px] text-slate2 flex gap-2"><span className="text-tangerine">•</span>{l}</li>)}</ul></div>}
              </div>
            </div>
          </Sec>
          <Sec n="" title="Step 3B: Test the refined concept live" sub="Try the improved product before anyone commits to it." id="sec-3b" d={60}>
            <div className="rounded-xl bg-stone border border-line p-5 flex flex-col sm:flex-row sm:items-center gap-4"><span className="h-12 w-12 rounded-xl bg-ink grid place-items-center shrink-0"><Icon n="play" s={20} c="#fff" /></span><div className="flex-1 min-w-0"><div className="text-[14.5px] font-semibold leading-snug">{applied ? "Launch the refined version" : "Launch the current version"}</div><p className="text-[12.5px] text-slate2 leading-snug mt-0.5">Opens a mini simulator: 2-hour server lock, deploy guard and admin break-glass override. {applied ? "Your improvisations are included." : "Apply improvisations above to include them."}</p></div><button onClick={() => setProto(true)} className="h-11 px-5 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover whitespace-nowrap">Launch Sample Prototype</button></div>
          </Sec>
          <Sec n="" title="Live risk reduction" sub="Each risk moves toward the safe corner as improvisations switch on." id="sec-risk" d={80}>
            <div className="grid lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5"><RiskGrid items={e.risks.map((r, i) => ({ n: r[0], L: RISKLI[MK(id)][i][0], I: RISKLI[MK(id)][i][1], done: cr.has(i) }))} />
                <div className="grid grid-cols-2 gap-2.5 mt-4">{[["Idea Score", base0 + " → " + score, (score - base0 >= 0 ? "+" : "") + (score - base0) + " pts"], ["Future-Proof", fmt1(fut0) + " → " + fmt1(fut), "+" + fmt1(fut - fut0)], ["Policy gaps", e.gaps.length + " → " + gapsOpen, cg.size + " closed"], ["Open risks", e.risks.length + " → " + openR, cr.size + " mitigated"]].map(([a, b, c]) => <div key={a} className="rounded-xl border border-line bg-white px-3.5 py-3"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">{a}</div><div className="dot-font text-[18px] leading-tight mt-1">{b}</div><div className="text-[11.5px] text-slate2">{c}</div></div>)}</div></div>
              <div className="lg:col-span-7 grid md:grid-cols-2 lg:grid-cols-1 gap-3 content-start">{e.risks.map(([t, lv, before, after], i) => <div key={t} className="rounded-xl bg-white border border-line shadow-card p-5"><div className="flex items-center gap-2.5 flex-wrap"><span className={cx("h-6 w-6 rounded-full text-[11.5px] font-bold grid place-items-center shrink-0 transition-colors", cr.has(i) ? "bg-white border-2 border-ink text-ink" : "bg-tangerine text-white")}>{i + 1}</span><span className="text-[13.5px] font-semibold flex-1 min-w-[160px]">{t}</span><Pill tone={cr.has(i) ? "ink" : "amber"}>{cr.has(i) ? "Mitigated" : lv + " · Open"}</Pill></div><div className="grid sm:grid-cols-2 gap-x-4 gap-y-1 mt-2.5 text-[12px] leading-snug"><div className={cx(cr.has(i) && "line-through text-silver")}><b className="text-slate2">Before:</b> {before}</div><div className={cx(cr.has(i) ? "text-ink" : "text-silver")}><b>After:</b> {after}</div></div></div>)}</div>
            </div>
          </Sec>
        </>}

        {step === 3 && <>
          <Sec n="3" title="Database loop" sub="What AdTech already has flows in. This idea flows back out to the people who can use it." id="sec-db" d={0}>
            <div className="rounded-xl bg-stone border border-line px-4 py-3"><LoopDiagram idea={id === "IDEA-FUSION-01" ? "FUSION-01" : id} target={st.pushed ? st.pushed.project : PMS[pmSel][2]} /></div>
            <div className="mt-5 grid lg:grid-cols-12 gap-5">
              <div className="lg:col-span-6 space-y-3"><div className="flex items-center gap-2"><span className="h-7 w-7 rounded-full bg-ink grid place-items-center"><Icon n="db" s={14} c="#fff" /></span><h3 className="text-[15px] font-semibold">Reuse in from AdTech</h3></div>
                <div className="rounded-xl bg-white border border-line shadow-card hov p-5"><Cap>Design system kit</Cap><div className="text-[14px] font-semibold">{e.db.ds[0]}</div><p className="text-[12.5px] text-slate2">{e.db.ds[1]}</p></div>
                <div className="rounded-xl bg-white border border-line shadow-card hov p-5"><Cap>Reusable code</Cap><div className="flex flex-wrap gap-1.5">{e.db.code.map((c) => <span key={c} className="font-mono text-[11.5px] bg-stone rounded-full px-3 h-7 inline-flex items-center">{c}</span>)}</div><div className="mt-3 flex items-center gap-3"><div className="flex-1 h-2 rounded-full bg-stone overflow-hidden"><div className="h-full bg-tangerine rounded-full transition-all duration-700" style={{ width: ((e.scratch - e.base) / e.scratch) * 100 + "%" }} /></div><span className="text-[12px] font-semibold whitespace-nowrap">Saves {fmtW(e.scratch - e.base)} weeks</span></div></div>
                <div className="rounded-xl bg-white border border-line shadow-card p-5"><Cap>Jira tickets and past meetings</Cap><div className="flex flex-wrap gap-1.5">{e.db.refs.map((r) => <button key={r[0]} onClick={() => setRef(ref === r[0] ? null : r[0])} aria-pressed={ref === r[0]} className={cx("text-[11.5px] rounded-full px-3 h-8 inline-flex items-center border transition", ref === r[0] ? "bg-ink text-white border-ink" : "bg-white border-ink/15 hover:border-tangerine")}>{r[0]}</button>)}</div>
                  {ref ? (() => { const r = e.db.refs.find((x) => x[0] === ref); return <div className="mt-3 rounded-xl bg-stone px-4 py-3 text-[12.5px] leading-snug pop"><b>{r[1]}:</b> {r[2]}</div>; })() : <p className="text-[12px] text-slate2 mt-2">Click one to preview.</p>}</div>
              </div>
              <div className="lg:col-span-6 space-y-3"><div className="flex items-center gap-2"><span className="h-7 w-7 rounded-full bg-tangerine grid place-items-center"><Icon n="up" s={14} c="#fff" /></span><h3 className="text-[15px] font-semibold flex-1">Impact out to the project team</h3></div>
                <div className="rounded-xl bg-white border border-line shadow-card p-5"><Cap>1 · Meeting pain point match</Cap><p className="text-[13.5px] leading-snug">{e.pain[0]}</p></div>
                <div className="rounded-xl bg-white border border-line shadow-card p-5"><Cap>2 · Live project match</Cap><div className="flex items-center gap-4"><Ring pct={e.live[0]} size={64} stroke={5}><span className="dot-font text-[16px]">{e.live[0]}</span></Ring><div className="min-w-0"><div className="text-[13.5px] font-semibold leading-snug">{e.pain[1]}</div><div className="mt-1.5"><Pill tone="tint">{e.live[2]}</Pill></div></div></div></div>
                <div className="rounded-xl bg-white border border-line shadow-card p-5"><div className="flex items-center gap-2 flex-wrap mb-2"><Cap>Push idea to the project manager</Cap><Pill tone="amber"><Icon n="flag" s={11} />Human-in-the-Loop Approval</Pill></div>
                  {st.pushed ? <div className="pop"><div className="flex items-center gap-3"><Avatar ini={st.pushed.ini} size={40} dark /><div className="min-w-0 flex-1"><div className="text-[13.5px] font-semibold leading-tight">{st.pushed.to}</div><div className="text-[12px] text-slate2">{st.pushed.role} · {st.pushed.project}</div></div></div>
                    <ol className="mt-3 flex items-center" aria-label="Push status">{[["Sent", true], ["Seen", st.pushed.seen], ["Accepted", st.pushed.accepted]].map(([l, on], i) => <li key={l} className="flex items-center flex-1 last:flex-none"><span className={cx("inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[11.5px] font-semibold border transition-colors", on ? "bg-ink text-white border-ink" : "bg-white text-silver border-line")}>{on && <span className="tick"><Icon n="check" s={11} c="#fff" /></span>}{l}</span>{i < 2 && <span className={cx("flex-1 h-0.5 mx-1.5 transition-colors", on && [true, st.pushed.seen, st.pushed.accepted][i + 1] ? "bg-ink" : "bg-line")} />}</li>)}</ol>
                    <div className="mt-3 flex gap-2 flex-wrap">{!st.pushed.accepted && <button onClick={pmReply} disabled={!st.pushed.seen} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-45">Simulate PM reply</button>}<button onClick={() => { if (isAdmin) { upd({ pushed: false }); say("Push withdrawn."); } else say("Only the Admin can withdraw."); }} className="h-9 px-4 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine">Withdraw</button></div>
                    {st.pushed.accepted && <p className="mt-2 text-[12.5px] leading-snug rounded-xl bg-stone px-3.5 py-2.5 pop"><b>{st.pushed.to.split(" ")[0]}:</b> “Added to the {st.pushed.project} backlog. Will review with the pod.”</p>}</div>
                  : <><p className="text-[12px] text-slate2 mb-2.5">Choose who should receive it. It goes to the person in charge of the project, nobody else.</p>
                    <div className="space-y-1.5" role="radiogroup" aria-label="Project manager">{PMS.map((p, i) => <button key={p[0]} role="radio" aria-checked={pmSel === i} onClick={() => setPmSel(i)} className={cx("w-full flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition", pmSel === i ? "border-ink bg-white shadow-card" : "border-line bg-white hover:border-ink/30")}><Avatar ini={p[3]} size={32} dark={pmSel === i} /><span className="flex-1 min-w-0"><span className="block text-[13px] font-semibold leading-tight">{p[0]}</span><span className="block text-[11.5px] text-slate2">{p[1]} · {p[2]}</span></span><span className={cx("h-4 w-4 rounded-full border-2 grid place-items-center", pmSel === i ? "border-ink" : "border-ink/25")}>{pmSel === i && <span className="h-2 w-2 rounded-full bg-tangerine" />}</span></button>)}</div>
                    {confirmPush ? <div className="mt-3 rounded-xl bg-stone border border-line p-4 pop"><p className="text-[12.5px] leading-snug">Confirm: send “{e.short}” to <b>{PMS[pmSel][0]}</b> ({PMS[pmSel][1]}, {PMS[pmSel][2]})? They will see the score, risks and plan.</p><div className="mt-2.5 flex gap-2"><button onClick={doPush} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover">Confirm and send</button><button onClick={() => setConfirmPush(false)} className="h-9 px-4 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold">Cancel</button></div></div>
                    : <><button onClick={() => (isAdmin ? setConfirmPush(true) : say("Only the Admin can approve a push. Switch the account in the header."))} aria-disabled={!isAdmin} className={cx("mt-3 h-11 px-5 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-2", isAdmin ? "bg-tangerine text-white hover:bg-tangerine-hover" : "bg-stone text-slate2")}><Icon n="ext" s={15} c="currentColor" />Push Idea to Project Manager</button><p className="text-[12px] text-slate2 mt-2">{isAdmin ? "Nothing is sent until you confirm." : "Admin approval needed. Nothing is sent without it."}</p></>}</>}</div>
              </div>
            </div>
          </Sec>
          <Sec n="" title="Delivery pipeline" sub={"Four phases over " + fmtW(w) + " weeks, compared with building from scratch."} id="sec-pipe" d={100}>
            <Gantt rows={ms.map((m) => ({ ...m, label: label(m) }))} total={w} scratch={e.scratch} saved={faster} wk={0} owners={owners} reuse={e.db.code} />
            <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">{[["Build time", fmtW(w) + " wks"], ["From scratch", fmtW(e.scratch) + " wks"], ["Time saved", faster + "%"], ["Pod size", n + " people"]].map(([a, b]) => <div key={a} className="rounded-xl bg-white border border-line px-4 py-3"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">{a}</div><div className="dot-font text-[22px] leading-none mt-1">{b}</div></div>)}</div>
          </Sec>
        </>}

        {step === 4 && <Sec n="4" title="Pod, approval and kickoff" sub="Pick the pod, get confirmations, decide, then run the work on Microsoft Teams." id="sec-pod" d={0}>
          <div className="rounded-xl bg-stone border border-line px-5 py-4 mb-5"><ol className="flex items-center" aria-label="Approval ladder">{[["Pod confirmed", confN + " / " + n, n > 0 && confN === n], ["Admin decision", status === "Under Review" ? "Waiting" : status, status === "Approved"], ["Kickoff sent", st.sent ? "Sent" : "Not yet", st.sent]].map(([l, s, on], i) => <li key={l} className="flex items-center flex-1 last:flex-none min-w-0"><span className="flex items-center gap-2.5 min-w-0"><span className={cx("h-9 w-9 rounded-full grid place-items-center text-[13px] font-bold shrink-0 border-2 transition-colors", on ? "bg-ink border-ink text-white" : "bg-white border-ink/20 text-slate2")}>{on ? <span className="tick"><Icon n="check" s={15} c="#fff" /></span> : i + 1}</span><span className="min-w-0"><span className="block text-[12.5px] font-semibold leading-tight truncate">{l}</span><span className="block text-[11.5px] text-slate2 truncate">{s}</span></span></span>{i < 2 && <span className="flex-1 h-0.5 mx-3 bg-line relative overflow-hidden"><span className="absolute inset-y-0 left-0 bg-ink transition-all duration-700" style={{ width: on ? "100%" : "0%" }} /></span>}</li>)}</ol></div>
          <div className="flex items-center gap-2 flex-wrap mb-2"><Cap>Pod matched from AdTech skills and project history</Cap><Pill tone="amber"><Icon n="flag" s={11} />Human-in-the-Loop: confirm the pod</Pill></div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">{pod.map((nm, pi) => { const r = ROST[nm]; const mt = r.m[MK(id)]; const cf = !!(st.conf || {})[nm]; return <div key={nm} className="rounded-xl bg-white border border-line shadow-card hov p-5 relative rise" style={{ animationDelay: pi * 80 + "ms" }}><div className="flex items-center gap-3"><Ring pct={mt} size={56} stroke={4}><Avatar ini={r.ini} size={38} dark /></Ring><div className="min-w-0 flex-1"><div className="text-[13.5px] font-semibold leading-tight truncate">{nm}</div><div className="text-[11.5px] text-slate2 truncate">{r.role}</div><div className="dot-font text-[15px] leading-none mt-1">{mt}% <span className="font-sans text-[11px] font-medium text-silver">match</span></div></div></div>
            <div className="mt-3 flex flex-wrap gap-1">{r.skills.map((s) => <span key={s} className="text-[10.5px] bg-stone rounded-full px-2 h-5 inline-flex items-center">{s}</span>)}</div>
            <div className="mt-3"><div className="flex justify-between text-[10.5px] text-silver mb-1"><span>Workload</span><span>{r.load}% · {r.av}</span></div><div className="h-1.5 rounded-full bg-stone overflow-hidden"><div className="h-full bg-ink rounded-full transition-all duration-700" style={{ width: r.load + "%" }} /></div></div>
            <div className="mt-3 flex items-center gap-2">{cf ? <span className="h-8 px-3 rounded-full bg-ink text-white text-[11.5px] font-semibold inline-flex items-center gap-1.5 tick"><Icon n="check" s={12} c="#fff" />Confirmed</span> : <button onClick={() => confirmM(nm)} className="h-8 px-3 rounded-full border border-ink/20 bg-white text-[11.5px] font-semibold hover:border-tangerine">Mark confirmed</button>}<button onClick={() => rmMember(nm)} aria-label={"Remove " + nm} className="h-8 px-3 rounded-full border border-ink/15 text-[11.5px] font-semibold text-slate2 hover:border-tangerine hover:text-ink inline-flex items-center gap-1 ml-auto"><Icon n="x" s={12} />Remove</button></div></div>; })}
            <div className="rounded-xl border-2 border-dashed border-ink/15 p-5 flex flex-col justify-center relative min-h-[190px] bg-white/50">
              <button onClick={() => setAddOpen(!addOpen)} aria-expanded={addOpen} disabled={!avail.length} className="h-10 rounded-full bg-ink text-white text-[13px] font-semibold hover:bg-ink/85 inline-flex items-center justify-center gap-1.5 disabled:opacity-40"><Icon n="plus" s={14} c="#fff" />Add</button>
              {addOpen && <div className="mt-2 rounded-xl bg-white border border-line p-1 pop max-h-[220px] overflow-y-auto" role="listbox" aria-label="Add a member">{avail.map((nm) => <button key={nm} role="option" onClick={() => addMember(nm)} className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-stone text-left"><Avatar ini={ROST[nm].ini} size={26} dark /><span className="flex-1 min-w-0"><span className="block text-[12.5px] font-semibold truncate">{nm}</span><span className="block text-[11px] text-slate2 truncate">{ROST[nm].role}</span></span><span className="dot-font text-[14px]">{ROST[nm].m[MK(id)]}%</span></button>)}</div>}
              {!addOpen && <p className="text-[11.5px] text-slate2 text-center mt-2">{n} of {e.need} slots filled</p>}</div></div>
          <div className="mt-3 flex items-center gap-3 flex-wrap"><button onClick={reqAll} disabled={!n || confN === n} className="h-10 px-5 rounded-full border border-ink/20 bg-white text-[13px] font-semibold hover:border-tangerine disabled:opacity-45">Request all confirmations</button><span className="text-[12px] text-slate2">{confN} of {n} confirmed</span></div>

          <div className="mt-6 rounded-xl bg-white border border-line shadow-card p-5"><div className="flex items-center gap-2 flex-wrap mb-2"><Cap>Governance decision</Cap><Hitl /></div>
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => decide("Approved")} disabled={!isAdmin} className={cx("h-11 px-5 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-1.5 disabled:opacity-45", status === "Approved" ? "bg-ink text-white" : "bg-tangerine text-white hover:bg-tangerine-hover")}><Icon n="check" s={15} c="#fff" />Approve Idea</button>
              <button onClick={() => decide("Needs Revision")} disabled={!isAdmin} className={cx("h-11 px-5 rounded-full border text-[13.5px] font-semibold disabled:opacity-45", status === "Needs Revision" ? "bg-tangerine text-white border-tangerine/45" : "bg-white border-ink/15 hover:border-tangerine")}>Needs Revision</button>
              <button onClick={() => decide("Parked")} disabled={!isAdmin} className={cx("h-11 px-5 rounded-full border text-[13.5px] font-semibold disabled:opacity-45", status === "Parked" ? "bg-slate2 text-white border-slate2" : "bg-white border-ink/15 hover:border-tangerine")}>Park Idea</button>
              {decided && isAdmin && <button onClick={reset} className="h-11 px-4 rounded-full text-[12.5px] font-semibold text-slate2 underline underline-offset-2">Reopen</button>}
            </div>
            <input value={st.comment} onChange={(ev) => upd({ comment: ev.target.value })} disabled={!isAdmin} placeholder="Committee comment (optional)" aria-label="Committee comment" className="mt-3 w-full h-11 rounded-xl border border-ink/15 bg-white px-3.5 text-[13px] outline-none focus:border-tangerine disabled:bg-stone" />
            <p className="mt-2 text-[12px] text-slate2">{!isAdmin ? "You are signed in as a User. Only the Admin can decide. Switch the account in the header to try it." : decided ? "Recorded as " + status + " by " + me.name + (st.comment ? ": “" + st.comment + "”" : ".") : "Waiting for a decision from " + PERSONAS[0].name + "."}</p></div>

          <div className="mt-6 grid lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-xl bg-white border border-line shadow-card p-5"><Cap>Planned vs realised impact</Cap>
              <div className="space-y-4">{[["Cloud cost cut", e.plan[0], e.real[0], "%"], ["QA hours saved per week", e.plan[1], e.real[1], " hrs"]].filter((r) => r[1]).map(([l, p, rl, u]) => { const mx = Math.max(p, rl) * 1.1; return <div key={l}><div className="flex items-center text-[12px] mb-1.5"><span className="font-semibold flex-1">{l}</span><span className="font-mono text-silver">planned {p}{u}</span></div>
                <div className="space-y-1.5"><div className="h-3 rounded-full bg-stone overflow-hidden"><div className="h-full bg-ink/40 rounded-full transition-all duration-700" style={{ width: (p / mx) * 100 + "%" }} /></div>
                  <div className="h-3 rounded-full bg-stone overflow-hidden relative">{status === "Approved" ? <div className="h-full bg-tangerine rounded-full transition-all duration-700" style={{ width: ((rl * frac) / mx) * 100 + "%" }} /> : null}</div></div>
                <div className="flex justify-between text-[11px] mt-1 font-mono"><span className="text-silver">Planned</span><span className={status === "Approved" ? "text-[#C2410C] font-semibold" : "text-silver"}>{status === "Approved" ? "Realised (simulated) " + fmt1(rl * frac) + u + " of " + rl + u : "Realised: after approval"}</span></div></div>; })}</div>
              {status === "Approved" && <div className="mt-4 flex items-center gap-2 flex-wrap"><button onClick={() => upd({ wk: Math.min(maxWk, st.wk + 1) })} disabled={st.wk >= maxWk} className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 disabled:opacity-40">Simulate next week</button><span className="text-[12px] text-slate2">Week {Math.min(st.wk, maxWk)} of {fmtW(w)}</span>{st.wk > 0 && <button onClick={() => upd({ wk: 0 })} className="text-[12px] text-slate2 underline underline-offset-2">Reset</button>}</div>}</div>
            <div className="lg:col-span-5">{status === "Approved" ? <div className="rounded-xl bg-white border border-line shadow-card p-5 rise h-full"><div className="flex items-center gap-2.5 mb-3"><span className="h-9 w-9 rounded-lg bg-ink grid place-items-center text-white text-[14px] font-bold">T</span><div><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Microsoft Teams kickoff</div><div className="text-[14px] font-semibold leading-tight">Idea Approved! Ready to start execution on Microsoft Teams.</div></div></div>
              {editP ? <textarea value={prompt} onChange={(ev) => upd({ prompt: ev.target.value })} rows={5} aria-label="Teams prompt" className="w-full rounded-xl border border-ink/25 bg-white px-3.5 py-2.5 text-[13px] leading-snug outline-none focus:border-tangerine" /> : <p className="rounded-xl bg-stone px-4 py-3 text-[13px] leading-snug">{prompt}</p>}
              <div className="mt-2"><Pill tone="amber"><Icon n="flag" s={11} />Human-in-the-Loop: you confirm before it sends</Pill></div>
              <div className="mt-3 flex flex-wrap gap-2"><button onClick={send} disabled={st.sent || !n} className="h-10 px-4 rounded-full bg-ink text-white text-[13px] font-semibold hover:bg-ink/85 disabled:opacity-60">{st.sent ? "Sent via Microsoft Teams" : "Send & Invite via MS Teams"}</button><button onClick={() => setEditP(!editP)} className="h-10 px-4 rounded-full border border-ink/15 bg-white text-[13px] font-semibold hover:border-tangerine">{editP ? "Done editing" : "Edit Prompt Manually"}</button></div>
              {(sentCard || st.sent) && <div className="mt-3 rounded-xl bg-white border border-line p-4 pop" aria-live="polite"><div className="flex items-center gap-2 text-[11.5px] text-slate2"><span className="h-2 w-2 rounded-full bg-tangerine live-dot" />Posted in Microsoft Teams · #{id}-Pod</div><p className="text-[12.5px] mt-1.5 leading-snug"><b>RABA 7:</b> Channel created. Invited {pod.join(", ") || "no one yet"}. Shared the {fmtW(w)}-week plan and the {e.bundle} code bundle.</p></div>}</div>
            : status === "Needs Revision" ? <p className="rounded-xl bg-stone border border-line px-5 py-4 text-[12.5px] text-slate2">Sent back to the author{st.comment ? " with the note: “" + st.comment + "”" : ""}. Apply improvisations and ask for another review.</p>
            : status === "Parked" ? <p className="rounded-xl bg-stone px-5 py-4 text-[12.5px] text-slate2">Parked for now. It stays on Page 1 and can be reopened at any time.</p>
            : <div className="rounded-xl border-2 border-dashed border-ink/15 p-5 text-[12.5px] text-slate2 flex items-center gap-3 h-full"><span className="h-9 w-9 rounded-lg bg-stone grid place-items-center text-ink font-bold">T</span>The Microsoft Teams kickoff invite unlocks after approval.</div>}</div>
          </div>
          <div className="mt-6"><Cap>Delivery tracker</Cap><div className="rounded-xl bg-white border border-line shadow-card p-5"><Gantt rows={ms.map((m) => ({ ...m, label: label(m) }))} total={w} scratch={e.scratch} saved={faster} wk={status === "Approved" ? st.wk : 0} owners={owners} reuse={e.db.code} /></div></div>
        </Sec>}
        </div>
      </main>
      <div className="fixed bottom-0 inset-x-0 z-30 border-t border-line bg-[#F7F6F2]/90 backdrop-blur-md px-4 sm:px-6 lg:px-10 py-3"><p className="mx-auto max-w-[1360px] text-center text-[12px] text-slate2 leading-snug">Generated by RABA 7 AI — scores, external matches, and suggestions may contain inaccuracies and require human verification. <span className="font-mono">POL-AI-01</span></p></div>
      {sheet && <ScoreSheet e={e} kind={sheet} applied={applied} vv={sheet === "idea" ? vNow : fNow} extra={sheet === "idea" ? extraS : extraF} gapsOpen={gapsOpen} onClose={() => setSheet(null)} />}
      {proto && <Prototype ideaId={id} me={me.name} onClose={() => setProto(false)} />}
      <Toast t={toast} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<Gate><ExecApp /></Gate>);
