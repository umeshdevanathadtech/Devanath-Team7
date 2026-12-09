const { useState, useEffect, useRef, useMemo, useCallback } = React;
const cx = (...a) => a.filter(Boolean).join(" ");

/* ================= Icons ================= */
const IC = {
  side: "M4 5h16v14H4zM9 5v14", chat: "M5 5h14a1 1 0 011 1v9a1 1 0 01-1 1H10l-5 4v-4a1 1 0 01-1-1V6a1 1 0 011-1z",
  meet: "M3 7h11v10H3zM14 10l6-3v10l-6-3", dash: "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z", hist: "M4 12a8 8 0 108-8 8 8 0 00-6 2.7M4 4v4h4M12 8v4l3 2",
  down: "M6 9l6 6 6-6", chev: "M9 6l6 6-6 6", x: "M6 6l12 12M18 6L6 18", dl: "M12 4v11M7 11l5 5 5-5M5 20h14", send: "M12 19V5M6 11l6-6 6 6",
  up: "M12 16V5M7 9l5-5 5 5M5 20h14", check: "M5 12.5l4.5 4.5L19 7.5", info: "M12 8v.01M11 11h1v5h1M12 3a9 9 0 100 18 9 9 0 000-18z", arrow: "M5 12h14M13 6l6 6-6 6",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", funnel: "M4 5h16l-6 7v6l-4 2v-8z", gauge: "M4 17a8 8 0 1116 0M12 17l4-5", coin: "M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v8M9.5 10h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3H14",
  link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1", mail: "M3 6h18v12H3zM3 7l9 7 9-7", copy: "M9 9h11v11H9zM5 15V4h11", flag: "M6 4v17M6 5h11l-2 4 2 4H6", plus: "M12 5v14M5 12h14", shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", doc: "M7 3h7l4 4v14H7zM14 3v4h4",
};
const Icon = ({ n, s = 18, c = "currentColor", w = 1.8 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={IC[n]} /></svg>;

/* ================= Data ================= */
const GROUPS = ["Environments & Releases", "Data & Security", "People & Finance", "Workplace"];
const PERSONAS = [
  { id: "admin", name: "Vikramaditya Nair", role: "Admin", title: "VP Engineering", city: "Bengaluru", ini: "VN" },
  { id: "user", name: "Ananya Sharma", role: "General User", title: "QA Lead", city: "Hyderabad", ini: "AS" },
];
const SRC = [
  { id: "IDEA-001", who: "Rohan Kulkarni", city: "Pune", ini: "RK", what: "Slack bot that books a staging server in 2-hour blocks" },
  { id: "IDEA-002", who: "Meera Krishnan", city: "Chennai", ini: "MK", what: "Teams calendar to lock a test environment before deploying" },
  { id: "IDEA-003", who: "Karthik Reddy", city: "Hyderabad", ini: "KR", what: "CI/CD lock and auto-teardown for idle staging servers" },
];
const BASE = [
  { key: "fusion", src: "Email Sync", id: "IDEA-FUSION-01", title: "One unified booking & auto-lock system for test servers", group: GROUPS[0], topic: "Environments & Releases", sub: "Staging Automation", raw: 3, merged: SRC, score: 86, general: 91, adj: -5, status: "Under Review", next: "Ready for Pod", tag: "Top 3",
    owners: [["RK", "Rohan Kulkarni, Pune"], ["MK", "Meera Krishnan, Chennai"], ["KR", "Karthik Reddy, Hyderabad"]], brains: { groq: [93, "Found 3 ideas saying nearly the same thing (84% overlap)."], gemini: [88, "Booking test servers stays useful for 2-3 years."], claude: [92, "Build one booking system first; Slack and Teams plug into it."] },
    brief: ["One staging lock QA books in Slack, Dev sees in Teams and CI/CD enforces.", "Fuses three teams' ideas into one shared service; the models agree at 91 before ADTECH policy checks.", "Policy checks take off 5 points: one open gap and two partial matches."], agents: ["Lock-Arbiter Agent", "ChatOps Concierge Agent"], cost: 18, roi: { cloud: 25, hrs: 20 } },
  { key: "pii", src: "Intake Link", id: "IDEA-007", title: "Hide customer personal data in test copies", group: GROUPS[1], topic: "Data & Security", sub: "PII Compliance", raw: 1, score: 84, general: 88, adj: -4, status: "Under Review", tag: "Top 3",
    owners: [["DS", "Divya Sundaram, Chennai"]], brains: { groq: [86, "Shares a column scanner with the database-change idea."], gemini: [92, "Privacy rules only get stricter; strong 3-year outlook."], claude: [86, "Find private columns first, then replace their values."] },
    brief: ["Every production snapshot cloned to QA is scrubbed of emails, phones, PAN and Aadhaar.", "Turns a recurring audit risk into an automatic, provable control.", "The data team must confirm the private-column list before the first run."], agents: ["PII Classifier Agent"], cost: 11, roi: { cloud: 0, hrs: 8 } },
  { key: "mig", src: "Batch File", id: "IDEA-004", title: "Catch risky database changes before deploy", group: GROUPS[1], topic: "Data & Security", sub: "Schema Governance", raw: 1, score: 76, general: 83, adj: -7, status: "Under Review", tag: "Top 3",
    owners: [["SV", "Siddharth Verma, Bengaluru"]], brains: { groq: [84, "3 of last quarter's 5 hotfixes were migration related."], gemini: [76, "Database change checking is becoming common; keep it lean."], claude: [88, "Fixed rules block; AI explains and writes the undo script."] },
    brief: ["A pull-request check that flags risky SQL migrations before a DBA has to review them.", "Most recent production hotfixes started as an unreviewed migration.", "Keep blocking rules to five; noisy checks get ignored."], agents: ["SQL Risk Reviewer Agent", "Rollback Writer Agent"], cost: 14, roi: { cloud: 0, hrs: 4 } },
  { key: "ut", src: "RABA 7 Chat", id: "IDEA-008", title: "AI unit tests for legacy code", group: GROUPS[0], topic: "AI & Automation", sub: "Test Generation", raw: 1, score: 34, status: "Needs detail", tag: "Rescue Clinic", rescue: true, scoreAfter: 86,
    owners: [["NJ", "Nikhil Joshi, Hyderabad"]], brains: { groq: [36, "No user or target, so overlap cannot be judged."], gemini: [30, "Market is crowded; value depends on the target."], claude: [36, "Cannot design an approach without the code and goal."] },
    brainsAfter: { groq: [88, "Clear user and target; no overlap with the other nine."], gemini: [84, "Test generation for legacy code is a growing need."], claude: [86, "Draft tests for two services first; QA reviews each one."] },
    brief: ["Generate unit tests for old code.", "One line with no user, no target and no success measure, so the models cannot rank it.", "Answer three questions in the Rescue Clinic to make it rankable."], briefAfter: ["AI drafts first-version unit tests for legacy billing and release-gate code; QA reviews each one.", "Clear user, clear target: test coverage from about 12% to 60% in a quarter.", "Generated tests can pass while testing nothing; reviewers must spot-check."], agents: ["Test Drafter Agent"], cost: 9, roi: { cloud: 0, hrs: 12 } },
  { key: "leave", src: "Email Sync", id: "IDEA-005", title: "Sync leave records with client billing", group: GROUPS[2], topic: "People & Finance", sub: "Billing Ops", raw: 1, score: 71, general: 71, adj: 0, status: "Under Review", tag: "Quick Win",
    owners: [["PD", "Priya Deshmukh, Mumbai"]], brains: { groq: [74, "No other idea touches billing calendars."], gemini: [68, "Useful, but limited to client-billed teams."], claude: [71, "One data feed; no new platform needed."] },
    brief: ["Sync approved leave records with client billing calendars.", "Quick win: one data feed and no new platform; about 12 hours a month back for Finance.", "It handles employee leave data, so privacy rules apply."], agents: ["Billing Sync Agent"], cost: 6, roi: { cloud: 0, hrs: 12 } },
  { key: "coffee", src: "Intake Link", id: "IDEA-006", title: "Coffee machine on 3rd floor", group: GROUPS[3], topic: "Workplace", sub: "Admin Perks", raw: 1, score: 9, general: 9, adj: 0, status: "Routed", tag: "Facilities Only", nonSoftware: true,
    owners: [["AM", "Arjun Menon, Kochi"]], brains: { groq: [10, "No overlap with any engineering idea."], gemini: [8, "Not a software opportunity."], claude: [9, "No system to design."] },
    brief: ["Install a coffee machine on the 3rd floor.", "Not a software idea, so it cannot be ranked against engineering work.", "Route to Workplace and Facilities."], agents: [], cost: 0, roi: { cloud: 0, hrs: 0 } },
];
const MEETING_SCRIPT = [
  ["Karthik Reddy", "Nightly regression fails on staging and nobody sees it until stand-up."],
  ["Meera Krishnan", "A short summary in Teams each morning would save the first hour of the day."],
  ["Karthik Reddy", "Group failures by owner, link the failing test and flag repeat failures."],
  ["Priya Deshmukh", "Agreed. Can RABA 7 log that as an idea?"],
];
const MEETING_IDEA = { key: "digest", src: "RABA 7 Chat", id: "IDEA-009", title: "Morning Teams digest of failed nightly regression runs", group: GROUPS[0], topic: "Environments & Releases", sub: "Release Reporting", raw: 1, score: 68, general: 68, adj: 0, status: "Under Review", tag: "From meeting", fresh: true,
  owners: [["KR", "Karthik Reddy, Hyderabad"]], brains: { groq: [70, "No overlap with the booking or lock ideas."], gemini: [66, "Useful, and quick to build on existing Teams workflows."], claude: [68, "Reads the CI results API; posts one card per owner."] },
  brief: ["A single Teams card each morning that lists failed nightly regression runs by owner.", "Saves the first hour of the day and makes repeat failures visible.", "Quick estimate from a meeting transcript; the leader should confirm the owner list."], agents: ["Digest Agent"], cost: 5, roi: { cloud: 0, hrs: 10 } };

const DEFAULT_PROJECT = { id: "p1", name: "InnovateX 2026 — Engineering & Ops Sprint", slug: "innovatex-26", mail: "innovatex26" };
const slugOf = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "") || "project";
const INCOMING = [
  { via: "Email Sync", who: "Sanjay Iyer", city: "Coimbatore", ini: "SI", subject: "Idea: book a test server from Slack", text: "A booking system for test servers with an auto-lock in Slack, so QA can book a staging server and nobody else deploys over it" },
  { via: "Intake Link", who: "Lakshmi Pillai", city: "Chennai", ini: "LP", subject: "Submitted through the intake link", text: "Weekly security patch status report for all staging servers, sent to the platform team to reduce audit risk" },
  { via: "Email Sync", who: "Imran Sheikh", city: "Pune", ini: "IS", subject: "Idea: release notes", text: "Auto-generate release notes from merged pull requests to save hours for the release team every sprint" },
];
const SRC_TONE = { "Email Sync": "mail", "Intake Link": "link", "Batch File": "doc", "RABA 7 Chat": "chat" };
const srcOf = (via) => (/^Email/.test(via) ? "Email Sync" : /^Intake/.test(via) ? "Intake Link" : /^File/.test(via) ? "Batch File" : "RABA 7 Chat");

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
const Pill = ({ tone = "slate", children, className = "" }) => <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 h-[24px] text-[11.5px] font-semibold whitespace-nowrap", { orange: "bg-tangerine text-white", tint: "bg-tangerine/12 text-tangerine-hover", ink: "bg-ink text-white", slate: "bg-ink/[.07] text-slate2", line: "border border-ink/15 text-slate2 bg-white/60" }[tone], className)}>{children}</span>;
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
  const link = "raba7.adtechcorp.io/in/" + slug, email = mail + "@ideas.adtechcorp.io";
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

/* ================= Why popover ================= */
function WhyPop({ c, anchor, onClose }) {
  const ref = useRef(null); const [pos, setPos] = useState(null);
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  useEffect(() => { if (!anchor) return; const r = anchor.getBoundingClientRect(), W = 380, H = 520; const vw = innerWidth, vh = innerHeight; if (vw < 640) { setPos(null); return; } let left = Math.min(vw - W - 16, Math.max(16, r.left - W + r.width)); let top = r.bottom + 10; if (top + H > vh - 16) top = Math.max(16, r.top - H - 10); setPos({ left, top }); }, [anchor]);
  const live = c.rescue && !c.rescued; const brains = c.rescued && c.brainsAfter ? c.brainsAfter : c.brains; const brief = c.rescued && c.briefAfter ? c.briefAfter : c.brief;
  const names = { groq: ["Groq", "overlap and memory"], gemini: ["Gemini", "market and future"], claude: ["Claude", "architecture"] };
  const avg = Math.round(Object.values(brains).reduce((a, b) => a + b[0], 0) / 3);
  return (
    <div className="fixed inset-0 z-[70]" onClick={onClose}>
      <div className={cx("absolute bg-[#FBFBFA] shadow-2xl pop overflow-y-auto", pos ? "w-[380px] max-h-[520px] rounded-[24px]" : "left-0 right-0 bottom-0 max-h-[85vh] rounded-t-[28px]")} style={pos || undefined} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={"Why " + c.score}>
        <div className="p-5">
          <div className="flex items-start gap-3"><div className="flex-1 min-w-0"><div className="font-mono text-[11px] text-silver">{c.id}</div><div className="text-[15.5px] font-semibold leading-snug">{c.title}</div></div><button onClick={onClose} aria-label="Close" className="h-8 w-8 rounded-full hover:bg-ink/[.06] grid place-items-center shrink-0"><Icon n="x" s={16} /></button></div>
          <div className="mt-3 rounded-[18px] bg-ink text-white px-4 py-3 flex items-center gap-4"><span className="dot-font text-[38px] leading-none text-tangerine">{c.score}</span><span className="text-[12.5px] text-white/70 leading-snug">{c.general != null && !live ? <>General score <b className="text-white">{c.general}</b> from three AI models, then <b className="text-white">{c.adj}</b> after ADTECH policy checks.</> : live ? "Held at the Rescue Clinic until the idea is clearer." : <>Average of three AI models: <b className="text-white">{avg}</b>.</>}</span></div>
          <div className="mt-4"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5">Executive brief</div>
            <ol className="space-y-1.5 text-[13px] leading-snug">{[["What", brief[0]], ["Why it ranks", brief[1]], ["Watch", brief[2]]].map(([k, v]) => <li key={k}><b>{k}. </b><span className="text-slate2">{v}</span></li>)}</ol></div>
          <div className="mt-4"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5">Multi-brain council</div>
            <div className="space-y-2.5">{Object.entries(brains).map(([k, [v, note]]) => <div key={k}><div className="flex justify-between text-[12.5px]"><span><b>{names[k][0]}</b> <span className="text-silver">{names[k][1]}</span></span><b>{v}</b></div><div className="h-1.5 rounded-full bg-ink/[.07] mt-1 overflow-hidden"><div className="h-full rounded-full bg-tangerine" style={{ width: v + "%" }} /></div><div className="text-[12px] text-slate2 mt-0.5 leading-snug">{note}</div></div>)}</div></div>
          <div className="mt-4 rounded-[16px] tile px-4 py-3 text-[12.5px] leading-snug"><b>Estimated build crew. </b>{c.agents.length && !live ? <>{c.agents.length} AI agent{c.agents.length > 1 ? "s" : ""} ({c.agents.join(", ")}), about <b>${c.cost} a day</b> in model cost.</> : live ? "Not estimated until the idea is rescued." : "No AI agents needed."}</div>
          <p className="mt-3 text-[11px] text-silver leading-snug"><b>AI Transparency Notice:</b> scores, merges and estimates are AI generated and may contain hallucinations or inaccuracies. Sample data. A human leader must verify before approving engineering sprints.</p>
        </div>
      </div>
    </div>
  );
}

/* ================= Rescue wizard ================= */
const RQ_8 = [
  ["Who will use the generated tests?", ["QA engineers", "Developers", "Both teams"]],
  ["Which legacy code comes first?", ["Billing service", "Release gate", "Reporting jobs"]],
  ["What counts as success?", ["Coverage 12% to 60%", "Fewer regression defects", "Faster code reviews"]],
];
const RQ_GEN = [
  ["Who will use this?", ["Engineers", "Business teams", "Customers"]],
  ["Which team or system comes first?", ["QA and staging", "Finance and billing", "Data and databases"]],
  ["What counts as success?", ["Hours saved each month", "Fewer incidents", "Lower cost"]],
];
function Rescue({ c, onDone }) {
  const RQ = c.id === "IDEA-008" ? RQ_8 : RQ_GEN; const [i, setI] = useState(0); const [ans, setAns] = useState([]); const [busy, setBusy] = useState(false);
  const pick = (o) => { const a = [...ans, o]; setAns(a); if (a.length === 3) { setBusy(true); setTimeout(() => onDone(a), 1000); } else setI(i + 1); };
  return (
    <div className="px-4 sm:px-6 py-5 bg-tangerine/[.06] border-t border-tangerine/25 rise">
      <div className="flex items-center gap-2 mb-3"><Pill tone="orange">Rescue Clinic</Pill><span className="text-[12.5px] text-slate2">Three quick questions make a vague idea rankable.</span></div>
      <div className="flex gap-1.5 mb-3" aria-hidden="true">{[0, 1, 2].map((k) => <span key={k} className={cx("h-1.5 flex-1 rounded-full", k < ans.length ? "bg-tangerine" : k === i && !busy ? "bg-tangerine/40" : "bg-ink/10")} />)}</div>
      {busy ? <div className="flex items-center gap-3 text-[14px] font-medium"><span className="h-4 w-4 rounded-full border-2 border-tangerine border-t-transparent animate-spin" />Re-scoring with the three AI models...</div> : <>
        <div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver">Question {i + 1} of 3</div>
        <div className="text-[16px] font-semibold mt-0.5 mb-3">{RQ[i][0]}</div>
        <div className="flex flex-wrap gap-2">{RQ[i][1].map((o) => <button key={o} onClick={() => pick(o)} className="h-10 px-4 rounded-full bg-white border border-ink/12 text-[13.5px] font-medium hover:border-tangerine hover:text-tangerine-hover transition">{o}</button>)}</div>
        {ans.length > 0 && <div className="mt-3 text-[12px] text-slate2">Your answers: {ans.join(" · ")}</div>}</>}
    </div>
  );
}

/* ================= Lineage drawer ================= */
function Lineage({ c, admin, onAdvance }) {
  const done = c.status === c.next;
  return (
    <div className="px-4 sm:px-6 py-5 bg-ink/[.035] border-t border-ink/8 rise">
      <div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-3">Lineage: what merged into what</div>
      <div className="flex flex-col lg:flex-row lg:items-stretch gap-3">
        <div className="grid sm:grid-cols-3 lg:flex-1 gap-2.5">{c.merged.map((m) => <div key={m.id} className="rounded-[18px] tile px-3.5 py-3"><div className="flex items-center gap-2"><Avatar ini={m.ini} size={28} /><div className="min-w-0"><div className="text-[12.5px] font-semibold leading-tight truncate">{m.who}</div><div className="text-[11px] text-silver">{m.city}</div></div></div><div className="font-mono text-[11px] text-tangerine-hover mt-2">{m.id}</div><div className="text-[12.5px] text-slate2 leading-snug">{m.what}</div></div>)}</div>
        <div className="hidden lg:grid place-items-center text-tangerine"><Icon n="arrow" s={26} /></div>
        <div className="lg:hidden flex justify-center text-tangerine rotate-90 h-6"><Icon n="arrow" s={22} /></div>
        <div className="rounded-[18px] bg-ink text-white px-4 py-3.5 lg:w-[250px] shrink-0"><div className="font-mono text-[11px] text-tangerine">IDEA-FUSION-01</div><div className="text-[13.5px] font-semibold leading-snug mt-0.5">{c.title}</div><div className="text-[11.5px] text-white/60 mt-1">{c.raw} ideas, one owner group</div></div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-[12.5px]"><span className="text-silver font-semibold uppercase tracking-[.08em] text-[11px]">Status</span>
          <Pill tone={done ? "line" : "ink"}>{c.status === c.next ? "Under Review" : c.status}</Pill><Icon n="arrow" s={14} c="#8E8E8A" /><Pill tone={done ? "orange" : "line"}>{c.next}</Pill></div>
        {admin ? <button onClick={onAdvance} disabled={done} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-40 disabled:cursor-default">{done ? "Marked ready for pod" : "Mark Ready for Pod"}</button> : <span className="text-[12px] text-silver">Only the admin moves an idea to the next status.</span>}
      </div>
    </div>
  );
}

/* ================= Sidebar ================= */
function Sidebar({ open, setOpen, tab, setTab, state }) {
  const items = [["chat", "chat", "Chat Intake"], ["meet", "meet", "Invite to Meeting"], ["dash", "dash", "Executive Dashboard"], ["hist", "hist", "Batch History"]];
  const rail = (
    <div className="hidden md:flex w-[56px] shrink-0 flex-col items-center py-3 gap-1.5 glass border-r border-white/60 z-30" aria-label="Sidebar rail">
      {items.map(([ic, k, label]) => <Tip key={k} label={label}><button onClick={() => { if (k === "dash") setOpen(false); else { setTab(k); setOpen(true); } }} aria-label={label} aria-pressed={k === "dash" ? !open : open && tab === k} className={cx("h-10 w-10 rounded-xl grid place-items-center transition", (k === "dash" && !open) || (open && tab === k) ? "bg-ink text-white" : "text-slate2 hover:bg-ink/[.07]")}><Icon n={ic} s={19} /></button></Tip>)}
    </div>
  );
  return (<>
    {rail}
    {open && <div className="fixed inset-0 z-40 bg-ink/25 md:hidden" onClick={() => setOpen(false)} />}
    {open && <aside className="fixed md:static inset-y-0 left-0 z-50 md:z-20 w-[260px] shrink-0 glass-strong border-r border-white/70 flex flex-col pop" aria-label="Intake drawer">
      <div className="h-14 shrink-0 flex items-center justify-between px-4 border-b border-ink/8"><span className="text-[13px] font-semibold">Intake</span><button onClick={() => setOpen(false)} aria-label="Collapse the drawer" className="h-8 w-8 rounded-lg hover:bg-ink/[.07] grid place-items-center"><Icon n="side" s={17} /></button></div>
      <div className="px-3 pt-3"><div className="flex rounded-full bg-ink/[.06] p-1 text-[11.5px] font-semibold" role="tablist">{[["chat", "Chat"], ["meet", "Meeting"], ["hist", "History"]].map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cx("flex-1 h-8 rounded-full transition", tab === k ? "bg-white shadow text-ink" : "text-slate2")}>{l}</button>)}</div></div>
      <div className="flex-1 overflow-y-auto p-3">{tab === "chat" && <ChatIntake {...state} />}{tab === "meet" && <MeetingPane {...state} />}{tab === "hist" && <History {...state} />}</div>
    </aside>}
  </>);
}
function ChatIntake({ addIdea, last, simulateIncoming, arrive, proj }) {
  const [v, setV] = useState(""); const [drag, setDrag] = useState(false); const fr = useRef(null);
  const send = () => { const t = v.trim(); if (!t) return; addIdea(t, "Chat intake"); setV(""); };
  const onFile = (f) => { if (!f) return; const rd = new FileReader(); rd.onload = () => { const raw = String(rd.result || ""); const line = raw.split("\n").map((x) => x.trim()).find((x) => x.length > 12 && !/^PK|^%PDF/.test(x)); addIdea(line || ("Ideas from " + f.name), "File drop: " + f.name); }; rd.onerror = () => addIdea("Ideas from " + f.name, "File drop: " + f.name); rd.readAsText(f.slice(0, 20000)); };
  return (
    <div className="space-y-3">
      <div className="rounded-[20px] tile p-2.5">
        <textarea value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} rows={4} placeholder="Type a raw idea in one or two sentences..." aria-label="Raw idea" className="w-full resize-none bg-transparent outline-none text-[13.5px] leading-snug p-1.5" />
        <div className="flex items-center justify-between mt-1"><span className="text-[11px] text-silver pl-1.5">Enter to add</span><button onClick={send} disabled={!v.trim()} aria-label="Add idea" className="h-9 w-9 rounded-full bg-tangerine text-white grid place-items-center disabled:opacity-30"><Icon n="send" s={17} c="#fff" /></button></div>
      </div>
      <input ref={fr} type="file" className="hidden" onChange={(e) => { onFile(e.target.files[0]); e.target.value = ""; }} />
      <button onClick={() => fr.current.click()} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); onFile(e.dataTransfer.files[0]); }} className={cx("w-full rounded-[20px] border-2 border-dashed px-3 py-5 text-center transition", drag ? "border-tangerine bg-tangerine/[.06]" : "border-ink/15 hover:border-ink/30")}><span className="mx-auto mb-1.5 block w-fit text-slate2"><Icon n="up" s={20} /></span><span className="block text-[13px] font-semibold">Drop a file</span><span className="block text-[11.5px] text-slate2">Text, Markdown or CSV with one idea per line</span></button>
      <div className="rounded-[20px] bg-ink text-white p-3.5">
        <div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine">External intake</div>
        <p className="text-[12px] text-white/70 leading-snug mt-1">Ideas sent to <span className="font-mono text-white/90 break-all">{proj.mail}@ideas.adtechcorp.io</span> or the intake link arrive here.</p>
        <button onClick={simulateIncoming} disabled={!!arrive} className="mt-2.5 w-full h-10 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-60 inline-flex items-center justify-center gap-2"><Icon n="mail" s={15} c="#fff" />{arrive ? "Receiving..." : "Simulate Incoming Email / Link Idea"}</button>
        {arrive && <div className="mt-2.5 rounded-[14px] bg-white/10 p-3 text-[12px] leading-snug pop" aria-live="polite"><div className="flex items-center gap-1.5 text-white/60"><Icon n={arrive.via === "Email Sync" ? "mail" : "link"} s={13} c="#F26522" />{arrive.via === "Email Sync" ? "New email from " : "Intake link submission from "}<b className="text-white">{arrive.who}</b></div><div className="mt-1 font-semibold">{arrive.subject}</div><div className="mt-1.5 flex items-center gap-2 text-white/80">{arrive.step === 0 ? <><span className="h-3 w-3 rounded-full border-2 border-tangerine border-t-transparent animate-spin" />Checking for duplicates...</> : <><Icon n="check" s={13} c="#F26522" />Check done. Updating the dashboard.</>}</div></div>}
      </div>
      <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5">Try one</div><div className="flex flex-wrap gap-1.5">{["Auto-close stale staging bookings after 10 quiet minutes to save cloud cost", "Slack alert when a database migration locks a large table", "Monthly timesheet export for client billing"].map((q) => <button key={q} onClick={() => setV(q)} className="text-left rounded-full bg-ink/[.05] hover:bg-ink/[.09] px-3 py-1.5 text-[11.5px] text-slate2 leading-snug">{q}</button>)}</div></div>
      {last && <div className="rounded-[18px] bg-ink text-white px-3.5 py-3 pop"><div className="text-[11px] text-tangerine font-semibold uppercase tracking-[.08em]">Last intake</div><div className="text-[12.5px] mt-0.5 leading-snug">{last}</div></div>}
    </div>
  );
}
function MeetingPane({ addMeeting, meetingDone }) {
  const [joined, setJoined] = useState(false); const [plat, setPlat] = useState("Teams"); const [lines, setLines] = useState([]); const [run, setRun] = useState(false); const [card, setCard] = useState(false);
  const sim = async () => { setRun(true); setLines([]); setCard(false); for (let i = 0; i < MEETING_SCRIPT.length; i++) { await new Promise((r) => setTimeout(r, 750)); setLines((l) => [...l, MEETING_SCRIPT[i]]); } await new Promise((r) => setTimeout(r, 700)); setCard(true); await new Promise((r) => setTimeout(r, 1400)); setRun(false); addMeeting(); };
  return (
    <div className="space-y-3">
      {!joined ? <>
        <p className="text-[12.5px] text-slate2 leading-snug">RABA 7 joins as a silent note-taker, spots ideas as people speak and logs them in your ranking.</p>
        <div className="flex gap-1.5">{["Teams", "Google Meet"].map((p) => <button key={p} onClick={() => setPlat(p)} aria-pressed={plat === p} className={cx("flex-1 h-9 rounded-full text-[12px] font-semibold border transition", plat === p ? "bg-ink text-white border-ink" : "border-ink/15 text-slate2 hover:bg-ink/[.04]")}>{p}</button>)}</div>
        <button onClick={() => setJoined(true)} className="w-full h-11 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover">Invite RABA 7 to Meeting</button></> : <>
        <div className="flex items-center gap-2 rounded-full bg-ink text-white px-3.5 h-10 text-[12.5px] font-semibold"><span className="h-2 w-2 rounded-full bg-tangerine live-dot" />RABA 7 joined · {plat}</div>
        <button onClick={sim} disabled={run || meetingDone} className="w-full h-11 rounded-full border border-ink/15 bg-white text-[12.5px] font-semibold hover:border-tangerine disabled:opacity-40 disabled:cursor-default">{meetingDone ? "Idea already captured" : run ? "Listening..." : "Simulate Live " + plat.replace("Google ", "") + " Transcript"}</button>
        {lines.length > 0 && <div className="rounded-[18px] tile p-3 space-y-2 max-h-[220px] overflow-y-auto" aria-live="polite">{lines.map(([w, t], i) => <div key={i} className="text-[12px] leading-snug rise"><b>{w}: </b><span className="text-slate2">{t}</span></div>)}</div>}
        {card && <div className="rounded-[18px] bg-ink text-white p-3.5 pop"><div className="text-[11px] text-tangerine font-semibold uppercase tracking-[.08em] flex items-center gap-1.5"><Icon n="spark" s={13} c="#F26522" />Idea extracted</div>
          <dl className="mt-1.5 space-y-1 text-[12px] leading-snug">{[["Title", MEETING_IDEA.title], ["Problem", "Nightly failures are noticed only at stand-up"], ["Fix", "One Teams card each morning, grouped by owner"], ["Topic", "Environments & Releases / Release Reporting"]].map(([k, v]) => <div key={k}><dt className="inline text-white/50">{k}: </dt><dd className="inline">{v}</dd></div>)}</dl></div>}</>}
    </div>
  );
}
function History({ batches }) {
  return <div className="space-y-2.5"><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver">Processed batches</div>{batches.map((b) => <div key={b.id} className="rounded-[18px] tile px-3.5 py-3 text-[12.5px] leading-snug"><div className="flex items-center justify-between gap-2"><b>{b.name}</b><Pill tone="slate">{b.n} in</Pill></div><div className="text-slate2 mt-0.5">{b.note}</div><div className="text-silver text-[11px] mt-1">{b.when}</div></div>)}</div>;
}

/* ================= KPI card ================= */
function Kpi({ icon, label, value, unit, sub, onClick, active, hint, changed }) {
  return (
    <button onClick={onClick} aria-pressed={active} title={hint} className={cx("text-left rounded-[24px] glass p-5 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tangerine/60 min-h-[148px] flex flex-col", active && "ring-2 ring-tangerine", changed && "kpi-flash")}>
      <div className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[.08em] text-slate2"><span className="h-7 w-7 rounded-lg bg-ink/[.06] grid place-items-center text-ink"><Icon n={icon} s={15} /></span>{label}</div>
      <div className="mt-3 flex items-baseline gap-2 flex-wrap"><span className="dot-font text-[38px] leading-none tracking-tight">{value}</span>{unit && <span className="text-[14px] font-semibold text-slate2">{unit}</span>}</div>
      <div className="mt-auto pt-2 text-[12.5px] text-slate2 leading-snug">{sub}</div>
    </button>
  );
}

/* ================= App ================= */
function App() {
  const [role, setRole] = useState(() => localStorage.getItem("raba7.exec.role") || "admin"); const [roleOpen, setRoleOpen] = useState(false);
  const [open, setOpen] = useState(false); const [tab, setTab] = useState("chat");
  const [projects, setProjects] = useState([DEFAULT_PROJECT]); const [pid, setPid] = useState("p1"); const [bank, setBank] = useState({ p1: BASE }); const [pm, setPm] = useState(null); const [pdd, setPdd] = useState(false);
  const proj = projects.find((p) => p.id === pid); const concepts = bank[pid] || [];
  const setConcepts = (f) => setBank((b) => ({ ...b, [pid]: typeof f === "function" ? f(b[pid] || []) : f }));
  const makeProject = (name) => { const id = "p" + Date.now(); const slug = slugOf(name); setProjects((p) => [...p, { id, name, slug, mail: slug.replace(/-/g, "") }]); setBank((b) => ({ ...b, [id]: [] })); setPid(id); setPm({ view: id }); setGroup("all"); setLin(null); setResc(false); setBatchesBy((x) => ({ ...x, [id]: [] })); say("Project created. Share the link or email to collect ideas."); };
  const [group, setGroup] = useState("all"); const [mode, setMode] = useState("overall"); const [view, setView] = useState("all"); const [kf, setKf] = useState(null);
  const [lin, setLin] = useState(null); const [resc, setResc] = useState(false); const [why, setWhy] = useState(null); const [toast, setToast] = useState(null); const [fresh, setFresh] = useState(null);
  const [last, setLast] = useState(null); const [meetingDone, setMeetingDone] = useState(false); const idc = useRef(9); const nextId = () => "IDEA-" + String(idc.current++).padStart(3, "0");
  const [batchesBy, setBatchesBy] = useState({ p1: [{ id: "b1", name: "InnovateX sample set", n: 8, note: "8 submissions read; 3 booking ideas fused into 1; 6 unique concepts ranked.", when: "Batch 1 · processed" }] });
  const batches = batchesBy[pid] || []; const setBatches = (f) => setBatchesBy((x) => ({ ...x, [pid]: typeof f === "function" ? f(x[pid] || []) : f }));
  const admin = role === "admin"; const me = PERSONAS.find((p) => p.id === role);
  useEffect(() => localStorage.setItem("raba7.exec.role", role), [role]);
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(null), 2600); };

  const ordered = useMemo(() => sortConcepts(concepts), [concepts]);
  const overall = useMemo(() => ordered.map((c, i) => ({ ...c, rank: i + 1 })), [ordered]);
  const scope = useMemo(() => overall.filter((c) => group === "all" || c.group === group), [overall, group]);
  const topSet = useMemo(() => { const live = (list) => list.filter((c) => !(c.rescue && !c.rescued)); const pool = mode === "overall" ? live(overall).slice(0, 3) : live(scope).slice(0, 3); return pool.filter((c) => group === "all" || c.group === group); }, [overall, scope, mode, group]);
  const topIds = new Set(topSet.map((c) => c.id));
  const rows = useMemo(() => { let r = scope; if (view === "top3") r = r.filter((c) => topIds.has(c.id)); if (kf === "action") r = r.filter((c) => c.rescue && !c.rescued); return mode === "topic" && group !== "all" ? r.map((c) => ({ ...c, rank: scope.indexOf(scope.find((x) => x.id === c.id)) + 1 })) : r; }, [scope, view, kf, topSet, mode, group]);

  const rawAll = concepts.reduce((a, c) => a + c.raw, 0), uniq = concepts.length;
  const fusedSrc = concepts.filter((c) => c.raw > 1).reduce((a, c) => a + c.raw, 0), fusedRows = concepts.filter((c) => c.raw > 1).length;
  const sRaw = scope.reduce((a, c) => a + c.raw, 0), sUniq = scope.length, sFS = scope.filter((c) => c.raw > 1).reduce((a, c) => a + c.raw, 0), sFR = scope.filter((c) => c.raw > 1).length;
  const avg = topSet.length ? Math.round(topSet.reduce((a, c) => a + c.score, 0) / topSet.length) : null, peak = topSet.length ? Math.max(...topSet.map((c) => c.score)) : null;
  const cloud = Math.max(0, ...topSet.map((c) => c.roi.cloud)), hrs = topSet.reduce((a, c) => a + c.roi.hrs, 0);
  const vague = scope.filter((c) => c.rescue && !c.rescued), vagueAll = concepts.filter((c) => c.rescue && !c.rescued);
  const topicCount = new Set(concepts.map((c) => c.group)).size;
  const fusionRank = (overall.find((c) => c.key === "fusion") || {}).rank || 1;

  const ch = { f: useChanged(sRaw + "/" + sUniq), c: useChanged(avg + "/" + peak), r: useChanged(cloud + "/" + hrs), a: useChanged(vague.length) };
  const nFunnel = useCount(sRaw), nUniq = useCount(sUniq), nAvg = useCount(avg == null ? 0 : avg);

  const addIdea = (text, via, person) => {
    const who = person || { ini: me.ini, label: me.name + ", " + me.city };
    const clean = redact(text); const hidden = clean !== text; const est = quickEstimate(clean);
    const dup = concepts.map((c) => ({ c, j: jac(clean, c.title + " " + (c.brief ? c.brief[0] : "")) })).sort((a, b) => b.j.pct - a.j.pct)[0];
    if (dup && dup.j.pct >= 0.3 && dup.j.shared.length >= 2) {
      setConcepts((cs) => cs.map((c) => (c.id === dup.c.id ? { ...c, raw: c.raw + 1, owners: [...c.owners, [who.ini, who.label]] } : c)));
      const rk = overall.find((c) => c.id === dup.c.id).rank; setLast("Fused into Rank #" + rk + " (" + dup.c.title + "). Shared words: " + dup.j.shared.slice(0, 4).join(", ") + "."); setFresh(dup.c.id); say("Fused into Rank #" + rk);
    } else {
      const id = nextId(); const title = clean.replace(/\s+/g, " ").trim().replace(/^./, (m) => m.toUpperCase()).slice(0, 70);
      const n = { key: "n" + Date.now(), id, title: title.length < clean.trim().length ? title + "..." : title, group: est.group, topic: est.group, sub: "New submission", raw: 1, score: est.score, general: est.score, adj: 0, status: est.vague ? "Needs detail" : "Submitted", tag: est.vague ? "Rescue Clinic" : "Quick estimate", rescue: est.vague, scoreAfter: Math.min(78, est.score + 36), fresh: true, src: srcOf(via), owners: [[who.ini, who.label]],
        brains: { groq: [Math.max(5, est.score - 2), "Keyword check against the other submissions."], gemini: [Math.max(5, est.score - 4), "Quick estimate from the wording."], claude: [est.score, "Needs a fuller description for a deep review."] }, brainsAfter: { groq: [Math.min(78, est.score + 36), "After the rescue answers."], gemini: [Math.min(78, est.score + 34), "After the rescue answers."], claude: [Math.min(78, est.score + 36), "After the rescue answers."] }, brief: ["Raw submission: " + clean.slice(0, 120), est.vague ? "Too short or too vague to rank; held at the Rescue Clinic." : "Quick keyword estimate, not a model review.", "A leader should check the topic and the score."], agents: [], cost: 0, roi: { cloud: 0, hrs: est.vague ? 0 : 6 } };
      setConcepts((cs) => [...cs, n]); setFresh(n.key); setLast((est.vague ? "Held at the Rescue Clinic (quick estimate " : "Added as a new concept (quick estimate ") + est.score + ")." + (hidden ? " Sensitive values were hidden." : "")); say(est.vague ? "Added to the Rescue Clinic" : "Added to the ranking");
    }
    setBatches((b) => [{ id: "b" + Date.now(), name: via, n: 1, note: clean.slice(0, 90), when: "Just now" }, ...b]); setTimeout(() => setFresh(null), 4000);
  };
  const simN = useRef(0); const [arrive, setArrive] = useState(null);
  const simulateIncoming = async () => { if (arrive) return; const s = INCOMING[simN.current++ % INCOMING.length]; setArrive({ ...s, to: proj.mail + "@ideas.adtechcorp.io", link: "raba7.adtechcorp.io/in/" + proj.slug, step: 0 }); await new Promise((r) => setTimeout(r, 1300)); setArrive((a) => a && { ...a, step: 1 }); await new Promise((r) => setTimeout(r, 1200)); addIdea(s.text, s.via, { ini: s.ini, label: s.who + ", " + s.city }); setArrive(null); setOpen(false); };
  const addMeeting = () => { setConcepts((cs) => [...cs, { ...MEETING_IDEA, id: nextId(), key: "digest" }]); setMeetingDone(true); setFresh("digest"); setBatches((b) => [{ id: "bm", name: "Meeting transcript (Teams)", n: 1, note: "1 idea extracted: " + MEETING_IDEA.title, when: "Just now" }, ...b]); setOpen(false); setLast("Meeting idea added: quick estimate 68."); say("Meeting idea added. KPIs updated."); setTimeout(() => setFresh(null), 5000); };
  const doRescue = (c, answers) => { setConcepts((cs) => cs.map((x) => (x.id === c.id ? { ...x, rescued: true, score: x.scoreAfter, status: "Under Review", tag: "Rescued", roi: x.roi } : x))); setResc(false); setFresh(c.key); say("Rescued: " + c.title + " now scores " + c.scoreAfter); setBatches((b) => [{ id: "br" + Date.now(), name: "Rescue Clinic", n: 1, note: c.id + " answered 3 questions: " + answers.join(", "), when: "Just now" }, ...b]); setTimeout(() => setFresh(null), 5000); };
  const exportCsv = () => { const esc = (v) => '"' + String(v).replace(/"/g, '""') + '"'; const head = ["Rank", "ID", "Concept", "Topic", "Sub-topic", "Lineage", "Score", "Status"]; const body = rows.map((c) => [c.rank, c.id, c.title, c.topic, c.sub, c.raw > 1 ? c.raw + " merged" : c.rescue && !c.rescued ? "Needs Rescue" : c.nonSoftware ? "Non-Software" : "Standalone", c.score, c.status]); const blob = new Blob([[head, ...body].map((r) => r.map(esc).join(",")).join("\n")], { type: "text/csv" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "raba7-ranking.csv"; a.click(); say("Exported " + rows.length + " rows"); };

  const counts = { all: rawAll }; GROUPS.forEach((g) => (counts[g] = concepts.filter((c) => c.group === g).reduce((a, c) => a + c.raw, 0)));
  const groupLabel = (g) => (g === "all" ? "All Topics" : g);
  const sel = (g) => { setGroup(g); setLin(null); setKf(null); };
  const kfClick = (k) => { if (k === "funnel") { setView("all"); setKf(null); } else if (k === "action") { setView("all"); setKf(kf === "action" ? null : "action"); } else { setView("top3"); setKf(null); } document.getElementById("tbl")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const lineageCell = (c) => c.raw > 1 ? <button onClick={() => setLin(lin === c.id ? null : c.id)} aria-expanded={lin === c.id} className={cx("inline-flex items-center gap-1.5 rounded-full h-[28px] pl-3 pr-2 text-[12px] font-semibold transition", lin === c.id ? "bg-ink text-white" : "bg-tangerine/12 text-tangerine-hover hover:bg-tangerine/20")}>{c.raw} Merged{c.merged ? " (001 + 002 + 003)" : ""}<span className={cx("transition", lin === c.id && "rotate-180")}><Icon n="down" s={14} /></span></button>
    : c.rescue && !c.rescued ? <Pill tone="tint">Needs Rescue</Pill> : c.nonSoftware ? <Pill tone="slate">Non-Software</Pill> : <Pill tone="line">Standalone</Pill>;
  const rowTag = (c) => (topIds.has(c.id) ? (mode === "topic" && group !== "all" ? "Top 3 in topic" : "Top 3") : c.tag);
  const tagTone = (t) => (t === "Top 3" ? "ink" : t === "Rescue Clinic" ? "orange" : t === "Rescued" ? "orange" : "slate");
  const GRID = "lg:grid lg:grid-cols-[64px_minmax(0,2.3fr)_minmax(0,1.5fr)_minmax(0,1.35fr)_minmax(0,1.3fr)_150px] lg:items-center lg:gap-4";

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="h-14 shrink-0 flex items-center gap-1.5 sm:gap-3 px-2 sm:px-4 glass border-b border-white/60 z-40">
        <button onClick={() => setOpen(!open)} aria-label={open ? "Collapse the sidebar" : "Expand the sidebar"} aria-expanded={open} className="h-10 w-10 rounded-xl hover:bg-ink/[.07] grid place-items-center text-slate2"><Icon n="side" s={19} /></button>
        <img src="assets/adtech-logo.svg" alt="ADTECH" className="shrink-0" style={{ height: 22 }} />
        <span className="rounded-full bg-white/70 backdrop-blur-xl border border-white/80 px-3 h-8 inline-flex items-center dot-font text-[15px] sm:text-[17px] leading-none shadow-sm whitespace-nowrap shrink-0">RABA 7</span>
        <div className="flex-1" />
        <div className="relative">
          <button onClick={() => setRoleOpen(!roleOpen)} aria-haspopup="listbox" aria-expanded={roleOpen} className="flex items-center gap-2 sm:gap-2.5 h-10 pl-1.5 pr-2.5 sm:pr-3 rounded-full bg-white/70 border border-white/80 hover:bg-white transition text-left"><Avatar ini={me.ini} size={30} dark /><span className="hidden sm:block leading-tight"><span className="block text-[12.5px] font-semibold">{me.name}</span><span className="block text-[10.5px] text-slate2">{me.role}, {me.title}, {me.city}</span></span><span className="sm:hidden text-[12px] font-semibold">{admin ? "Admin" : "User"}</span><Icon n="down" s={14} c="#8E8E8A" /></button>
          {roleOpen && <div className="absolute right-0 top-12 w-[300px] rounded-[22px] glass-strong p-1.5 pop z-50 shadow-2xl" role="listbox">{PERSONAS.map((p) => <button key={p.id} role="option" aria-selected={p.id === role} onClick={() => { setRole(p.id); setRoleOpen(false); say("Viewing as " + p.name + " (" + p.role + ")"); }} className={cx("w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-ink/[.05]", p.id === role && "bg-ink/[.05]")}><Avatar ini={p.ini} size={34} dark /><span className="leading-tight flex-1"><span className="block text-[13.5px] font-semibold">{p.name}</span><span className="block text-[11.5px] text-slate2">{p.role} · {p.title} · {p.city}</span></span>{p.id === role && <Icon n="check" s={16} c="#F26522" />}</button>)}</div>}
        </div>
        <button onClick={exportCsv} aria-label="Export CSV" className="h-10 w-10 sm:w-auto sm:px-4 shrink-0 justify-center rounded-full bg-ink text-white text-[13px] font-semibold flex items-center gap-2 hover:bg-ink/90"><Icon n="dl" s={16} c="#fff" /><span className="hidden sm:inline">Export CSV</span></button>
      </header>
      <div className="flex-1 min-h-0 flex">
        <Sidebar open={open} setOpen={setOpen} tab={tab} setTab={setTab} state={{ addIdea, addMeeting, meetingDone, last, batches, simulateIncoming, arrive, proj }} />
        <main className="flex-1 min-w-0 overflow-y-auto scroll-smooth relative">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 pt-6 pb-28">
            <section className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-4" aria-label="Project">
              <span className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver">Project</span>
              <div className="relative min-w-0 flex-1 sm:flex-none sm:w-[420px]">
                <button onClick={() => setPdd(!pdd)} aria-haspopup="listbox" aria-expanded={pdd} className="w-full h-11 rounded-full glass pl-4 pr-3 flex items-center gap-2 text-left"><span className="flex-1 min-w-0 truncate text-[14px] font-semibold">{proj.name}</span><Icon n="down" s={15} c="#8E8E8A" /></button>
                {pdd && <><div className="fixed inset-0 z-40" onClick={() => setPdd(false)} /><div className="absolute left-0 right-0 top-12 z-50 rounded-[20px] glass-strong p-1.5 shadow-2xl pop" role="listbox">{projects.map((x) => <button key={x.id} role="option" aria-selected={x.id === pid} onClick={() => { setPid(x.id); setPdd(false); setGroup("all"); setLin(null); setResc(false); setKf(null); setView("all"); }} className={cx("w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl text-left text-[13.5px] hover:bg-ink/[.05]", x.id === pid && "bg-ink/[.05] font-semibold")}><span className="flex-1 min-w-0 truncate">{x.name}</span><span className="text-[11px] text-silver shrink-0">{(bank[x.id] || []).reduce((a, c) => a + c.raw, 0)} ideas</span>{x.id === pid && <Icon n="check" s={15} c="#F26522" />}</button>)}</div></>}
              </div>
              <button onClick={() => setPm({ view: pid })} className="h-11 px-4 rounded-full border border-ink/15 bg-white/70 text-[13px] font-semibold hover:bg-white inline-flex items-center gap-2"><Icon n="link" s={15} />Intake link</button>
              <button onClick={() => setPm({ create: true })} className="h-11 px-4 rounded-full bg-tangerine text-white text-[13px] font-semibold hover:bg-tangerine-hover inline-flex items-center gap-2"><Icon n="plus" s={15} c="#fff" />New Project</button>
            </section>
            {/* Briefing */}
            <section className="rounded-[24px] glass px-5 sm:px-6 py-4 flex items-start gap-3.5 rise" aria-live="polite">
              <span className="h-9 w-9 rounded-xl bg-ink grid place-items-center shrink-0"><Icon n="spark" s={17} c="#F26522" /></span>
              <p className="text-[14.5px] sm:text-[15.5px] leading-snug pt-1">{rawAll === 0 ? <><b className="font-semibold">No ideas in this project yet.</b> Share the intake link or email, drop a file, or use the Chat Intake in the sidebar to add the first one.</> : <><b className="font-semibold">RABA 7 processed {rawAll} raw submissions,</b> fused {fusedSrc} overlapping staging ideas into <b className="text-tangerine-hover">Rank #{fusionRank}</b>, and prioritized {uniq} unique concepts across {topicCount} business topics.</>}</p>
            </section>

            {/* Controls */}
            <section className="mt-4 space-y-3" aria-label="Filters">
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="group" aria-label="Topic slicers">{["all", ...GROUPS].map((g) => <button key={g} onClick={() => sel(g)} aria-pressed={group === g} title="Counts show raw submissions" className={cx("shrink-0 h-10 px-4 rounded-full text-[13px] font-semibold transition border", group === g ? "bg-ink text-white border-ink" : "bg-white/70 border-white/80 text-slate2 hover:bg-white")}>{groupLabel(g)} <span className={cx("ml-1", group === g ? "text-white/60" : "text-silver")}>({counts[g]})</span></button>)}</div>
              <div className="flex flex-wrap gap-x-6 gap-y-2.5 items-center">
                <Seg label="Ranking mode" value={mode} onChange={setMode} opts={[["overall", "Top 3 Overall"], ["topic", "Top 3 in Selected Topic"]]} />
                <Seg label="View" value={view} onChange={(v) => { setView(v); setKf(null); }} opts={[["all", "All " + uniq + " Unique Concepts"], ["top3", "Top 3 Winners Only"]]} />
              </div>
            </section>

            {/* KPIs */}
            <section className="mt-4 grid sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4" aria-label="Key figures">
              <Kpi icon="funnel" label="Submission Funnel" value={<>{nFunnel}<span className="text-slate2 text-[22px] mx-1.5">Raw</span><span className="text-tangerine">→</span> {nUniq}</>} unit="Unique" sub={sFR ? sFS + " duplicates fused into " + sFR : "No overlapping ideas in this topic"} onClick={() => kfClick("funnel")} hint="Show every concept" changed={ch.f} />
              <Kpi icon="gauge" label="Avg Top-3 Confidence" value={avg == null ? "—" : nAvg + "%"} sub={avg == null ? "No overall top-3 idea in this topic" : peak + "% peak · Multi-Brain Council"} onClick={() => kfClick("conf")} active={view === "top3" && !kf} hint="Show the top 3 winners" changed={ch.c} />
              <Kpi icon="coin" label="Projected ROI / Savings" value={<>{cloud > 0 ? cloud + "%" : hrs + ""}</>} unit={cloud > 0 ? "Cloud + " + hrs + " hrs/mo" : "hrs/mo"} sub={topSet.length ? "Across " + (view === "top3" || mode === "overall" ? "active Top 3" : "the top ideas in view") : "No top-3 idea in this topic"} onClick={() => kfClick("roi")} hint="Show the top 3 winners" changed={ch.r} />
              <Kpi icon="flag" label="Action Required" value={vague.length ? vague.length : "0"} unit={vague.length ? (vague.length > 1 ? "Vague Ideas" : "Vague Idea") : "All clear"} sub={vague.length ? vague.map((c) => c.id).join(", ") + " in Rescue Clinic" : vagueAll.length ? "Vague ideas sit in other topics" : "Rescue complete, nothing waiting"} onClick={() => kfClick("action")} active={kf === "action"} hint="Show ideas that need rescue" changed={ch.a} />
            </section>

            {/* Table */}
            <section id="tbl" className="mt-5 scroll-mt-4" aria-label="Lineage, topic and ranking">
              <div className="flex flex-wrap items-center gap-3 mb-3"><h2 className="text-[17px] font-semibold tracking-tight">Lineage, Topic &amp; Ranking</h2><span className="text-[12.5px] text-slate2">{rows.length} of {uniq} concepts{group !== "all" ? " · " + group : ""}</span>
                {(kf || view === "top3") && <button onClick={() => { setKf(null); setView("all"); }} className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-ink text-white text-[11.5px] font-semibold">{kf === "action" ? "Needs rescue" : "Top 3 winners"}<Icon n="x" s={12} c="#fff" /></button>}</div>
              <div className="rounded-[24px] glass overflow-hidden" role="table" aria-label="Ranked concepts">
                <div role="row" className={cx("hidden px-5 py-3 border-b border-ink/8 text-[11px] font-semibold uppercase tracking-[.08em] text-silver bg-white/40", GRID)}><span role="columnheader">Rank</span><span role="columnheader">Concept</span><span role="columnheader">Topic → Sub-topic</span><span role="columnheader">Lineage</span><span role="columnheader">Score</span><span role="columnheader" className="text-right">Action</span></div>
                {rows.length === 0 && <div className="px-6 py-12 text-center text-slate2 text-[14px]">Nothing matches this view. Clear a filter to see every concept.</div>}
                {rows.map((c) => (
                  <div key={c.id} className={cx("border-b border-ink/8 last:border-0 transition", c.id === fresh || c.key === fresh ? "bg-tangerine/[.08]" : "hover:bg-white/50")}>
                    <div role="row" className={cx("px-4 sm:px-5 py-4 grid gap-y-3", GRID)}>
                      <div role="cell" className="flex items-center gap-3 lg:block"><span className="dot-font text-[28px] leading-none text-tangerine">#{c.rank}</span><Pill tone={topIds.has(c.id) ? "ink" : tagTone(c.tag)} className="lg:hidden">{rowTag(c)}</Pill></div>
                      <div role="cell" className="min-w-0"><div className="flex items-center gap-2 flex-wrap"><span className="text-[14.5px] font-semibold leading-snug">{c.title}</span></div>
                        <div className="mt-1.5 flex items-center gap-2 text-[12px] text-slate2 flex-wrap"><span className="flex -space-x-2">{c.owners.map(([i], k) => <Avatar key={k} ini={i} size={22} />)}</span><span className="font-mono text-[11px] text-silver">{c.id}</span><span className="truncate">{c.owners.length > 1 ? c.owners.length + " owners" : c.owners[0][1]}</span><Pill tone={topIds.has(c.id) ? "ink" : tagTone(c.tag)} className="hidden lg:inline-flex !h-[20px] !text-[10.5px]">{rowTag(c)}</Pill><span className="inline-flex items-center gap-1 h-[20px] rounded-full border border-ink/10 bg-white/60 px-2 text-[10.5px] font-medium text-slate2" title="Where this idea came from"><Icon n={SRC_TONE[c.src || "RABA 7 Chat"]} s={11} />{c.src || "RABA 7 Chat"}</span></div></div>
                      <div role="cell" className="text-[13px] leading-snug"><span className="lg:hidden text-[10.5px] uppercase tracking-[.08em] font-semibold text-silver block">Topic</span><span className="font-medium">{c.topic}</span><span className="text-silver"> → </span><span className="text-slate2">{c.sub}</span></div>
                      <div role="cell"><span className="lg:hidden text-[10.5px] uppercase tracking-[.08em] font-semibold text-silver block mb-1">Lineage</span>{lineageCell(c)}</div>
                      <div role="cell"><span className="lg:hidden text-[10.5px] uppercase tracking-[.08em] font-semibold text-silver block mb-1">Score</span><div className="flex items-center gap-3"><span className={cx("dot-font text-[30px] leading-none", c.id === fresh || c.key === fresh ? "text-tangerine" : "")}>{c.score}</span><div className="flex-1 min-w-[56px] max-w-[110px]"><div className="h-1.5 rounded-full bg-ink/[.08] overflow-hidden"><div className="h-full rounded-full bg-tangerine transition-all duration-700" style={{ width: c.score + "%" }} /></div><button onClick={(e) => setWhy({ c, el: e.currentTarget })} className="mt-1.5 text-[12px] font-semibold text-tangerine-hover underline underline-offset-2 decoration-tangerine/40 hover:decoration-tangerine">Why?</button></div></div></div>
                      <div role="cell" className="flex lg:flex-col lg:items-end gap-2 flex-wrap">
                        {c.rescue && !c.rescued && <button onClick={() => setResc(resc === c.id ? false : c.id)} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover">Rescue Now</button>}
                        <button onClick={() => say("Ready for Page 2: Vault, Risk & Pod")} className="h-9 px-4 rounded-full border border-ink/15 bg-white/70 text-[12.5px] font-semibold hover:bg-white inline-flex items-center gap-1.5 whitespace-nowrap">Open Next Step<Icon n="chev" s={14} /></button>
                      </div>
                    </div>
                    {lin === c.id && c.merged && <Lineage c={c} admin={admin} onAdvance={() => { setConcepts((cs) => cs.map((x) => (x.id === c.id ? { ...x, status: x.next } : x))); say("Marked Ready for Pod"); }} />}
                    {resc === c.id && c.rescue && !c.rescued && <Rescue c={c} onDone={(a) => doRescue(c, a)} />}
                  </div>
                ))}
              </div>
              <p className="mt-2.5 text-[12px] text-silver leading-snug">Vague ideas are held at the Rescue Clinic and re-ranked by score once rescued. Counts on the slicers are raw submissions. Sample data.</p>
            </section>
          </div>
          <div className="sticky bottom-0 left-0 right-0 z-30 px-3 sm:px-6 pb-3 pt-6 pointer-events-none bg-gradient-to-t from-[#FBF8F4] via-[#FBF8F4]/80 to-transparent">
            <div className="mx-auto max-w-[1440px] rounded-[18px] glass-strong px-4 py-2.5 flex items-start gap-2.5 text-[11.5px] sm:text-[12px] text-slate2 leading-snug pointer-events-auto"><span className="mt-0.5 text-tangerine shrink-0"><Icon n="info" s={15} /></span><p><b className="text-ink">AI Transparency Notice:</b> Rankings, duplicate merges, confidence scores, and ROI estimates are generated by RABA 7 (Multi-Model AI) and may contain hallucinations or inaccuracies. Human leader verification is required before approving engineering sprints.</p></div>
          </div>
        </main>
      </div>
      {pm && <ProjectModal proj={pm.view ? projects.find((x) => x.id === pm.view) : null} onCreate={(n) => makeProject(n)} onClose={() => setPm(null)} />}
      {why && <WhyPop c={why.c} anchor={why.el} onClose={() => setWhy(null)} />}
      <Toast t={toast} />
    </div>
  );
}
function Seg({ label, value, onChange, opts }) {
  return <div className="flex items-center gap-2.5 flex-wrap"><span className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver">{label}</span><div className="inline-flex rounded-full bg-ink/[.06] p-1" role="group" aria-label={label}>{opts.map(([k, l]) => <button key={k} onClick={() => onChange(k)} aria-pressed={value === k} className={cx("h-8 px-3.5 rounded-full text-[12.5px] font-semibold transition whitespace-nowrap", value === k ? "bg-white shadow text-ink" : "text-slate2 hover:text-ink")}>{l}</button>)}</div></div>;
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
