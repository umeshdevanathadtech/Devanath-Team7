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
const DEFAULT_PROJECT = { id: "p1", name: "InnovateX 2026", obj: "The existing ideas bank for InnovateX 2026. New projects each work on one idea and are compared with these only after the idea is locked.", slug: "innovatex", link: "raba7.adtechcorp.io/innovatex", email: "ideas@adtechcorp.io" };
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
const redact = (s) => String(s).replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]").replace(/\b[A-Z]{5}\d{4}[A-Z]\b/g, "[ID-NUMBER]").replace(/(?<!\d)\d{4}[ -]?\d{4}[ -]?\d{4}(?!\d)/g, "[ID-NUMBER]").replace(/(?<!\d)(?:\d[ -]?){13,16}(?!\d)/g, "[CARD]").replace(/\b(?:password|passwd|pwd|token|secret|api[_ -]?key)\s*[:=]\s*\S+/gi, "[SECRET]");
const sortConcepts = (list) => {
  const held = list.filter((c) => c.rescue && !c.rescued), live = list.filter((c) => !(c.rescue && !c.rescued));
  const sorted = [...live].sort((a, b) => b.score - a.score); const out = [...sorted.slice(0, 3), ...held, ...sorted.slice(3)]; return out;
};
const useChanged = (v) => { const [f, setF] = useState(false); const p = useRef(v); useEffect(() => { if (p.current !== v) { p.current = v; setF(true); const t = setTimeout(() => setF(false), 1100); return () => clearTimeout(t); } }, [v]); return f; };
const useCount = (to, ms = 600) => { const [v, setV] = useState(to); const from = useRef(to); useEffect(() => { if (typeof to !== "number") { setV(to); return; } const a = from.current, t0 = performance.now(); let raf; const step = (t) => { const k = Math.min(1, (t - t0) / ms); setV(Math.round(a + (to - a) * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(step); else from.current = to; }; raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf); }, [to]); return v; };

/* ================= Small UI ================= */
const Pill = ({ tone = "slate", children, className = "" }) => <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 h-[24px] text-[11.5px] font-semibold whitespace-nowrap", { orange: "bg-tangerine text-white", tint: "bg-tangerine/12 text-tangerine-hover", ink: "bg-ink text-white", slate: "bg-ink/[.07] text-slate2", amber: "bg-stone border border-line text-[#C2410C]", line: "border border-line text-slate2 bg-white" }[tone], className)}>{children}</span>;
const Avatar = ({ ini, size = 30, dark }) => <span className={cx("inline-grid place-items-center rounded-full font-semibold shrink-0 border-2 border-white", dark ? "bg-ink text-white" : "bg-white text-ink")} style={{ width: size, height: size, fontSize: Math.max(9.5, size * 0.4) }}>{ini}</span>;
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
function CopyRow({ label, value, icon }) {
  const [ok, setOk] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(value); } catch (e) { const a = document.createElement("textarea"); a.value = value; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (e2) {} a.remove(); } setOk(true); setTimeout(() => setOk(false), 1600); };
  return <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5">{label}</div>
    <div className="flex items-center gap-2 rounded-xl tile pl-3.5 pr-2 py-2"><span className="text-slate2 shrink-0"><Icon n={icon} s={16} /></span><span className="flex-1 min-w-0 font-mono text-[12.5px] sm:text-[13px] truncate" title={value}>{value}</span>
      <button onClick={copy} aria-label={"Copy " + label} className={cx("h-9 px-3.5 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 shrink-0 transition", ok ? "bg-ink text-white" : "bg-tangerine text-white hover:bg-tangerine-hover")}><Icon n={ok ? "check" : "copy"} s={14} c="#fff" />{ok ? "Copied" : "Copy"}</button></div></div>;
}
function ProjectModal({ proj, onCreate, onClose }) {
  const [name, setName] = useState(""); const view = !!proj;
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  const slug = view ? proj.slug : slugOf(name || "new project"); const mail = view ? proj.mail : slug.replace(/-/g, "");
  const link = view ? proj.link : "raba7.adtechcorp.io/" + slug, email = view ? proj.email : mail + "@ideas.adtechcorp.io";
  return (
    <div className="fixed inset-0 z-[75] bg-ink/30 grid place-items-end sm:place-items-center p-0 sm:p-4" onClick={onClose}>
      <div className="w-full sm:max-w-[520px] bg-[#FBFBFA] rounded-t-[28px] sm:rounded-2xl shadow-2xl p-5 sm:p-6 pop max-h-[92vh] overflow-y-auto" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={view ? "Project intake details" : "New project"}>
        <div className="flex items-start gap-3"><div className="flex-1"><h2 className="text-[18px] font-semibold tracking-tight">{view ? "Intake for this project" : "New project"}</h2><p className="text-[12.5px] text-slate2 mt-0.5 leading-snug">{view ? proj.name : "Name the project and RABA 7 creates a shareable intake link and a dedicated email address."}</p></div><button onClick={onClose} aria-label="Close" className="h-8 w-8 rounded-full hover:bg-stone grid place-items-center"><Icon n="x" s={16} /></button></div>
        {!view && <div className="mt-4"><label className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver" htmlFor="pn">Project title</label><input id="pn" autoFocus value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && name.trim()) onCreate(name.trim()); }} placeholder="For example: Auto-release idle staging servers" className="mt-1.5 w-full h-12 rounded-xl border border-ink/15 bg-white px-4 text-[14.5px] outline-none focus:border-tangerine" /></div>}
        <div className="mt-4 space-y-3.5"><CopyRow label="Shareable intake link" value={link} icon="link" /><CopyRow label="Dedicated intake email" value={email} icon="mail" /></div>
        <p className="mt-3 text-[11.5px] text-silver leading-snug">Anyone you share these with can send ideas. Each one is checked for duplicates and ranked here. Demo addresses; no real mailbox is created.</p>
        {!view && <button onClick={() => name.trim() && onCreate(name.trim())} disabled={!name.trim()} className="mt-4 w-full h-12 rounded-full bg-tangerine text-white text-[14px] font-semibold hover:bg-tangerine-hover disabled:opacity-40">Create project</button>}
      </div>
    </div>
  );
}




function NewProjectTab({ onCreate, created, onCopy }) {
  const [name, setName] = useState(""); const [obj, setObj] = useState(""); const slug = slugOf(name || "new project");
  const go = () => { if (!name.trim()) return; onCreate(name.trim(), obj.trim()); setName(""); setObj(""); };
  return (
    <div className="space-y-3.5">
      <p className="text-[12.5px] text-slate2 leading-snug">Each project works on one idea. Name it and describe it if you like. RABA 7 asks a few questions until the idea is solid, and only then compares it with the existing ideas and scores it.</p>
      <div><label className={LAB} htmlFor="np-name">Project title</label><input id="np-name" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && go()} placeholder="For example: Auto-release idle staging servers" className="w-full h-11 rounded-xl border border-ink/15 bg-white px-3.5 text-[13.5px] outline-none focus:border-tangerine" /></div>
      <div><label className={LAB} htmlFor="np-obj">The idea in a sentence (optional)</label><textarea id="np-obj" value={obj} onChange={(e) => setObj(e.target.value)} rows={3} placeholder="Describe the idea. RABA 7 will ask questions to make it solid." className="w-full resize-none rounded-xl border border-ink/15 bg-white px-3.5 py-2.5 text-[13.5px] leading-snug outline-none focus:border-tangerine" /></div>
      <div className="rounded-xl tile px-3.5 py-3 text-[12px] leading-snug"><div className="text-silver font-semibold uppercase tracking-[.08em] text-[10.5px] mb-1">Will be created</div><div className="font-mono break-all">raba7.adtechcorp.io/{slug}</div><div className="font-mono break-all">{slug.replace(/-/g, "")}@ideas.adtechcorp.io</div></div>
      <button onClick={go} disabled={!name.trim()} className="w-full h-11 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-40 inline-flex items-center justify-center gap-2"><Icon n="plus" s={16} c="#fff" />Create project</button>
      {created && <div className="rounded-xl bg-ink text-white p-3.5 pop"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine">Created and active</div><div className="text-[13.5px] font-semibold mt-0.5">{created.name}</div>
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
        {msgs.map((m, i) => <div key={i} className={cx("flex", m.r === "me" ? "justify-end" : "justify-start")}><div className={cx("max-w-[92%] rounded-xl px-3.5 py-2.5 text-[13px] leading-snug", m.r === "me" ? "bg-ink text-white rounded-br-md" : "bg-white border border-line shadow-card hover:border-ink/30 transition-colors rounded-bl-md")}>{m.t}
          {m.card && <div className="mt-2 rounded-xl bg-stone p-2.5 space-y-1.5"><div className="text-[12.5px] font-semibold leading-snug">{m.card.text.length > 160 ? m.card.text.slice(0, 158) + "..." : m.card.text}</div><div className="flex flex-wrap gap-1.5"><Pill tone="line">{m.card.topic}</Pill>{m.card.near ? <Pill tone="amber">Near match: {m.card.near.id}</Pill> : <Pill tone="slate">No duplicate found</Pill>}{m.card.hidden && <Pill tone="tint">Sensitive values hidden</Pill>}</div>
            <div className="flex gap-2 pt-1"><button onClick={() => add(m.card)} className="h-8 px-3.5 rounded-full bg-tangerine text-white text-[12px] font-semibold hover:bg-tangerine-hover">Add to dashboard</button><button onClick={refine} className="h-8 px-3.5 rounded-full border border-ink/15 bg-white text-[12px] font-semibold hover:border-tangerine">Refine</button></div></div>}
        </div></div>)}
        {busy && <div className="flex justify-start"><div className="rounded-xl rounded-bl-md bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-4 py-3 flex gap-1" aria-label="RABA 7 is typing">{[0, 1, 2].map((k) => <span key={k} className="h-1.5 w-1.5 rounded-full bg-silver animate-pulse" style={{ animationDelay: k * 160 + "ms" }} />)}</div></div>}
        <div ref={end} />
      </div>
      <div className="p-3 pt-2"><div className="rounded-2xl tile p-2 flex items-end gap-2"><textarea value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} rows={2} placeholder={draft ? "Refine the idea..." : "Describe a raw idea..."} aria-label="Message RABA 7" className="flex-1 resize-none bg-transparent outline-none text-[13.5px] leading-snug p-1.5" /><button onClick={send} disabled={!v.trim() || busy} aria-label="Send" className="h-9 w-9 rounded-full bg-tangerine text-white grid place-items-center disabled:opacity-30 shrink-0"><Icon n="send" s={17} c="#fff" /></button></div></div>
    </div>
  );
}
const TEAMS_KEY = "raba7.teams";
const TEAMS_FN = [["link", "Join a call from a link", "Paste a Teams meeting link and RABA 7 joins as a silent note-taker."], ["pod", "Start a call with the pod", "Calls the people matched to an idea in one click."], ["ideas", "Spot ideas as people speak", "Turns ideas said in the call into a card you can add to the dashboard."], ["summary", "Write a meeting summary", "Lists decisions and next steps when the call ends."]];
const Toggle = ({ on, onChange, label, sm }) => <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className={cx("shrink-0 rounded-full border transition relative", sm ? "h-6 w-11" : "h-7 w-12", on ? "bg-ink border-ink" : "bg-stone border-ink/15")}><span className={cx("absolute top-0.5 h-4.5 rounded-full bg-white shadow-sm transition-all", sm ? "h-[18px] w-[18px]" : "h-5 w-5", on ? (sm ? "left-[22px]" : "left-[24px]") : "left-0.5")} /></button>;
function MeetingTab({ capture, done, onProto, podNames }) {
  const [tm, setTm] = useState(() => { try { return { on: true, link: true, pod: true, ideas: true, summary: true, ...JSON.parse(localStorage.getItem(TEAMS_KEY) || "{}") }; } catch (e) { return { on: true, link: true, pod: true, ideas: true, summary: true }; } });
  const setT = (k, v) => setTm((o) => { const n = { ...o, [k]: v }; try { localStorage.setItem(TEAMS_KEY, JSON.stringify(n)); } catch (e) {} return n; });
  const [joined, setJoined] = useState(null); const [link, setLink] = useState(""); const [err, setErr] = useState(""); const [lines, setLines] = useState([]); const [run, setRun] = useState(false); const [card, setCard] = useState(false); const [sum, setSum] = useState(false);
  const join = () => { const v = link.trim(); if (!/teams\.(microsoft|live)\.com|^https?:\/\//i.test(v)) { setErr("Paste a Microsoft Teams meeting link, for example https://teams.microsoft.com/l/meetup-join/..."); return; } setErr(""); setJoined("link"); };
  const sim = async () => { setRun(true); setLines([]); setCard(false); setSum(false); for (let i = 0; i < MEETING.length; i++) { await new Promise((r) => setTimeout(r, 800)); setLines((l) => [...l, MEETING[i]]); } await new Promise((r) => setTimeout(r, 700)); if (tm.ideas) { setCard(true); await new Promise((r) => setTimeout(r, 1000)); } if (tm.summary) setSum(true); setRun(false); if (tm.ideas) capture(); };
  const leave = () => { setJoined(null); setLines([]); setCard(false); setSum(false); };
  const off = !tm.on; useEffect(() => { if (off && joined) leave(); }, [off]);
  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-white border border-line shadow-card p-3 space-y-2.5">
        <div className="flex items-center gap-3"><div className="flex-1 min-w-0"><div className="text-[13px] font-semibold">RABA 7 in Teams calls</div><div className="text-[12px] text-slate2 leading-snug">{tm.on ? "On. Choose what it may do below." : "Off. It will not join or listen to any call."}</div></div><Toggle on={tm.on} onChange={(v) => setT("on", v)} label="RABA 7 in Teams calls" /></div>
        <div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver pt-1">What it can do</div>
        <ul className={cx("space-y-2.5", off && "opacity-50")}>{TEAMS_FN.map(([k, n, d]) => <li key={k} className="flex items-start gap-3"><div className="flex-1 min-w-0"><div className="text-[12.5px] font-semibold leading-tight">{n}</div><div className="text-[11.5px] text-slate2 leading-snug">{d}</div></div><Toggle sm on={tm[k] && tm.on} onChange={(v) => setT(k, v)} label={n} /></li>)}</ul>
        <p className="text-[11.5px] text-slate2 leading-snug">RABA 7 only listens while it is in a call, never records audio, and a person adds every idea.</p></div>
      {!joined ? <>
        {off && <p className="text-[12.5px] text-slate2 leading-snug" role="status">Teams calls are off. Switch RABA 7 on above to join or start a call.</p>}
        {!off && tm.link && <div className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3 space-y-2"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver">Join a call</div>
          <input value={link} onChange={(e) => { setLink(e.target.value); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && join()} placeholder="Paste Microsoft Teams meeting link" aria-label="Microsoft Teams meeting link" className="w-full h-10 rounded-xl border border-ink/12 bg-white px-3 text-[12.5px] outline-none focus:border-tangerine" />
          {err && <p className="text-[11.5px] text-[#C2410C] leading-snug" role="alert">{err}</p>}
          <button onClick={join} className="w-full h-10 rounded-full bg-[#44403C] text-white text-[13px] font-semibold hover:bg-[#3A3733]">Join MS Teams Call</button></div>}
        {!off && tm.pod && <div className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3 space-y-2"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver">{tm.link ? "Or start one" : "Start a call"}</div><p className="text-[12px] text-slate2 leading-snug">Calls the pod: {podNames.join(", ")}.</p>
          <button onClick={() => setJoined("pod")} className="w-full h-10 rounded-full bg-tangerine text-white text-[13px] font-semibold hover:bg-tangerine-hover">Start MS Teams Call with Pod</button></div>}
        {!off && !tm.link && !tm.pod && <p className="text-[12.5px] text-slate2 leading-snug" role="status">Joining and starting calls are both off. Switch one on above.</p>}</> : <>
        <div className="flex items-center gap-2 rounded-full bg-ink text-white px-3.5 h-10 text-[12.5px] font-semibold"><span className="h-2 w-2 rounded-full bg-tangerine live-dot" />RABA 7 joined · Microsoft Teams{joined === "pod" ? " · Pod call" : ""}</div>
        <button onClick={sim} disabled={run || done} className="w-full h-11 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine disabled:opacity-50 disabled:cursor-default">{done ? "Idea captured and added" : run ? "Listening..." : "Simulate Live Meeting Transcript"}</button>
        {lines.length > 0 && <div className="rounded-xl tile p-3 space-y-2 max-h-[230px] overflow-y-auto" aria-live="polite">{lines.map(([w, t], i) => <div key={i} className="text-[12px] leading-snug rise"><b>{w}: </b><span className="text-slate2">{t}</span></div>)}</div>}
        {card && <div className="rounded-xl bg-ink text-white p-3.5 pop"><div className="text-[11px] text-tangerine font-semibold uppercase tracking-[.08em] flex items-center gap-1.5"><Icon n="spark" s={13} c="#F26522" />Idea extracted</div><div className="text-[13px] font-semibold mt-1 leading-snug">Morning Teams digest of failed nightly regression runs</div><div className="text-[12px] text-white/70 mt-1">Raised by Karthik Reddy · adding to the dashboard</div></div>}
        {sum && <div className="rounded-xl bg-white border border-[#44403C]/25 p-3.5 pop"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-[#3A3733]">Meeting summary</div><ul className="mt-1.5 space-y-1 text-[12.5px] leading-snug"><li>• Pod agreed booking needs a 30-minute heartbeat timeout.</li>{tm.ideas && <li>• New idea added: morning digest of failed runs.</li>}<li>• Next step: try the staging lock prototype.</li></ul><div className="mt-2.5 flex flex-col gap-2"><button onClick={() => onProto("IDEA-FUSION-01")} className="h-10 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover inline-flex items-center justify-center gap-2"><Icon n="play" s={13} c="#fff" />Build Sample Prototype</button><a href="executive-dashboard.html#IDEA-FUSION-01" className="h-10 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine inline-flex items-center justify-center">Open Executive Review</a></div></div>}
        <button onClick={leave} className="text-[12px] text-slate2 underline underline-offset-2">Remove RABA 7 from the call</button></>}
    </div>
  );
}
const LQ_STOP = new Set("show find me all the from past any about of for in on with and a an to my our please can you what which where who give list get search look up related issues issue".split(" "));
const LQ_KIND = [[/meeting|call|sync|discussion|retro|minutes|notes?/, "Meeting note"], [/ticket|jira|bug|incident/, "Jira ticket"], [/code|module|script|snippet/, "Code module"], [/project/, "Client project"], [/vendors?\b/, "Vendor"]];
function askLib(q) {
  const s = q.toLowerCase().trim(); if (!s) return { list: LIB, kinds: [], words: [] };
  const kinds = []; LQ_KIND.forEach(([re, k]) => { if (re.test(s) && k !== "Vendor") kinds.push(k); });
  const words = s.replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter((w) => w && !LQ_STOP.has(w) && !LQ_KIND.some(([re, k]) => k !== "Vendor" && k !== "Client project" && new RegExp("^(" + re.source + ")$").test(w.replace(/s$/, ""))) && w.replace(/s$/, "") !== "project");
  const stem = (w) => w.replace(/(es|s)$/, "");
  const scored = LIB.map((l) => { const hay = (l.id + " " + l.kind + " " + l.desc + " " + l.tags.join(" ") + " " + l.rel.join(" ")).toLowerCase(); const hit = words.filter((w) => hay.includes(w) || hay.includes(stem(w))).length; return { l, hit }; })
    .filter((x) => (!kinds.length || kinds.includes(x.l.kind)) && (!words.length || x.hit > 0)).sort((a, b) => b.hit - a.hit);
  return { list: scored.map((x) => x.l), kinds, words };
}
const LQ_TRY = ["Show vendor issues from past meetings", "Find PII masking code", "Tickets about staging"];
function LibraryTab({ q, setQ, showIdea }) {
  const [ask, setAsk] = useState(q || ""); const [kind, setKind] = useState("All"); const kinds = ["All", "Meeting note", "Code module", "Jira ticket", "Client project", "Vendor"];
  useEffect(() => { setAsk(q || ""); }, [q]);
  const r = askLib(q); const list = r.list.filter((l) => kind === "All" || l.kind === kind);
  const submit = (v) => { const x = (v != null ? v : ask).trim(); setAsk(x); setQ(x); setKind("All"); };
  const reply = q ? (list.length ? "Found " + list.length + " match" + (list.length > 1 ? "es" : "") + (r.kinds.length ? " in " + r.kinds.join(" and ").toLowerCase() + "s" : "") + (r.words.length ? " for “" + r.words.join(" ") + "”" : "") + "." : "I could not find anything for that. Try a ticket ID, a module name or a topic.") : null;
  return (
    <div className="space-y-3">
      <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="rounded-2xl bg-stone border border-line p-2.5 space-y-2">
        <div className="flex items-center gap-1.5 px-1 text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine-hover"><Icon n="bot" s={13} />RABA 7 Library Search &amp; Chat</div>
        <div className="flex items-center gap-2 h-11 rounded-full bg-white border border-line shadow-card hover:border-ink/30 transition-colors pl-3.5 pr-1.5 focus-within:ring-2 focus-within:ring-tangerine/50"><input value={ask} onChange={(e) => setAsk(e.target.value)} placeholder="Ask: Show vendor issues from past meetings" aria-label="Ask RABA 7 about the AdTech library" className="flex-1 min-w-0 bg-transparent outline-none text-[13px]" />{q && <button type="button" onClick={() => { setAsk(""); setQ(""); }} aria-label="Clear" className="text-silver hover:text-ink"><Icon n="x" s={14} /></button>}<button type="submit" aria-label="Send" className="h-8 w-8 rounded-full bg-tangerine text-white grid place-items-center hover:bg-tangerine-hover"><Icon n="send" s={14} c="#fff" /></button></div>
        {!q && <div className="flex flex-wrap gap-1.5">{LQ_TRY.map((s) => <button type="button" key={s} onClick={() => submit(s)} className="h-7 px-2.5 rounded-full bg-white border border-line shadow-card hover:border-ink/30 transition-colors text-[11px] text-slate2 hover:border-tangerine">{s}</button>)}</div>}
        {reply && <div className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3 py-2 text-[12.5px] leading-snug rise" aria-live="polite"><b>RABA 7:</b> {reply}</div>}
      </form>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Library type">{kinds.map((k) => <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k} className={cx("h-7 px-3 rounded-full text-[11.5px] font-semibold border", kind === k ? "bg-ink text-white border-ink" : "border-ink/15 text-slate2 hover:bg-stone")}>{k}</button>)}</div>
      <div className="space-y-2">{list.length === 0 && <div className="text-[12.5px] text-slate2 py-6 text-center">Nothing in the library matches.</div>}
        {list.map((l) => <div key={l.id} className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3.5 py-3"><div className="flex items-center gap-2"><span className={cx("text-[13px] font-semibold flex-1 break-words", l.kind !== "Meeting note" && "font-mono")}>{l.title}</span><Pill tone={l.kind === "Jira ticket" ? "slate" : l.kind === "Code module" ? "tint" : l.kind === "Meeting note" ? "ink" : "line"}>{l.kind}</Pill></div><p className="text-[12.5px] text-slate2 leading-snug mt-1">{l.desc}</p><div className="flex flex-wrap gap-1.5 mt-2">{l.rel.map((x) => <button key={x} onClick={() => showIdea(x)} className="h-6 px-2.5 rounded-full bg-tangerine/12 text-tangerine-hover text-[11px] font-semibold hover:bg-tangerine/20" title={"Show " + x + " on the dashboard"}>Related: {x}</button>)}</div></div>)}</div>
      <p className="text-[11px] text-silver leading-snug">Sample library entries for the demo. Generated by RABA 7 AI: matches may contain inaccuracies and require human verification.</p>
    </div>
  );
}
/* ================= KPI ================= */
function Kpi({ icon, label, value, sub, tone, flash, onClick, hint }) {
  const col = tone === "amber" ? "text-[#C2410C]" : tone === "green" ? "text-[#44403C]" : "text-slate2";
  const dot = tone === "amber" ? "bg-[#F26522]" : tone === "green" ? "bg-[#44403C]" : "bg-silver";
  const Tag = onClick ? "button" : "div";
  return (
    <Tag onClick={onClick} title={hint} className={cx("text-left rounded-2xl bg-white border p-3 sm:p-4 flex items-center gap-3 sm:block min-w-0", tone === "amber" ? "border-[#F26522]/40" : "border-line", onClick && "hover:-translate-y-0.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tangerine/60", flash && "kpi-flash")}>
      <div className="hidden sm:flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.08em] text-slate2"><span className="h-6 w-6 rounded-lg bg-stone grid place-items-center text-ink"><Icon n={icon} s={13} /></span><span className="leading-tight">{label}</span></div>
      <div className="sm:mt-1.5 flex items-baseline gap-1 shrink-0"><span className="dot-font text-[30px] sm:text-[36px] leading-none tracking-tight">{value}</span></div>
      <div className="min-w-0 sm:mt-1"><div className="sm:hidden text-[11px] font-semibold uppercase tracking-[.06em] text-slate2 leading-tight">{label}</div><div className={cx("text-[11.5px] sm:text-[12px] leading-snug font-medium flex items-center gap-1.5", col)}><span className={cx("h-1.5 w-1.5 rounded-full shrink-0", dot)} /><span>{sub}</span></div></div>
    </Tag>
  );
}
function Preview({ cluster, name }) {
  return (
    <div className="mt-3 rise rounded-2xl bg-white border border-tangerine/25 p-3.5 sm:p-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">{cluster.map((m) => <div key={m.id} className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3 py-2.5"><div className="flex items-center gap-2"><Avatar ini={m.ini} size={24} /><span className="text-[12.5px] font-semibold">{m.who}</span></div><div className="font-mono text-[11px] text-tangerine-hover mt-1.5">{m.id} · {m.score}</div><div className="text-[12.5px] text-slate2 leading-snug">{m.title}</div></div>)}</div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]"><span className="font-semibold text-slate2">Shared ground:</span>{[...SHARED, ...(cluster.length > 3 ? ["Downtime alert"] : [])].map((s) => <Pill key={s} tone="tint">{s}</Pill>)}</div>
      <div className="mt-2.5 text-[12.5px] text-slate2">If merged, these become <b className="text-ink">{name}</b> (<span className="font-mono">{FID}</span>) with a score of <b className="text-ink">{FSCORE}</b>.</div>
    </div>
  );
}

const PS = ({ k, v }) => <div className="min-w-0"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">{k}</div><p className="text-[13px] leading-snug text-slate2 mt-0.5">{v}</p></div>;
function Clarify({ c, onDone }) {
  const Q = c.rq || (c.id === "IDEA-008" ? RQ8 : RQG); const [i, setI] = useState(0); const [a, setA] = useState([]); const [busy, setBusy] = useState(false);
  const pick = (o) => { const n = [...a, o]; setA(n); if (n.length === 3) { setBusy(true); setTimeout(() => onDone(n), 900); } else setI(i + 1); };
  return <div className="mt-3 rounded-xl bg-white border border-tangerine/25 p-3.5 rise">{busy ? <div className="flex items-center gap-2.5 text-[13.5px] font-medium"><span className="h-4 w-4 rounded-full border-2 border-tangerine/45 border-t-transparent animate-spin" />Re-reading the idea with your answers...</div> : <><div className="flex gap-1.5 mb-2" aria-hidden="true">{[0, 1, 2].map((k) => <span key={k} className={cx("h-1.5 flex-1 rounded-full", k < a.length ? "bg-tangerine" : k === i ? "bg-tangerine/40" : "bg-ink/10")} />)}</div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver">Question {i + 1} of 3</div><div className="text-[14.5px] font-semibold mb-2">{Q[i][0]}</div><div className="flex flex-wrap gap-2">{Q[i][1].map((o) => <button key={o} onClick={() => pick(o)} className="h-9 px-3.5 rounded-full bg-white border border-ink/12 text-[13px] font-medium hover:border-tangerine hover:text-tangerine-hover">{o}</button>)}</div></>}</div>;
}
function Decide({ onDone, onCancel }) {
  return <div className="mt-3 rounded-xl bg-white border border-tangerine/25 p-3.5 rise"><div className="text-[13.5px] font-semibold mb-2">Record the Admin / HR decision</div><div className="flex flex-wrap gap-2">{DECISIONS.map((o) => <button key={o} onClick={() => onDone(o)} className="h-9 px-3.5 rounded-full bg-white border border-ink/12 text-[13px] font-medium hover:border-tangerine hover:text-tangerine-hover">{o}</button>)}<button onClick={onCancel} className="h-9 px-3 text-[12.5px] text-slate2 underline underline-offset-2">Cancel</button></div></div>;
}
function Related({ c, openLib }) {
  const rel = LIB.filter((l) => l.rel.some((r) => (c.fusion ? c.members.some((m) => m.id === r) : r === c.id))).slice(0, 3);
  if (!rel.length) return null;
  return <div className="mt-3 flex items-center gap-1.5 flex-wrap"><span className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Reuse</span>{rel.map((l) => <button key={l.id} onClick={() => openLib(l.id)} className="h-6 px-2.5 rounded-full border border-ink/12 bg-white text-[11px] font-mono text-slate2 hover:border-tangerine hover:text-tangerine-hover" title={l.desc}>{l.title}</button>)}</div>;
}

/* ================= Sidebar: tabs, drawer, account ================= */
const TABS = [["files", "folder", "Projects", "Projects"], ["chat", "chat", "Chat", "RABA 7 Chat"], ["meet", "meet", "Teams", "MS Teams Meeting"], ["lib", "book", "Library", "AdTech Database & Library"]];
const WS_KEY = "raba7.ws.v2";
const loadWS = () => { try { const v = JSON.parse(localStorage.getItem(WS_KEY)); return v && v.projects && v.bank ? v : null; } catch (e) { return null; } };
const ago = (t) => { const m = Math.max(0, Math.round((Date.now() - t) / 60000)); return m < 1 ? "now" : m < 60 ? m + "m" : m < 1440 ? Math.round(m / 60) + "h" : Math.round(m / 1440) + "d"; };
function ProjectsTab({ projects, pid, bank, chats, mode, activeChat, onSwitch, onCreate, created, onCopy, onNewChat, onOpenChat, onDeleteChat, onDeleteProject, onReset }) {
  const [del, setDel] = useState(null); const [adding, setAdding] = useState(false); const [q, setQ] = useState(""); const [open, setOpen] = useState(() => new Set([pid])); const [all, setAll] = useState({});
  const ql = q.trim().toLowerCase(); const big = projects.length + Object.values(chats).reduce((a, c) => a + c.list.length, 0) > 6;
  useEffect(() => { setOpen((s) => (s.has(pid) ? s : new Set(s).add(pid))); }, [pid]);
  const toggle = (id) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const rows = projects.map((p) => { const th = (chats[p.id] || { list: [] }).list; const hit = !ql || p.name.toLowerCase().includes(ql); const list = ql && !hit ? th.filter((c) => c.title.toLowerCase().includes(ql)) : th; return { p, th: list, show: hit || list.length > 0 }; }).filter((r) => r.show);
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver flex-1">Projects and chats</div><button onClick={() => setAdding(!adding)} aria-expanded={adding} className="h-8 px-3 rounded-full bg-tangerine text-white text-[12px] font-semibold hover:bg-tangerine-hover inline-flex items-center gap-1.5"><Icon n="plus" s={13} c="#fff" />New Project</button></div>
      {adding && <div className="rounded-2xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors p-3 rise"><NewProjectTab onCreate={(n, o) => { onCreate(n, o); setAdding(false); }} created={created} onCopy={onCopy} /></div>}
      {big && <label className="flex items-center gap-2 h-9 rounded-full bg-white border border-line px-3 focus-within:border-tangerine"><Icon n="search" s={14} c="#8E8E8A" /><input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Find a project or chat" placeholder="Find a project or chat" className="flex-1 min-w-0 bg-transparent outline-none text-[12.5px]" /></label>}
      <div className="space-y-1" aria-label="Projects and their chats">{rows.length === 0 && <p className="text-[12.5px] text-silver px-1">Nothing matches “{q}”.</p>}{rows.map(({ p, th }) => { const n = (bank[p.id] || { ideas: [] }).ideas.length; const on = p.id === pid; const exp = ql ? true : open.has(p.id); const lim = all[p.id] ? th.length : 5; return (<div key={p.id} className={cx("rounded-xl border transition", on ? "bg-white border-tangerine/40 shadow-sm" : "border-transparent")}>
        <div className="flex items-center"><button onClick={() => onSwitch(p.id)} aria-current={on ? "true" : undefined} className="flex-1 min-w-0 flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left hover:bg-white"><span className={cx("h-8 w-8 rounded-lg grid place-items-center shrink-0", on ? "bg-tangerine text-white" : "bg-stone text-slate2")}><Icon n="folder" s={15} c="currentColor" /></span><span className="flex-1 min-w-0"><span className="block text-[13px] font-semibold truncate">{p.name}</span><span className="block text-[11px] text-silver truncate">{n} {n === 1 ? "idea" : "ideas"} · {th.length} {th.length === 1 ? "chat" : "chats"}</span></span></button>
          <button onClick={() => toggle(p.id)} aria-expanded={exp} aria-label={(exp ? "Hide chats of " : "Show chats of ") + p.name} className="h-8 w-8 mr-1 rounded-lg hover:bg-stone grid place-items-center text-slate2"><Icon n={exp ? "up" : "down"} s={14} /></button></div>
        {exp && <div className="pb-2 pl-[52px] pr-2 space-y-0.5">
          {!ql && <button onClick={() => onSwitch(p.id)} aria-current={on && mode === "board" ? "true" : undefined} className={cx("w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left text-[12.5px] font-semibold", on && mode === "board" ? "bg-stone" : "hover:bg-stone/70")}><Icon n="funnel" s={13} c="#8E8E8A" /><span className="flex-1">Dashboard</span><span className="text-[10.5px] font-normal text-silver">{n} {n === 1 ? "idea" : "ideas"}</span></button>}
          {!ql && <button onClick={() => (th.length ? onOpenChat(p.id, ((chats[p.id] || {}).active) || th[0].id) : onNewChat(p.id))} aria-current={on && mode === "chat" ? "true" : undefined} className={cx("w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left text-[12.5px] font-semibold", on && mode === "chat" ? "bg-stone" : "hover:bg-stone/70")}><Icon n="chat" s={13} c="#8E8E8A" /><span className="flex-1">Chat</span><span className="text-[10.5px] font-normal text-silver">{th.length} {th.length === 1 ? "chat" : "chats"}</span></button>}
          <div className="pl-4 space-y-0.5 border-l border-line ml-3">
          {th.slice(0, lim).map((c) => { const cur = on && mode === "chat" && activeChat === c.id; return <div key={c.id} className={cx("group flex items-center rounded-lg", cur ? "bg-stone" : "hover:bg-stone/70")}><button onClick={() => onOpenChat(p.id, c.id)} aria-current={cur ? "true" : undefined} className="flex-1 min-w-0 flex items-center gap-2 px-2 py-1.5 text-left"><span className="flex-1 min-w-0 truncate text-[12.5px]">{c.title}</span><span className="text-[10.5px] text-silver shrink-0">{ago(c.t)}</span></button><button onClick={() => onDeleteChat(p.id, c.id)} aria-label={"Delete chat " + c.title} className="h-6 w-6 mr-1 rounded-md grid place-items-center text-silver opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-white"><Icon n="x" s={11} /></button></div>; })}
          {th.length > 5 && !all[p.id] && <button onClick={() => setAll({ ...all, [p.id]: true })} className="text-[11.5px] text-slate2 underline underline-offset-2 px-2 py-1">Show all {th.length} chats</button>}
          {!ql && <button onClick={() => onNewChat(p.id)} className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[12.5px] text-slate2 hover:bg-stone hover:text-ink"><Icon n="plus" s={12} />New chat</button>}
          {!ql && p.id !== "p1" && (del === p.id ? <div className="mt-1 rounded-lg bg-stone border border-line p-2.5"><p className="text-[12px] leading-snug text-slate2">Delete “{p.name}”, its idea and all its chats? This cannot be undone.</p><div className="mt-2 flex gap-2"><button onClick={() => { setDel(null); onDeleteProject(p.id); }} className="h-8 px-3.5 rounded-full bg-ink text-white text-[12px] font-semibold hover:bg-ink/85">Delete project</button><button onClick={() => setDel(null)} className="h-8 px-3.5 rounded-full bg-white border border-ink/15 text-[12px] font-semibold hover:border-tangerine">Cancel</button></div></div> : <button onClick={() => setDel(p.id)} className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[12.5px] text-slate2 hover:bg-stone hover:text-ink"><Icon n="x" s={12} />Delete project</button>)}</div></div>}</div>); })}</div>
      <button onClick={onReset} className="text-[11.5px] text-silver underline underline-offset-2">Reset demo data</button>
    </div>
  );
}
function Drawer({ open, tab, setTab, setOpen, children, account }) {
  return (<>
    {open && <div className="fixed inset-0 z-[39] bg-ink/25 md:bg-ink/10" onClick={() => setOpen(false)} />}
    <aside aria-label="Sidebar drawer" aria-hidden={!open} className={cx("fixed md:absolute inset-y-0 left-0 md:left-[56px] z-50 md:z-[40] shrink-0 overflow-hidden bg-[#FBFAF7] border-r border-line transition-[transform,visibility] duration-300 ease-out w-[300px] md:shadow-[10px_0_32px_-14px_rgba(68,64,60,.3)]", open ? "translate-x-0 visible" : "-translate-x-full invisible border-r-0")}>
      <div className="w-[300px] h-full flex flex-col">
        <div className="md:hidden h-12 shrink-0 px-4 flex items-center justify-between border-b border-line"><span className="raba-badge" aria-label="RABA 7"><b>RABA</b><i>7</i></span><button onClick={() => setOpen(false)} aria-label="Close sidebar" className="h-8 w-8 rounded-lg hover:bg-ink/[.07] grid place-items-center"><Icon n="x" s={16} /></button></div>
        <div className="p-3 pb-0"><div className="flex rounded-full bg-stone p-1" role="tablist" aria-label="Sidebar tabs">{TABS.map(([k, , l, full]) => <button key={k} role="tab" aria-selected={tab === k} aria-label={full} title={full} onClick={() => setTab(k)} className={cx("flex-1 h-8 rounded-full text-[11.5px] font-semibold transition whitespace-nowrap", tab === k ? "bg-white shadow text-ink" : "text-slate2 hover:text-ink")}>{l}</button>)}</div><div className="text-[13px] font-semibold mt-3 px-0.5">{(TABS.find((t) => t[0] === tab) || [])[3]}</div></div>
        <div className="flex-1 min-h-0 overflow-y-auto p-3">{children}</div>
        <div className="shrink-0 border-t border-line p-2.5">{account}</div>
      </div>
    </aside>
  </>);
}

/* ================= Idea line items ================= */
const COLS_R = "xl:grid-cols-[48px_124px_minmax(0,1fr)_128px_86px_236px_80px_132px]";
const COLS = "xl:grid-cols-[124px_minmax(0,1fr)_128px_86px_236px_80px_132px]";
/* ================= Project chat (a workspace inside each project) ================= */
IC.send = IC.send || "M5 12l14-7-5 14-2-6z";
const INFO_FILES = [
  { k: "ideas", f: "ideas-catalog.md", t: "The 8 InnovateX ideas", d: "IDEA-001 to IDEA-008, who raised them, topics and status." },
  { k: "scoring", f: "scoring-rules.md", t: "How scores work", d: "Idea Confidence (0 to 100) and Future-Proof (0 to 10)." },
  { k: "policy", f: "policy-guide.md", t: "Company policies", d: "The five ADTECH policy checks every idea meets, partly meets or misses." },
  { k: "market", f: "market-watch.md", t: "Competitive analysis", d: "Tools and products near our ideas, and what stays ours." },
  { k: "risk", f: "risk-playbook.md", t: "Risks and fixes", d: "Common risks and the improvisation that closes each." },
  { k: "private", f: "sensitive-data.md", t: "Private data rules", d: "What is hidden automatically before anyone reads an idea." },
  { k: "merge", f: "duplicates-and-topics.md", t: "Merging and topics", d: "How near-copies are joined and how topics are chosen." },
  { k: "decide", f: "decision-process.md", t: "Decisions", d: "Approve, Needs Revision or Park, and who decides." },
];
const CH_COMP = [["IDEA-FUSION-01", "Partly covered", "Extend", "Cloud environment services, workflow tools and CI/CD pipelines cover booking in part; the heartbeat lock and nightly teardown stay ours."], ["IDEA-007", "Mostly covered", "Reuse and extend", "Built-in database masking and data-labelling tools cover most masking; test-copy refresh and our own column rules stay ours."], ["IDEA-004", "Partly covered", "Extend", "SQL review assistants, migration services and schema linters help; reviewing against our past incidents stays ours."]];
const REVIEWED = { "IDEA-004": 1, "IDEA-007": 1, "IDEA-FUSION-01": 1 };
function chatReply(text, ctx) {
  const t = text.toLowerCase(); const on = ctx.on; const need = (k) => !on[k] ? INFO_FILES.find((x) => x.k === k) : null;
  const off = (k, say) => { const f = need(k); return f ? { t: "The file “" + f.f + "” is switched off, so I will not use it. Turn it on in the file list and ask again.", src: [] } : say; };
  const idm = text.match(/idea[- ]?(fusion[- ]?01|0*\d{1,3})/i);
  if (/^(hi|hello|hey|good (morning|afternoon))\b/.test(t)) return { t: "Hello Vikram. I can help you start an idea from scratch, explore the eight InnovateX ideas, or explain how scoring, policies and merging work. What would you like to do?", chips: ["Start an idea from scratch", "Explore the 8 ideas", "Try the sample data"] };
  if (/scratch|new idea|create an idea|start an idea|build an idea|draft an idea/.test(t)) return { build: true };
  if (!idm && t.length >= 70 && !/\?/.test(t) && !/^(what|why|how|who|when|where|which|can|could|should|is|are|do|does|tell|show|explain|list|compare|rank)\b/.test(t)) return { draft: text };
  if (!idm && /(the time\b|time now|current time|what time|time is it|today.s date|\bdate (today|now)|current date|what day|which day|the day\b|day today|today.s day|what.s the date|the date\b)/.test(t) && !/idea|score|policy|risk|dashboard/.test(t)) { const d = new Date(); const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").replace(/_/g, " "); const askT = /time/.test(t); const day = d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" }); return { off: true, local: true, t: (askT ? "It is " + d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + (tz ? " (" + tz + ")" : "") + " on " + day + "." : "Today is " + day + ".") + "\n" + "That is outside RABA 7. I cannot deliver anything beyond these points, based on my rules: ideas, scoring, policies, risks, plans and decisions." }; }
  if (!idm && /\b(weather|temperature|time is it|what.s the time|what time|today.s date|what day|news|headline|score of the match|cricket|football|ipl|movie|song|lyrics|poem|joke|recipe|horoscope|stock price|share price|bitcoin|capital of|prime minister|president of|who (is|was) (the )?(ceo|president|pm)|translate|python code|write (me )?(a |some )?code|homework|calculate \d|solve)\b/.test(t)) return { off: true, hard: true, t: "That is outside RABA 7. I cannot deliver anything beyond these points, based on my rules: ideas, scoring, policies, risks, plans and decisions." };
  if (/held|why.*(006|coffee)|not a technology/.test(t)) return off("ideas", { t: "IDEA-006 (free coffee machine) is a workplace request, not a technology idea. It is held for a person to decide, and it gets no score. IDEA-008 is held too: it only said “App Idea”, so there is no user, target or measure to score yet.", src: ["ideas-catalog.md", "decision-process.md"], chips: ["Start an idea from scratch"] });
  if (/compet|microsoft|copilot|market|tools? (used|already)|already (exist|offer)|alternative/.test(t)) return off("market", { t: "For each reviewed idea I compare it with the tools and products already on the market (commercial and open source) and with what ADTECH already uses. The answer decides the move: extend, or reuse and extend. This is a snapshot from December 2026, so a person should confirm current availability.", rows: CH_COMP, src: ["market-watch.md"] });
  if (/quick[- ]?win/.test(t)) return { t: "“Quick win” is not a status or a score in RABA 7. It is an everyday phrase for an idea that is small to build and pays back fast. IDEA-005 (Sync Leave Records with Client Billing, score 71) fits that description because its solution is one data feed with no new platform, and Finance fixes invoices by hand every month today. It has no executive review yet, so its effort and delivery time are not estimated. Its status is Review pending.", cards: ["IDEA-005"], src: ["ideas-catalog.md"], chips: ["Explore the 8 ideas"] };
  if (idm) { const raw = idm[1].toLowerCase(); const id = /fusion/.test(raw) ? "IDEA-FUSION-01" : "IDEA-" + String(parseInt(raw, 10)).padStart(3, "0"); const r = off("ideas", { t: "", cards: [id], src: ["ideas-catalog.md"] }); if (r.cards) { const c = ctx.find(id); if (!c) return { t: "I could not find " + id + " among the eight ideas. Ask me to explore the 8 ideas to see the list.", chips: ["Explore the 8 ideas"] }; const cp = CH_COMP.find((x) => x[0] === id); const nm = id.replace("IDEA-", "");
      const place = id === "IDEA-FUSION-01" ? "On the dashboard it is the merged row (3 sources) with a score of " + c.score + ", and it also appears in Merged Ideas." : ["001", "002", "003"].includes(nm) ? "It was merged into IDEA-FUSION-01, so on the dashboard it shows under that idea's three merged ideas." : REVIEWED[id] ? "On the dashboard it is Ready for Review with a score of " + c.score + ". Open its executive review for policy fit, scoring, the database loop and the pod." : id === "IDEA-005" ? "On the dashboard it is listed as Review pending with a score of " + c.score + ". Its executive review has not been run yet." : ["006", "008"].includes(nm) ? "It is held for a person, with no score, so on the dashboard it sits under Needs Human Attention." : "On the dashboard it is listed with a score of " + c.score + ".";
      r.t = (id === "IDEA-FUSION-01" ? "IDEA-FUSION-01 is the merge of IDEA-001, 002 and 003: three people asked for the same thing." : c.title + " was raised by " + c.who + " (" + c.city + "). Topic: " + c.topic + ".") + "\n\n" + (c.noscore ? "Score: none yet." : "Idea Confidence: " + c.score + " out of 100.") + (cp ? "\nCompetitive picture: " + cp[1].toLowerCase() + ", move: " + cp[2].toLowerCase() + ". " + cp[3] : "") + "\n\nDashboard result: " + place + " Adding it to this project puts it on this project's dashboard."; r.chips = REVIEWED[id] ? ["Open " + id + " review", "Who competes with " + id + "?"] : []; } return r; }
  if (/explore|all ideas|eight|8 ideas|list (the )?ideas|show (me )?(the )?ideas|what ideas/.test(t)) return off("ideas", { t: "These are the eight ideas people raised for InnovateX 2026. Three of them (001, 002, 003) were the same request, so they were merged into one. Add any of them to this project with one click.", cards: ["IDEA-FUSION-01", "IDEA-004", "IDEA-005", "IDEA-006", "IDEA-007", "IDEA-008"], src: ["ideas-catalog.md"], chips: ["Why was IDEA-006 held?", "Which ideas are ready for review?"] });
  if (/ready for review|top|best|rank/.test(t)) return off("ideas", { t: "Three ideas have a full executive review: IDEA-FUSION-01 (86), IDEA-007 (84) and IDEA-004 (76). IDEA-005 (71) is still waiting for its review.", cards: ["IDEA-FUSION-01", "IDEA-007", "IDEA-004"], src: ["ideas-catalog.md"] });
  if (/scor|confidence|future|rating|weight/.test(t)) return off("scoring", { t: "Every idea gets two scores. **Idea Confidence** (0 to 100) is Policy Alignment 30%, Business Impact 30%, Technical Feasibility 25% and 3-Year Longevity 15%. **Future-Proof** (0 to 10) is Market durability 35%, Tool independence 25%, Scalability 25% and Upkeep effort 15%. Improvisations that close a gap or risk lift both scores, and the page shows the numbers behind each change. Below 60 needs rework, 60 to 79 is promising, 80 and above is ready to plan.", src: ["scoring-rules.md"], chips: ["What are improvisations?"] });
  if (/improvis|improve|tweak/.test(t)) return off("scoring", { t: "An improvisation is one change that makes an idea stronger: for example, a heartbeat timeout that frees a stuck lock. Each idea has four. Each one closes a gap or risk and raises the score by a few points, and you can edit, switch off or add your own.", src: ["scoring-rules.md", "market-watch.md"] });
  if (/polic|complian|rule/.test(t)) return off("policy", { t: "Every idea is checked against five ADTECH policies. Each check is Meets, Partly meets, Gap or To verify. Policy Alignment is the largest share of the score, so closing a gap with an improvisation moves the score. Reviewed ideas currently align with 3 of 5.", src: ["policy-guide.md"] });
  if (/private|sensitive|pii|pan\b|aadhaar|email|phone|mask|redact/.test(t)) return off("private", { t: "Private details such as emails, phone numbers, PAN and Aadhaar numbers are hidden automatically before an idea is stored or shown. For example, “call me on 98xxxxxxxx” becomes “call me on [PHONE]”.", src: ["sensitive-data.md"] });
  if (/merge|duplicate|same|overlap|fuse|topic/.test(t)) return off("merge", { t: "When a new idea overlaps an existing one, RABA joins them instead of listing both. IDEA-001, 002 and 003 all asked for a way to book a staging server, so they became IDEA-FUSION-01. The fused score is the Idea Confidence Score of the merged idea, the same number shown on its review page.", src: ["duplicates-and-topics.md"] });
  if (/risk|danger|fail/.test(t)) return off("risk", { t: "Each reviewed idea lists open risks, such as a lock that never frees or a migration that locks a table. Each risk is closed by one improvisation, and the risk grid shows what is still open.", src: ["risk-playbook.md"] });
  if (/timeline|database|reuse|weeks|gantt|delivery/.test(t)) return { t: "The Database Loop reuses modules the company already built, so delivery is shorter. For example IDEA-FUSION-01 takes 4.5 weeks against 10 without reuse. The delivery pipeline on the review page shows each phase, who owns it and where today sits.", chips: ["Open IDEA-FUSION-01 review"] };
  if (/pod|team|kickoff|assign/.test(t)) return { t: "A pod is the small team that builds the idea. You pick the members, each person confirms, and when the pod is full you approve it. A Teams kickoff card is then drafted for you to send.", chips: ["Open IDEA-FUSION-01 review"] };
  if (/decid|approve|park|revis/.test(t)) return off("decide", { t: "A person always decides. The options are Approve, Needs Revision or Park, and the decision and who made it are recorded on the idea. RABA only recommends.", src: ["decision-process.md"] });
  if (/file|context|info|knowledge|what do you know/.test(t)) return { t: "I answer from the information files listed beside this chat. You can switch any of them off, and I will not use a file that is off. You can also attach your own file: I can read text files (.txt, .md, .csv) and draft an idea from them. Other file types are saved by name only.", src: [] };
  if (/how.*(work|use)|flow|steps|help|what can you/.test(t)) return { t: "The flow is simple. 1) Ideas arrive from chat, email, files, links or meetings. 2) RABA hides private details, merges near-copies and gives a quick score. 3) Open an idea for the executive review: overview, scoring, database loop, then pod and kickoff. 4) You decide.", chips: ["Start an idea from scratch", "Explore the 8 ideas"] };
  if (text.trim().length >= 25) return { draft: text };
  return { off: true, t: "That is outside RABA 7. I cannot deliver anything beyond these points, based on my rules: ideas, scoring, policies, risks, plans and decisions." };
}
const BUILD_Q = [
  { q: "Let us build it step by step. First: who is affected, and what goes wrong for them today?", ph: "For example: QA leads lose half a day when two squads deploy to the same staging server." },
  { q: "Good. What is your idea to fix it?", ph: "For example: a bot that books the server in 2-hour slots and locks deploys while it is booked." },
];
const live = { ok: null };
fetch("/api/status").then((r) => r.json()).then((j) => { live.ok = !!j.live; window.dispatchEvent(new Event("r7live")); }).catch(() => { live.ok = false; });
async function streamLive(history, ctx, onText) {
  const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history, context: ctx }) });
  if (!res.ok || !res.body) throw new Error("server " + res.status);
  const rd = res.body.getReader(), dec = new TextDecoder(); let buf = "", full = "", err = null;
  for (;;) {
    const { value, done } = await rd.read(); if (done) break;
    buf += dec.decode(value, { stream: true }); const evs = buf.split("\n\n"); buf = evs.pop();
    for (const e of evs) {
      const ty = (e.match(/^event: (.*)$/m) || [])[1], dl = (e.match(/^data: (.*)$/m) || [])[1]; if (!dl) continue;
      const d = JSON.parse(dl); if (ty === "delta") { full += d.text; onText(full); } else if (ty === "error") err = d.message;
    }
  }
  if (err && !full) throw new Error(err);
  return full;
}
/* ===== Pasted data -> ideas -> a new project. Rules-based, works offline. ===== */
const SAMPLE_TEXT = [
"1. Smart Merge (80%+ overlap with IDEA-FUSION-01)",
"* Title: Auto-Release Idle Staging Servers After QA Runs",
"* Input to paste:",
"QA and Dev teams leave staging containers running overnight after regression tests finish, burning AWS cloud budget and blocking morning deploys. Build a webhook that detects idle test servers for 30 minutes and automatically tears them down while posting a summary in MS Teams.",
"",
"2. Restricted mode: AdTech Copilot Suite only (zero external leakage)",
"* Title: Automated Aadhaar & PAN Redaction in Production DB Exports",
"* Input to paste:",
"Support engineers export customer production database snapshots containing raw Aadhaar numbers, PAN cards, and client billing records to debug tickets. Build an automated pre-export scanner that masks customer PII fields and logs every access request for compliance audits.",
"",
"3. High-speed database reuse and cross-project resonance",
"* Title: Pre-Deploy SQL Migration Risk & Rollback Validator",
"* Input to paste:",
"Schema migrations in CI/CD occasionally lock high-traffic tables during peak hours. Add an automated SQL linter in pull requests that detects table-locking queries, estimates rollback time, and blocks risky migrations unless a DBA approves.",
"",
"4. Honest AI escalation (Needs Human Attention)",
"* Title: Ergonomic Standing Desks & Quiet Pods for Hyderabad Floor 4",
"* Input to paste:",
"Developers on the 4th floor in Hyderabad get back fatigue during long sprints and lack quiet spaces for client calls. Install motorized standing desks and two acoustic phone booths near Wing B.",
].join("\n");
const SAMPLE_TEXT_2 = [
"1. Vendor onboarding and SLA drift (tests POL-VEN-02 and the two-way database loop)",
"* Title: Automated Third-Party Vendor SLA & Security Renewal Radar",
"* Input to paste:",
"New SaaS and cloud vendors often slip into production before security questionnaires expire, and teams miss SLA breach credits when vendor APIs slow down. Build an automated tracker integrated with MS Teams that monitors third-party API uptime against contracted SLAs, flags expiring SOC2/ISO certificates 30 days early, and auto-drafts penalty credit claims.",
"",
"2. Post-incident runbook and root-cause auto-drafter (tests POL-INC-06)",
"* Title: One-Click MS Teams Incident War-Room Summarizer & Jira RCA Builder",
"* Input to paste:",
"During P1 production outages, engineers spend 2+ hours manually stitching together MS Teams chat logs, error spikes, and deployment timestamps to write Root Cause Analysis documents. Build a bot that listens to active incident war-room threads, extracts the timeline of fixes, creates a pre-filled Jira RCA ticket, and updates internal runbooks.",
"",
"3. Internal API and LLM token quota guardrail (tests POL-FIN-01 and AdTech Copilot Suite routing)",
"* Title: Per-Squad GenAI Token & Cloud API Cost Anomaly Circuit Breaker",
"* Input to paste:",
"Internal microservices and developer scripts occasionally enter retry loops against paid external LLM and cloud APIs, causing unexpected weekend billing spikes. Build a lightweight gateway proxy that enforces per-squad daily token budgets, alerts pod leads on MS Teams at 80% spend, and automatically throttles non-critical batch jobs at 100%.",
"",
"4. Under-specified pitch (tests Needs Human Attention and the Rescue Clinic)",
"* Title: AI Dashboard for Sales",
"* Input to paste:",
"Make an AI dashboard for the sales team so they can close deals faster.",
].join("\n");
const POLN = { "POL-FIN-01": "Cloud Cost Governance", "POL-VEN-02": "Vendor Onboarding & Governance", "POL-SEC-07": "Secure Development", "POL-INC-06": "Incident Response", "POL-AI-01": "AI Transparency", "POL-ENV-02": "Test Environment Governance", "POL-PII-03": "", "POL-ACC-04": "Access Control", "POL-CHG-05": "Database Change Governance" };
const polTxt = (ids) => ids.map((i) => i + (POLN[i] ? " " + POLN[i] : "")).join(" · ");
const SENS_RE = /aadhaar|\bpan\b|\bpii\b|personal data|customer (personal )?data|production (database|db)|billing records|passport/i;
const strip1 = (s) => String(s).replace(/[`*_]+/g, "").replace(/\s+/g, " ").trim();
function parseBatch(raw) {
  const text = String(raw || "").replace(/\r/g, ""); const lines = text.split("\n");
  const LAB = /^\s*(?:[*\-•]\s*)?(?:\d+[.)]\s*)?[*_]*\s*(title|input to paste|input|description|problem|solution|what raba 7 will do|expected raba 7 output|expected result|expected)\s*[*_]*\s*:[*_]*\s*(.*)$/i;
  const items = []; let cur = null, field = null, label = "";
  for (const ln of lines) {
    const m = ln.match(LAB);
    if (m) { const k = m[1].toLowerCase(), v = m[2];
      if (k === "title") { cur = { title: strip1(v), input: "", expect: "", label }; items.push(cur); field = null; label = ""; continue; }
      if (!cur) continue;
      field = /what raba|expected/.test(k) ? "expect" : "input"; if (strip1(v)) cur[field] = (cur[field] ? cur[field] + " " : "") + strip1(v); continue; }
    const s = strip1(ln); if (!s) continue;
    if (/^\s*\d+[.)]\s+\S/.test(ln) || /^\s*[*_]*\s*trigger\b/i.test(ln)) { label = s.replace(/^\d+[.)]\s*/, ""); field = null; continue; }
    if (cur && field) cur[field] = (cur[field] ? cur[field] + " " : "") + s;
    else if (!cur) label = s;
  }
  let out = items.filter((i) => i.title && i.input.length >= 15);
  if (out.length >= 1) return { items: out, explicit: true };
  const head = lines[0] || "";
  if (/(^|[,\t])\s*title\s*([,\t]|$)/i.test(head) && lines.length >= 3) {
    const sp = head.includes("\t") ? "\t" : ","; const cells = (l) => (l.match(/("([^"]|"")*"|[^,\t]*)(?=[,\t]|$)/g) || []).filter((_, i, a) => i % 1 === 0).map((c) => c.replace(/^"|"$/g, "").replace(/""/g, '"').trim());
    const hd = head.split(sp).map((h) => h.trim().toLowerCase()); const ti = hd.indexOf("title"); const di = hd.findIndex((h) => /^(description|input|problem|idea|summary)$/.test(h));
    const rows = lines.slice(1).filter((l) => l.trim()).map((l) => { const c = l.split(sp).map((x) => x.replace(/^"|"$/g, "").trim()); return { title: strip1(c[ti] || ""), input: strip1(di >= 0 ? c[di] || "" : c.filter((_, i) => i !== ti).join(". ")), expect: "", label: "" }; }).filter((r) => r.title && r.input.length >= 10);
    if (rows.length >= 2) return { items: rows, explicit: true };
  }
  const li = lines.filter((l) => /^\s*(\d+[.)]|[-*•])\s+\S.{24,}$/.test(l));
  if (li.length >= 2) return { items: li.map((l) => { const s = strip1(l.replace(/^\s*(\d+[.)]|[-*•])\s+/, "")); const cut = s.split(/\s[-–—]\s|:\s|\.\s/)[0]; return { title: (cut.length >= 8 && cut.length <= 90 ? cut : s.slice(0, 80)).replace(/^./, (m2) => m2.toUpperCase()), input: s, expect: "", label: "" }; }), explicit: false };
  const paras = text.split(/\n\s*\n/).map(strip1).filter((s) => s.length >= 40);
  if (paras.length >= 3) return { items: paras.map((s) => ({ title: (s.split(/\.\s/)[0] || s).slice(0, 80).replace(/^./, (m2) => m2.toUpperCase()), input: s, expect: "", label: "" })), explicit: false };
  return null;
}
function rabaChecks(title, input) {
  const t = (title + " " + input).toLowerCase(); const has = (re) => re.test(t); const o = { lines: [], policies: [] };
  const concepts = [/staging/, /test (server|environment)/, /container/, /idle/, /tear|shut ?down|release/, /overnight/, /\bqa\b/, /regression/, /deploy/, /cloud (budget|cost)|aws|azure/, /webhook/, /teams|slack/, /booking|\bbook\b|\block\b/];
  const hits = concepts.filter((r) => r.test(t)).length; const pct = Math.min(94, 62 + 2 * hits);
  const envCtx = has(/staging|test (server|environment)/);
  const sens = SENS_RE.test(t); const sw = /automat|build a|webhook|\bapi\b|script|pipeline|software|\bbot\b|scanner|linter|ci\/cd|database|sql|\bapp\b|dashboard/.test(t);
  const fac = !sw && has(/desk|chair|ergonomic|booth|acoustic|floor|wing|furniture|coffee|canteen|parking|air.?condition|quiet (pod|space)|cafeteria|lift/);
  const db = !sens && has(/\bsql\b|migration|schema|table.?lock|rollback/);
  const words = String(input).trim().split(/\s+/).length;
  const vague = !fac && !sens && !db && !envCtx && words < 20 && /\b(ai|app|dashboard|tool|platform|system|bot|portal|automat\w*)\b/.test(t) && !/\bbecause\b|\bmeasur|\d/.test(input);
  const vend = !fac && !vague && !sens && has(/vendor|third-party|\bsla\b|soc ?2|iso ?27001|saas/);
  const inc = !fac && !vague && !sens && has(/incident|outage|war-?room|root cause|\brca\b|post-?mortem|runbook/);
  const cost = !fac && !vague && !sens && !envCtx && has(/\btokens?\b|\bllm\b|genai|quota|throttl|api cost|billing spike/);
  if (vague) { const crm = has(/sales|crm|deal|lead/); o.topic = crm ? "Finance & Ops" : "Environments"; o.human = true; o.attn = "clarify"; o.humanLabel = "Clarify Spec"; o.status = "Needs Attention"; o.problem = "Input was one line: no user, no data source and no success measure."; o.solution = "Not stated."; o.note = "The input is too vague for autonomous scoring. RABA 7 will not invent an ROI score. The Rescue Clinic asks three questions to firm up the spec.";
    o.rq = [[crm ? "Who is the target user?" : "Who will use this?", crm ? ["Sales reps", "Sales managers", "Sales operations"] : ["Engineers", "Business teams", "Customers"]], [crm ? "Which CRM data source is used?" : "Which data source is used?", crm ? ["Company CRM export", "Live CRM feed (API)", "Spreadsheets today"] : ["A company database", "A live system feed", "Spreadsheets today"]], ["What is the measurable success metric?", crm ? ["Shorter sales cycle", "Higher win rate", "More deals closed each quarter"] : ["Hours saved each month", "Fewer incidents", "Lower cost"]]];
    o.lines.push(["Honest AI", "No ROI score is made up for a one-line pitch."], ["Routed to", "Needs Human Attention • Clarify Spec. The Needs Attention counter goes up by one."], ["Rescue Clinic", "Opens with 3 questions: " + o.rq.map((q) => q[0]).join(" ")]); return o; }
  if (fac) { o.topic = "Workplace"; o.noscore = true; o.human = true; o.humanLabel = has(/desk|ergonomic|fatigue|booth|quiet|\bhr\b|floor|wing/) ? "Admin/HR Decision" : "Admin Decision"; o.status = "Needs Attention"; o.note = "This is a facilities request, not a software idea. RABA 7 does not invent a software ROI score for it. It is routed to a person: " + o.humanLabel + ".";
    o.lines.push(["Honest AI", "No software ROI score is made up for a facilities request."], ["Routed to", "Needs Human Attention • " + o.humanLabel + ". The Needs Attention counter goes up by one."]); return o; }
  if (envCtx && pct >= 80) { o.topic = "Environments"; o.mergeWith = FID; o.matchPct = pct; o.status = "Merge suggested";
    o.lines.push(["Meaning match", pct + "% overlap with " + FID + " (" + FTITLE + "). A reversible merge with co-author credit is suggested."]);
    o.policies = ["POL-ENV-02"].concat(has(/cloud|aws|azure|budget|cost/) ? ["POL-FIN-01"] : []); o.lines.push(["Policies checked", polTxt(o.policies)]); }
  if (sens) { o.topic = "Data & Security"; o.restricted = true; o.status = "Restricted mode";
    o.lines.push(["Private data", "Customer personal data and production database references detected."], ["Model routing", "Locked to AdTech Copilot Suite only. Public models (Grok, Gemini) are cut off for this idea, so nothing leaves ADTECH."]);
    o.policies = ["POL-PII-03", "POL-ACC-04"]; o.lines.push(["Policies enforced", polTxt(o.policies)]);
    const pulls = [].concat(has(/mask|redact|pii|aadhaar|\bpan\b/) ? ["adtech-pii-masker"] : [], has(/audit|compliance|access request/) ? ["SEC-AUDIT-109"] : []); if (pulls.length) { o.pulls = pulls; o.lines.push(["Pulled from the AdTech Database", pulls.join(" · ")]); } }
  if (vend) { o.topic = "Finance & Ops"; o.status = "Policy checked"; o.policies = ["POL-VEN-02", "POL-SEC-07"]; o.vendorFit = 76; o.solution = "Watch vendor API uptime against the contracted SLA, flag expiring SOC2 and ISO certificates 30 days early and draft penalty credit claims.";
    o.lines.push(["Policies triggered", polTxt(o.policies)], ["Database loop", "Matches past vendor SLA complaints from MS Teams meetings (CloudOps Vendor SLA issue). The idea and those meetings now point to each other."], ["Vendor Compatibility", "76% Fit", true]); }
  if (inc) { o.topic = "Environments"; o.status = "Reuse found"; o.reuse = "Teams transcript hooks"; o.faster = 55; o.policies = ["POL-INC-06", "POL-AI-01"]; o.solution = "Listen to incident war-room threads, build the timeline of fixes and pre-fill the Jira RCA ticket and runbook.";
    o.lines.push(["Policies aligned", polTxt(o.policies)], ["Database loop", "Pulls the historical incident ticket OPS-884 and reuses the MS Teams transcript extraction hooks."], ["Delivery time", "About 55% shorter than building from scratch."]); }
  if (cost) { o.topic = "Finance & Ops"; o.status = "Policy passed"; o.policies = ["POL-FIN-01", "POL-ACC-04"]; o.fp = "9.0+"; o.solution = "A gateway proxy enforces per-squad daily token budgets, alerts pod leads at 80% spend and throttles non-critical batch jobs at 100%.";
    o.lines.push(["Policies passed", polTxt(o.policies)], ["Future-proof rating", "9.0+ / 10. A model-agnostic gateway keeps working across Gemini, Claude, Groq and AdTech's private Copilot Suite."], ["Model routing", "Can route to AdTech Copilot Suite as well as public models."]); }
  if (db) { o.topic = "Data & Security"; o.status = "Reuse found"; o.reuse = has(/ci\/cd|pull request|pipeline|deploy|lint/) ? "ci-cd-guard-hook" : "migration-guard"; o.faster = 55; o.impact = "ERPLens Core"; o.policies = ["POL-CHG-05"];
    o.lines.push(["Reused from the AdTech Database", o.reuse + " (existing database guard hook)"], ["Policy checked", polTxt(o.policies)], ["Delivery time", "About 55% shorter than building from scratch."], ["Impact out", "Matches a live ADTECH database project: ERPLens Core."]); }
  return o;
}
/* ===== One project = one idea. Shape it with questions, lock it, then compare and score. ===== */
const SQ = {
  user: { label: "Who has the problem", q: "Who has this problem today?", chips: ["Engineers", "QA and test teams", "Support teams", "Business or finance teams", "Customers or clients"] },
  problem: { label: "What goes wrong today", q: "What goes wrong today, and how often?", chips: ["Manual work takes hours", "Mistakes reach production", "Money is wasted", "Deadlines slip"] },
  solution: { label: "What the solution does", q: "What should the solution do, in one or two sentences?", chips: ["Automate a manual step", "Detect and alert early", "Give one shared view", "Predict and prevent"] },
  systems: { label: "Systems and data touched", q: "Which systems or data will it touch?", chips: ["Databases", "MS Teams or email", "Code and CI/CD", "Cloud and servers", "CRM or finance data", "None yet"] },
  data: { label: "Personal or production data", q: "Will it handle customer personal data or production data?", chips: ["Yes", "No", "Not sure"] },
  metric: { label: "How success is measured", q: "How will we know it worked? Name one measure.", chips: ["Hours saved each month", "Fewer incidents", "Lower cost", "Faster delivery"] },
  limits: { label: "Size and owner", q: "How big is it, and who would own it?", chips: ["Small: 1 to 2 sprints", "Medium: one quarter", "Large: needs a budget", "Not sure yet"] },
};
const SQ_ORDER = ["user", "problem", "solution", "systems", "data", "metric", "limits"];
const sn = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1).replace(/\s+\S*$/, "") + "..." : String(s));
function detectAns(seed) {
  const s = String(seed || ""), a = {}, words = s.trim().split(/\s+/).length; const sents = s.split(/(?<=[.!?])\s+/);
  const m1 = s.match(/\b(engineers?|developers?|devs?|qa (and dev )?teams?|testers?|support engineers?|sre|dba|finance( team)?|sales( team)?|hr|managers?|pod leads?|customers?|clients?)\b/i); if (m1) a.user = m1[0];
  if (words >= 25 && /burn|miss|spend|slow|lock|fatigue|lack|manual|stitch|slip|billing|fail|wast|drift|expos|overnight|block|retry/i.test(s)) a.problem = sn(sents.slice(0, 2).join(" "), 220);
  const so = sents.find((x) => /\b(build|add|install|create|automat\w*|make|enforce|detect)\b/i.test(x)); if (so) a.solution = sn(so, 220);
  const sys = s.match(/database|sql|ms teams|teams|email|jira|ci\/cd|pipeline|cloud|aws|azure|servers?|crm|logs?|api|slack|runbooks?/ig); if (sys) a.systems = [...new Set(sys.map((x) => x.toLowerCase()))].slice(0, 4).join(", ");
  if (SENS_RE.test(s)) a.data = "Yes: customer personal or production data is mentioned";
  const me = sents.find((x) => /\b(\d+\s?%|\d+\+?\s?hours?|reduce|cut|fewer|faster|lower)\b/i.test(x)); if (me) a.metric = sn(me, 120);
  return a;
}
function mkBrief(seed) {
  const a = detectAns(seed); let order = SQ_ORDER.filter((k) => !a[k]);
  for (const k of ["solution", "metric", "systems", "user", "problem"]) { if (order.length >= 3) break; if (a[k]) { delete a[k]; order.push(k); } }
  order = SQ_ORDER.filter((k) => order.includes(k)); return { stage: "shaping", seed, ans: a, from: Object.keys(a), order, qi: 0, ver: 1, extra: [] };
}
const NEW_BRIEF = () => ({ stage: "new", seed: "", ans: {}, from: [], order: [], qi: 0, ver: 1, extra: [] });
const qMsg = (b) => { const k = b.order[b.qi]; return { t: "Question " + (b.qi + 1) + " of " + b.order.length + ". " + SQ[k].q, chips: SQ[k].chips }; };
const briefRows = (b) => SQ_ORDER.filter((k) => b.ans[k]).map((k) => [SQ[k].label, b.ans[k], b.from.includes(k)]);
const openingText = (title, b) => "Got it. This project works on one idea only: “" + title + "”. " + (b.from.length ? "From your text I picked up: " + b.from.map((k) => SQ[k].label.toLowerCase() + " (" + sn(b.ans[k], 50) + ")").join("; ") + ". " : "") + "I will ask " + b.order.length + " short question" + (b.order.length === 1 ? "" : "s") + " to make it solid before I compare it with anything.";
function checkIdea(b, title, existing) {
  const full = [title, b.seed, ...SQ_ORDER.map((k) => b.ans[k]).filter(Boolean), ...(b.extra || [])].join(". ");
  const typed = SQ_ORDER.filter((k) => b.ans[k] && !SQ[k].chips.includes(b.ans[k])).map((k) => b.ans[k]);
  const probe = [title, b.seed, ...typed, ...(b.extra || [])].join(". ") + (/^yes/i.test(b.ans.data || "") ? ". customer personal data in a production database" : "");
  const k = rabaChecks(title, probe); const est = quickEstimate(redact(full)); const A = toks(full);
  const ms = existing.map((c) => { const txt = c.title + " " + (c.problem || c.desc || "") + " " + (c.solution || ""); const B = toks(txt); const sh = A.filter((w) => B.includes(w)); return { id: c.id, title: c.title, who: c.who, pct: Math.min(95, Math.round(190 * sh.length / Math.max(1, Math.min(A.length, B.length)))), shared: sh.slice(0, 5) }; });
  if (k.mergeWith) { const f = ms.find((m) => m.id === FID); if (f) f.pct = Math.max(f.pct, k.matchPct); }
  ms.sort((a, c) => c.pct - a.pct); const top = ms.slice(0, 3).map((m) => ({ id: m.id, title: m.title, pct: m.pct })); const t0 = ms[0];
  let kind = "distinct", sug = "No close match among the " + existing.length + " existing ideas. It stands on its own.";
  if (t0 && t0.pct >= 80) { kind = "merge"; sug = "Merge: this is the same problem as " + t0.id + " (" + t0.title + "). A merge is reversible and keeps co-author credit. Open the idea on the dashboard to merge or undo."; }
  else if (t0 && t0.pct >= 60) { kind = "related"; sug = "Related to " + t0.id + " (" + t0.title + "). Reuse what exists and talk to its owner before building anything new."; }
  else if (t0 && t0.pct >= 40) { kind = "some"; sug = "Some overlap with " + t0.id + " (shared: " + t0.shared.join(", ") + "). Worth a look, but this idea stands on its own."; }
  let sc = k.noscore ? 0 : k.fp ? Math.max(76, est.score) : Math.max(8, Math.min(82, k.reuse ? est.score + 8 : est.score)); if (kind === "merge" && sc) sc = Math.min(sc, 70);
  const status = k.human ? "Needs Attention" : kind === "merge" ? "Merge suggested" : k.restricted ? "Restricted mode" : "Ready for Review";
  const klines = k.lines.filter((l) => l[0] !== "Meaning match");
  const lines = [["Closest existing ideas", top.map((m) => m.id + " " + m.title + " (" + m.pct + "%)").join("; ") || "None"], ["Suggestion", sug], ...klines];
  const patch = { shaping: false, noscore: !!k.noscore, score: sc, status, topic: k.topic || est.group, checks: lines, matches: top, mergeWith: kind === "merge" ? t0.id : undefined, matchPct: kind === "merge" ? t0.pct : undefined, mergedInto: null, restricted: k.restricted, fp: k.fp, vendorFit: k.vendorFit, resolved: false, ...(k.human ? { attention: k.attn || "admin", humanLabel: k.humanLabel, note: k.note } : { attention: null }) };
  return { patch, view: { ver: b.ver, status, score: sc, noscore: !!k.noscore, top, kind, sug, lines: klines, human: k.human ? k.humanLabel : "" } };
}
/* ===== Live structured analysis (server.py /api/analyse, agent/RABA-ANALYSIS-PROMPT.md) ===== */
async function analyseLive(b, title, existing, ticket) {
  const raw = ["Title: " + title, "Idea: " + b.seed, ...SQ_ORDER.filter((k) => b.ans[k]).map((k) => SQ[k].label + ": " + b.ans[k]), ...(b.extra || []).map((x) => "Added detail: " + x)].join("\n");
  const body = { ticket_id: ticket, raw_submission: raw, existing_catalog_ideas: existing.map((c) => ({ id: c.id, title: c.title, topic: c.topic || "", problem: sn(c.problem || c.desc || "", 220), solution: sn(c.solution || "", 160), submitted_by: c.who || "" })) };
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 175000);
  try { const r = await fetch("/api/analyse", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctl.signal }); const j = await r.json(); if (!j.ok) throw new Error(j.error || "analysis failed"); return j.data; } finally { clearTimeout(tm); }
}
function fromAnalysis(a, lc, existing) {
  const sc = a.scoring || {}, st = String(a.status || ""), dup = a.duplicate_check || {}, pa = a.policy_audit || {}, pulse = a.live_market_pulse || {}, loop = a.database_loop || {}, ri = loop.reuse_in || {}, io = loop.impact_out || {};
  const human = /Human Decision/i.test(st), clar = /Clarify/i.test(st), noscore = a.scorable === false || sc.idea_score == null; const pct = Math.round(Number(dup.similarity_pct) || 0);
  const merge = !!dup.has_overlap && pct >= 80 && !!dup.matched_ticket_id; const top = lc.view.top.filter((x) => x.id !== dup.matched_ticket_id);
  if (dup.matched_ticket_id) { const ex = existing.find((c) => c.id === dup.matched_ticket_id); top.unshift({ id: dup.matched_ticket_id, title: ex ? ex.title : dup.matched_ticket_id, pct }); } const top3 = top.slice(0, 3); const t0 = top3[0];
  let kind = merge ? "merge" : lc.view.kind === "merge" ? "related" : lc.view.kind, sug = lc.view.sug; if (merge) sug = "Merge: this is the same problem as " + t0.id + " (" + t0.title + "). A merge is reversible and keeps co-author credit" + (dup.co_authors && dup.co_authors.length ? " for " + dup.co_authors.join(", ") : "") + ". Open the idea on the dashboard to merge or undo."; else if (lc.view.kind === "merge" && t0) sug = "Related to " + t0.id + " (" + t0.title + "). Reuse what exists and talk to its owner before building anything new.";
  const pil = sc.pillars || {}; const fp = sc.future_proof_score != null ? Number(sc.future_proof_score).toFixed(1) : undefined; const restricted = /Copilot Suite Only/i.test(a.routing_mode || "");
  const L = [["Closest existing ideas", top3.map((m) => m.id + " " + m.title + " (" + m.pct + "%)").join("; ") || "None"], ["Suggestion", sug]];
  if (!noscore && pil.policy_pts != null) L.push(["Score build-up", "Policy " + pil.policy_pts + "/30 · Impact " + pil.impact_pts + "/30 · Feasibility " + pil.feasibility_pts + "/25 · Longevity " + pil.longevity_pts + "/15 = " + Math.round(sc.idea_score) + (fp ? ". Future-proof " + fp + " / 10." : "")]);
  if ((pa.aligned_policies || []).length) L.push(["Policies aligned", polTxt(pa.aligned_policies)]);
  (pa.policy_gaps || []).forEach((g) => L.push(["Policy gap · " + g.policy_id, sn(g.gap_reason, 240)]));
  (pulse.articles || []).forEach((x) => L.push(["Market pulse", sn(x.title, 90) + " (" + x.source + "): " + sn(x.takeaway, 170)]));
  if (pulse.recommended_video && pulse.recommended_video.title) L.push(["Recommended talk", sn(pulse.recommended_video.title, 90) + " (" + pulse.recommended_video.channel + "): " + sn(pulse.recommended_video.takeaway, 150)]);
  const used = [ri.design_kit, ...(ri.code_modules || []), ...(ri.jira_and_meetings || [])].filter(Boolean); if (used.length) L.push(["Reused from the AdTech Database", used.join(" · ")]);
  if (ri.weeks_from_scratch) L.push(["Delivery time", ri.weeks_with_db + " weeks with the database against " + ri.weeks_from_scratch + " from scratch (" + ri.time_saved_pct + "% shorter)."]);
  if (io.live_project_match || io.meeting_pain_point_match) L.push(["Impact out", sn([io.meeting_pain_point_match, io.live_project_match ? io.live_project_match + " (" + io.compatibility_pct + "% fit)" : ""].filter(Boolean).join(" · "), 260), true]);
  (a.improvisations || []).forEach((x) => L.push(["AI improvement: " + sn(x.title, 60), sn(x.description, 200) + " (+" + x.score_delta + " score, +" + x.future_proof_delta + " future-proof" + (x.closes_policy_gap ? ", closes " + x.closes_policy_gap : "") + ")"]));
  if ((a.recommended_pod || []).length) L.push(["Recommended pod", a.recommended_pod.map((x) => x.name + " (" + x.role + ", " + x.match_pct + "%)").join("; ")]);
  if ((a.planned_impact || []).length) L.push(["Planned impact", a.planned_impact.map((x) => x.metric + ": " + x.target).join("; ")]);
  if ((a.rescue_questions || []).length) L.push(["Rescue Clinic", a.rescue_questions.join(" ")]);
  const status = human || clar ? "Needs Attention" : merge ? "Merge suggested" : restricted ? "Restricted mode" : "Ready for Review"; const label = human ? "Human Decision" : clar ? "Clarify Spec" : "";
  const topic = GROUPS.includes((a.idea || {}).topic) ? a.idea.topic : lc.patch.topic;
  const patch = { shaping: false, noscore, score: noscore ? 0 : Math.round(sc.idea_score), fp, status, topic, checks: L, matches: top3, mergeWith: merge ? t0.id : undefined, matchPct: merge ? pct : undefined, mergedInto: null, restricted, resolved: false, ...(human || clar ? { attention: clar ? "clarify" : "admin", humanLabel: label, note: human ? "This is a workplace or budget request, not a scorable software idea. It needs an Admin or HR decision, and RABA 7 does not invent a score for it." : "The idea is too vague to score. Answer the Rescue Clinic questions to firm up the spec." } : { attention: null }) };
  return { patch, view: { ver: 0, status, score: noscore ? 0 : Math.round(sc.idea_score), noscore, top: top3, kind, sug, lines: L.slice(2).filter((l) => !/^(Score build-up|Market pulse|Recommended talk|AI improvement|Recommended pod|Planned impact|Rescue Clinic)/.test(l[0])), human: label, fp, pillars: noscore ? null : pil, steps: sc.rationale_5_steps || [], improvs: (a.improvisations || []).map((x) => ({ t: x.title, d: x.description, s: x.score_delta, f: x.future_proof_delta })), pod: a.recommended_pod || [], impact: a.planned_impact || [], pulse: { search: !!pulse.search_performed, articles: pulse.articles || [], video: pulse.recommended_video && pulse.recommended_video.title ? pulse.recommended_video : null }, rescue: a.rescue_questions || [], via: "Live Claude", routing: a.routing_mode || "" } };
}
function ProjectChat({ proj, ideas, all, analyse, addIdea, onImport, isAdmin, brief, onBrief, existing, msgs, setMsgs, onBoard, onOpenReview }) {
  const [draft, setDraft] = useState(""); const [files, setFiles] = useState([]); const [on, setOn] = useState(() => Object.fromEntries(INFO_FILES.map((f) => [f.k, true]))); const [build, setBuild] = useState(null); const [filesOpen, setFilesOpen] = useState(false); const [busy, setBusy] = useState(false);
  const end = useRef(null); const box = useRef(null); const added = useRef(new Set());
  const find = (id) => id === FID ? { id: FID, title: FTITLE, topic: "Environments", score: FSCORE, who: "Rohan Kulkarni, Meera Krishnan, Karthik Reddy", city: "3 people", ini: "RK", desc: "One booking bot, one lock and nightly teardown, replacing three separate requests." } : (() => { const c = all.find((x) => x.id === id); return c && { ...c, desc: c.desc || [c.problem, c.solution].filter(Boolean).join(" ") }; })();
  const inProj = (id, title) => ideas.some((c) => c.id === id || c.title === title) || added.current.has(id);
  useEffect(() => { end.current && end.current.scrollIntoView({ block: "end", behavior: "smooth" }); }, [msgs.length, busy]);
  const push = (m) => setMsgs((a) => [...a, m]);
  const [liveOn, setLiveOn] = useState(live.ok); useEffect(() => { const f = () => setLiveOn(live.ok); window.addEventListener("r7live", f); return () => window.removeEventListener("r7live", f); }, []);
  const askLive = async (text, r) => {
    setBusy(true); const ctx = "The user (Vikram, Admin, Hyderabad) is in RABA 7, project \"" + proj.name + "\". The ideas: " + all.map((c) => c.id + ": " + c.title + " (score " + c.score + ")").join("; ") + ". Answer in plain, simple, short paragraphs. A person confirms every decision.";
    const history = msgs.filter((m) => m.t).map((m) => ({ role: m.r === "me" ? "user" : "assistant", content: m.t })).concat({ role: "user", content: text });
    push({ r: "bot", t: "", live: true });
    const set = (t, extra) => setMsgs((a) => a.map((m, i) => i === a.length - 1 ? { ...m, t, ...extra } : m));
    try { const full = await streamLive(history, ctx, (t) => set(t)); set(full, { chips: r.chips, src: ["Live Claude"] }); }
    catch (e) { set(r.t || "I could not reach live Claude just now, so here is the built-in answer.", { chips: r.chips, src: r.src, live: false }); }
    setBusy(false);
  };
  const bot = (m, delay = 450) => { setBusy(true); setTimeout(() => { setBusy(false); push({ r: "bot", ...m }); }, delay); };
  const addCard = (c) => { const person = c.draft ? null : { ini: c.ini, who: c.who, city: c.city, score: c.score, desc: c.desc }; addIdea(c.title + ". " + c.desc, "Chat", person, { title: c.title, desc: c.desc, kind: null, files: [], topic: c.topic }); added.current.add(c.id || c.title); push({ r: "bot", t: "Added “" + c.title + "” to the dashboard of " + proj.name + ".", chips: ["Open dashboard"] }); };
  const single = !!proj.single; const bRef = useRef(brief); bRef.current = brief;
  const curB = () => bRef.current || NEW_BRIEF();
  const putB = (nb, extra) => { bRef.current = nb; onBrief(nb, extra); };
  const backMsg = (b) => b.stage === "new" ? { t: "Back to your idea: describe it in a sentence or two.", chips: [] } : b.stage === "shaping" ? { t: "Back to your idea. " + qMsg(b).t, chips: qMsg(b).chips } : b.stage === "solid" ? { t: "Back to your idea: lock this version when it feels solid, or tell me what to change.", chips: ["Lock this version and check it", "Keep refining"] } : { t: "", chips: [] };
  const briefMsg = (b, lead) => ({ t: lead, brief: { title: proj.name, ver: b.ver, rows: briefRows(b), extra: b.extra || [] }, chips: ["Lock this version and check it", "Keep refining"] });
  const doLock = async (b) => {
    const lc = checkIdea(b, proj.name, existing); const sens = SENS_RE.test([proj.name, b.seed, ...Object.values(b.ans), ...(b.extra || [])].join(" ")) || /^yes/i.test(b.ans.data || ""); const chips = ["Open dashboard", "Why this score?", "Refine this idea"]; let why = "";
    if (live.ok && !sens) {
      push({ r: "bot", t: "Locked version " + b.ver + ". Live Claude is now analysing it against the policies, the AdTech database, the market and the " + existing.length + " existing ideas. This can take up to a minute." }); setBusy(true);
      try { const a = await analyseLive(b, proj.name, existing, (ideas[0] || {}).id || "IDEA-NEW"); const res = fromAnalysis(a, lc, existing); res.view.ver = b.ver; putB({ ...b, stage: "checked", result: res.view }, res.patch); setBusy(false); push({ r: "bot", t: "Done. Here is the analysis.", result: res.view, chips }); return; }
      catch (e) { setBusy(false); why = "Live analysis was not available (" + sn(String(e.message || e), 80) + "), so these are the built-in checks."; }
    } else if (live.ok && sens) why = "This idea touches personal or production data, so it was not sent to live Claude. These are the built-in checks, and the idea is restricted to AdTech Copilot Suite.";
    const view = { ...lc.view, via: "Built-in rules", routing: sens ? "AdTech Copilot Suite Only" : "" }; putB({ ...b, stage: "checked", result: view }, lc.patch); bot({ t: (why ? why + " " : "") + "Locked version " + b.ver + ". I compared it with the " + existing.length + " existing ideas and scored it.", result: view, chips }, 900);
  };
  const handleOne = async (text, fileTxt) => {
    const b = curB(); const own = text.trim(); const title = proj.name;
    const wantSample = /sample data/i.test(own) && own.length < 45; const set2 = wantSample && /\b(2|two|second|b)\b/i.test(own);
    const batch = wantSample ? parseBatch(set2 ? SAMPLE_TEXT_2 : SAMPLE_TEXT) : parseBatch((own ? own + "\n\n" : "") + fileTxt);
    if (batch && batch.items.length >= 2 && (wantSample || batch.explicit)) { bot({ t: (wantSample ? "Here is the sample data: " : "I found ") + batch.items.length + " ideas. One project works on one idea, so I will create one project for each. In every project I ask a few questions first to make the idea solid, and only then compare it with the existing ideas.", batch: { items: batch.items } }, 700); return; }
    const one = batch && batch.items.length === 1 && batch.explicit && b.stage === "new" ? batch.items[0] : null;
    const body = one ? one.input : own + (fileTxt ? "\n" + fileTxt.slice(0, 800) : "");
    const r = chatReply(own, { on, find }); const bk = backMsg(b);
    if (r.hard || (r.local && /\?|^(what|which|tell)\b/i.test(own))) { if (!r.local && live.ok && !SENS_RE.test(own)) { await askLive(own, { chips: [] }); if (bk.t) bot(bk, 400); } else { bot({ t: r.t, chips: [] }, 450); if (bk.t) setTimeout(() => push({ r: "bot", ...bk }), 900); } return; }
    const ownId = (ideas[0] || {}).id; const om = own.match(/idea[- ]?(fusion[- ]?01|0*\d{1,3})/i);
    if (om && (!ownId || om[0].replace(/\D/g, "") !== ownId.replace(/\D/g, "") || /fusion/i.test(om[0]))) { bot({ t: "This project works on “" + title + "” only. To work on another idea, open or create its own project." + (bk.t ? "\n\n" + bk.t : ""), chips: bk.chips }); return; }
    if (b.stage !== "checked" && /^(compare|how does scor|what.s (the|my) score|show me|list|explain|tell me about|what about)\b|existing ideas?|other ideas?|already exist|scoring/i.test(own)) { bot({ t: "This project works on one idea only. I do not compare it with other ideas or score it yet. I do that after you lock a solid version." + (bk.t ? "\n\n" + bk.t : ""), chips: bk.chips }); return; }
    if (b.stage === "new") {
      if (body.split(/\s+/).filter(Boolean).length < 4 || /^(hi|hello|hey|help)\b/i.test(own) || (/\?\s*$/.test(own) && !one)) { bot({ t: "Tell me the idea this project is for, in a sentence or two. I will ask a few short questions to make it solid, and only then compare it with the existing ideas and score it.", chips: [] }); return; }
      const nb = mkBrief(redact(body)); putB(nb); const q = qMsg(nb); bot({ t: openingText(title, nb) + "\n\n" + q.t, chips: q.chips }, 700); return;
    }
    if (b.stage === "shaping") {
      const k = b.order[b.qi];
      if (/\?\s*$/.test(own) && /^(what|why|how|which|who|can|should|is|do|does)\b/i.test(own)) { bot({ t: "I can only help shape this idea here. Pick the closest option, or type your own answer.\n\n" + qMsg(b).t, chips: SQ[k].chips }); return; }
      const val = /^(skip|not sure|don.t know|no idea)$/i.test(own) ? "Not sure yet" : redact(body).slice(0, 400); const ans = { ...b.ans, [k]: val }; const qi = b.qi + 1;
      if (qi >= b.order.length) { const nb = { ...b, ans, qi, stage: "solid" }; putB(nb); bot(briefMsg(nb, "That is everything I need for a first version. Here is the idea as it stands (version " + nb.ver + "). Read it through. When it feels solid and stable, lock it. Then I compare it with the existing ideas and score it."), 800); return; }
      const nb = { ...b, ans, qi }; putB(nb); const q = qMsg(nb); bot({ t: "Noted. " + q.t, chips: q.chips }); return;
    }
    if (b.stage === "solid") {
      if (/^(lock|looks good|that.s (solid|stable|it)|it is (solid|stable)|go ahead|check it|yes)\b/i.test(own)) { doLock(b); return; }
      if (/^(keep refining|refine this idea)$/i.test(own)) { bot({ t: "Tell me what to change or add. For example a different user, a new limit, or a detail I missed. I will update the idea and show it again.", chips: [] }); return; }
      const nb = { ...b, extra: [...(b.extra || []), redact(body).slice(0, 400)], ver: b.ver + 1 }; putB(nb); bot(briefMsg(nb, "Updated. This is version " + nb.ver + "."), 600); return;
    }
    const res = b.result || { top: [], lines: [] };
    if (/^(re-?check|check again)/i.test(own)) { doLock(b); return; }
    if (/^refine this idea$/i.test(own)) { bot({ t: "Tell me what to change or add. I will update the idea, and then you can lock it again to re-check.", chips: [] }); return; }
    if (/score|why/i.test(own) && res.steps && res.steps.length) { bot({ t: (res.noscore ? "There is no score. " + (res.human ? "This needs a person: " + res.human + "." : "") : "The score is " + res.score + " out of 100" + (res.fp ? " and the future-proof rating is " + res.fp + " out of 10" : "") + ". How it was built:\n" + res.steps.map((x, i) => (i + 1) + ". " + x).join("\n")) + "\n\nThe executive review gives the full score. A person confirms every decision.", chips: ["Open dashboard", "Refine this idea"] }); return; }
    if (/score|why/i.test(own)) { bot({ t: res.noscore ? "There is no score. " + (res.human ? "This needs a person: " + res.human + "." : "") + " RABA 7 does not invent a score it cannot back up." : "The score is " + res.score + " out of 100. It is a quick estimate from the locked brief: how clearly the problem and the measure are stated, how much cost, time or risk it removes, and how well it fits ADTECH systems." + (res.kind === "merge" ? " It is capped at 70 because it overlaps an existing idea." : "") + " The executive review gives the full score.", chips: ["Open dashboard", "Refine this idea"] }); return; }
    if (/compare|existing|similar|match|merge|overlap/i.test(own)) { bot({ t: "Closest existing ideas: " + (res.top.map((m) => m.id + " " + m.title + " (" + m.pct + "%)").join("; ") || "none") + ".\n\n" + res.sug, chips: ["Open dashboard", "Refine this idea"] }); return; }
    if (/polic|risk|restrict|privacy|reuse|rule|check/i.test(own)) { bot({ t: res.lines.length ? res.lines.filter((l) => !l[2] || isAdmin).map((l) => l[0] + ": " + l[1]).join("\n") : "No special policy or risk rule applied. A person confirms every decision.", chips: ["Open dashboard", "Refine this idea"] }); return; }
    const nb = { ...b, stage: "solid", extra: [...(b.extra || []), redact(body).slice(0, 400)], ver: b.ver + 1 }; putB(nb); bot(briefMsg(nb, "Updated. This is version " + nb.ver + ". The earlier check no longer applies, so lock this version to compare and score it again."), 600);
  };
  const send = async (raw) => {
    const text = (raw != null ? raw : draft).trim(); if (!text && !files.length) return; setDraft(""); const fl = files; setFiles([]);
    push({ r: "me", t: text, files: fl.map((f) => ({ name: f.name, size: f.size })) });
    if (box.current) box.current.style.height = "auto";
    if (single) { await handleOne(text, fl.filter((f) => f.text).map((f) => f.text).join("\n\n")); return; }
    if (build) { const b = { ...build, a: [...build.a, text] }; if (b.a.length < BUILD_Q.length) { setBuild(b); bot({ t: BUILD_Q[b.a.length].q, ph: BUILD_Q[b.a.length].ph }); } else { setBuild(null); const full = b.a[0] + " " + b.a[1]; const a = analyse(full); bot({ t: "Here is the idea as I understand it. I hid private details, checked it against the other ideas and gave it a quick first score. Add it to the project when you are happy.", cards: [{ draft: true, title: a.clean.length > 70 ? a.clean.slice(0, 68) + "..." : a.clean, desc: a.clean, topic: a.est.group, score: a.est.score, who: "Vikram", city: "Hyderabad", ini: "V", joins: a.joins }] }); } return; }
    const fileTxt = fl.filter((f) => f.text).map((f) => f.text).join("\n\n"); const wantSample = /sample data/i.test(text) && text.trim().length < 45; const set2 = wantSample && /\b(2|two|second|b)\b/i.test(text);
    const batch = wantSample ? parseBatch(set2 ? SAMPLE_TEXT_2 : SAMPLE_TEXT) : parseBatch((text ? text + "\n\n" : "") + fileTxt);
    if (batch) { bot({ t: (wantSample ? "Here is the sample data: " : "I found ") + batch.items.length + (batch.items.length === 1 ? " idea" : " ideas") + (wantSample || batch.items.length > 1 ? ". One project works on one idea, so I will create one project for each. In every project I ask a few questions first to make the idea solid, and only then compare it with the existing ideas." : ". It becomes its own project, where I ask a few questions first to make it solid."), batch: { items: batch.items } }, 700); return; }
    const readers = fl.filter((f) => f.text).map((f) => f.text.replace(/\s+/g, " ").trim().slice(0, 500));
    if (fl.length && !text) { if (readers.length) { const a = analyse(readers[0]); bot({ t: "I read " + fl.filter((f) => f.text).map((f) => f.name).join(", ") + " and drafted an idea from it.", cards: [{ draft: true, title: a.clean.length > 70 ? a.clean.slice(0, 68) + "..." : a.clean, desc: a.clean, topic: a.est.group, score: a.est.score, who: "Vikram", city: "Hyderabad", ini: "V", joins: a.joins }] }); } else bot({ t: "I saved " + fl.map((f) => f.name).join(", ") + " by name. In this demo I can only read text files (.txt, .md, .csv). Tell me in a sentence what it covers and I will turn that into an idea." }); return; }
    const r = chatReply(text, { on, find });
    const asks = /\?\s*$/.test(text.trim());
    if (live.ok && !SENS_RE.test(text) && !r.local && !r.build && !r.cards && !r.rows && (!r.draft || asks)) { askLive(text, r); return; }
    if (r.build) { setBuild({ a: [] }); bot({ t: BUILD_Q[0].q, ph: BUILD_Q[0].ph }); return; }
    if (r.draft) { const a = analyse(r.draft); bot({ t: a.joins ? "This sounds like an idea that already exists, so it would join it instead of being listed twice." : "That reads like a new idea. Here is the draft with a quick first score.", cards: [{ draft: true, title: a.clean.length > 70 ? a.clean.slice(0, 68) + "..." : a.clean, desc: a.clean, topic: a.est.group, score: a.est.score, who: "Vikram", city: "Hyderabad", ini: "V", joins: a.joins }] }); return; }
    bot(r);
  };
  const pickFiles = (list) => { [...list].slice(0, 5).forEach((f) => { const rec = { name: f.name, size: fmtSize(f.size) }; if (/\.(txt|md|csv)$/i.test(f.name) && f.size < 200000) { const rd = new FileReader(); rd.onload = () => setFiles((a) => a.map((x) => x.name === f.name ? { ...x, text: String(rd.result) } : x)); rd.readAsText(f); } setFiles((a) => a.some((x) => x.name === f.name) ? a : [...a, rec].slice(0, 5)); }); };
  const chipsFor = (m) => (m.chips || []).map((c) => <button key={c} onClick={() => { if (c === "Open dashboard") onBoard(); else if (/^Open .* review$/.test(c)) { onOpenReview(c.replace(/^Open | review$/g, "")); } else send(c); }} className="h-9 px-3.5 rounded-full bg-white border border-ink/15 text-[12.5px] font-semibold hover:border-tangerine transition">{c}</button>);
  const card = (c, i) => { const done = c.draft ? (added.current.has(c.title) || ideas.some((x) => x.title === c.title.slice(0, 90))) : inProj(c.id, c.title); return (<div key={(c.id || c.title) + i} className="rounded-2xl bg-white border border-line p-3.5 w-full">
    <div className="flex items-start gap-2.5"><div className="flex-1 min-w-0"><div className="flex flex-wrap items-center gap-1.5"><span className="font-mono text-[11px] text-silver">{c.draft ? "New idea (draft)" : c.id}</span>{c.topic && <Pill tone="slate">{c.topic}</Pill>}{c.joins && <Pill tone="slate">Joins {c.joins.id || "an existing idea"}</Pill>}</div><div className="text-[14px] font-semibold leading-snug mt-1">{c.title}</div></div>{!c.noscore && <div className="text-right shrink-0"><div className="text-[22px] font-semibold leading-none text-tangerine-hover">{c.score}</div><div className="text-[10.5px] text-silver">{c.draft ? "quick score" : "confidence"}</div></div>}</div>
    <p className="text-[12.5px] text-slate2 leading-snug mt-1.5">{c.desc}</p>
    <div className="text-[11.5px] text-silver mt-1.5">{c.who}{c.city ? ", " + c.city : ""}</div>
    <div className="mt-2.5 flex flex-wrap gap-2">{done ? <span className="h-9 px-3.5 rounded-full bg-stone text-[12.5px] font-semibold inline-flex items-center gap-1.5 text-slate2"><Icon n="check" s={14} />In this project</span> : <button onClick={() => addCard(c)} className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 inline-flex items-center gap-1.5"><Icon n="plus" s={13} c="#fff" />Add to project</button>}{REVIEWED[c.id] && <button onClick={() => onOpenReview(c.id)} className="h-9 px-4 rounded-full bg-white border border-ink/15 text-[12.5px] font-semibold hover:border-tangerine">Open review</button>}</div></div>); };
  const lastBot = [...msgs].reverse().find((m) => m.r === "bot");
  const bs = single ? curB().stage : ""; const ph = single ? (bs === "new" ? "Describe the idea in a sentence or two..." : bs === "shaping" ? "Type your answer, or pick one above..." : bs === "solid" ? "Add a detail, or lock this version..." : "Ask about this idea, or tell me what to change...") : build ? BUILD_Q[build.a.length].ph : "Ask, or describe an idea...";
  const empty = msgs.length === 0;
  const filesPanel = (<div className="space-y-1.5">{INFO_FILES.map((f) => <label key={f.k} className={cx("flex items-start gap-2.5 rounded-xl border p-2.5 cursor-pointer transition", on[f.k] ? "bg-white border-line" : "bg-transparent border-line/70 opacity-70")}><input type="checkbox" checked={on[f.k]} onChange={() => setOn({ ...on, [f.k]: !on[f.k] })} className="mt-0.5 accent-[#57534E] h-4 w-4 shrink-0" /><span className="min-w-0"><span className="block text-[12.5px] font-semibold leading-tight">{f.t}</span><span className="block text-[11px] text-silver font-mono">{f.f}</span><span className="block text-[11.5px] text-slate2 leading-snug mt-0.5">{f.d}</span></span></label>)}</div>);
  return (<div className="h-full flex flex-col lg:flex-row min-h-0">
    <section className="flex-1 min-w-0 min-h-0 flex flex-col" aria-label="Project chat">
      <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-5">
        <div className="mx-auto max-w-[760px]">
          <div className="text-center pt-2 pb-5"><div className="mx-auto h-12 w-12 rounded-2xl bg-white border border-line grid place-items-center text-tangerine"><Icon n="chat" s={22} /></div><h1 className="text-[22px] sm:text-[26px] font-semibold tracking-tight mt-3">{proj.name}</h1><p className="text-[13.5px] text-slate2 mt-1 max-w-[520px] mx-auto leading-snug">{single ? "One project, one idea. Describe it, answer a few questions, lock it, and only then is it compared with existing ideas and scored." : (proj.obj || "A new project. Start an idea from scratch, explore the eight InnovateX ideas, or attach a file.")}</p><p className="text-[12.5px] text-slate2 mt-2">{single ? (({ new: "Step 1 of 3: describe the idea.", shaping: "Step 2 of 3: making the idea solid.", solid: "Step 3 of 3: lock the version.", checked: "Locked, compared and scored." })[curB().stage] || "") + " " : "Ideas you add here build this project’s dashboard (" + ideas.length + " so far). "}<button onClick={onBoard} className="underline underline-offset-2 font-semibold text-ink">Open dashboard</button></p></div>
          {empty && !single && <div className="grid sm:grid-cols-2 gap-2.5 mb-4">{[["Start an idea from scratch", "I ask two questions and draft the idea for you."], ["Explore the 8 ideas", "See every idea, add the ones you want."], ["How does scoring work?", "The two scores and what moves them."], ["Try the sample data", "Four ideas that show merge, restricted mode, reuse and human escalation."], ["Try sample data, set 2", "Vendor SLAs, incident reports, token costs and a vague pitch."], ["What do the info files cover?", "The files I answer from. Switch any off."]].map(([a, b]) => <button key={a} onClick={() => send(a)} className="text-left rounded-2xl bg-white border border-line p-4 hov"><div className="text-[13.5px] font-semibold">{a}</div><div className="text-[12px] text-slate2 mt-0.5 leading-snug">{b}</div></button>)}</div>}
          <div className="space-y-4" aria-live="polite">{msgs.map((m, i) => m.r === "me" ? (<div key={i} className="flex justify-end"><div className="max-w-[85%] rounded-2xl rounded-br-md bg-ink text-white px-4 py-2.5 text-[13.5px] leading-snug">{m.t}{m.files && m.files.length > 0 && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.files.map((f) => <span key={f.name} className="inline-flex items-center gap-1 h-6 px-2 rounded-full bg-white/15 text-[11px]"><Icon n="clip" s={11} c="#fff" />{f.name}</span>)}</div>}</div></div>) : (<div key={i} className="flex gap-2.5"><span className="h-8 w-8 rounded-full bg-white border border-line grid place-items-center shrink-0 text-tangerine"><Icon n="chat" s={15} /></span><div className="min-w-0 flex-1 space-y-2.5"><div className="rounded-2xl rounded-tl-md bg-white border border-line px-4 py-3 text-[13.5px] leading-relaxed">{String(m.t || "").split("**").map((s, j) => j % 2 ? <b key={j}>{s}</b> : <React.Fragment key={j}>{s}</React.Fragment>)}{m.src && m.src.length > 0 && <div className="mt-2 pt-2 border-t border-line text-[11px] text-silver">From: {m.src.join(", ")}</div>}</div>
            {m.rows && <div className="space-y-2">{m.rows.map((r) => <div key={r[0]} className="rounded-2xl bg-white border border-line p-3.5"><div className="flex flex-wrap items-center gap-1.5"><span className="font-mono text-[11px] text-silver">{r[0]}</span><Pill tone="slate">{r[1]}</Pill><Pill tone="slate">{r[2]}</Pill></div><p className="text-[12.5px] text-slate2 leading-snug mt-1.5">{r[3]}</p></div>)}</div>}
            {m.batch && <div className="space-y-2 mt-1">{m.batch.items.map((it, j) => <div key={j} className="rounded-2xl bg-white border border-line p-3.5 w-full"><span className="font-mono text-[11px] text-silver">Project {j + 1}</span><div className="text-[14px] font-semibold leading-snug mt-0.5">{it.title}</div><p className="text-[12.5px] text-slate2 leading-snug mt-1">{sn(it.input, 170)}</p></div>)}
              {!added.current.has("batch" + i) ? <div className="flex flex-wrap gap-2 pt-1"><button onClick={() => { added.current.add("batch" + i); const nm = onImport(m.batch.items); push({ r: "bot", t: "Created " + nm + ", one for each idea. Each one starts with questions." }); setMsgs((a) => [...a]); }} className="h-10 px-5 rounded-full bg-tangerine text-white text-[13px] font-semibold hover:bg-tangerine-hover">Create {m.batch.items.length} projects, one per idea</button></div> : <div className="text-[12px] text-slate2">Done.</div>}</div>}
            {m.brief && <div className="rounded-2xl bg-white border border-line p-4 w-full"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Idea brief · version {m.brief.ver}</div><div className="text-[14.5px] font-semibold leading-snug mt-0.5">{m.brief.title}</div><dl className="mt-2 divide-y divide-line">{m.brief.rows.map(([a, b, fr]) => <div key={a} className="py-1.5 grid sm:grid-cols-[170px_1fr] gap-x-3 text-[12.5px] leading-snug"><dt className="font-semibold">{a}</dt><dd className="text-slate2">{b}{fr && <span className="ml-1.5 text-[10.5px] uppercase tracking-[.06em] text-silver">from your text</span>}</dd></div>)}{m.brief.extra.map((x2, j) => <div key={"e" + j} className="py-1.5 grid sm:grid-cols-[170px_1fr] gap-x-3 text-[12.5px] leading-snug"><dt className="font-semibold">Added detail</dt><dd className="text-slate2">{x2}</dd></div>)}</dl></div>}
            {m.result && <div className="rounded-2xl bg-white border border-line p-4 w-full space-y-3"><div className="flex items-start justify-between gap-3"><div><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Version {m.result.ver} · locked and checked</div><div className="text-[15px] font-semibold mt-0.5">{m.result.status}{m.result.human ? " • " + m.result.human : ""}</div></div>{m.result.noscore ? <span className="text-[11px] font-semibold text-[#C2410C] whitespace-nowrap">Not scored</span> : <div className="text-right shrink-0"><div className="dot-font text-[30px] leading-none">{m.result.score}</div><div className="text-[10.5px] text-silver mt-0.5">{m.result.via === "Live Claude" ? "score / 100" : "quick score / 100"}</div></div>}</div>
              <div><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver mb-1">Closest existing ideas</div><ul className="space-y-1">{m.result.top.map((x2) => <li key={x2.id} className="flex items-center gap-2 text-[12.5px] leading-snug"><span className="font-mono text-[11px] text-silver shrink-0">{x2.id}</span><span className="flex-1 min-w-0 truncate">{x2.title}</span><span className="font-semibold shrink-0">{x2.pct}%</span></li>)}</ul></div>
              <div><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver mb-1">Suggestion</div><p className="text-[12.5px] text-slate2 leading-snug">{m.result.sug}</p></div>
              {m.result.lines.filter((l) => !l[2] || isAdmin).length > 0 && <ul className="space-y-1 border-t border-line pt-2.5">{m.result.lines.filter((l) => !l[2] || isAdmin).map(([a, b2, adm]) => <li key={a} className="text-[12px] leading-snug text-slate2"><b className="text-ink font-semibold">{a}{adm ? " (admin only)" : ""}: </b>{b2}</li>)}</ul>}
              {m.result.pillars && <div className="border-t border-line pt-2.5"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5">Score build-up{m.result.fp ? " · future-proof " + m.result.fp + " / 10" : ""}</div><div className="grid grid-cols-2 gap-x-4 gap-y-1.5">{[["Policy and security", m.result.pillars.policy_pts, 30], ["Business impact", m.result.pillars.impact_pts, 30], ["Feasibility and reuse", m.result.pillars.feasibility_pts, 25], ["3-year longevity", m.result.pillars.longevity_pts, 15]].map(([a, v, mx]) => <div key={a}><div className="flex justify-between text-[11.5px]"><span className="text-slate2">{a}</span><b>{v}/{mx}</b></div><div className="h-1.5 rounded-full bg-ink/10 mt-0.5"><div className="h-1.5 rounded-full bg-tangerine" style={{ width: Math.min(100, Math.round(100 * v / mx)) + "%" }} /></div></div>)}</div></div>}
              {m.result.steps && m.result.steps.length > 0 && <details className="border-t border-line pt-2.5"><summary className="text-[12px] font-semibold cursor-pointer">How the score was derived</summary><ol className="mt-1.5 space-y-1 list-decimal pl-4">{m.result.steps.map((x2, j) => <li key={j} className="text-[12px] leading-snug text-slate2">{x2}</li>)}</ol></details>}
              {m.result.pulse && (m.result.pulse.articles.length > 0 || m.result.pulse.video) && <details className="border-t border-line pt-2.5"><summary className="text-[12px] font-semibold cursor-pointer">Live market pulse</summary><ul className="mt-1.5 space-y-1.5">{m.result.pulse.articles.map((x2) => <li key={x2.url} className="text-[12px] leading-snug text-slate2"><a href={x2.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">{x2.title}</a> ({x2.source}). {x2.takeaway}</li>)}{m.result.pulse.video && <li className="text-[12px] leading-snug text-slate2"><a href={m.result.pulse.video.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">{m.result.pulse.video.title}</a> ({m.result.pulse.video.channel}). {m.result.pulse.video.takeaway}</li>}</ul></details>}
              {m.result.improvs && m.result.improvs.length > 0 && <details className="border-t border-line pt-2.5"><summary className="text-[12px] font-semibold cursor-pointer">AI improvements ({m.result.improvs.length})</summary><ul className="mt-1.5 space-y-1.5">{m.result.improvs.map((x2, j) => <li key={j} className="text-[12px] leading-snug text-slate2"><b className="text-ink font-semibold">{x2.t}</b> (+{x2.s} score, +{x2.f} future-proof). {x2.d}</li>)}</ul></details>}
              {((m.result.pod && m.result.pod.length > 0) || (m.result.impact && m.result.impact.length > 0)) && <details className="border-t border-line pt-2.5"><summary className="text-[12px] font-semibold cursor-pointer">Pod and planned impact</summary><ul className="mt-1.5 space-y-1">{(m.result.pod || []).map((x2) => <li key={x2.name} className="text-[12px] leading-snug text-slate2"><b className="text-ink font-semibold">{x2.name}</b>, {x2.role} ({x2.match_pct}%)</li>)}{(m.result.impact || []).map((x2) => <li key={x2.metric} className="text-[12px] leading-snug text-slate2">Planned: {x2.metric} — {x2.target}</li>)}</ul></details>}
              {m.result.rescue && m.result.rescue.length > 0 && <div className="border-t border-line pt-2.5"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver mb-1">Rescue Clinic questions</div><ol className="space-y-1 list-decimal pl-4">{m.result.rescue.map((x2, j) => <li key={j} className="text-[12px] leading-snug text-slate2">{x2}</li>)}</ol></div>}
              {m.result.via && <div className="text-[10.5px] text-silver border-t border-line pt-2">{m.result.via === "Live Claude" ? "Analysed by live Claude with web search. " : "Built-in rules, no web search. "}{m.result.routing ? "Routing: " + m.result.routing + ". " : ""}Generated by RABA 7 AI. Scores, web matches and suggestions may contain inaccuracies and require human verification (POL-AI-01).</div>}</div>}
            {m.cards && <div className="space-y-2">{m.cards.map((c, j) => card(typeof c === "string" ? find(c) : c, j)).filter(Boolean)}</div>}
            {m.chips && m.chips.length > 0 && i === msgs.length - 1 && <div className="flex flex-wrap gap-2">{chipsFor(m)}</div>}</div></div>))}
            {busy && <div className="flex gap-2.5"><span className="h-8 w-8 rounded-full bg-white border border-line grid place-items-center shrink-0 text-tangerine"><Icon n="chat" s={15} /></span><div className="rounded-2xl bg-white border border-line px-4 py-3 text-[13px] text-silver">Thinking…</div></div>}
            <div ref={end} /></div>
        </div>
      </div>
      <div className="shrink-0 px-4 sm:px-6 pb-3 pt-1">
        <div className="mx-auto max-w-[760px]">
          {files.length > 0 && <div className="flex flex-wrap gap-1.5 mb-2">{files.map((f) => <span key={f.name} className="inline-flex items-center gap-1.5 h-8 pl-3 pr-1.5 rounded-full bg-white border border-line text-[12px]"><Icon n="clip" s={12} />{f.name}<span className="text-silver">{f.size}</span><button onClick={() => setFiles(files.filter((x) => x.name !== f.name))} aria-label={"Remove " + f.name} className="h-5 w-5 rounded-full hover:bg-stone grid place-items-center"><Icon n="x" s={10} /></button></span>)}</div>}
          <div className="rounded-3xl bg-white border border-ink/15 shadow-card focus-within:border-tangerine transition p-2 flex items-end gap-1.5">
            <label className="h-10 w-10 rounded-full hover:bg-stone grid place-items-center cursor-pointer text-slate2 shrink-0" title="Attach files" aria-label="Attach files"><Icon n="clip" s={18} /><input type="file" multiple className="sr-only" accept=".txt,.md,.csv,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg" onChange={(e) => { pickFiles(e.target.files); e.target.value = ""; }} /></label>
            <textarea ref={box} value={draft} onChange={(e) => { setDraft(e.target.value); e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 140) + "px"; }} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} rows={1} aria-label="Message RABA 7" placeholder={ph} className="flex-1 min-w-0 resize-none bg-transparent outline-none text-[14px] leading-snug py-2.5 px-1 max-h-[140px]" />
            <button onClick={() => send()} disabled={!draft.trim() && !files.length} aria-label="Send" className="h-10 w-10 rounded-full bg-ink text-white grid place-items-center hover:bg-ink/85 disabled:opacity-30 shrink-0"><Icon n="send" s={17} c="#fff" /></button>
          </div>
          <div className="flex items-center justify-between gap-3 mt-2 text-[11px] text-silver"><span className="leading-snug">{liveOn ? "Live Claude answers your questions, and the information files guide the built-in answers. " : "Live Claude is offline, so answers come from the information files. "}A person confirms every decision.</span><div className="flex items-center gap-3 shrink-0"><button onClick={() => setFilesOpen(!filesOpen)} className="lg:hidden underline underline-offset-2">Info files ({Object.values(on).filter(Boolean).length})</button><button onClick={onBoard} className="underline underline-offset-2">Open dashboard</button></div></div>
          {filesOpen && <div className="lg:hidden mt-2 max-h-[40vh] overflow-y-auto rounded-2xl bg-stone/60 border border-line p-2">{filesPanel}</div>}
        </div>
      </div>
    </section>
    <aside className="hidden lg:flex w-[300px] shrink-0 flex-col border-l border-line bg-[#FBFAF7] min-h-0" aria-label="Information files"><div className="p-4 pb-2"><div className="text-[13px] font-semibold">Information files</div><p className="text-[11.5px] text-slate2 mt-0.5 leading-snug">RABA 7 answers from the files that are ticked. Switch off any you do not want used.</p></div><div className="flex-1 min-h-0 overflow-y-auto p-3 pt-1">{filesPanel}</div></aside>
  </div>);
}
const KINDS = ["New tool", "Improvement", "Cost saving", "Process", "Other"];
const NEW_TOPICS = ["Let RABA choose", "Environments", "Data & Security", "Finance & Ops", "Workplace"];
const fmtSize = (n) => (n < 1024 ? n + " B" : n < 1048576 ? Math.round(n / 1024) + " KB" : (n / 1048576).toFixed(1) + " MB");
function NewIdeaModal({ me, onClose, onSubmit }) {
  const [title, setTitle] = useState(""); const [desc, setDesc] = useState(""); const [kind, setKind] = useState("New tool"); const [topic, setTopic] = useState("Let RABA choose"); const [files, setFiles] = useState([]); const [err, setErr] = useState({}); const [drag, setDrag] = useState(false);
  const first = useRef(null);
  useEffect(() => { first.current && first.current.focus(); const k = (e) => { if (e.key === "Escape") onClose(); }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  const addFiles = (list) => { const arr = [...list]; const big = arr.find((f) => f.size > 10 * 1048576); let next = [...files]; arr.filter((f) => f.size <= 10 * 1048576).forEach((f) => { if (!next.some((c) => c.name === f.name)) next.push({ name: f.name, size: fmtSize(f.size) }); }); const over = next.length > 5; next = next.slice(0, 5); setFiles(next); setErr((e) => ({ ...e, file: big ? big.name + " is over 10 MB and was skipped." : over ? "Up to 5 files." : null })); };
  const submit = () => { const e = {}; if (title.trim().length < 5) e.title = "Give the idea a short title (at least 5 characters)."; if (desc.trim().length < 20) e.desc = "Describe the problem and your solution in a sentence or two (at least 20 characters)."; setErr(e); if (Object.keys(e).length) return; onSubmit({ title: title.trim(), desc: desc.trim(), kind, topic: topic === "Let RABA choose" ? null : topic, files }); };
  const lab = "block text-[12px] font-semibold text-ink mb-1.5";
  const inp = "w-full rounded-xl border border-ink/20 bg-white px-3.5 text-[13.5px] outline-none focus:border-tangerine";
  return (<div className="fixed inset-0 z-[80] grid place-items-center bg-ink/35 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label="New idea">
    <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[620px] max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-line shadow-[0_24px_60px_-20px_rgba(68,64,60,.45)] pop">
      <div className="flex items-start gap-3 p-6 pb-3"><div className="flex-1 min-w-0"><h2 className="text-[19px] font-semibold leading-tight">New idea</h2><p className="text-[12.5px] text-slate2 mt-0.5">Adding to InnovateX 2026 as {me.name}. RABA 7 checks it for copies and gives a quick first score.</p></div><button onClick={onClose} aria-label="Close" className="h-9 w-9 rounded-full hover:bg-stone grid place-items-center text-slate2 shrink-0"><Icon n="x" s={16} /></button></div>
      <div className="px-6 pb-2 space-y-4">
        <div><label htmlFor="ni-title" className={lab}>Title</label><input id="ni-title" ref={first} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={90} placeholder="One line, for example: Auto-release idle test servers" className={cx(inp, "h-11", err.title && "border-tangerine/45")} />{err.title && <p className="text-[12px] text-[#C2410C] mt-1">{err.title}</p>}</div>
        <div><label htmlFor="ni-desc" className={lab}>What is the problem and what is your idea?</label><textarea id="ni-desc" value={desc} onChange={(e) => setDesc(e.target.value)} rows={4} maxLength={600} placeholder="Who is affected, what goes wrong today, and how your idea fixes it." className={cx(inp, "py-2.5 leading-snug", err.desc && "border-tangerine/45")} /><div className="flex justify-between mt-1"><span className="text-[12px] text-[#C2410C]">{err.desc || ""}</span><span className="text-[11px] text-silver">{desc.length} / 600</span></div></div>
        <div><span className={lab} id="ni-kind">Type of idea</span><div className="flex flex-wrap gap-1.5" role="radiogroup" aria-labelledby="ni-kind">{KINDS.map((k) => <button key={k} role="radio" aria-checked={kind === k} onClick={() => setKind(k)} className={cx("h-9 px-3.5 rounded-full border text-[12.5px] font-semibold transition", kind === k ? "bg-ink text-white border-ink" : "bg-white border-ink/15 hover:border-tangerine")}>{k}</button>)}</div></div>
        <div><label htmlFor="ni-topic" className={lab}>Topic</label><select id="ni-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={cx(inp, "h-11")}>{NEW_TOPICS.map((k) => <option key={k}>{k}</option>)}</select></div>
        <div><span className={lab}>Attach files <span className="font-normal text-silver">(optional, up to 5, 10 MB each)</span></span>
          <label onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }} className={cx("flex items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-5 text-[12.5px] cursor-pointer transition", drag ? "border-tangerine/45 bg-stone" : "border-ink/20 hover:border-tangerine")}><Icon n="clip" s={15} /><span><b className="font-semibold">Choose files</b> or drop them here</span><input type="file" multiple className="sr-only" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg,.txt,.md,.csv" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} /></label>
          {err.file && <p className="text-[12px] text-[#C2410C] mt-1">{err.file}</p>}
          {files.length > 0 && <ul className="mt-2 space-y-1.5">{files.map((f) => <li key={f.name} className="flex items-center gap-2.5 rounded-xl bg-stone px-3 py-2 text-[12.5px]"><Icon n="doc" s={14} /><span className="flex-1 min-w-0 truncate">{f.name}</span><span className="text-silver text-[11.5px]">{f.size}</span><button onClick={() => setFiles(files.filter((q) => q.name !== f.name))} aria-label={"Remove " + f.name} className="h-6 w-6 rounded-full hover:bg-white grid place-items-center text-slate2"><Icon n="x" s={12} /></button></li>)}</ul>}</div>
        <p className="text-[11.5px] text-silver leading-snug">Private details such as emails and phone numbers are hidden automatically. In this demo, files stay in your browser and only their names are saved.</p>
      </div>
      <div className="p-6 pt-3 flex gap-2 sticky bottom-0 bg-white border-t border-line"><button onClick={submit} className="h-11 px-5 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover">Submit idea</button><button onClick={onClose} className="h-11 px-5 rounded-full border border-ink/15 bg-white text-[13.5px] font-semibold hover:border-tangerine">Cancel</button></div>
    </div>
  </div>);
}
function ListHead({ rankOn, allOpen, toggleAll }) {
  return <div className={cx("hidden xl:grid gap-3 px-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver items-center", rankOn ? COLS_R : COLS)}>{rankOn && <span>Rank</span>}<span>ID</span><span>Idea</span><span>Topic</span><span>Source</span><span>Status</span><span className="text-right">Score</span><span /></div>;
}
function statusPill(c, overlap, held) {
  if (c.shaping) return <Pill tone="line">{c.status}</Pill>;
  if (held) return <Pill tone="amber"><Icon n="flag" s={12} />Needs Attention • {c.attention === "admin" ? (c.humanLabel || "Human Decision") : "Clarify Spec"}</Pill>;
  if (c.mergedInto) return <Pill tone="ink">Merged into {c.mergedInto}</Pill>;
  if (c.mergeWith) return <Pill tone="amber">Overlap {c.matchPct}% · merge suggested</Pill>;
  if (c.restricted) return <Pill tone="ink"><Icon n="lock" s={11} c="#fff" />Copilot Suite only</Pill>;
  if (overlap) return <Pill tone="amber">Overlap · can be merged</Pill>;
  return <Pill tone={/Approved/.test(c.status || "") ? "orange" : /Ready/.test(c.status || "") ? "ink" : "line"}>{c.status || "Submitted"}</Pill>;
}
function Row({ c, rank, rankOn, open, toggle, x }) {
  const held = isHeld(c); const scored = !c.noscore && !held; const overlap = c.cluster && !x.isMerged; const f = c.fusion; const [pf, setPf] = useState(false); const canOpen = ["IDEA-FUSION-01", "IDEA-004", "IDEA-007"].includes(c.id) && !held;
  return (
    <div className={cx("rounded-xl bg-white border transition-shadow", held ? "border-[#F26522]/55" : f ? "border-tangerine/45 bg-stone" : rank ? "border-tangerine/50" : "border-line", open && "shadow-[0_8px_26px_rgba(17,24,39,.08)]", x.cls, x.fresh && "fresh-ring", x.flash && "attn-flash")} data-rowid={c.id} data-member={overlap ? "1" : undefined} style={f ? { borderWidth: "1.5px", ...x.style } : x.style}>
      <div role="row" onClick={toggle} aria-expanded={open} tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }} className={cx("flex flex-wrap items-center gap-x-3 gap-y-1.5 px-4 sm:px-6 py-4 cursor-pointer xl:grid xl:gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tangerine/50", rankOn ? COLS_R : COLS)}>
        {rankOn && <div className="order-1 xl:order-none">{rank ? <span className="inline-flex items-center justify-center h-[28px] min-w-[40px] px-2 rounded-full bg-tangerine text-white text-[13px] font-bold dot-font rank-pop">#{rank}</span> : <span className="text-silver text-[12px]">—</span>}</div>}
        <div className="order-1 xl:order-none"><span className="inline-flex items-center h-[24px] px-2.5 rounded-full bg-ink text-white font-mono text-[11px] font-medium whitespace-nowrap">{c.id}</span></div>
        <div className="order-4 basis-full xl:order-none xl:basis-auto min-w-0"><div className="text-[14.5px] font-semibold leading-snug">{c.title}{f && <span className="ml-2 align-middle"><Pill tone="orange" className="!h-[20px] !text-[10.5px]">{c.members.length} merged</Pill></span>}</div>
          <div className="mt-1 flex items-center gap-1.5 text-[12px] text-slate2 flex-wrap">{f ? <><span className="flex -space-x-1.5">{c.members.map((m) => <Avatar key={m.id} ini={m.ini} size={24} dark />)}</span><span>{c.members.map((m) => m.who).join(" • ")}</span></> : <><Avatar ini={c.ini} size={20} /><span>{c.who}, {c.city}</span></>}</div></div>
        <div className="order-5 xl:order-none"><Pill tone="line" className="!h-[22px] !text-[11px]">{f ? "Environments" : c.topic}</Pill></div>
        <div className="order-5 xl:order-none">{f ? <span className="text-[11.5px] text-slate2">{[...new Set(c.members.map((m) => m.src))].length} sources</span> : <span className="inline-flex items-center gap-1 h-[22px] rounded-full border border-line bg-white px-2 text-[11px] font-medium text-slate2"><Icon n={SRC_ICON[c.src]} s={11} />{c.src}</span>}</div>
        <div className="order-5 xl:order-none">{statusPill(c, overlap, held)}</div>
        <div className="order-2 ml-auto xl:ml-0 xl:order-none xl:text-right">{scored ? <span className={cx("dot-font text-[26px] leading-none", f && "text-tangerine")}>{c.score}</span> : <span className="text-[10.5px] font-semibold text-[#C2410C] leading-tight inline-block whitespace-nowrap">Not scored</span>}</div>
        <div className="order-3 xl:order-none text-slate2 flex items-center justify-end gap-2">{canOpen ? <button onClick={(e) => { e.stopPropagation(); setPf(true); }} className="h-8 px-3.5 rounded-full bg-ink text-white text-[12px] font-semibold hover:bg-tangerine whitespace-nowrap transition-colors">Open Idea →</button> : <span className="text-[11px] text-silver whitespace-nowrap">{held ? "Awaiting a person" : "Review pending"}</span>}<span className={cx("transition-transform", open && "rotate-180")}><Icon n="down" s={16} /></span></div>
      </div>
      {pf && <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/35 px-4" onClick={(e) => { e.stopPropagation(); setPf(false); }} role="dialog" aria-modal="true" aria-label="Ready to evaluate"><div onClick={(e) => e.stopPropagation()} className="w-full max-w-[520px] rounded-2xl bg-white border border-line shadow-[0_24px_60px_-20px_rgba(17,17,17,.45)] p-6 pop"><div className="text-[10.5px] font-semibold uppercase tracking-[.1em] text-silver">Pre-flight</div><h3 className="text-[18px] font-semibold leading-snug mt-1">Ready to Evaluate <span className="font-mono text-[15px] bg-ink text-white rounded-full px-2.5 py-0.5 align-middle">{c.id}</span></h3><div className="mt-1 dot-font text-[22px] text-tangerine">~3 Minutes</div><p className="text-[12.5px] text-slate2 mt-1">4 quick steps, with a person confirming each decision:</p><ol className="mt-3 space-y-2">{[["Overview and live media", "30s"], ["Scoring, improvisations and sample prototype", "1m"], ["Database loop and delivery pipeline", "45s"], ["Pod, approval and Teams kickoff", "45s"]].map(([l, tm], i) => <li key={l} className="flex items-center gap-3 text-[13px]"><span className="h-6 w-6 rounded-full bg-stone border border-line grid place-items-center text-[11.5px] font-bold">{i + 1}</span><span className="flex-1">{l}</span><span className="font-mono text-[11.5px] text-silver">{tm}</span></li>)}</ol><div className="mt-5 flex gap-2"><a href={"executive-dashboard.html#" + c.id} className="h-11 px-5 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover inline-flex items-center">Start Evaluation →</a><button onClick={() => setPf(false)} className="h-11 px-5 rounded-full border border-ink/15 bg-white text-[13.5px] font-semibold">Not now</button></div></div></div>}
      {open && <div className="px-4 sm:px-6 pb-6 pt-2 border-t border-line rise xl:pl-[160px]" onClick={(e) => e.stopPropagation()}>
        {f ? <FusionBody f={c} x={x} /> : <IdeaBody c={c} x={x} held={held} overlap={overlap} />}
      </div>}
    </div>
  );
}
function IdeaBody({ c, x, held, overlap }) {
  const [admin, clar] = [c.attention === "admin", c.attention === "clarify"];
  return (<div className="pt-3">
    {c.qa && <div className="max-w-[900px] rounded-xl bg-white border border-line"><div className="px-3.5 pt-2.5 pb-1 flex items-center justify-between gap-2"><span className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">Idea brief · version {c.ver}</span>{c.shaping && <button onClick={x.toChat} className="h-8 px-3.5 rounded-full bg-tangerine text-white text-[12px] font-semibold hover:bg-tangerine-hover">Continue in chat</button>}</div><ul className="divide-y divide-line"><li className="px-3.5 py-2 grid sm:grid-cols-[170px_1fr] gap-x-3 text-[12.5px] leading-snug"><span className="font-semibold">The idea</span><span className="text-slate2">{c.desc}</span></li>{c.qa.map(([a, b2]) => <li key={a} className="px-3.5 py-2 grid sm:grid-cols-[170px_1fr] gap-x-3 text-[12.5px] leading-snug"><span className="font-semibold">{a}</span><span className="text-slate2">{b2}</span></li>)}</ul></div>}
    <div className={cx("grid md:grid-cols-2 gap-3 max-w-[900px]", c.qa && "hidden")}><PS k="Problem" v={c.problem || c.desc} />{(c.solution || overlap) && <PS k="Solution" v={c.solution || "Part of the booking cluster; it can be merged with the overlapping ideas."} />}</div>
    {(c.kind || (c.files && c.files.length > 0)) && <div className="mt-3 flex flex-wrap items-center gap-1.5 max-w-[900px]">{c.kind && <Pill tone="slate">{c.kind}</Pill>}{(c.files || []).map((f) => <span key={f.name} className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full bg-white border border-line text-[11.5px]"><Icon n="clip" s={12} />{f.name}<span className="text-silver">{f.size}</span></span>)}</div>}
    {c.checks && c.checks.length > 0 && <div className="mt-3 max-w-[900px] rounded-xl bg-white border border-line"><div className="px-3.5 pt-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">What RABA 7 checked</div><ul className="divide-y divide-line">{c.checks.filter((l) => !l[2] || x.isAdmin).map(([a, b, adm]) => <li key={a} className="px-3.5 py-2 grid sm:grid-cols-[170px_1fr] gap-x-3 gap-y-0.5 text-[12.5px] leading-snug"><span className="font-semibold">{a}{adm && <span className="ml-1.5 text-[10.5px] font-semibold uppercase tracking-[.06em] text-silver">Admin only</span>}</span><span className="text-slate2">{b}</span></li>)}</ul>
      {c.mergeWith && <div className="px-3.5 py-2.5 border-t border-line flex flex-wrap items-center gap-2">{c.mergedInto ? <><span className="text-[12.5px] text-slate2">Merged into {c.mergedInto}. Co-author credit: {c.who}.</span><button onClick={() => x.patch(c.id, { mergedInto: null })} className="h-9 px-4 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine">Undo merge</button></> : <><button onClick={() => x.patch(c.id, { mergedInto: c.mergeWith })} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover">Merge into {c.mergeWith}</button><span className="text-[12px] text-silver">Reversible. {c.who} keeps co-author credit.</span></>}</div>}</div>}
    {held && <div className="mt-3 max-w-[900px] rounded-xl bg-stone border border-line px-3.5 py-2.5 text-[12.5px] leading-snug text-slate2"><b className="text-ink">AI note:</b> {c.note}</div>}
    {c.decision && <div className="mt-3 max-w-[900px] rounded-xl bg-[#F1EFEA] border border-[#44403C]/25 px-3.5 py-2.5 text-[12.5px] text-[#44403C]"><b>Decision recorded:</b> {c.decision}, by {c.decidedBy}.</div>}
    <Related c={c} openLib={x.openLib} />
    {x.startProject && !held && !c.qa && !c.fusion && <div className="mt-3 flex items-center gap-x-3 gap-y-1.5 flex-wrap"><button onClick={() => x.startProject(c)} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover inline-flex items-center gap-1.5"><Icon n="plus" s={13} c="#fff" />Work on this idea in a new project</button><span className="text-[12px] text-silver leading-snug">Opens its own project. RABA 7 asks a few questions to make it solid, then compares and scores it.</span></div>}
    {["IDEA-004", "IDEA-007"].includes(c.id) && <div className="mt-3 flex gap-2 flex-wrap"><a href={"executive-dashboard.html#" + c.id} className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 inline-flex items-center gap-1.5">Open Executive Review<Icon n="arrow" s={14} c="#fff" /></a><button onClick={() => x.proto(c.id)} className="h-9 px-4 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine inline-flex items-center gap-1.5"><Icon n="play" s={13} />Build Sample Prototype</button></div>}
    {(held || overlap) && <div className="mt-3 flex gap-2 flex-wrap">
      {held && admin && <button onClick={() => x.record(c.id)} className={cx("h-9 px-4 rounded-full text-[12.5px] font-semibold", x.isAdmin ? "bg-tangerine text-white hover:bg-tangerine-hover" : "bg-ink/[.07] text-slate2")} title={x.isAdmin ? "" : "Only the Admin can record this decision"}>Record Admin Decision</button>}
      {held && clar && <button onClick={() => x.record(c.id)} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover">Rescue / Clarify</button>}
      {overlap && <button onClick={x.merge} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover">Merge the {x.clusterN} overlapping ideas</button>}
    </div>}
    {x.panel === c.id && held && <div className="max-w-[640px]">{admin ? <Decide onDone={(d) => x.decide(c.id, d)} onCancel={() => x.record(c.id)} /> : <Clarify c={c} onDone={(a) => x.clarify(c.id, a)} />}</div>}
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

function FusionBody({ f, x }) {
  return (<div className="pt-3">
    <div className="grid md:grid-cols-2 gap-3 max-w-[900px]"><PS k="Combined problem" v={FPROBLEM} /><PS k="Combined AI solution" v={FSOLUTION} /></div>
    <div className="mt-3 text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">View {f.members.length} merged ideas</div>
    <div className="mt-1.5 space-y-1.5 max-w-[900px]">{f.members.map((m) => <div key={m.id} className="flex items-start gap-3 rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3.5 py-2.5"><span className="inline-flex items-center h-[22px] px-2 rounded-full bg-ink/[.07] font-mono text-[11px] shrink-0 mt-0.5">{m.id}</span><div className="flex-1 min-w-0"><div className="text-[12.5px]"><b>{m.who}</b> <span className="text-silver">· {m.city}</span></div><p className="text-[12.5px] text-slate2 leading-snug">{m.desc || m.title}</p></div><span className="dot-font text-[22px] leading-none">{m.score}</span></div>)}</div>
    <div className="mt-3 flex gap-2 flex-wrap"><button onClick={x.undo} disabled={x.busy} className="h-9 px-4 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine inline-flex items-center gap-1.5 disabled:opacity-50"><Icon n="undo" s={14} />Undo Merge</button><button onClick={x.openFile} className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 inline-flex items-center gap-1.5"><Icon n="merge" s={14} c="#fff" />Open merge file</button><a href={"executive-dashboard.html#" + f.id} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover inline-flex items-center gap-1.5">Open Executive Review<Icon n="arrow" s={14} c="#fff" /></a><button onClick={() => x.proto(f.id)} className="h-9 px-4 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine inline-flex items-center gap-1.5"><Icon n="play" s={13} />Build Sample Prototype</button></div>
  </div>);
}

/* ================= Merged Ideas view ================= */
function MergedView({ files, groups, kept, held, rename, onUndo, onMerge, busy, openIdea }) {
  const [edit, setEdit] = useState(null); const [val, setVal] = useState("");
  const startEdit = (f) => { setEdit(f.id); setVal(f.name); };
  const save = (f) => { const v = val.trim(); if (v && v !== f.name) rename(f.id, v); setEdit(null); };
  return (
    <div className="space-y-5">
      <section aria-label="How ideas are grouped"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-2">How ideas are grouped</div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-2.5">{groups.map((g) => <div key={g.topic} className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3.5 py-3"><div className="flex items-center gap-2"><span className="text-[13px] font-semibold flex-1">{g.topic}</span><Pill tone="slate">{g.count}</Pill></div><div className="mt-1.5 flex flex-wrap gap-1">{g.ids.map((i) => <span key={i} className={cx("inline-flex items-center h-[20px] px-2 rounded-full font-mono text-[10.5px]", /FUSION/.test(i) ? "bg-tangerine text-white" : "bg-ink/[.07] text-slate2")}>{i}</span>)}</div></div>)}</div>
        <p className="text-[12px] text-slate2 mt-2 leading-snug">Ideas are filed under one topic first. RABA 7 then looks for duplicates inside each topic, so a booking idea is never compared with a coffee machine.</p></section>
      {files.length === 0 && <div className="rounded-2xl glass px-6 py-12 text-center"><div className="text-[15px] font-semibold">No merge files yet</div><p className="text-[13px] text-slate2 mt-1 max-w-[460px] mx-auto">When RABA 7 finds two or more ideas that say nearly the same thing, they appear here as a file with the reasoning behind the match.</p></div>}
      {files.map((f) => (
        <article key={f.id} className="rounded-2xl glass p-5 sm:p-5" aria-label={"Merge file " + f.name}>
          <div className="flex items-start gap-3 flex-wrap">
            <span className="h-11 w-11 rounded-xl bg-tangerine grid place-items-center shrink-0"><Icon n="merge" s={20} c="#fff" /></span>
            <div className="flex-1 min-w-[220px]">
              <div className="flex items-center gap-2 flex-wrap"><span className="font-mono text-[11px] text-silver">{f.id}</span><Pill tone={f.merged ? "ink" : "amber"}>{f.merged ? "Merged" : "Not merged"}</Pill><Pill tone="line">{f.topic}</Pill></div>
              {edit === f.id ? <div className="mt-1 flex items-center gap-2"><input autoFocus value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") save(f); if (e.key === "Escape") setEdit(null); }} onBlur={() => save(f)} aria-label="Merge file name" className="flex-1 min-w-0 h-10 rounded-xl border border-tangerine/45 bg-white px-3 text-[16px] font-semibold outline-none" /><button onMouseDown={(e) => e.preventDefault()} onClick={() => save(f)} className="h-10 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold">Save</button></div>
                : <div className="mt-1 flex items-center gap-2 group"><h3 className="text-[17px] sm:text-[18px] font-semibold leading-snug">{f.name}</h3><button onClick={() => startEdit(f)} aria-label="Rename merge file" title="Rename" className="h-8 w-8 rounded-full hover:bg-ink/[.07] grid place-items-center text-slate2 shrink-0"><Icon n="edit" s={15} /></button></div>}
              <div className="text-[12px] text-slate2 mt-0.5">Ticket <span className="font-mono">{f.fid}</span> · fused score <b className="text-ink">{f.score}</b> · {f.members.length} ideas · {f.sim}% meaning match</div>
            </div>
            <div className="flex gap-2">{f.merged ? <button onClick={onUndo} disabled={busy} className="h-10 px-4 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine inline-flex items-center gap-1.5 disabled:opacity-50"><Icon n="undo" s={14} />Undo Merge</button> : <button onClick={onMerge} disabled={busy} className="h-10 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-50">Merge again</button>}</div>
          </div>
          <div className="mt-4 grid lg:grid-cols-[1.15fr_1fr] gap-4">
            <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-2">How RABA 7 found the duplicate</div>
              <ol className="space-y-2">{f.steps.map(([h, t], i) => <li key={i} className="flex gap-3 rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3.5 py-2.5"><span className="h-6 w-6 rounded-full bg-ink text-white text-[11.5px] font-semibold grid place-items-center shrink-0 mt-0.5">{i + 1}</span><div className="min-w-0"><div className="text-[13px] font-semibold">{h}</div><p className="text-[12.5px] text-slate2 leading-snug mt-0.5">{t}</p>{i === 2 && <div className="mt-1.5 flex flex-wrap gap-1.5">{f.shared.map((s) => <Pill key={s} tone="tint">{s}</Pill>)}</div>}</div></li>)}</ol></div>
            <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-2">What each person contributed</div>
              <div className="space-y-2">{f.members.map((m) => <button key={m.id} onClick={() => openIdea(m.id)} className="w-full text-left flex items-start gap-3 rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-3.5 py-2.5 hover:border-tangerine transition"><Avatar ini={m.ini} size={30} /><div className="min-w-0 flex-1"><div className="text-[13px] font-semibold leading-tight">{m.who} <span className="font-mono text-[11px] text-tangerine-hover font-medium">{m.id}</span></div><div className="text-[12.5px] text-slate2 leading-snug">{m.keep || m.title}</div></div><span className="dot-font text-[22px] leading-none">{m.score}</span></button>)}
                <div className="rounded-xl bg-ink text-white px-4 py-3 flex items-center gap-3"><Icon n="arrow" s={18} c="#F26522" /><div className="text-[12.5px] leading-snug">Merged score <b className="dot-font text-[20px] text-tangerine">{f.score}</b> · +{f.lift} over the best single idea ({f.best})</div></div></div></div>
          </div>
          <div className="mt-4 rounded-xl bg-stone border border-line p-4 grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-5 items-center"><div className="min-w-0"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5">How the {f.members.length === 3 ? "three" : f.members.length} ideas became one</div><MergeFlow members={f.members} score={f.score} name={f.name} /></div>
      <div className="text-[12.5px] leading-snug text-slate2 space-y-2"><p><b className="text-ink">Fused score {f.score}</b> is the Idea Confidence Score of the merged idea: policy, business impact, feasibility and longevity, weighted and checked as one proposal. It is the same number you see on Page 2.</p><p>The three separate ideas scored {f.members.map((m) => m.score).join(", ")}. Merged, it beats the best of them by <b className="text-ink">{f.score - Math.max(...f.members.map((m) => m.score))} points</b>, because shared work is built once.</p><p className="text-[11.5px] text-silver">Sample scores. A person confirms the merge.</p></div></div>
        </article>))}
      <section aria-label="Checked and kept separate"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-2">Checked and kept separate</div>
        <div className="space-y-2">{kept.length === 0 && <div className="text-[12.5px] text-slate2">No other ideas share a topic, so there was nothing else to compare.</div>}
          {kept.map((k, i) => <div key={i} className="rounded-xl bg-white border border-line shadow-card hover:border-ink/30 transition-colors px-4 py-3 text-[12.5px] leading-snug"><div className="flex items-center gap-2 flex-wrap"><span className="font-mono text-[11px] bg-ink/[.07] rounded-full px-2 h-[20px] inline-flex items-center">{k.a}</span><span className="text-silver">vs</span><span className="font-mono text-[11px] bg-ink/[.07] rounded-full px-2 h-[20px] inline-flex items-center">{k.b}</span><Pill tone="line">{k.topic}</Pill><Pill tone="slate">{k.pct}% word overlap</Pill><Pill tone="line">Kept separate</Pill></div><p className="text-slate2 mt-1.5">{k.why}</p></div>)}
          {held.map((h) => <div key={h.id} className="rounded-xl bg-stone border border-line px-4 py-3 text-[12.5px] leading-snug text-slate2"><span className="font-mono text-[11px] font-semibold">{h.id}</span> was not compared. {h.attention === "admin" ? "It is a workplace request outside AI scoring and waits for an Admin decision." : "The input is too vague to compare until a person clarifies it."}</div>)}</div></section>
    </div>
  );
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

/* ================= App ================= */
const short = (s, n = 70) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "..." : s);
function App() {
  const ws0 = useRef(loadWS()).current;
  const [role, setRoleS] = useState(() => localStorage.getItem("raba7.role") || "admin"); const setRole = (r) => { setRoleS(r); try { localStorage.setItem("raba7.role", r); } catch (x) {} }; const [protoId, setProtoId] = useState(null); const [tick, setTick] = useState(0);
  useEffect(() => { const f = () => setTick((n) => n + 1); window.addEventListener("focus", f); window.addEventListener("storage", f); document.addEventListener("visibilitychange", f); return () => { window.removeEventListener("focus", f); window.removeEventListener("storage", f); document.removeEventListener("visibilitychange", f); }; }, []); const [roleOpen, setRoleOpen] = useState(false); const [newOpen, setNewOpen] = useState(false); const [lim, setLim] = useState(100); const [mode, setMode] = useState("board"); const [chats, setChats] = useState(ws0 && ws0.chats ? ws0.chats : {});
  const [open, setOpen] = useState(false); const [tab, setTab] = useState("chat");
  const [projects, setProjects] = useState(ws0 ? ws0.projects : [DEFAULT_PROJECT]); const [pid, setPid] = useState(ws0 && ws0.projects.some((x) => x.id === ws0.pid) ? ws0.pid : "p1"); const [created, setCreated] = useState(null);
  const [shareOpen, setShareOpen] = useState(false); const [renamingP, setRenamingP] = useState(false); const [pName, setPName] = useState("");
  const [bank, setBank] = useState(ws0 ? ws0.bank : { p1: { ideas: IDEAS0, merged: true, mergeName: FTITLE } });
  const [topic, setTopic] = useState("All"); const [q, setQ] = useState(""); const [libQ, setLibQ] = useState(""); const [rankOn, setRankOn] = useState(false);
  const [openIds, setOpenIds] = useState(() => new Set(["IDEA-006", "IDEA-008"])); const [preview, setPreview] = useState(false); const [panel, setPanel] = useState(null);
  const [fx, setFx] = useState(null); const [dys, setDys] = useState({}); const [toast, setToast] = useState(null); const [meetDone, setMeetDone] = useState(false);
  const [arrive, setArrive] = useState(null); const [fresh, setFresh] = useState(null); const [flash, setFlash] = useState([]);
  const idc = useRef(Math.max(9, ...Object.values(ws0 ? ws0.bank : {}).flatMap((b) => b.ideas.map((i) => parseInt(String(i.id).replace(/\D/g, ""), 10) || 0)), 0) + 1); const tc = useRef(100); const simN = useRef(0); const gridRef = useRef(null); const prevPos = useRef({});
  const me = PERSONAS[0]; const proj = projects.find((p) => p.id === pid); const isAdmin = true;
  const P = bank[pid] || { ideas: [], merged: false, mergeName: FTITLE }; const ideas = P.ideas; const mName = P.mergeName || FTITLE;
  const setP = (f) => setBank((b) => ({ ...b, [pid]: f(b[pid] || { ideas: [], merged: false, mergeName: FTITLE }) }));
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(null), 2700); };
  const patch = (id, o) => setP((p) => ({ ...p, ideas: p.ideas.map((i) => (i.id === id ? { ...i, ...o } : i)) }));
  const mobile = () => window.innerWidth < 768;
  const view = topic === "Merged"; const attn = topic === "Attention";

  const decs = (() => { try { return (JSON.parse(localStorage.getItem("raba7.exec")) || {}).per || {}; } catch (x) { return {}; } })(); const decOf = (id) => { const s = (decs[id] || {}).status; return s && s !== "Under Review" ? s : null; };
  const cluster = ideas.filter((i) => i.cluster); const canMerge = cluster.length >= 2; const isMerged = P.merged && canMerge;
  const fusion = isMerged ? { id: FID, title: mName, topic: "Environments", score: FSCORE, fusion: true, members: cluster, t: Math.min(...cluster.map((c) => c.t)), status: decOf(FID) || "Ready for Review" } : null;
  const concepts = (isMerged ? [fusion, ...ideas.filter((i) => !i.cluster)] : ideas).map((c) => (!c.fusion && decOf(c.id) ? { ...c, status: decOf(c.id) } : c));
  const inTopic = (c) => topic === "All" || view || attn || c.topic === topic;
  const hay = (c) => [c.id, c.title, c.who, c.city, c.topic, c.status, c.problem, c.desc, c.solution, c.src, ...(c.fusion ? c.members.flatMap((m) => [m.id, m.who, m.title]) : [])].join(" ").toLowerCase();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const scopeAll = concepts.filter(inTopic).sort((a, b) => a.t - b.t); const scope = attn ? scopeAll.filter(isHeld) : scopeAll;
  const visible = scope.filter((c) => terms.every((w) => hay(c).includes(w)));
  const eligible = visible.filter((c) => !isHeld(c) && !c.noscore).sort((a, b) => b.score - a.score || a.t - b.t);
  const rankN = eligible.length > 3 ? 3 : eligible.length === 3 ? 2 : 0; const rankLive = rankOn && rankN > 0 && !view;
  const topN = rankLive ? eligible.slice(0, rankN) : []; const rankOf = {}; topN.forEach((c, i) => (rankOf[c.id] = i + 1));
  const order = rankLive ? [...topN, ...visible.filter((c) => !rankOf[c.id])] : visible;
  const rawScope = ideas.filter(inTopic), clScope = cluster.filter(inTopic), attnList = ideas.filter((i) => isHeld(i) && inTopic(i));
  const total = rawScope.length, dm = isMerged ? clScope.length : 0, ready = !isMerged && canMerge ? clScope.length : 0, active = scopeAll.length;
  const k = [useCount(total), useCount(dm), useCount(active), useCount(attnList.length)]; const kf = [useChanged(total), useChanged(dm), useChanged(active), useChanged(attnList.length)];
  const srcCount = new Set(rawScope.map((i) => i.src)).size;
  const allOpen = order.length > 0 && order.every((c) => openIds.has(c.id));
  const toggleRow = (id) => setOpenIds((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const openRow = (id) => setOpenIds((s) => new Set([...s, id]));

  // Merged Ideas view data
  const bestM = cluster.length ? Math.max(...cluster.map((c) => c.score)) : 0;
  const files = canMerge ? [{ id: "MF-01", fid: FID, name: mName, topic: "Environments", merged: isMerged, members: cluster, score: FSCORE, best: bestM, lift: FSCORE - bestM, sim: cluster.length > 3 ? 82 : 84, shared: [...SHARED, ...(cluster.length > 3 ? ["Downtime alert"] : [])],
    steps: [
      ["Read every idea", "Each idea was reduced to what it actually does: " + cluster.map((c) => c.keep ? c.keep.toLowerCase() : c.title.toLowerCase()).join("; ") + "."],
      ["Filed under one topic", "All " + cluster.length + " ideas were filed under Environments, so they were compared only with each other and with other Environments ideas."],
      ["Found shared concepts", "The same problem keeps coming up in different words. These concepts appear in at least two ideas:"],
      ["Matched the meaning, not just the words", "The wording is different (Slack, Teams, CI/CD), but the meaning match is " + (cluster.length > 3 ? 82 : 84) + "%. That is above the 70% line where RABA 7 treats ideas as the same problem."],
      ["Checked they fit together", "The ideas are pieces of one system, not rivals: booking (" + (cluster[0] ? cluster[0].id : "") + "), calendar lock (" + (cluster[1] ? cluster[1].id : "") + ") and the CI/CD guard with teardown (" + (cluster[2] ? cluster[2].id : "") + "). Merging them avoids building three overlapping tools."],
      ["Merged and re-scored", "Result: " + FID + " with a score of " + FSCORE + ", " + (FSCORE - bestM) + " points above the best single idea (" + bestM + ")."],
    ] }] : [];
  const groups = GROUPS.map((g) => { const ids = concepts.filter((c) => c.topic === g).sort((a, b) => a.t - b.t).map((c) => c.id); return { topic: g, ids, count: ideas.filter((i) => i.topic === g).length }; }).filter((g) => g.count);
  const kept = []; const nonC = ideas.filter((i) => !i.cluster && !isHeld(i) && !i.noscore);
  for (let a = 0; a < nonC.length; a++) for (let b = a + 1; b < nonC.length; b++) if (nonC[a].topic === nonC[b].topic) { const j = jac((nonC[a].problem || nonC[a].title), (nonC[b].problem || nonC[b].title)); kept.push({ a: nonC[a].id, b: nonC[b].id, topic: nonC[a].topic, pct: Math.round(j.pct * 100), why: "Same topic, but they solve different problems: “" + short(nonC[a].problem || nonC[a].title) + "” versus “" + short(nonC[b].problem || nonC[b].title) + "”. Overlap is too low to merge." }); }
  const heldList = ideas.filter(isHeld);

  // FLIP
  useEffect(() => { setLim(100); }, [topic, q, view, pid, rankOn]);
  const orderKey = order.map((c) => c.id).join("|") + "|" + rankLive + "|" + view;
  React.useLayoutEffect(() => { const g = gridRef.current; if (!g) return; const gr = g.getBoundingClientRect(); const now = {}; [...g.querySelectorAll("[data-cell]")].forEach((el) => { const r = el.getBoundingClientRect(); now[el.dataset.cell] = { x: r.left - gr.left, y: r.top - gr.top }; const p = prevPos.current[el.dataset.cell]; if (p && (Math.abs(p.x - now[el.dataset.cell].x) > 2 || Math.abs(p.y - now[el.dataset.cell].y) > 2) && el.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.animate([{ transform: "translate(" + (p.x - now[el.dataset.cell].x) + "px," + (p.y - now[el.dataset.cell].y) + "px)" }, { transform: "none" }], { duration: 460, easing: "cubic-bezier(.2,.8,.2,1)" }); }); prevPos.current = now; }, [orderKey]);
  useEffect(() => { if (!fresh) return; const el = document.querySelector('[data-cell="' + fresh + '"]'); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); const t = setTimeout(() => setFresh(null), 3500); return () => clearTimeout(t); }, [fresh]);

  const measure = () => { const g = gridRef.current; const els = g ? [...g.querySelectorAll("[data-member]")] : []; if (!els.length) return {}; const f0 = els[0].getBoundingClientRect(); const m = {}; els.forEach((el) => { const r = el.getBoundingClientRect(); m[el.dataset.rowid] = { x: Math.round(f0.left - r.left), y: Math.round(f0.top - r.top) }; }); return m; };
  const doMerge = () => { if (fx || !canMerge) return; if (view) { setP((p) => ({ ...p, merged: true })); setFx("in"); say("Merged " + cluster.length + " ideas into " + FID + "."); setTimeout(() => setFx(null), 1400); return; } setDys(measure()); setFx("out"); setTimeout(() => { setP((p) => ({ ...p, merged: true })); setFx("in"); setOpenIds((s) => new Set([...s, FID])); setPreview(false); setFresh(FID); say("Merged " + clScope.length + " ideas into " + FID + " (score " + FSCORE + ")."); setTimeout(() => setFx(null), 1500); }, 740); };
  const undo = () => { if (fx) return; if (view) { setP((p) => ({ ...p, merged: false })); say("Merge undone: " + cluster.length + " separate ideas again."); return; } setFx("split"); setTimeout(() => { setP((p) => ({ ...p, merged: false })); setFx("apart"); say("Merge undone: " + cluster.length + " separate ideas again."); setTimeout(() => setFx(null), 1100); }, 500); };
  const renameMerge = (id, name) => { setP((p) => ({ ...p, mergeName: name })); say("Merge file renamed to “" + name + "”."); };

  const analyse = (text) => { const clean = redact(text); const est = quickEstimate(clean); const near = ideas.map((c) => ({ c, j: jac(clean, c.title + " " + (c.desc || "")) })).sort((a, b) => b.j.pct - a.j.pct)[0]; const joins = !!((near && near.j.pct >= 0.25 && near.j.shared.length >= 2 && near.c.cluster) || (/(staging|test (server|environment))/i.test(clean) && /(lock|book|slack|alert|downtime|teardown)/i.test(clean))); return { clean, est, near, joins, hidden: clean !== text }; };
  useEffect(() => { const h = setTimeout(() => { try { const cc = {}; Object.entries(chats).forEach(([k, v]) => { cc[k] = { ...v, list: v.list.slice(0, 40).map((c) => ({ ...c, msgs: c.msgs.slice(-120) })) }; }); localStorage.setItem(WS_KEY, JSON.stringify({ v: 1, projects, bank, chats: cc, pid })); } catch (e) {} }, 400); return () => clearTimeout(h); }, [projects, bank, chats, pid]);
  const th = chats[pid] || { list: [], active: null }; const curChat = th.list.find((c) => c.id === th.active) || null;
  const mkThread = () => ({ id: "c" + Date.now() + Math.floor(Math.random() * 99), title: "New chat", msgs: [], t: Date.now() });
  const newChat = (id) => { setChats((c) => { const cur = c[id] || { list: [], active: null }; const emp = cur.list.find((x) => x.msgs.length === 0); if (emp) return { ...c, [id]: { ...cur, active: emp.id } }; const n = mkThread(); return { ...c, [id]: { list: [n, ...cur.list], active: n.id } }; }); if (id !== pid) switchProject(id, true); setMode("chat"); setOpen(false); };
  const openChat = (id, cid) => { setChats((c) => ({ ...c, [id]: { ...(c[id] || { list: [] }), active: cid } })); if (id !== pid) switchProject(id, true); setMode("chat"); setOpen(false); };
  const deleteChat = (id, cid) => setChats((c) => { const cur = c[id]; if (!cur) return c; const list = cur.list.filter((x) => x.id !== cid); return { ...c, [id]: { list, active: cur.active === cid ? (list[0] ? list[0].id : null) : cur.active } }; });
  const deleteProject = (id) => { if (id === "p1") return; const nm = (projects.find((p) => p.id === id) || {}).name || "project"; setProjects((ps) => ps.filter((p) => p.id !== id)); setBank((b) => { const n = { ...b }; delete n[id]; return n; }); setChats((c) => { const n = { ...c }; delete n[id]; return n; }); if (pid === id) { setPid("p1"); setTopic("All"); setQ(""); setPanel(null); setPreview(false); setShareOpen(false); setCreated(null); setMode("board"); } say("Deleted the project “" + nm + "”."); };
  const resetWS = () => { if (confirm("Reset all projects and chats to the demo data? This cannot be undone.")) { try { localStorage.removeItem(WS_KEY); } catch (e) {} location.reload(); } };
  const setMsgs = (f) => setChats((c) => { let cur = c[pid] || { list: [], active: null }; let tt = cur.list.find((x) => x.id === cur.active); if (!tt) { tt = mkThread(); cur = { list: [tt, ...cur.list], active: tt.id }; } const msgs = typeof f === "function" ? f(tt.msgs) : f; const first = msgs.find((m) => m.r === "me" && m.t); const title = first ? first.t.slice(0, 42) : tt.title; return { ...c, [pid]: { ...cur, list: cur.list.map((x) => x.id === tt.id ? { ...x, msgs, title, t: Date.now() } : x) } }; });
  const addIdea = (text, via, person, extra) => {
    if (proj.single) { say("This project works on one idea only. Create another project for a new idea."); return; }
    const who = person || { ini: me.ini, who: me.name, city: me.city }; const a = analyse(text); const { clean, est, near, joins } = a;
    const id = "IDEA-" + String(idc.current++).padStart(3, "0"); const title = clean.replace(/\s+/g, " ").trim().replace(/^./, (m) => m.toUpperCase()); const t = title.length > 78 ? title.slice(0, 76) + "..." : title;
    const vague = !joins && est.vague; const score = person && person.score ? person.score : joins ? Math.min(est.score, 70) : est.score;
    const idea = { id, t: tc.current++, who: who.who, city: who.city, ini: who.ini, title: t, topic: joins ? "Environments" : est.group, src: srcOf(via), score, cluster: !!joins, keep: person && person.keep, desc: person && person.desc ? person.desc : clean, problem: joins ? undefined : clean, solution: joins ? undefined : "Quick keyword estimate only; a fuller AI review is pending.", status: "Submitted", ...(vague ? { attention: "clarify", note: "Input too vague for autonomous scoring. A person needs to clarify the spec." } : {}), badge: !joins && !vague && near && near.j.pct >= 0.3 ? "Possible match " + near.c.id : undefined };
    const idea2 = extra ? { ...idea, title: redact(extra.title).slice(0, 90), desc: redact(extra.desc), problem: joins ? undefined : redact(extra.desc), kind: extra.kind, files: extra.files, topic: joins ? idea.topic : (extra.topic || idea.topic) } : idea; setP((p) => ({ ...p, ideas: [...p.ideas, idea2] })); setLim(1e9); if (view) setTopic("All"); setQ("");
    if (vague) openRow(id);
    const msg = joins ? (isMerged ? "Duplicate match: joined " + FID + "." : "Duplicate match with the booking cluster: " + (cluster.length + 1) + " overlaps.") : vague ? id + " is too vague to rank. It needs a person." : id + " added (quick estimate " + score + ").";
    say(msg); setFresh(joins && isMerged ? FID : id); if (mobile()) setOpen(false);
  };
  const simulate = async () => { if (arrive) return; const s = INCOMING[simN.current++ % INCOMING.length]; setArrive({ ...s, step: 0 }); await new Promise((r) => setTimeout(r, 1300)); setArrive((a) => a && { ...a, step: 1 }); await new Promise((r) => setTimeout(r, 1000)); addIdea(s.text, "Email", { ini: s.ini, who: s.who, city: s.city, score: s.score, keep: s.keep, desc: s.desc }); setArrive(null); };
  const capture = () => { addIdea(MEETING_IDEA.text, "Meeting", MEETING_IDEA); setMeetDone(true); };
  const clarify = (id, a) => { const c = ideas.find((i) => i.id === id); const sc = c.id === "IDEA-008" ? 78 : Math.min(78, c.score + 36); patch(id, { resolved: true, attention: null, score: sc, status: "Ready for Review", ...(c.id === "IDEA-008" ? { problem: "Legacy billing and release-gate code has about 12% test coverage, so regressions reach QA late.", solution: "AI drafts first-version unit tests for the " + a[1] + "; " + a[0] + " review each one. Target: " + a[2] + "." } : { solution: "Clarified: for " + a[0] + ", starting with " + a[1] + "; success is " + a[2] + "." }) }); setPanel(null); say("Clarified. " + id + " now has a score of " + sc + "."); };
  const decide = (id, d) => { patch(id, { resolved: true, decision: d, decidedBy: me.name, status: "Decision recorded" }); setPanel(null); say("Decision recorded: " + d + "."); };
  const record = (id) => { const c = ideas.find((i) => i.id === id); if (c.attention === "admin" && !isAdmin) { say("Only the Admin can record this decision. Switch the account in the sidebar."); return; } setPanel(panel === id ? null : id); };
  const existing = [{ id: FID, title: FTITLE, problem: FPROBLEM, solution: FSOLUTION, who: "3 people" }, ...Object.entries(bank).filter(([id]) => id !== pid).flatMap(([, b]) => b.ideas.filter((i) => !i.cluster && !i.shaping && !i.fusion))].filter((c, i, a) => a.findIndex((z) => z.id === c.id) === i);
  const ideaOf = (nb, title, id, tt) => { const full = [nb.seed, ...SQ_ORDER.map((k) => nb.ans[k]).filter(Boolean)].join(" "); const prog = nb.stage === "shaping" ? "Being shaped · " + Math.min(nb.qi, nb.order.length) + " of " + nb.order.length + " answered" : nb.stage === "solid" ? "Solid draft · ready to lock" : "Waiting for the idea";
    return { id, t: tt, who: me.name, city: me.city, ini: me.ini, title: redact(title).slice(0, 90), src: "Chat", topic: nb.seed ? quickEstimate(redact(full)).group : "Environments", desc: nb.seed || "The idea has not been described yet.", problem: nb.ans.problem || nb.seed || "Not described yet.", solution: nb.ans.solution || "Not stated yet.", qa: briefRows(nb), ver: nb.ver, shaping: true, noscore: true, score: 0, status: prog, checks: undefined, matches: undefined, mergeWith: undefined, matchPct: undefined, mergedInto: undefined, restricted: undefined, attention: null, humanLabel: undefined, note: undefined, rq: undefined, fp: undefined, vendorFit: undefined, resolved: undefined }; };
  const onBrief = (nb, extra) => { const cur = ideas[0]; const id = cur ? cur.id : "IDEA-" + String(idc.current++).padStart(3, "0"); const idea = { ...(cur || {}), ...ideaOf(nb, proj.name, id, cur ? cur.t : tc.current++), ...(extra || {}) }; setP((p) => ({ ...p, brief: nb, ideas: [idea] })); if (extra) setFresh(id); };
  const newSingle = (name, obj, i) => { const id = "p" + Date.now() + (i || ""), slug = slugOf(name); const np = { id, name, obj: obj || "", single: true, slug, link: "raba7.adtechcorp.io/" + slug, email: slug.replace(/-/g, "") + "@ideas.adtechcorp.io" };
    const seed = (obj || "").trim(); const nb = seed.length >= 20 ? mkBrief(redact(seed)) : NEW_BRIEF(); const idea = ideaOf(nb, name, "IDEA-" + String(idc.current++).padStart(3, "0"), tc.current++);
    const first = nb.stage === "new" ? { r: "bot", t: "This project is for one idea. Tell me the idea in a sentence or two. I will ask a few short questions to make it solid, and only then compare it with the existing ideas and score it.", chips: ["Try the sample data", "Try sample data, set 2"] } : { r: "bot", t: openingText(name, nb) + "\n\n" + qMsg(nb).t, chips: qMsg(nb).chips };
    const th = { id: "c" + Date.now() + (i || ""), title: name, t: Date.now(), msgs: [first] }; return { np, bk: { ideas: [idea], merged: false, mergeName: FTITLE, brief: nb }, th }; };
  const importBatch = (items) => {
    const used = new Set(projects.map((p) => p.name)); const made = items.map((it, i) => { let nm = String(it.title).slice(0, 60), n = 2; while (used.has(nm)) nm = String(it.title).slice(0, 56) + " " + n++; used.add(nm); return newSingle(nm, it.input, i); });
    setProjects((ps) => [...ps, ...made.map((m) => m.np)]); setBank((b) => ({ ...b, ...Object.fromEntries(made.map((m) => [m.np.id, m.bk])) })); setChats((c) => ({ ...c, ...Object.fromEntries(made.map((m) => [m.np.id, { list: [m.th], active: m.th.id }])) }));
    setPid(made[0].np.id); setTopic("All"); setQ(""); setPreview(false); setPanel(null); setMeetDone(false); setCreated(made[0].np); setShareOpen(false); setMode("chat"); setOpen(false); say(made.length + " projects created, one per idea. Opened " + made[0].np.name + "."); return made.length + " projects"; };
  const makeProject = (name, obj) => { const m = newSingle(name, obj); setProjects((p) => [...p, m.np]); setBank((b) => ({ ...b, [m.np.id]: m.bk })); setChats((c) => ({ ...c, [m.np.id]: { list: [m.th], active: m.th.id } })); setPid(m.np.id); setTopic("All"); setQ(""); setPreview(false); setMeetDone(false); setCreated(m.np); setShareOpen(false); setMode("chat"); setOpen(false); say("Project created for one idea: " + name + "."); };
  const switchProject = (id, quiet) => { setPid(id); setTopic("All"); setQ(""); setPreview(false); setPanel(null); setShareOpen(false); setCreated(null); if (!quiet) { setMode("board"); say("Opened " + projects.find((p) => p.id === id).name + "."); } };
  const saveProjName = () => { const v = pName.trim(); if (v && v !== proj.name) { setProjects((ps) => ps.map((p) => (p.id === pid ? { ...p, name: v } : p))); if (proj.single && ideas[0]) patch(ideas[0].id, { title: redact(v).slice(0, 90) }); say("Project renamed to “" + v + "”."); } setRenamingP(false); };
  const copy = async (v, what) => { try { await navigator.clipboard.writeText(v); } catch (e) { const a = document.createElement("textarea"); a.value = v; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (e2) {} a.remove(); } say("Copied the " + what + "."); };
  const goAttn = () => { setTopic("Attention"); setQ(""); const ids = ideas.filter(isHeld).map((i) => i.id); if (!ids.length) { say("Nothing needs attention right now."); return; } setOpenIds((s) => new Set([...s, ...ids])); setFlash(ids); setTimeout(() => { document.querySelector('[data-cell="' + ids[0] + '"]')?.scrollIntoView({ behavior: "smooth", block: "center" }); }, 160); setTimeout(() => setFlash([]), 2200); };
  const railClick = (k) => { if (open && tab === k) setOpen(false); else { setTab(k); setOpen(true); } };
  const showIdea = (id) => { setTopic("All"); setQ(id); openRow(id); if (mobile()) setOpen(false); say("Showing " + id + " on the dashboard."); };
  const openIdeaFromFile = (id) => { setTopic("All"); setQ(isMerged ? FID : id); if (isMerged) openRow(FID); else openRow(id); };
  const openLib = (term) => { setLibQ(term); setTab("lib"); setOpen(true); };

  const names = cluster.map((c) => c.id + " (" + c.who.split(" ")[0] + ")"); const nameList = names.length > 1 ? names.slice(0, -1).join(", ") + ", and " + names[names.length - 1] : names.join("");
  const showBanner = !isMerged && canMerge && clScope.length >= 2 && (topic === "All" || topic === "Environments");
  const searchBox = <div className="flex items-center gap-2 h-10 rounded-full bg-white border border-white/90 pl-3.5 pr-2 w-full focus-within:ring-2 focus-within:ring-tangerine/50"><span className="text-slate2 shrink-0"><Icon n="search" s={16} /></span><input value={q} onChange={(e) => { setQ(e.target.value); if (view && e.target.value) setTopic("All"); }} placeholder="Search ideas, ticket IDs, authors, or topics..." aria-label="Search ideas" className="flex-1 min-w-0 bg-transparent outline-none text-[13px]" />{q && <button onClick={() => setQ("")} aria-label="Clear search" className="h-7 w-7 rounded-full hover:bg-ink/[.07] grid place-items-center text-slate2"><Icon n="x" s={14} /></button>}</div>;
  const toggleBtn = (cls) => <button onClick={() => setOpen(!open)} aria-label={open ? "Close sidebar" : "Open sidebar"} aria-expanded={open} title={open ? "Close sidebar" : "Open sidebar"} className={cx("h-10 w-10 rounded-xl grid place-items-center transition shrink-0", open ? "bg-ink text-white" : "text-slate2 hover:bg-ink/[.07]", cls)}><Icon n="side" s={19} /></button>;
  const railBtn = (k, ic, label) => <Tip key={k} label={label}><button onClick={() => railClick(k)} aria-label={label} aria-pressed={open && tab === k} className={cx("h-10 w-10 rounded-xl grid place-items-center transition", open && tab === k ? "bg-ink text-white" : "text-slate2 hover:bg-ink/[.07]")}><Icon n={ic} s={19} /></button></Tip>;
  const account = (
    <div className="relative">
      <button onClick={() => setRoleOpen(!roleOpen)} aria-haspopup="listbox" aria-expanded={roleOpen} className="w-full flex items-center gap-2.5 rounded-xl p-2 hover:bg-white transition text-left"><Avatar ini={me.ini} size={34} dark /><span className="flex-1 min-w-0 leading-tight"><span className="block text-[13px] font-semibold truncate">{me.role}: {me.name}</span><span className="block text-[11px] text-slate2 truncate">{me.city}</span></span><Icon n="down" s={14} c="#8E8E8A" /></button>
      {roleOpen && <><div className="fixed inset-0 z-40" onClick={() => setRoleOpen(false)} /><div className="absolute left-0 right-0 bottom-full mb-2 rounded-2xl glass-strong p-1.5 pop z-50 shadow-2xl" role="listbox">{PERSONAS.map((p) => <button key={p.id} role="option" aria-selected={p.id === role} onClick={() => { setRole(p.id); setRoleOpen(false); say("Switched to " + p.name + " (" + p.role + ")."); }} className={cx("w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-stone", p.id === role && "bg-stone")}><Avatar ini={p.ini} size={32} dark /><span className="leading-tight flex-1 min-w-0"><span className="block text-[13px] font-semibold">{p.role}: {p.name}</span><span className="block text-[11px] text-slate2">{p.city}</span></span>{p.id === role && <Icon n="check" s={16} c="#F26522" />}</button>)}<div className="my-1 h-px bg-line" /><button onClick={signOut} className="w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-stone text-[13px] font-semibold text-slate2">Sign out</button></div></>}
    </div>
  );
  const topicBtn = (kk, l, extra) => <button key={kk} onClick={() => setTopic(kk)} aria-pressed={topic === kk} className={cx("shrink-0 h-9 px-3.5 rounded-full text-[12.5px] font-semibold border transition inline-flex items-center gap-1.5", topic === kk ? "bg-ink text-white border-ink" : "bg-white border-white/80 text-slate2 hover:bg-white")}>{l}{extra}</button>;

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="shrink-0 bg-[#F7F6F2]/90 backdrop-blur-md border-b border-line z-40">
        <div className="h-16 flex items-center gap-2 sm:gap-3 px-2 sm:px-4">
          {toggleBtn("md:hidden")}
          <img src="assets/adtech-logo.svg" alt="ADTECH" className="shrink-0 hidden min-[420px]:block" style={{ height: 22 }} />
          <span className="raba-badge" aria-label="RABA 7"><b>RABA</b><i>7</i></span>
          <span className="text-silver hidden sm:inline text-[18px] leading-none">/</span>
          <div className="relative min-w-0 flex items-center gap-1.5">
            <span className="h-8 w-8 rounded-lg bg-tangerine/12 text-tangerine-hover grid place-items-center shrink-0 hidden sm:grid"><Icon n="folder" s={16} /></span>
            {renamingP ? <input autoFocus value={pName} onChange={(e) => setPName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") saveProjName(); if (e.key === "Escape") setRenamingP(false); }} onBlur={saveProjName} aria-label="Project name" className="h-9 w-[170px] sm:w-[240px] rounded-xl border border-tangerine/45 bg-white px-2.5 text-[14px] font-semibold outline-none" />
              : <button onClick={() => { setPName(proj.name); setRenamingP(true); }} title="Rename project" className="group flex items-center gap-1.5 h-9 px-2 rounded-lg hover:bg-stone min-w-0"><span className="truncate text-[14px] font-semibold max-w-[130px] sm:max-w-[260px]">{proj.name}</span><span className="text-silver group-hover:text-slate2 shrink-0"><Icon n="edit" s={13} /></span></button>}
            <div className="relative">
              <button onClick={() => setShareOpen(!shareOpen)} aria-label="Share project" aria-haspopup="dialog" aria-expanded={shareOpen} className="h-9 px-3.5 rounded-full bg-white border border-ink/15 text-ink text-[12.5px] font-semibold hover:border-tangerine inline-flex items-center gap-1.5 shrink-0"><Icon n="share" s={14} c="#57534E" /><span className="hidden sm:inline">Share</span></button>
              {shareOpen && <><div className="fixed inset-0 z-40" onClick={() => setShareOpen(false)} /><div className="absolute left-0 sm:left-auto sm:right-0 top-11 w-[min(92vw,400px)] z-50 rounded-2xl glass-strong p-5 shadow-2xl pop" role="dialog" aria-label="Share this project">
                <div className="flex items-start gap-2"><div className="flex-1"><div className="text-[15px] font-semibold">Share “{proj.name}”</div><p className="text-[12px] text-slate2 leading-snug mt-0.5">Anyone with the link or email can send ideas into this project. Each one is checked for duplicates.</p></div><button onClick={() => setShareOpen(false)} aria-label="Close" className="h-8 w-8 rounded-full hover:bg-stone grid place-items-center"><Icon n="x" s={15} /></button></div>
                <div className="mt-3 space-y-3"><CopyRow label="Intake link" value={proj.link} icon="link" /><CopyRow label="Intake email" value={proj.email} icon="mail" /></div>
                <p className="mt-3 text-[11px] text-silver leading-snug">Demo addresses; no real mailbox is created.</p></div></>}
            </div>
          </div>
          <div className="flex-1" />
          <div className="hidden md:block w-[340px] lg:w-[440px]">{searchBox}</div>
        </div>
        <div className="md:hidden px-2 pb-2">{searchBox}</div>
      </header>
      <div className="flex-1 min-h-0 flex relative">
        <nav className="hidden md:flex w-[56px] shrink-0 flex-col items-center py-3 gap-1.5 bg-[#F7F6F2]/90 backdrop-blur-md border-r border-line z-[45]" aria-label="Sidebar rail">
          {toggleBtn()}<span className="w-6 h-px bg-ink/10 my-1" />{TABS.map(([k, ic, , full]) => railBtn(k, ic, full))}<span className="flex-1" />
          <Tip label={me.role + ": " + me.name}><button onClick={() => { setOpen(true); setRoleOpen(true); }} aria-label="Account" className="rounded-full"><Avatar ini={me.ini} size={34} dark /></button></Tip>
        </nav>
        <Drawer open={open} tab={tab} setTab={setTab} setOpen={setOpen} account={account}>
          <div className={tab === "files" ? "" : "hidden"}><ProjectsTab projects={projects} pid={pid} bank={bank} chats={chats} mode={mode} activeChat={th.active} onSwitch={switchProject} onCreate={makeProject} created={created} onCopy={copy} onNewChat={newChat} onOpenChat={openChat} onDeleteChat={deleteChat} onDeleteProject={deleteProject} onReset={resetWS} /></div>
          <div className={tab === "chat" ? "h-full" : "hidden"}><ChatTab analyse={analyse} addIdea={addIdea} /></div>
          <div className={tab === "meet" ? "" : "hidden"}><MeetingTab capture={capture} done={meetDone} onProto={setProtoId} podNames={["Karthik Reddy", "Meera Krishnan", "Rohan Kulkarni", "Kavya Iyer"]} /><div className="mt-4 rounded-2xl bg-ink text-white p-3.5"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine">Incoming email</div><p className="text-[12px] text-white/70 leading-snug mt-1">Ideas sent to <span className="font-mono text-white/90 break-all">{proj.email}</span> arrive here and are checked for duplicates.</p><button onClick={simulate} disabled={!!arrive} className="mt-2.5 w-full h-10 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-60 inline-flex items-center justify-center gap-2"><Icon n="mail" s={15} c="#fff" />{arrive ? "Receiving..." : "Simulate New Email Idea"}</button>{arrive && <div className="mt-2.5 rounded-xl bg-white/10 p-3 text-[12px] leading-snug pop" aria-live="polite"><div className="flex items-center gap-1.5 text-white/60"><Icon n="mail" s={13} c="#F26522" />New email from <b className="text-white">{arrive.who}</b></div><div className="mt-1 font-semibold">{arrive.subject}</div><div className="mt-1.5 flex items-center gap-2 text-white/80">{arrive.step === 0 ? <><span className="h-3 w-3 rounded-full border-2 border-tangerine/45 border-t-transparent animate-spin" />Checking for duplicates...</> : <><Icon n="check" s={13} c="#F26522" />Check done. Updating the dashboard.</>}</div></div>}</div></div>
          <div className={tab === "lib" ? "" : "hidden"}><LibraryTab q={libQ} setQ={setLibQ} showIdea={showIdea} /></div>
        </Drawer>
        <main className={cx("flex-1 min-w-0 scroll-smooth relative", mode === "chat" ? "overflow-hidden" : "overflow-y-auto")}>
          {mode === "chat" ? <ProjectChat key={pid + "/" + (th.active || "new")} proj={proj} ideas={ideas} all={IDEAS0} analyse={analyse} addIdea={addIdea} onImport={importBatch} isAdmin={isAdmin} brief={P.brief} onBrief={onBrief} existing={existing} msgs={curChat ? curChat.msgs : []} setMsgs={setMsgs} onBoard={() => setMode("board")} onOpenReview={(id) => { location.href = "executive-dashboard.html#" + id; }} /> : <>
          <div className="sticky top-0 z-30 bg-[#F7F6F2]/90 backdrop-blur-md border-b border-line" role="region" aria-label="Live figures and controls">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-2 sm:py-3 space-y-2 sm:space-y-2.5">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                <Kpi icon="funnel" label="Total Received" value={k[0]} sub={total ? "from " + srcCount + " source" + (srcCount > 1 ? "s" : "") : "No ideas yet"} flash={kf[0]} />
                <Kpi icon="spark" label="Duplicates Merged" value={k[1]} sub={isMerged && clScope.length ? "Consolidated into " + FID : ready ? ready + " overlaps ready" : "No overlaps"} tone={isMerged && clScope.length ? "green" : ready ? "amber" : null} flash={kf[1]} />
                <Kpi icon="doc" label="Active Unique Concepts" value={k[2]} sub={isMerged && clScope.length ? "Down from " + total + " raw ideas" : "Nothing merged"} flash={kf[2]} />
                <Kpi icon="flag" label="Needs Human Attention" value={k[3]} sub={attnList.length ? attnList.map((i) => i.id).join(" · ") : "All clear"} tone={attnList.length ? "amber" : "green"} flash={kf[3]} onClick={goAttn} hint="Show the ideas that need a person" />
              </div>
              <div className="flex flex-wrap md:flex-nowrap items-center gap-2 md:gap-4">
                <div className="flex gap-2 max-lg:overflow-x-auto lg:flex-wrap no-scrollbar min-w-0 flex-1 max-md:basis-full" role="group" aria-label="Topic filters">{[["All", "All"], ["Environments", "Environments"], ["Data & Security", "Data & Security"], ["Finance & Ops", "Finance & Ops"], ["Workplace", "Workplace"]].map(([kk, l]) => topicBtn(kk, l))}</div>
                <div className="flex gap-1.5 shrink-0 md:pl-4 md:border-l md:border-line" role="group" aria-label="Special views">{topicBtn("Merged", <><Icon n="merge" s={13} /><span className="hidden sm:inline">Merged Ideas</span><span className="sm:hidden">Merged</span></>, canMerge ? <span className={cx("h-5 min-w-[20px] px-1.5 rounded-full text-[10.5px] font-bold grid place-items-center", topic === "Merged" ? "bg-tangerine text-white" : "bg-tangerine/15 text-tangerine-hover")}>1</span> : null)}{topicBtn("Attention", <><Icon n="flag" s={13} /><span className="hidden sm:inline">Needs Human Attention</span><span className="sm:hidden">Attention</span></>, <span className={cx("h-5 min-w-[20px] px-1.5 rounded-full text-[10.5px] font-bold grid place-items-center", attn ? "bg-[#F26522] text-white" : "bg-[#F26522]/20 text-[#C2410C]")}>{ideas.filter(isHeld).length}</span>)}</div>
                {!view && rankN > 0 && <div className="flex items-center gap-3 shrink-0"><span className="text-[12px] text-slate2 hidden lg:inline">{visible.length} of {scope.length} shown</span>
                  <button role="switch" aria-checked={rankOn} onClick={() => setRankOn(!rankOn)} className={cx("h-10 pl-3.5 sm:pl-4 pr-1.5 rounded-full border text-[13px] font-semibold inline-flex items-center gap-2 sm:gap-3 transition whitespace-nowrap", rankOn ? "bg-ink text-white border-ink" : "bg-white border-ink/15 text-ink hover:border-tangerine")}><span className="sm:hidden">Top {rankN}</span><span className="hidden sm:inline">Rank Top {rankN} Ideas</span><span className={cx("h-7 min-w-[50px] px-2.5 rounded-full grid place-items-center text-[11px] font-bold tracking-wide", rankOn ? "bg-tangerine text-white" : "bg-ink/[.08] text-slate2")}>{rankOn ? "ON" : "OFF"}</span></button></div>}
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-4 pb-14">
            {view ? <MergedView files={files} groups={groups} kept={kept} held={heldList} rename={renameMerge} onUndo={undo} onMerge={doMerge} busy={!!fx} openIdea={openIdeaFromFile} /> : <>
            {showBanner && <div className="mb-4 rounded-2xl p-4 border border-line bg-stone backdrop-blur-xl rise" aria-label="Re-merge suggestion">
              <div className="flex flex-col lg:flex-row lg:items-center gap-3.5"><div className="flex items-start gap-3 flex-1 min-w-0"><span className="h-10 w-10 rounded-xl bg-tangerine grid place-items-center shrink-0"><Icon n="spark" s={19} c="#fff" /></span><div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine-hover">Smart Merge suggestion</div><p className="text-[14px] sm:text-[15px] leading-snug mt-0.5"><b className="font-semibold">{cluster.length} ideas overlap ({cluster.length > 3 ? 82 : 84}% similarity):</b> {nameList}. They are shown separately; you can merge them again at any time.</p><div className="mt-1.5"><Pill tone="amber"><Icon n="flag" s={11} />Needs Attention • Human-in-the-Loop: you confirm the merge</Pill></div></div></div>
                <div className="flex flex-wrap gap-2.5 shrink-0"><button onClick={doMerge} disabled={!!fx} className="h-11 px-5 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-60">Merge {cluster.length} Ideas into {FID}</button><button onClick={() => setPreview(!preview)} aria-pressed={preview} className={cx("h-11 px-4 rounded-full border text-[13px] font-semibold", preview ? "bg-ink text-white border-ink" : "border-ink/15 bg-white hover:bg-white")}>Preview Overlap</button></div></div>
              {preview && <Preview cluster={cluster} name={mName} />}
            </div>}
            {visible.length === 0 ? <div className="rounded-2xl glass px-6 py-14 text-center"><div className="text-[15px] font-semibold">{ideas.length === 0 ? "No ideas in this project yet" : attn && !q ? "All clear" : "No ideas match"}</div><p className="text-[13px] text-slate2 mt-1">{ideas.length === 0 ? "This dashboard builds itself from your chats. Start a chat, add ideas to the project, and they appear here." : attn && !q ? "Every idea has a score or a recorded decision. Nothing waits on a person." : "Try another search or topic."}</p>{(q || topic !== "All") && <button onClick={() => { setQ(""); setTopic("All"); }} className="mt-3 h-10 px-5 rounded-full bg-ink text-white text-[13px] font-semibold">Clear search and filters</button>}{ideas.length === 0 && <button onClick={() => (curChat ? setMode("chat") : newChat(pid))} className="mt-4 h-10 px-5 rounded-full bg-ink text-white text-[13px] font-semibold inline-flex items-center gap-1.5"><Icon n="chat" s={15} c="#fff" />Open chat</button>}</div> :
            <div aria-label="Ideas"><ListHead rankOn={rankLive} allOpen={allOpen} toggleAll={() => setOpenIds(allOpen ? new Set() : new Set(order.map((c) => c.id)))} />
              <div className="flex items-center justify-between mb-1.5">{proj.single ? <button onClick={() => (curChat ? setMode("chat") : newChat(pid))} className="h-9 pl-3 pr-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 inline-flex items-center gap-1.5"><Icon n="chat" s={14} c="#fff" />Continue in chat</button> : <button onClick={() => setNewOpen(true)} className="h-9 pl-3 pr-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 inline-flex items-center gap-1.5"><Icon n="plus" s={14} c="#fff" />New idea</button>}<button onClick={() => setOpenIds(allOpen ? new Set() : new Set(order.map((c) => c.id)))} className="text-[12px] text-slate2 underline underline-offset-2">{allOpen ? "Collapse all" : "Expand all"}</button></div>
              <div ref={gridRef} className="space-y-3">
                {rankLive && <div className="flex items-center gap-2 text-[12px] font-semibold text-slate2 uppercase tracking-[.08em] pt-1" data-label="1"><span className="h-px flex-1 bg-ink/10" /><span>Top {topN.length} in {topic === "All" ? "all topics" : topic}</span><span className="h-px flex-1 bg-ink/10" /></div>}
                {order.slice(0, lim).map((c, i) => {
                  const overlap = !isMerged && c.cluster;
                  const cls = c.fusion ? (fx === "in" ? "fuse-in" : fx === "split" ? "split-out" : "") : overlap && fx === "out" ? "fuse-out" : overlap && fx === "apart" ? "row-in" : "";
                  const style = overlap && fx === "out" ? { "--dx": (dys[c.id] || { x: 0 }).x + "px", "--dy": (dys[c.id] || { y: 0 }).y + "px", animationDelay: i * 30 + "ms" } : overlap && fx === "apart" ? { animationDelay: i * 90 + "ms" } : undefined;
                  const x = { isMerged, cls, style, panel, isAdmin, busy: !!fx, fresh: fresh === c.id, flash: flash.includes(c.id), openLib, record, decide, clarify, merge: doMerge, undo, clusterN: cluster.length, openFile: () => setTopic("Merged"), proto: setProtoId, patch, startProject: (c) => makeProject(c.title, [c.problem || c.desc, c.solution].filter(Boolean).join(" ")), toChat: () => (curChat ? setMode("chat") : newChat(pid)) };
                  const lead = rankLive && topN.length < visible.length && i === topN.length;
                  return (<React.Fragment key={c.id}>
                    {lead && <div className="flex items-center gap-2 text-[12px] font-semibold text-slate2 uppercase tracking-[.08em] pt-2" data-label="2"><span className="h-px flex-1 bg-ink/10" /><span>Other ideas</span><span className="h-px flex-1 bg-ink/10" /></div>}
                    <div data-cell={c.id} className="min-w-0"><Row c={c} rank={rankOf[c.id]} rankOn={rankLive} open={openIds.has(c.id)} toggle={() => toggleRow(c.id)} x={x} /></div>
                  </React.Fragment>);
                })}
              {order.length > lim && <div className="flex justify-center pt-2"><button onClick={() => setLim(lim + 100)} className="h-10 px-5 rounded-full bg-white border border-ink/15 text-[13px] font-semibold hover:border-tangerine">Show {Math.min(100, order.length - lim)} more <span className="text-silver font-normal">({order.length - lim} left)</span></button></div>}
              </div></div>}</>}
          </div>
          <div className="sticky bottom-0 z-20 border-t border-line bg-[#F7F6F2]/90 backdrop-blur-md px-4 sm:px-6 lg:px-10 py-3"><p className="mx-auto max-w-[1440px] text-center text-[12px] text-slate2 leading-snug">Generated by RABA 7 AI — scores, external matches, and suggestions may contain inaccuracies and require human verification. <span className="font-mono">POL-AI-01</span></p></div>
        </>}
        </main>
      </div>
      {protoId && <Prototype ideaId={protoId} me={me.name} onClose={() => setProtoId(null)} />}
      {newOpen && <NewIdeaModal me={me} onClose={() => setNewOpen(false)} onSubmit={(d) => { addIdea(d.title + ". " + d.desc, "Form", null, d); setNewOpen(false); }} />}
      <Toast t={toast} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<Gate><App /></Gate>);
