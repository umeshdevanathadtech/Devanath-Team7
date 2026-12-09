const { useState, useEffect, useRef, useMemo, useCallback } = React;
const cx = (...a) => a.filter(Boolean).join(" ");

/* ================= Icons ================= */
const IC = {
  side: "M4 5h16v14H4zM9 5v14", chat: "M5 5h14a1 1 0 011 1v9a1 1 0 01-1 1H10l-5 4v-4a1 1 0 01-1-1V6a1 1 0 011-1z",
  meet: "M3 7h11v10H3zM14 10l6-3v10l-6-3", dash: "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z", hist: "M4 12a8 8 0 108-8 8 8 0 00-6 2.7M4 4v4h4M12 8v4l3 2",
  down: "M6 9l6 6 6-6", chev: "M9 6l6 6-6 6", x: "M6 6l12 12M18 6L6 18", dl: "M12 4v11M7 11l5 5 5-5M5 20h14", send: "M12 19V5M6 11l6-6 6 6",
  up: "M12 16V5M7 9l5-5 5 5M5 20h14", check: "M5 12.5l4.5 4.5L19 7.5", info: "M12 8v.01M11 11h1v5h1M12 3a9 9 0 100 18 9 9 0 000-18z", arrow: "M5 12h14M13 6l6 6-6 6",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", funnel: "M4 5h16l-6 7v6l-4 2v-8z", gauge: "M4 17a8 8 0 1116 0M12 17l4-5", coin: "M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v8M9.5 10h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3H14",
  link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1", mail: "M3 6h18v12H3zM3 7l9 7 9-7", copy: "M9 9h11v11H9zM5 15V4h11", undo: "M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3", search: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4", book: "M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11", bot: "M12 3v3M7 6h10a3 3 0 013 3v7a3 3 0 01-3 3H7a3 3 0 01-3-3V9a3 3 0 013-3zM9 12v1.5M15 12v1.5M9 20v1M15 20v1", flag: "M6 4v17M6 5h11l-2 4 2 4H6", plus: "M12 5v14M5 12h14", shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", doc: "M7 3h7l4 4v14H7zM14 3v4h4",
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
const Pill = ({ tone = "slate", children, className = "" }) => <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 h-[24px] text-[11.5px] font-semibold whitespace-nowrap", { orange: "bg-tangerine text-white", tint: "bg-tangerine/12 text-tangerine-hover", ink: "bg-ink text-white", slate: "bg-ink/[.07] text-slate2", amber: "bg-[#FEF3C7] text-[#B45309]", amber: "bg-[#FEF3C7] text-[#B45309]", line: "border border-ink/15 text-slate2 bg-white/60" }[tone], className)}>{children}</span>;
const Avatar = ({ ini, size = 30, dark }) => <span className={cx("inline-grid place-items-center rounded-full font-semibold shrink-0 border-2 border-white", dark ? "bg-ink text-white" : "bg-gradient-to-br from-[#FFD9C4] to-[#FFB48C] text-ink")} style={{ width: size, height: size, fontSize: size * 0.36 }}>{ini}</span>;
function Tip({ label, children }) { return <span className="relative group inline-flex">{children}<span role="tooltip" className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 whitespace-nowrap rounded-lg bg-ink text-white text-[12px] font-medium px-2.5 py-1.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition z-50 shadow-lg">{label}</span></span>; }
function Toast({ t }) { return t ? <div className="fixed left-1/2 -translate-x-1/2 bottom-24 z-[80] pop" role="status"><div className="rounded-full bg-ink text-white text-[13px] font-medium px-5 py-3 shadow-2xl flex items-center gap-2.5"><Icon n="check" s={16} c="#F26522" />{t}</div></div> : null; }

function CopyRow({ label, value, icon }) {
  const [ok, setOk] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(value); } catch (e) { const a = document.createElement("textarea"); a.value = value; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (e2) {} a.remove(); } setOk(true); setTimeout(() => setOk(false), 1600); };
  return <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5">{label}</div>
    <div className="flex items-center gap-2 rounded-[16px] tile pl-3.5 pr-2 py-2"><span className="text-slate2 shrink-0"><Icon n={icon} s={16} /></span><span className="flex-1 min-w-0 font-mono text-[12.5px] sm:text-[13px] truncate" title={value}>{value}</span>
      <button onClick={copy} aria-label={"Copy " + label} className={cx("h-9 px-3.5 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 shrink-0 transition", ok ? "bg-ink text-white" : "bg-tangerine text-white hover:bg-tangerine-hover")}><Icon n={ok ? "check" : "copy"} s={14} c="#fff" />{ok ? "Copied" : "Copy"}</button></div></div>;
}
function ProjectModal({ proj, onCreate, onClose }) {
  const [name, setName] = useState(""); const view = !!proj;
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  const slug = view ? proj.slug : slugOf(name || "new project"); const mail = view ? proj.mail : slug.replace(/-/g, "");
  const link = view ? proj.link : "raba7.adtechcorp.io/" + slug, email = view ? proj.email : mail + "@ideas.adtechcorp.io";
  return (
    <div className="fixed inset-0 z-[75] bg-ink/30 grid place-items-end sm:place-items-center p-0 sm:p-4" onClick={onClose}>
      <div className="w-full sm:max-w-[520px] bg-[#FBFBFA] rounded-t-[28px] sm:rounded-[28px] shadow-2xl p-5 sm:p-6 pop max-h-[92vh] overflow-y-auto" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={view ? "Project intake details" : "New project"}>
        <div className="flex items-start gap-3"><div className="flex-1"><h2 className="text-[18px] font-semibold tracking-tight">{view ? "Intake for this project" : "New project"}</h2><p className="text-[12.5px] text-slate2 mt-0.5 leading-snug">{view ? proj.name : "Name the project and RABA 7 creates a shareable intake link and a dedicated email address."}</p></div><button onClick={onClose} aria-label="Close" className="h-8 w-8 rounded-full hover:bg-ink/[.06] grid place-items-center"><Icon n="x" s={16} /></button></div>
        {!view && <div className="mt-4"><label className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver" htmlFor="pn">Project title</label><input id="pn" autoFocus value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && name.trim()) onCreate(name.trim()); }} placeholder="For example: Q1 Platform Reliability Sprint" className="mt-1.5 w-full h-12 rounded-[16px] border border-ink/15 bg-white px-4 text-[14.5px] outline-none focus:border-tangerine" /></div>}
        <div className="mt-4 space-y-3.5"><CopyRow label="Shareable intake link" value={link} icon="link" /><CopyRow label="Dedicated intake email" value={email} icon="mail" /></div>
        <p className="mt-3 text-[11.5px] text-silver leading-snug">Anyone you share these with can send ideas. Each one is checked for duplicates and ranked here. Demo addresses; no real mailbox is created.</p>
        {!view && <button onClick={() => name.trim() && onCreate(name.trim())} disabled={!name.trim()} className="mt-4 w-full h-12 rounded-full bg-tangerine text-white text-[14px] font-semibold hover:bg-tangerine-hover disabled:opacity-40">Create project</button>}
      </div>
    </div>
  );
}




/* ================= Drawer tabs ================= */
const LAB = "text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5";
function NewProjectTab({ onCreate, created, onCopy }) {
  const [name, setName] = useState(""); const [obj, setObj] = useState(""); const slug = slugOf(name || "new project");
  const go = () => { if (!name.trim()) return; onCreate(name.trim(), obj.trim()); setName(""); setObj(""); };
  return (
    <div className="space-y-3.5">
      <p className="text-[12.5px] text-slate2 leading-snug">Create a project to get its own intake link and email. The dashboard switches to it straight away.</p>
      <div><label className={LAB} htmlFor="np-name">Project title</label><input id="np-name" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && go()} placeholder="For example: Q1 Platform Reliability Sprint" className="w-full h-11 rounded-[14px] border border-ink/15 bg-white px-3.5 text-[13.5px] outline-none focus:border-tangerine" /></div>
      <div><label className={LAB} htmlFor="np-obj">Objective</label><textarea id="np-obj" value={obj} onChange={(e) => setObj(e.target.value)} rows={3} placeholder="What should this project collect ideas for?" className="w-full resize-none rounded-[14px] border border-ink/15 bg-white px-3.5 py-2.5 text-[13.5px] leading-snug outline-none focus:border-tangerine" /></div>
      <div className="rounded-[16px] tile px-3.5 py-3 text-[12px] leading-snug"><div className="text-silver font-semibold uppercase tracking-[.08em] text-[10.5px] mb-1">Will be created</div><div className="font-mono break-all">raba7.adtechcorp.io/{slug}</div><div className="font-mono break-all">{slug.replace(/-/g, "")}@ideas.adtechcorp.io</div></div>
      <button onClick={go} disabled={!name.trim()} className="w-full h-11 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-40 inline-flex items-center justify-center gap-2"><Icon n="plus" s={16} c="#fff" />Create project</button>
      {created && <div className="rounded-[18px] bg-ink text-white p-3.5 pop"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine">Created and active</div><div className="text-[13.5px] font-semibold mt-0.5">{created.name}</div>
        {[["Intake link", created.link, "intake link"], ["Intake email", created.email, "intake email"]].map(([l, v, w]) => <div key={l} className="mt-2"><div className="text-[10.5px] text-white/50">{l}</div><div className="flex items-center gap-2"><span className="font-mono text-[12px] flex-1 min-w-0 truncate" title={v}>{v}</span><button onClick={() => onCopy(v, w)} aria-label={"Copy " + w} className="h-8 px-3 rounded-full bg-tangerine text-white text-[11.5px] font-semibold inline-flex items-center gap-1 shrink-0"><Icon n="copy" s={12} c="#fff" />Copy</button></div></div>)}</div>}
    </div>
  );
}
function ChatTab({ analyse, addIdea }) {
  const [msgs, setMsgs] = useState([{ r: "bot", t: "Tell me an idea in a sentence or two. I will tidy it up, check it against the ideas already here and add it to the dashboard when you say so." }]);
  const [v, setV] = useState(""); const [draft, setDraft] = useState(""); const [busy, setBusy] = useState(false); const end = useRef(null);
  useEffect(() => { end.current && end.current.scrollIntoView({ block: "end" }); }, [msgs, busy]);
  const push = (m) => setMsgs((x) => [...x, m]);
  const send = () => {
    const t = v.trim(); if (!t || busy) return; setV(""); push({ r: "me", t }); const next = draft ? draft.replace(/[.\s]+$/, "") + ". " + t : t; setBusy(true);
    setTimeout(() => {
      const a = analyse(next); setBusy(false); setDraft(next);
      if (a.est.vague) push({ r: "bot", t: "That is still a little thin to rank. Who would use it, and what should improve (time, cost or risk)?" });
      else push({ r: "bot", t: "Here is how I read it.", card: { text: a.clean, topic: a.est.group, joins: a.joins, near: a.near && a.near.j.pct >= 0.25 && a.near.j.shared.length >= 2 ? a.near.c : null, hidden: a.hidden } });
    }, 650);
  };
  const add = (c) => { addIdea(c.text, "Chat"); setDraft(""); push({ r: "bot", t: "Added to the dashboard." + (c.joins ? " It matched the booking cluster, so it joined that group." : "") }); };
  const refine = () => push({ r: "bot", t: "Tell me what to change or add. I will merge it into the idea before it goes on the dashboard." });
  return (
    <div className="flex flex-col h-full -mx-3 -mb-3">
      <div className="flex-1 overflow-y-auto px-3 space-y-2.5" aria-live="polite">
        {msgs.map((m, i) => <div key={i} className={cx("flex", m.r === "me" ? "justify-end" : "justify-start")}><div className={cx("max-w-[92%] rounded-[18px] px-3.5 py-2.5 text-[13px] leading-snug", m.r === "me" ? "bg-ink text-white rounded-br-md" : "bg-white border border-ink/10 rounded-bl-md")}>{m.t}
          {m.card && <div className="mt-2 rounded-[14px] bg-ink/[.04] p-2.5 space-y-1.5"><div className="text-[12.5px] font-semibold leading-snug">{m.card.text.length > 160 ? m.card.text.slice(0, 158) + "..." : m.card.text}</div><div className="flex flex-wrap gap-1.5"><Pill tone="line">{m.card.topic}</Pill>{m.card.near ? <Pill tone="amber">Near match: {m.card.near.id}</Pill> : <Pill tone="slate">No duplicate found</Pill>}{m.card.hidden && <Pill tone="tint">Sensitive values hidden</Pill>}</div>
            <div className="flex gap-2 pt-1"><button onClick={() => add(m.card)} className="h-8 px-3.5 rounded-full bg-tangerine text-white text-[12px] font-semibold hover:bg-tangerine-hover">Add to dashboard</button><button onClick={refine} className="h-8 px-3.5 rounded-full border border-ink/15 bg-white text-[12px] font-semibold hover:border-tangerine">Refine</button></div></div>}
        </div></div>)}
        {busy && <div className="flex justify-start"><div className="rounded-[18px] rounded-bl-md bg-white border border-ink/10 px-4 py-3 flex gap-1" aria-label="RABA 7 is typing">{[0, 1, 2].map((k) => <span key={k} className="h-1.5 w-1.5 rounded-full bg-silver animate-pulse" style={{ animationDelay: k * 160 + "ms" }} />)}</div></div>}
        <div ref={end} />
      </div>
      <div className="p-3 pt-2"><div className="rounded-[20px] tile p-2 flex items-end gap-2"><textarea value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} rows={2} placeholder={draft ? "Refine the idea..." : "Describe a raw idea..."} aria-label="Message RABA 7" className="flex-1 resize-none bg-transparent outline-none text-[13.5px] leading-snug p-1.5" /><button onClick={send} disabled={!v.trim() || busy} aria-label="Send" className="h-9 w-9 rounded-full bg-tangerine text-white grid place-items-center disabled:opacity-30 shrink-0"><Icon n="send" s={17} c="#fff" /></button></div></div>
    </div>
  );
}
function MeetingTab({ capture, done }) {
  const [plat, setPlat] = useState("Teams"); const [joined, setJoined] = useState(false); const [lines, setLines] = useState([]); const [run, setRun] = useState(false); const [card, setCard] = useState(false);
  const sim = async () => { setRun(true); setLines([]); setCard(false); for (let i = 0; i < MEETING.length; i++) { await new Promise((r) => setTimeout(r, 800)); setLines((l) => [...l, MEETING[i]]); } await new Promise((r) => setTimeout(r, 700)); setCard(true); await new Promise((r) => setTimeout(r, 1200)); setRun(false); capture(); };
  return (
    <div className="space-y-3">
      {!joined ? <>
        <p className="text-[12.5px] text-slate2 leading-snug">RABA 7 joins the call as a silent note-taker, spots ideas as people speak and adds them to the dashboard.</p>
        <div className="flex gap-1.5" role="group" aria-label="Meeting platform">{["Teams", "Google Meet"].map((p) => <button key={p} onClick={() => setPlat(p)} aria-pressed={plat === p} className={cx("flex-1 h-9 rounded-full text-[12px] font-semibold border transition", plat === p ? "bg-ink text-white border-ink" : "border-ink/15 text-slate2 hover:bg-ink/[.04]")}>{p}</button>)}</div>
        <button onClick={() => setJoined(true)} className="w-full h-11 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover">Invite RABA 7 to the {plat === "Teams" ? "Teams" : "Meet"} call</button></> : <>
        <div className="flex items-center gap-2 rounded-full bg-ink text-white px-3.5 h-10 text-[12.5px] font-semibold"><span className="h-2 w-2 rounded-full bg-tangerine live-dot" />RABA 7 joined · {plat}</div>
        <button onClick={sim} disabled={run || done} className="w-full h-11 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine disabled:opacity-50 disabled:cursor-default">{done ? "Idea captured and added" : run ? "Listening..." : "Simulate Live Meeting Transcript"}</button>
        {lines.length > 0 && <div className="rounded-[18px] tile p-3 space-y-2 max-h-[230px] overflow-y-auto" aria-live="polite">{lines.map(([w, t], i) => <div key={i} className="text-[12px] leading-snug rise"><b>{w}: </b><span className="text-slate2">{t}</span></div>)}</div>}
        {card && <div className="rounded-[18px] bg-ink text-white p-3.5 pop"><div className="text-[11px] text-tangerine font-semibold uppercase tracking-[.08em] flex items-center gap-1.5"><Icon n="spark" s={13} c="#F26522" />Idea extracted</div><div className="text-[13px] font-semibold mt-1 leading-snug">Morning Teams digest of failed nightly regression runs</div><div className="text-[12px] text-white/70 mt-1">Raised by Karthik Reddy · adding to the dashboard</div></div>}
        <button onClick={() => { setJoined(false); setLines([]); setCard(false); }} className="text-[12px] text-slate2 underline underline-offset-2">Remove RABA 7 from the call</button></>}
    </div>
  );
}
function LibraryTab({ q, setQ, showIdea }) {
  const [kind, setKind] = useState("All"); const kinds = ["All", "Client project", "Code module", "Jira ticket"];
  const term = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = LIB.filter((l) => (kind === "All" || l.kind === kind) && term.every((w) => (l.id + " " + l.kind + " " + l.desc + " " + l.tags.join(" ") + " " + l.rel.join(" ")).toLowerCase().includes(w)));
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 h-10 rounded-full tile px-3.5"><span className="text-slate2"><Icon n="search" s={15} /></span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects, modules, tickets..." aria-label="Search the AdTech library" className="flex-1 min-w-0 bg-transparent outline-none text-[13px]" />{q && <button onClick={() => setQ("")} aria-label="Clear library search" className="text-silver hover:text-ink"><Icon n="x" s={14} /></button>}</div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Library type">{kinds.map((k) => <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k} className={cx("h-7 px-3 rounded-full text-[11.5px] font-semibold border", kind === k ? "bg-ink text-white border-ink" : "border-ink/15 text-slate2 hover:bg-ink/[.04]")}>{k}</button>)}</div>
      <div className="space-y-2">{list.length === 0 && <div className="text-[12.5px] text-slate2 py-6 text-center">Nothing in the library matches. Try a ticket ID or a keyword.</div>}
        {list.map((l) => <div key={l.id} className="rounded-[16px] bg-white border border-ink/10 px-3.5 py-3"><div className="flex items-center gap-2"><span className="text-[13px] font-semibold font-mono break-all flex-1">{l.title}</span><Pill tone={l.kind === "Jira ticket" ? "slate" : l.kind === "Code module" ? "tint" : "line"}>{l.kind}</Pill></div><p className="text-[12.5px] text-slate2 leading-snug mt-1">{l.desc}</p><div className="flex flex-wrap gap-1.5 mt-2">{l.rel.map((r) => <button key={r} onClick={() => showIdea(r)} className="h-6 px-2.5 rounded-full bg-tangerine/12 text-tangerine-hover text-[11px] font-semibold hover:bg-tangerine/20" title={"Show " + r + " on the dashboard"}>Related: {r}</button>)}</div></div>)}</div>
      <p className="text-[11px] text-silver leading-snug">Sample library entries for the demo. The live library connects to ADTECH's internal systems.</p>
    </div>
  );
}
const TABS = [["new", "plus", "+ New", "New Project"], ["chat", "chat", "Chat", "RABA 7 Chat"], ["meet", "meet", "Meeting", "Meeting Bot"], ["lib", "book", "Library", "AdTech Library"]];
function Drawer({ open, tab, setTab, setOpen, children }) {
  return (<>
    {open && <div className="fixed inset-0 z-40 bg-ink/25 md:hidden" onClick={() => setOpen(false)} />}
    <aside aria-label="Sidebar drawer" aria-hidden={!open} className={cx("fixed md:static inset-y-0 left-0 z-50 md:z-20 shrink-0 overflow-hidden glass-strong border-r border-white/70 transition-[transform,width,visibility] duration-300 ease-out w-[300px]", open ? "translate-x-0 md:w-[300px] visible" : "-translate-x-full md:translate-x-0 md:w-0 invisible border-r-0")}>
      <div className="w-[300px] h-full flex flex-col">
        <div className="md:hidden h-12 shrink-0 px-4 flex items-center justify-between border-b border-ink/8"><span className="text-[13px] font-semibold">RABA 7 menu</span><button onClick={() => setOpen(false)} aria-label="Close sidebar" className="h-8 w-8 rounded-lg hover:bg-ink/[.07] grid place-items-center"><Icon n="x" s={16} /></button></div>
        <div className="p-3 pb-0"><div className="flex rounded-full bg-ink/[.06] p-1" role="tablist" aria-label="Sidebar tabs">{TABS.map(([k, , l, full]) => <button key={k} role="tab" aria-selected={tab === k} aria-label={full} title={full} onClick={() => setTab(k)} className={cx("flex-1 h-8 rounded-full text-[11.5px] font-semibold transition whitespace-nowrap", tab === k ? "bg-white shadow text-ink" : "text-slate2 hover:text-ink")}>{l}</button>)}</div><div className="text-[13px] font-semibold mt-3 px-0.5">{(TABS.find((t) => t[0] === tab) || [])[3]}</div></div>
        <div className="flex-1 min-h-0 overflow-y-auto p-3">{children}</div>
      </div>
    </aside>
  </>);
}

/* ================= KPI ================= */
function Kpi({ icon, label, value, sub, tone, flash, onClick, hint }) {
  const col = tone === "amber" ? "text-[#B45309]" : tone === "green" ? "text-[#047857]" : "text-slate2";
  const dot = tone === "amber" ? "bg-[#F59E0B]" : tone === "green" ? "bg-[#10B981]" : "bg-silver";
  const Tag = onClick ? "button" : "div";
  return (
    <Tag onClick={onClick} title={hint} className={cx("text-left rounded-[20px] bg-white/80 border p-3 sm:p-4 flex items-center gap-3 sm:block min-w-0", tone === "amber" ? "border-[#F59E0B]/40" : "border-white", onClick && "hover:-translate-y-0.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tangerine/60", flash && "kpi-flash")}>
      <div className="hidden sm:flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.08em] text-slate2"><span className="h-6 w-6 rounded-lg bg-ink/[.06] grid place-items-center text-ink"><Icon n={icon} s={13} /></span><span className="truncate">{label}</span></div>
      <div className="sm:mt-1.5 flex items-baseline gap-1 shrink-0"><span className="dot-font text-[30px] sm:text-[36px] leading-none tracking-tight">{value}</span></div>
      <div className="min-w-0 sm:mt-1"><div className="sm:hidden text-[11px] font-semibold uppercase tracking-[.06em] text-slate2 leading-tight">{label}</div><div className={cx("text-[11.5px] sm:text-[12px] leading-snug font-medium flex items-center gap-1.5", col)}><span className={cx("h-1.5 w-1.5 rounded-full shrink-0", dot)} /><span className="truncate">{sub}</span></div></div>
    </Tag>
  );
}
function Preview({ cluster }) {
  return (
    <div className="mt-3 rise rounded-[20px] bg-white/70 border border-tangerine/25 p-3.5 sm:p-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">{cluster.map((m) => <div key={m.id} className="rounded-[16px] bg-white border border-ink/10 px-3 py-2.5"><div className="flex items-center gap-2"><Avatar ini={m.ini} size={24} /><span className="text-[12.5px] font-semibold">{m.who}</span></div><div className="font-mono text-[11px] text-tangerine-hover mt-1.5">{m.id} · {m.score}</div><div className="text-[12.5px] text-slate2 leading-snug">{m.title}</div></div>)}</div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]"><span className="font-semibold text-slate2">Shared ground:</span>{[...SHARED, ...(cluster.length > 3 ? ["Downtime alert"] : [])].map((s) => <Pill key={s} tone="tint">{s}</Pill>)}</div>
      <div className="mt-2.5 text-[12.5px] text-slate2">If merged, these become <b className="text-ink">{FTITLE}</b> (<span className="font-mono">{FID}</span>) with a score of <b className="text-ink">{FSCORE}</b>.</div>
    </div>
  );
}

/* ================= Cards ================= */
const PS = ({ k, v }) => <div className="min-w-0"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">{k}</div><p className="text-[13px] leading-snug text-slate2 mt-0.5">{v}</p></div>;
function Clarify({ c, onDone }) {
  const Q = c.id === "IDEA-008" ? RQ8 : RQG; const [i, setI] = useState(0); const [a, setA] = useState([]); const [busy, setBusy] = useState(false);
  const pick = (o) => { const n = [...a, o]; setA(n); if (n.length === 3) { setBusy(true); setTimeout(() => onDone(n), 900); } else setI(i + 1); };
  return <div className="mt-3 rounded-[18px] bg-white border border-tangerine/25 p-3.5 rise">{busy ? <div className="flex items-center gap-2.5 text-[13.5px] font-medium"><span className="h-4 w-4 rounded-full border-2 border-tangerine border-t-transparent animate-spin" />Re-reading the idea with your answers...</div> : <><div className="flex gap-1.5 mb-2" aria-hidden="true">{[0, 1, 2].map((k) => <span key={k} className={cx("h-1.5 flex-1 rounded-full", k < a.length ? "bg-tangerine" : k === i ? "bg-tangerine/40" : "bg-ink/10")} />)}</div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver">Question {i + 1} of 3</div><div className="text-[14.5px] font-semibold mb-2">{Q[i][0]}</div><div className="flex flex-wrap gap-2">{Q[i][1].map((o) => <button key={o} onClick={() => pick(o)} className="h-9 px-3.5 rounded-full bg-white border border-ink/12 text-[13px] font-medium hover:border-tangerine hover:text-tangerine-hover">{o}</button>)}</div></>}</div>;
}
function Decide({ onDone, onCancel }) {
  return <div className="mt-3 rounded-[18px] bg-white border border-tangerine/25 p-3.5 rise"><div className="text-[13.5px] font-semibold mb-2">Record the Admin / HR decision</div><div className="flex flex-wrap gap-2">{DECISIONS.map((o) => <button key={o} onClick={() => onDone(o)} className="h-9 px-3.5 rounded-full bg-white border border-ink/12 text-[13px] font-medium hover:border-tangerine hover:text-tangerine-hover">{o}</button>)}<button onClick={onCancel} className="h-9 px-3 text-[12.5px] text-slate2 underline underline-offset-2">Cancel</button></div></div>;
}
function Related({ c, openLib }) {
  const rel = LIB.filter((l) => l.rel.some((r) => (c.fusion ? c.members.some((m) => m.id === r) : r === c.id))).slice(0, 3);
  if (!rel.length) return null;
  return <div className="mt-3 flex items-center gap-1.5 flex-wrap"><span className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Reuse</span>{rel.map((l) => <button key={l.id} onClick={() => openLib(l.id)} className="h-6 px-2.5 rounded-full border border-ink/12 bg-white/70 text-[11px] font-mono text-slate2 hover:border-tangerine hover:text-tangerine-hover" title={l.desc}>{l.title}</button>)}</div>;
}
function Head({ c, rank, held, scored }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="flex-1 min-w-0 flex items-center gap-1.5 flex-wrap">
        {rank && <span className="inline-flex items-center h-[26px] px-2.5 rounded-full bg-tangerine text-white text-[12.5px] font-bold dot-font tracking-tight rank-pop">#{rank}</span>}
        <span className="inline-flex items-center h-[24px] px-2.5 rounded-full bg-ink text-white font-mono text-[11px] font-medium">{c.id}</span>
        {c.src && !c.fusion && <span className="inline-flex items-center gap-1 h-[22px] rounded-full border border-ink/10 bg-white/70 px-2 text-[11px] font-medium text-slate2"><Icon n={SRC_ICON[c.src]} s={11} />{c.src}</span>}
        {c.fusion && <Pill tone="orange">{c.members.length} ideas merged</Pill>}
      </div>
      <div className="text-right shrink-0">{scored ? <><div className={cx("dot-font text-[30px] leading-none", c.fusion && "text-tangerine")}>{c.score}</div><div className="text-[10px] uppercase tracking-[.08em] text-silver mt-0.5">{c.fusion ? "Fused score" : "Score"}</div></> : <div className="text-[11px] font-semibold text-[#B45309] leading-tight pt-0.5">Not<br />scored</div>}</div>
    </div>
  );
}
function IdeaCard({ c, rank, x }) {
  const held = isHeld(c); const scored = !c.noscore && !held; const overlap = c.cluster && !x.isMerged;
  const [admin, clar] = [c.attention === "admin", c.attention === "clarify"];
  return (
    <article data-rowid={c.id} data-member={overlap ? "1" : undefined} style={x.style} className={cx("h-full rounded-[22px] bg-white/85 border p-4 sm:p-5 flex flex-col transition-shadow", held ? "border-[#F59E0B]/55 shadow-[0_6px_24px_rgba(245,158,11,.14)]" : rank ? "border-tangerine/50 shadow-[0_8px_28px_rgba(242,101,34,.12)]" : "border-white", x.cls, x.fresh && "fresh-ring", x.flash && "attn-flash")}>
      <Head c={c} rank={rank} held={held} scored={scored} />
      <h4 className="mt-2.5 text-[15.5px] font-semibold leading-snug">{c.title}</h4>
      <div className="mt-1.5 flex items-center gap-2 text-[12px] text-slate2 flex-wrap"><Avatar ini={c.ini} size={22} /><span>{c.who}, {c.city}</span><Pill tone="line" className="!h-[20px] !text-[10.5px]">{c.topic}</Pill></div>
      {held && <div className="mt-2.5"><Pill tone="amber"><Icon n="flag" s={12} />Needs Attention • {admin ? "Human Decision" : "Clarify Spec"}</Pill></div>}
      <div className="mt-3 space-y-2.5"><PS k="Problem" v={c.problem || c.desc} />{(c.solution || overlap) && <PS k="Solution" v={c.solution || "Part of the booking cluster; it can be merged with the overlapping ideas."} />}</div>
      {held && <div className="mt-3 rounded-[14px] bg-[#FFFBEB] border border-[#F59E0B]/25 px-3.5 py-2.5 text-[12.5px] leading-snug text-[#92400E]"><b>AI note:</b> {c.note}</div>}
      {c.decision && <div className="mt-3 rounded-[14px] bg-[#ECFDF5] border border-[#10B981]/25 px-3.5 py-2.5 text-[12.5px] text-[#047857]"><b>Decision recorded:</b> {c.decision}, by {c.decidedBy}.</div>}
      <Related c={c} openLib={x.openLib} />
      <div className="mt-auto pt-3.5 flex items-center gap-2 flex-wrap">
        {overlap ? <Pill tone="amber">Overlap · can be merged</Pill> : held ? null : <Pill tone={/Quick/.test(c.status || "") ? "orange" : /Ready/.test(c.status || "") ? "ink" : "line"}>{c.status || "Submitted"}</Pill>}
        {c.badge && !held && <Pill tone="tint">{c.badge}</Pill>}
        <span className="flex-1" />
        {held && admin && <button onClick={() => x.record(c.id)} className={cx("h-9 px-4 rounded-full text-[12.5px] font-semibold", x.isAdmin ? "bg-tangerine text-white hover:bg-tangerine-hover" : "bg-ink/[.07] text-slate2")} title={x.isAdmin ? "" : "Only the Admin can record this decision"}>Record Admin Decision</button>}
        {held && clar && <button onClick={() => x.record(c.id)} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover">Rescue / Clarify</button>}
      </div>
      {x.panel === c.id && held && (admin ? <Decide onDone={(d) => x.decide(c.id, d)} onCancel={() => x.record(c.id)} /> : <Clarify c={c} onDone={(a) => x.clarify(c.id, a)} />)}
    </article>
  );
}
function MergedCard({ f, rank, acc, setAcc, onUndo, x }) {
  const best = Math.max(...f.members.map((m) => m.score));
  return (
    <article data-rowid={f.id} style={x.style} className={cx("h-full rounded-[22px] p-4 sm:p-5 border border-tangerine/40 bg-gradient-to-br from-tangerine/[.10] via-white/90 to-white/85 shadow-[0_10px_32px_rgba(242,101,34,.14)] flex flex-col", x.cls, x.fresh && "fresh-ring")}>
      <Head c={f} rank={rank} scored />
      <h4 className="mt-2.5 text-[16.5px] font-semibold leading-snug">{f.title}</h4>
      <div className="mt-2 flex items-center gap-1.5 flex-wrap" aria-label="Co-authors">{f.members.map((m, i) => <React.Fragment key={m.id}>{i > 0 && <span className="text-silver text-[12px]">•</span>}<span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold"><Avatar ini={m.ini} size={22} />{m.who}</span></React.Fragment>)}</div>
      <div className="mt-3 space-y-2.5"><PS k="Combined problem" v={FPROBLEM} /><PS k="Combined AI solution" v={FSOLUTION} /></div>
      <div className="mt-2.5"><span className="inline-flex items-center gap-2 h-8 rounded-full bg-ink text-white px-3.5 text-[12.5px] font-semibold"><Icon n="coin" s={14} c="#F26522" />Saves 5 hrs/wk + 25% cloud spend</span></div>
      <Related c={f} openLib={x.openLib} />
      <div className="mt-auto pt-3.5 flex items-center gap-2 flex-wrap">
        <Pill tone="ink">Ready for Review</Pill><span className="flex-1" />
        <button onClick={() => setAcc(!acc)} aria-expanded={acc} className="h-9 px-3.5 rounded-full bg-white border border-ink/15 text-[12.5px] font-semibold inline-flex items-center gap-1.5 hover:border-tangerine">View {f.members.length} Merged Ideas<span className={cx("transition", acc && "rotate-180")}><Icon n="down" s={13} /></span></button>
        <button onClick={onUndo} disabled={x.busy} className="h-9 px-3 rounded-full text-[12.5px] font-semibold text-slate2 hover:text-ink hover:bg-ink/[.06] inline-flex items-center gap-1.5 disabled:opacity-50"><Icon n="undo" s={14} />Undo Merge</button>
      </div>
      {acc && <div className="mt-3 space-y-2 rise">{f.members.map((m) => <div key={m.id} className="rounded-[16px] bg-white border border-ink/10 px-3.5 py-2.5"><div className="flex items-center gap-2"><Avatar ini={m.ini} size={24} /><div className="min-w-0 flex-1"><span className="text-[12.5px] font-semibold">{m.who}</span> <span className="font-mono text-[11px] text-tangerine-hover">{m.id}</span></div><span className="dot-font text-[22px] leading-none">{m.score}</span></div><p className="text-[12.5px] text-slate2 leading-snug mt-1.5">{m.desc || m.title}</p></div>)}
        <div className="text-[12px] text-slate2 flex items-center gap-1.5 flex-wrap">Score lift <b className="text-ink">{f.members.map((m) => m.score).join(" · ")}</b><span className="text-tangerine"><Icon n="arrow" s={14} /></span><b className="text-tangerine-hover">{f.score}</b><span>(+{f.score - best} over the best single idea)</span></div></div>}
    </article>
  );
}

/* ================= App ================= */
function App() {
  const [role, setRole] = useState("admin"); const [roleOpen, setRoleOpen] = useState(false);
  const [open, setOpen] = useState(false); const [tab, setTab] = useState("chat");
  const [projects, setProjects] = useState([DEFAULT_PROJECT]); const [pid, setPid] = useState("p1"); const [pdd, setPdd] = useState(false); const [created, setCreated] = useState(null);
  const [bank, setBank] = useState({ p1: { ideas: IDEAS0, merged: true } });
  const [topic, setTopic] = useState("All"); const [q, setQ] = useState(""); const [libQ, setLibQ] = useState(""); const [rankOn, setRankOn] = useState(false);
  const [acc, setAcc] = useState(false); const [preview, setPreview] = useState(false); const [panel, setPanel] = useState(null);
  const [fx, setFx] = useState(null); const [dys, setDys] = useState({}); const [toast, setToast] = useState(null); const [meetDone, setMeetDone] = useState(false);
  const [arrive, setArrive] = useState(null); const [fresh, setFresh] = useState(null); const [flash, setFlash] = useState([]);
  const idc = useRef(9); const tc = useRef(100); const simN = useRef(0); const gridRef = useRef(null); const prevPos = useRef({});
  const me = PERSONAS.find((p) => p.id === role); const proj = projects.find((p) => p.id === pid); const isAdmin = role === "admin";
  const P = bank[pid] || { ideas: [], merged: false }; const ideas = P.ideas;
  const setP = (f) => setBank((b) => ({ ...b, [pid]: f(b[pid] || { ideas: [], merged: false }) }));
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(null), 2700); };
  const patch = (id, o) => setP((p) => ({ ...p, ideas: p.ideas.map((i) => (i.id === id ? { ...i, ...o } : i)) }));
  const mobile = () => window.innerWidth < 768;

  const cluster = ideas.filter((i) => i.cluster); const canMerge = cluster.length >= 2; const isMerged = P.merged && canMerge;
  const fusion = isMerged ? { id: FID, title: FTITLE, topic: "Environments", score: FSCORE, fusion: true, members: cluster, t: Math.min(...cluster.map((c) => c.t)), status: "Ready for Review" } : null;
  const concepts = isMerged ? [fusion, ...ideas.filter((i) => !i.cluster)] : ideas;
  const inTopic = (c) => topic === "All" || c.topic === topic;
  const hay = (c) => [c.id, c.title, c.who, c.city, c.topic, c.status, c.problem, c.desc, c.solution, c.src, ...(c.fusion ? c.members.flatMap((m) => [m.id, m.who, m.title]) : [])].join(" ").toLowerCase();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const scope = concepts.filter(inTopic).sort((a, b) => a.t - b.t);
  const visible = scope.filter((c) => terms.every((w) => hay(c).includes(w)));
  const eligible = visible.filter((c) => !isHeld(c) && !c.noscore).sort((a, b) => b.score - a.score || a.t - b.t);
  const top3 = rankOn ? eligible.slice(0, 3) : []; const rankOf = {}; top3.forEach((c, i) => (rankOf[c.id] = i + 1));
  const order = rankOn ? [...top3, ...visible.filter((c) => !rankOf[c.id])] : visible;
  const rawScope = ideas.filter(inTopic), clScope = cluster.filter(inTopic), attnList = ideas.filter((i) => isHeld(i) && inTopic(i));
  const total = rawScope.length, dm = isMerged ? clScope.length : 0, ready = !isMerged && canMerge ? clScope.length : 0, active = scope.length;
  const k = [useCount(total), useCount(dm), useCount(active), useCount(attnList.length)]; const kf = [useChanged(total), useChanged(dm), useChanged(active), useChanged(attnList.length)];
  const srcCount = new Set(rawScope.map((i) => i.src)).size;

  // FLIP: glide cards to their new places when the order changes
  const orderKey = order.map((c) => c.id).join("|") + "|" + rankOn;
  React.useLayoutEffect(() => { const g = gridRef.current; if (!g) return; const gr = g.getBoundingClientRect(); const now = {}; [...g.querySelectorAll("[data-cell]")].forEach((el) => { const r = el.getBoundingClientRect(); now[el.dataset.cell] = { x: r.left - gr.left, y: r.top - gr.top }; const p = prevPos.current[el.dataset.cell]; if (p && (Math.abs(p.x - now[el.dataset.cell].x) > 2 || Math.abs(p.y - now[el.dataset.cell].y) > 2) && el.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.animate([{ transform: "translate(" + (p.x - now[el.dataset.cell].x) + "px," + (p.y - now[el.dataset.cell].y) + "px)" }, { transform: "none" }], { duration: 460, easing: "cubic-bezier(.2,.8,.2,1)" }); }); prevPos.current = now; }, [orderKey]);
  useEffect(() => { if (!fresh) return; const el = document.querySelector('[data-cell="' + fresh + '"]'); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); const t = setTimeout(() => setFresh(null), 3500); return () => clearTimeout(t); }, [fresh]);

  const measure = () => { const g = gridRef.current; const els = g ? [...g.querySelectorAll("[data-member]")] : []; if (!els.length) return {}; const f0 = els[0].getBoundingClientRect(); const m = {}; els.forEach((el) => { const r = el.getBoundingClientRect(); m[el.dataset.rowid] = { x: Math.round(f0.left - r.left), y: Math.round(f0.top - r.top) }; }); return m; };
  const doMerge = () => { if (fx || !canMerge) return; setDys(measure()); setFx("out"); setTimeout(() => { setP((p) => ({ ...p, merged: true })); setFx("in"); setAcc(true); setPreview(false); setFresh(FID); say("Merged " + clScope.length + " ideas into " + FID + " (score " + FSCORE + ")."); setTimeout(() => setFx(null), 1500); }, 740); };
  const undo = () => { if (fx) return; setFx("split"); setTimeout(() => { setP((p) => ({ ...p, merged: false })); setFx("apart"); say("Merge undone: " + cluster.length + " separate ideas again."); setTimeout(() => setFx(null), 1100); }, 500); };

  const analyse = (text) => { const clean = redact(text); const est = quickEstimate(clean); const near = ideas.map((c) => ({ c, j: jac(clean, c.title + " " + (c.desc || "")) })).sort((a, b) => b.j.pct - a.j.pct)[0]; const joins = !!((near && near.j.pct >= 0.25 && near.j.shared.length >= 2 && near.c.cluster) || (/(staging|test (server|environment))/i.test(clean) && /(lock|book|slack|alert|downtime|teardown)/i.test(clean))); return { clean, est, near, joins, hidden: clean !== text }; };
  const addIdea = (text, via, person) => {
    const who = person || { ini: me.ini, who: me.name, city: me.city }; const a = analyse(text); const { clean, est, near, joins } = a;
    const id = "IDEA-" + String(idc.current++).padStart(3, "0"); const title = clean.replace(/\s+/g, " ").trim().replace(/^./, (m) => m.toUpperCase()); const t = title.length > 78 ? title.slice(0, 76) + "..." : title;
    const vague = !joins && est.vague; const score = person && person.score ? person.score : joins ? Math.min(est.score, 70) : est.score;
    const idea = { id, t: tc.current++, who: who.who, city: who.city, ini: who.ini, title: t, topic: joins ? "Environments" : est.group, src: srcOf(via), score, cluster: !!joins, keep: person && person.keep, desc: person && person.desc ? person.desc : clean, problem: joins ? undefined : clean, solution: joins ? undefined : "Quick keyword estimate only; a fuller AI review is pending.", status: "Submitted", ...(vague ? { attention: "clarify", note: "Input too vague for autonomous scoring. A person needs to clarify the spec." } : {}), badge: !joins && !vague && near && near.j.pct >= 0.3 ? "Possible match " + near.c.id : undefined };
    setP((p) => ({ ...p, ideas: [...p.ideas, idea] })); setTopic("All"); setQ("");
    const msg = joins ? (isMerged ? "Duplicate match: joined " + FID + "." : "Duplicate match with the booking cluster: " + (cluster.length + 1) + " overlaps.") : vague ? id + " is too vague to rank. It needs a person." : id + " added (quick estimate " + score + ").";
    say(msg); setFresh(joins && isMerged ? FID : id); if (mobile()) setOpen(false);
  };
  const simulate = async () => { if (arrive) return; const s = INCOMING[simN.current++ % INCOMING.length]; setArrive({ ...s, step: 0 }); await new Promise((r) => setTimeout(r, 1300)); setArrive((a) => a && { ...a, step: 1 }); await new Promise((r) => setTimeout(r, 1000)); addIdea(s.text, "Email", { ini: s.ini, who: s.who, city: s.city, score: s.score, keep: s.keep, desc: s.desc }); setArrive(null); };
  const capture = () => { addIdea(MEETING_IDEA.text, "Meeting", MEETING_IDEA); setMeetDone(true); };
  const clarify = (id, a) => { const c = ideas.find((i) => i.id === id); const sc = c.id === "IDEA-008" ? 78 : Math.min(78, c.score + 36); patch(id, { resolved: true, attention: null, score: sc, status: "Ready for Review", ...(c.id === "IDEA-008" ? { problem: "Legacy billing and release-gate code has about 12% test coverage, so regressions reach QA late.", solution: "AI drafts first-version unit tests for the " + a[1] + "; " + a[0] + " review each one. Target: " + a[2] + "." } : { solution: "Clarified: for " + a[0] + ", starting with " + a[1] + "; success is " + a[2] + "." }) }); setPanel(null); say("Clarified. " + id + " now has a score of " + sc + "."); };
  const decide = (id, d) => { patch(id, { resolved: true, decision: d, decidedBy: me.name, status: "Decision recorded" }); setPanel(null); say("Decision recorded: " + d + "."); };
  const record = (id) => { const c = ideas.find((i) => i.id === id); if (c.attention === "admin" && !isAdmin) { say("Only the Admin can record this decision. Switch the role in the top right."); return; } setPanel(panel === id ? null : id); };
  const makeProject = (name, obj) => { const id = "p" + Date.now(), slug = slugOf(name); const np = { id, name, obj, slug, link: "raba7.adtechcorp.io/" + slug, email: slug.replace(/-/g, "") + "@ideas.adtechcorp.io" }; setProjects((p) => [...p, np]); setBank((b) => ({ ...b, [id]: { ideas: [], merged: false } })); setPid(id); setTopic("All"); setQ(""); setPreview(false); setMeetDone(false); setCreated(np); say("Project created and active: " + name + "."); };
  const copy = async (v, what) => { try { await navigator.clipboard.writeText(v); } catch (e) { const a = document.createElement("textarea"); a.value = v; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (e2) {} a.remove(); } say("Copied the " + what + "."); };
  const goAttn = () => { setTopic("All"); setQ(""); const ids = ideas.filter(isHeld).map((i) => i.id); if (!ids.length) { say("Nothing needs attention right now."); return; } setFlash(ids); setTimeout(() => { document.querySelector('[data-cell="' + ids[0] + '"]')?.scrollIntoView({ behavior: "smooth", block: "center" }); }, 120); setTimeout(() => setFlash([]), 2200); };
  const railClick = (k) => { if (open && tab === k) setOpen(false); else { setTab(k); setOpen(true); } };
  const showIdea = (id) => { setTopic("All"); setQ(id); if (mobile()) setOpen(false); say("Showing " + id + " on the dashboard."); };
  const openLib = (term) => { setLibQ(term); setTab("lib"); setOpen(true); };
  const switchProject = (id) => { setPid(id); setPdd(false); setTopic("All"); setQ(""); setPreview(false); setPanel(null); };

  const names = cluster.map((c) => c.id + " (" + c.who.split(" ")[0] + ")"); const nameList = names.length > 1 ? names.slice(0, -1).join(", ") + ", and " + names[names.length - 1] : names.join("");
  const showBanner = !isMerged && canMerge && clScope.length >= 2 && topic !== "Data & Security" && topic !== "Finance & Ops" && topic !== "Workplace";
  const searchBox = <div className="flex items-center gap-2 h-10 rounded-full bg-white/80 border border-white/90 pl-3.5 pr-2 w-full max-w-[460px] focus-within:ring-2 focus-within:ring-tangerine/50"><span className="text-slate2 shrink-0"><Icon n="search" s={16} /></span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search ideas, ticket IDs, authors, or topics..." aria-label="Search ideas" className="flex-1 min-w-0 bg-transparent outline-none text-[13px]" />{q && <button onClick={() => setQ("")} aria-label="Clear search" className="h-7 w-7 rounded-full hover:bg-ink/[.07] grid place-items-center text-slate2"><Icon n="x" s={14} /></button>}</div>;
  const railBtn = (k, ic, label) => <Tip key={k} label={label}><button onClick={() => railClick(k)} aria-label={label} aria-pressed={open && tab === k} className={cx("h-10 w-10 rounded-xl grid place-items-center transition", open && tab === k ? "bg-ink text-white" : k === "new" ? "bg-tangerine text-white hover:bg-tangerine-hover" : "text-slate2 hover:bg-ink/[.07]")}><Icon n={ic} s={19} c={k === "new" && !(open && tab === k) ? "#fff" : "currentColor"} /></button></Tip>;

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="shrink-0 glass border-b border-white/60 z-40">
        <div className="min-h-14 flex items-center gap-1.5 sm:gap-3 px-2 sm:px-4 py-1.5">
          <button onClick={() => setOpen(!open)} aria-label={open ? "Close sidebar" : "Open sidebar"} aria-expanded={open} className={cx("h-10 px-2.5 sm:px-3 rounded-xl flex items-center gap-2 shrink-0 transition", open ? "bg-ink text-white" : "text-slate2 hover:bg-ink/[.07]")}><Icon n="side" s={19} /><span className="hidden sm:inline text-[12.5px] font-semibold">Menu</span></button>
          <img src="assets/adtech-logo.svg" alt="ADTECH" className="shrink-0 hidden min-[420px]:block" style={{ height: 22 }} />
          <span className="rounded-full bg-white/70 backdrop-blur-xl border border-white/80 px-3 h-8 inline-flex items-center dot-font text-[15px] sm:text-[17px] leading-none shadow-sm whitespace-nowrap shrink-0">RABA 7</span>
          <div className="relative min-w-0 flex-1 xl:flex-none">
            <button onClick={() => setPdd(!pdd)} aria-haspopup="listbox" aria-expanded={pdd} className="h-10 max-w-full sm:max-w-[220px] rounded-full bg-white/70 border border-white/80 hover:bg-white pl-3.5 pr-2.5 flex items-center gap-2 text-left"><span className="truncate text-[13px] font-semibold min-w-0">{proj.name}</span><span className="shrink-0"><Icon n="down" s={14} c="#8E8E8A" /></span></button>
            {pdd && <><div className="fixed inset-0 z-40" onClick={() => setPdd(false)} /><div className="absolute left-0 top-12 w-[300px] z-50 rounded-[20px] glass-strong p-1.5 shadow-2xl pop" role="listbox">{projects.map((x) => <button key={x.id} role="option" aria-selected={x.id === pid} onClick={() => switchProject(x.id)} className={cx("w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl text-left hover:bg-ink/[.05]", x.id === pid && "bg-ink/[.05]")}><span className="flex-1 min-w-0"><span className="block text-[13.5px] font-semibold truncate">{x.name}</span>{x.obj && <span className="block text-[11px] text-silver truncate">{x.obj}</span>}</span><span className="text-[11px] text-silver shrink-0">{(bank[x.id] || { ideas: [] }).ideas.length} ideas</span>{x.id === pid && <Icon n="check" s={15} c="#F26522" />}</button>)}<button onClick={() => { setPdd(false); setTab("new"); setOpen(true); }} className="w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl text-left text-[13px] font-semibold text-tangerine-hover hover:bg-tangerine/10"><Icon n="plus" s={15} />New Project</button></div></>}
          </div>
          <div className="flex-1 hidden xl:flex items-center justify-center gap-2.5 min-w-0"><IntakeChip icon="link" value={proj.link} what="intake link" onCopy={copy} /><IntakeChip icon="mail" value={proj.email} what="intake email" onCopy={copy} />{searchBox}</div>
          <div className="relative shrink-0">
            <button onClick={() => setRoleOpen(!roleOpen)} aria-haspopup="listbox" aria-expanded={roleOpen} className="flex items-center gap-2 h-10 pl-1.5 pr-2.5 rounded-full bg-white/70 border border-white/80 hover:bg-white transition text-left"><Avatar ini={me.ini} size={30} dark /><span className="hidden sm:block leading-tight"><span className="block text-[12.5px] font-semibold">{me.role}: {me.name}</span><span className="block text-[10.5px] text-slate2">{me.title}, {me.city}</span></span><span className="sm:hidden text-[12px] font-semibold">{me.role}</span><Icon n="down" s={14} c="#8E8E8A" /></button>
            {roleOpen && <><div className="fixed inset-0 z-40" onClick={() => setRoleOpen(false)} /><div className="absolute right-0 top-12 w-[300px] rounded-[22px] glass-strong p-1.5 pop z-50 shadow-2xl" role="listbox">{PERSONAS.map((p) => <button key={p.id} role="option" aria-selected={p.id === role} onClick={() => { setRole(p.id); setRoleOpen(false); say("Viewing as " + p.name + " (" + p.role + ")."); }} className={cx("w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-ink/[.05]", p.id === role && "bg-ink/[.05]")}><Avatar ini={p.ini} size={34} dark /><span className="leading-tight flex-1"><span className="block text-[13.5px] font-semibold">{p.role}: {p.name}</span><span className="block text-[11.5px] text-slate2">{p.title}, {p.city}</span></span>{p.id === role && <Icon n="check" s={16} c="#F26522" />}</button>)}</div></>}
          </div>
        </div>
        <div className="xl:hidden px-2 sm:px-4 pb-2 flex items-center gap-2"><div className="hidden sm:flex gap-2"><IntakeChip icon="link" value={proj.link} what="intake link" onCopy={copy} /><IntakeChip icon="mail" value={proj.email} what="intake email" onCopy={copy} /></div><div className="sm:hidden flex gap-1.5 shrink-0"><button onClick={() => copy(proj.link, "intake link")} aria-label="Copy intake link" title={proj.link} className="h-10 w-10 rounded-full bg-white/80 border border-white/90 grid place-items-center text-slate2"><Icon n="link" s={16} /></button><button onClick={() => copy(proj.email, "intake email")} aria-label="Copy intake email" title={proj.email} className="h-10 w-10 rounded-full bg-white/80 border border-white/90 grid place-items-center text-slate2"><Icon n="mail" s={16} /></button></div><div className="flex-1 min-w-0">{searchBox}</div></div>
      </header>
      <div className="flex-1 min-h-0 flex">
        <nav className="hidden md:flex w-[56px] shrink-0 flex-col items-center py-3 gap-1.5 glass border-r border-white/60 z-30" aria-label="Sidebar rail">{TABS.map(([k, ic, , full]) => railBtn(k, ic, full))}</nav>
        <Drawer open={open} tab={tab} setTab={setTab} setOpen={setOpen}>
          <div className={tab === "new" ? "" : "hidden"}><NewProjectTab onCreate={makeProject} created={created} onCopy={copy} /></div>
          <div className={tab === "chat" ? "h-full" : "hidden"}><ChatTab analyse={analyse} addIdea={addIdea} /></div>
          <div className={tab === "meet" ? "" : "hidden"}><MeetingTab capture={capture} done={meetDone} /><div className="mt-4 rounded-[20px] bg-ink text-white p-3.5"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine">Incoming email</div><p className="text-[12px] text-white/70 leading-snug mt-1">Ideas sent to <span className="font-mono text-white/90 break-all">{proj.email}</span> arrive here and are checked for duplicates.</p><button onClick={simulate} disabled={!!arrive} className="mt-2.5 w-full h-10 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-60 inline-flex items-center justify-center gap-2"><Icon n="mail" s={15} c="#fff" />{arrive ? "Receiving..." : "Simulate New Email Idea"}</button>{arrive && <div className="mt-2.5 rounded-[14px] bg-white/10 p-3 text-[12px] leading-snug pop" aria-live="polite"><div className="flex items-center gap-1.5 text-white/60"><Icon n="mail" s={13} c="#F26522" />New email from <b className="text-white">{arrive.who}</b></div><div className="mt-1 font-semibold">{arrive.subject}</div><div className="mt-1.5 flex items-center gap-2 text-white/80">{arrive.step === 0 ? <><span className="h-3 w-3 rounded-full border-2 border-tangerine border-t-transparent animate-spin" />Checking for duplicates...</> : <><Icon n="check" s={13} c="#F26522" />Check done. Updating the dashboard.</>}</div></div>}</div></div>
          <div className={tab === "lib" ? "" : "hidden"}><LibraryTab q={libQ} setQ={setLibQ} showIdea={showIdea} /></div>
        </Drawer>
        <main className="flex-1 min-w-0 overflow-y-auto scroll-smooth relative">
          <div className="sticky top-0 z-20 glass-strong border-b border-white/70" role="region" aria-label="Live figures and controls">
            <div className="mx-auto max-w-[1440px] px-3 sm:px-6 py-2 sm:py-3 space-y-2 sm:space-y-2.5">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                <Kpi icon="funnel" label="Total Received" value={k[0]} sub={total ? "from " + srcCount + " source" + (srcCount > 1 ? "s" : "") : "No ideas yet"} flash={kf[0]} />
                <Kpi icon="spark" label="Duplicates Merged" value={k[1]} sub={isMerged && clScope.length ? "Consolidated into " + FID : ready ? ready + " overlaps ready" : "No overlaps"} tone={isMerged && clScope.length ? "green" : ready ? "amber" : null} flash={kf[1]} />
                <Kpi icon="doc" label="Active Unique Concepts" value={k[2]} sub={isMerged && clScope.length ? "Down from " + total + " raw ideas" : "Nothing merged"} flash={kf[2]} />
                <Kpi icon="flag" label="Needs Human Attention" value={k[3]} sub={attnList.length ? attnList.map((i) => i.id).join(" · ") : "All clear"} tone={attnList.length ? "amber" : "green"} flash={kf[3]} onClick={goAttn} hint="Show the ideas that need a person" />
              </div>
              <div className="flex items-center gap-2 md:gap-4">
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar min-w-0 flex-1" role="group" aria-label="Topic filters">{[["All", "All"], ["Environments", "Environments"], ["Data & Security", "Data & Security"], ["Finance & Ops", "Finance & Ops"], ["Workplace", "Workplace"]].map(([kk, l]) => <button key={kk} onClick={() => setTopic(kk)} aria-pressed={topic === kk} className={cx("shrink-0 h-9 px-3.5 rounded-full text-[12.5px] font-semibold border transition", topic === kk ? "bg-ink text-white border-ink" : "bg-white/70 border-white/80 text-slate2 hover:bg-white")}>{l}</button>)}</div>
                <div className="flex items-center gap-3 shrink-0"><span className="text-[12px] text-slate2 hidden lg:inline">{visible.length} of {scope.length} shown</span>
                  <button role="switch" aria-checked={rankOn} onClick={() => setRankOn(!rankOn)} className={cx("h-10 pl-3.5 sm:pl-4 pr-1.5 rounded-full border text-[13px] font-semibold inline-flex items-center gap-2 sm:gap-3 transition whitespace-nowrap", rankOn ? "bg-ink text-white border-ink" : "bg-white/80 border-ink/15 text-ink hover:border-tangerine")}><span className="sm:hidden">Top 3</span><span className="hidden sm:inline">Rank Top 3 Ideas</span><span className={cx("h-7 min-w-[50px] px-2.5 rounded-full grid place-items-center text-[11px] font-bold tracking-wide", rankOn ? "bg-tangerine text-white" : "bg-ink/[.08] text-slate2")}>{rankOn ? "ON" : "OFF"}</span></button></div>
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-[1440px] px-3 sm:px-6 pt-4 pb-14">
            {showBanner && <div className="mb-4 rounded-[22px] p-4 border border-tangerine/30 bg-gradient-to-br from-tangerine/[.14] via-white/70 to-white/60 backdrop-blur-xl shadow-[0_8px_30px_rgba(242,101,34,.10)] rise" aria-label="Re-merge suggestion">
              <div className="flex flex-col lg:flex-row lg:items-center gap-3.5"><div className="flex items-start gap-3 flex-1 min-w-0"><span className="h-10 w-10 rounded-xl bg-tangerine grid place-items-center shrink-0"><Icon n="spark" s={19} c="#fff" /></span><div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine-hover">Smart Merge suggestion</div><p className="text-[14px] sm:text-[15px] leading-snug mt-0.5"><b className="font-semibold">{cluster.length} ideas overlap ({cluster.length > 3 ? 82 : 84}% similarity):</b> {nameList}. They are shown separately; you can merge them again at any time.</p></div></div>
                <div className="flex flex-wrap gap-2.5 shrink-0"><button onClick={doMerge} disabled={!!fx} className="h-11 px-5 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-60 shadow-[0_6px_20px_rgba(242,101,34,.35)]">Merge {cluster.length} Ideas into {FID}</button><button onClick={() => setPreview(!preview)} aria-pressed={preview} className={cx("h-11 px-4 rounded-full border text-[13px] font-semibold", preview ? "bg-ink text-white border-ink" : "border-ink/15 bg-white/70 hover:bg-white")}>Preview Overlap</button></div></div>
              {preview && <Preview cluster={cluster} />}
            </div>}
            {visible.length === 0 ? <div className="rounded-[24px] glass px-6 py-14 text-center"><div className="text-[15px] font-semibold">{ideas.length === 0 ? "No ideas in this project yet" : "No ideas match"}</div><p className="text-[13px] text-slate2 mt-1">{ideas.length === 0 ? "Share the intake link or email, or add one from the sidebar." : "Try another search or topic."}</p>{(q || topic !== "All") && <button onClick={() => { setQ(""); setTopic("All"); }} className="mt-3 h-10 px-5 rounded-full bg-ink text-white text-[13px] font-semibold">Clear search and filters</button>}</div> :
            <div ref={gridRef} className="grid gap-3 sm:gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))]" aria-label="Ideas">
              {rankOn && <div className="col-span-full flex items-center gap-2 text-[12px] font-semibold text-slate2 uppercase tracking-[.08em]" data-label="1"><span className="h-px flex-1 bg-ink/10" /><span>{top3.length ? "Top " + top3.length + " in " + (topic === "All" ? "all topics" : topic) : "No idea is eligible to rank in this view"}</span><span className="h-px flex-1 bg-ink/10" /></div>}
              {order.map((c, i) => {
                const overlap = !isMerged && c.cluster;
                const cls = c.fusion ? (fx === "in" ? "fuse-in" : fx === "split" ? "split-out" : "") : overlap && fx === "out" ? "fuse-out" : overlap && fx === "apart" ? "row-in" : "";
                const style = overlap && fx === "out" ? { "--dx": (dys[c.id] || { x: 0 }).x + "px", "--dy": (dys[c.id] || { y: 0 }).y + "px", animationDelay: i * 30 + "ms" } : overlap && fx === "apart" ? { animationDelay: i * 90 + "ms" } : undefined;
                const x = { isMerged, cls, style, panel, isAdmin, busy: !!fx, fresh: fresh === c.id, flash: flash.includes(c.id), openLib, record, decide, clarify };
                const lead = rankOn && top3.length > 0 && top3.length < visible.length && i === top3.length;
                return (
                  <React.Fragment key={c.id}>
                    {lead && <div className="col-span-full flex items-center gap-2 text-[12px] font-semibold text-slate2 uppercase tracking-[.08em] mt-1" data-label="2"><span className="h-px flex-1 bg-ink/10" /><span>Other ideas</span><span className="h-px flex-1 bg-ink/10" /></div>}
                    <div data-cell={c.id} className="min-w-0">{c.fusion ? <MergedCard f={c} rank={rankOf[c.id]} acc={acc} setAcc={setAcc} onUndo={undo} x={x} /> : <IdeaCard c={c} rank={rankOf[c.id]} x={x} />}</div>
                  </React.Fragment>
                );
              })}
            </div>}
          </div>
          <div className="sticky bottom-0 z-10 px-3 sm:px-6 pb-2 pt-5 pointer-events-none bg-gradient-to-t from-[#FBF8F4] via-[#FBF8F4]/90 to-transparent"><p className="mx-auto max-w-[1440px] text-center text-[11.5px] sm:text-[12px] text-silver leading-snug">AI-generated synthesis by RABA 7 — merges, scores, and solutions may contain hallucinations and require human verification. <span className="font-mono">POL-AI-01</span></p></div>
        </main>
      </div>
      <Toast t={toast} />
    </div>
  );
}
function IntakeChip({ icon, value, what, onCopy }) {
  return <div className="flex items-center gap-1.5 h-9 rounded-full bg-white/70 border border-white/80 pl-3 pr-1 shrink-0 max-w-full"><span className="text-slate2"><Icon n={icon} s={14} /></span><span className="font-mono text-[12px] truncate">{value}</span><button onClick={() => onCopy(value, what)} aria-label={"Copy " + what} className="h-7 px-2.5 rounded-full bg-ink text-white text-[11.5px] font-semibold hover:bg-ink/85 inline-flex items-center gap-1"><Icon n="copy" s={12} c="#fff" />Copy</button></div>;
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
