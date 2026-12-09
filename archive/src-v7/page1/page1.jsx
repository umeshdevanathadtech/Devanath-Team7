const { useState, useEffect, useRef, useMemo, useCallback } = React;
const cx = (...a) => a.filter(Boolean).join(" ");

/* ================= Icons ================= */
const IC = {
  side: "M4 5h16v14H4zM9 5v14", chat: "M5 5h14a1 1 0 011 1v9a1 1 0 01-1 1H10l-5 4v-4a1 1 0 01-1-1V6a1 1 0 011-1z",
  meet: "M3 7h11v10H3zM14 10l6-3v10l-6-3", dash: "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z", hist: "M4 12a8 8 0 108-8 8 8 0 00-6 2.7M4 4v4h4M12 8v4l3 2",
  down: "M6 9l6 6 6-6", chev: "M9 6l6 6-6 6", x: "M6 6l12 12M18 6L6 18", dl: "M12 4v11M7 11l5 5 5-5M5 20h14", send: "M12 19V5M6 11l6-6 6 6",
  up: "M12 16V5M7 9l5-5 5 5M5 20h14", check: "M5 12.5l4.5 4.5L19 7.5", info: "M12 8v.01M11 11h1v5h1M12 3a9 9 0 100 18 9 9 0 000-18z", arrow: "M5 12h14M13 6l6 6-6 6",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", funnel: "M4 5h16l-6 7v6l-4 2v-8z", gauge: "M4 17a8 8 0 1116 0M12 17l4-5", coin: "M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v8M9.5 10h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3H14",
  link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1", mail: "M3 6h18v12H3zM3 7l9 7 9-7", copy: "M9 9h11v11H9zM5 15V4h11", undo: "M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3", flag: "M6 4v17M6 5h11l-2 4 2 4H6", plus: "M12 5v14M5 12h14", shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", doc: "M7 3h7l4 4v14H7zM14 3v4h4",
};
const Icon = ({ n, s = 18, c = "currentColor", w = 1.8 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={IC[n]} /></svg>;

/* ================= Data ================= */
const GROUPS = ["Environments", "Data & Security", "Finance & Ops", "Workplace"];
const GBOX = [
  { key: "Environments", name: "Environments & Releases" },
  { key: "Data & Security", name: "Data & Security" },
  { key: "Finance & Ops", name: "Finance & Operations" },
  { key: "Workplace", name: "Workplace & Ambiguous Items", sub: "Needs Human Intervention" },
];
const PERSONAS = [
  { id: "admin", name: "Vikramaditya Nair", role: "Admin", title: "VP Engineering", city: "Bengaluru", ini: "VN" },
  { id: "user", name: "Ananya Sharma", role: "User", title: "QA Lead", city: "Hyderabad", ini: "AS" },
];
const IDEAS0 = [
  { id: "IDEA-001", who: "Rohan Kulkarni", city: "Pune", ini: "RK", title: "Slack bot to book a staging server in 2-hour blocks", topic: "Environments", src: "Link", score: 72, cluster: true, desc: "A Slack bot that books a staging server in 2-hour blocks so QA stops colliding with Dev.", keep: "Slack 2-hr booking" },
  { id: "IDEA-002", who: "Meera Krishnan", city: "Chennai", ini: "MK", title: "Teams calendar lock for test environments", topic: "Environments", src: "Email", score: 68, cluster: true, desc: "Lock a test environment on a Teams calendar before deploying, so everyone can see who has it.", keep: "Teams calendar lock" },
  { id: "IDEA-003", who: "Karthik Reddy", city: "Hyderabad", ini: "KR", title: "CI/CD test guard with nightly container teardown", topic: "Environments", src: "File", score: 79, cluster: true, desc: "A CI/CD guard that blocks deploys onto a locked server and tears idle containers down every night.", keep: "CI/CD test guard & nightly container teardown" },
  { id: "IDEA-007", who: "Divya Sundaram", city: "Chennai", ini: "DS", title: "Hide Customer Personal Data in Test Copies", topic: "Data & Security", src: "Chat", score: 84, status: "Ready for Review", problem: "Production customer data (emails, phones, PAN, Aadhaar) is copied into QA test environments unmasked.", solution: "Automatically find the private columns in every test copy and replace their values with realistic fake data before QA gets access." },
  { id: "IDEA-004", who: "Siddharth Verma", city: "Bengaluru", ini: "SV", title: "Catch Risky Database Changes Before Deploy", topic: "Data & Security", src: "File", score: 76, status: "Ready for Review", problem: "Risky SQL migrations reach production because reviewers miss table locks and destructive changes.", solution: "A pull-request check that flags dangerous migrations and drafts the rollback script automatically." },
  { id: "IDEA-005", who: "Priya Deshmukh", city: "Mumbai", ini: "PD", title: "Sync Leave Records with Client Billing", topic: "Finance & Ops", src: "Email", score: 71, status: "Quick Win", problem: "Approved leave and client billing calendars drift apart, so Finance corrects invoices by hand every month.", solution: "Sync approved leave records into client billing calendars with one data feed and no new platform." },
  { id: "IDEA-006", who: "Arjun Menon", city: "Kochi", ini: "AM", title: "Free Coffee Machine on 3rd Floor", topic: "Workplace", src: "Link", score: 9, noscore: true, attention: "admin", tailOrder: 0, status: "Needs Attention", problem: "Staff on the 3rd floor have no coffee machine.", solution: "Install a free coffee machine on the 3rd floor.", note: "Workplace facilities request outside engineering scope. AI cannot score technical ROI. Routed to Admin/HR Lead for manual budget decision." },
  { id: "IDEA-008", who: "Nikhil Joshi", city: "Hyderabad", ini: "NJ", title: "AI Unit Tests for Old Code", topic: "Workplace", src: "Chat", score: 34, attention: "clarify", tailOrder: 1, status: "Needs Attention", problem: "\"App Idea\" with no user, no target and no success measure.", solution: "Not stated.", note: "Input too vague (\"App Idea\") for autonomous scoring. Human clarification required." },
];
const FID = "IDEA-FUSION-01", FTITLE = "Unified Test Server Booking & Auto-Lock", FSCORE = 86, SHARED = ["Staging server", "Booking slots", "Environment lock", "Idle teardown"];
const FPROBLEM = "QA and Dev squads overwrite each other's test branches while idle staging servers burn cloud budget overnight.";
const FSOLUTION = "Unified Slack/Teams 2-hour booking bot integrated with CI/CD deployment locks and automated nightly container teardown.";
const RQ8 = [["Who will use the generated tests?", ["QA engineers", "Developers", "Both teams"]], ["Which legacy code comes first?", ["Billing service", "Release gate", "Reporting jobs"]], ["What counts as success?", ["Coverage 12% to 60%", "Fewer regression defects", "Faster code reviews"]]];
const RQG = [["Who will use this?", ["Engineers", "Business teams", "Customers"]], ["Which team or system comes first?", ["QA and staging", "Finance and billing", "Data and databases"]], ["What counts as success?", ["Hours saved each month", "Fewer incidents", "Lower cost"]]];
const DECISIONS = ["Approve budget", "Decline request", "Route to Facilities"];
const DEFAULT_PROJECT = { id: "p1", name: "InnovateX 2026", slug: "innovatex", mail: "ideas", link: "raba7.adtechcorp.io/innovatex", email: "ideas@adtechcorp.io" };
const slugOf = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "") || "project";
const INCOMING = [
  { via: "Email", who: "Sanjay Iyer", city: "Coimbatore", ini: "SI", subject: "Slack alert for staging server downtime", text: "Slack alert for staging server downtime", score: 61, keep: "Slack alert when a staging server goes down", desc: "Post a Slack alert the moment a staging server goes down, so QA does not lose a test run." },
  { via: "Email", who: "Lakshmi Pillai", city: "Chennai", ini: "LP", subject: "Weekly patch report", text: "Weekly security patch status report for every server, sent to the platform team to reduce audit risk" },
  { via: "Email", who: "Imran Sheikh", city: "Pune", ini: "IS", subject: "Release notes", text: "Auto-generate release notes from merged pull requests to save hours for the release team every sprint" },
];
const SRC_ICON = { File: "doc", Email: "mail", Link: "link", Chat: "chat" };
const srcOf = (via) => (/^Email/.test(via) ? "Email" : /^Link/.test(via) ? "Link" : /^File/.test(via) ? "File" : "Chat");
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



/* ================= Sidebar (one toggle lives in the header) ================= */
function Sidebar({ open, setOpen, addIdea, simulate, arrive, last, proj, newProject }) {
  const [v, setV] = useState(""); const [drag, setDrag] = useState(false); const fr = useRef(null);
  const send = () => { const t = v.trim(); if (!t) return; addIdea(t, "Chat"); setV(""); };
  const onFile = (f) => { if (!f) return; const rd = new FileReader(); rd.onload = () => { const raw = String(rd.result || ""); const lines = raw.split("\n").map((x) => x.trim()).filter((x) => x.length > 12 && !/^PK|^%PDF/.test(x)).slice(0, 3); (lines.length ? lines : ["Ideas from " + f.name]).forEach((l) => addIdea(l, "File")); }; rd.onerror = () => addIdea("Ideas from " + f.name, "File"); rd.readAsText(f.slice(0, 20000)); };
  const go = (id) => { setOpen(true); setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "nearest", behavior: "smooth" }), 80); };
  const rail = [["plus", "New Project", () => newProject()], ["chat", "Chat with RABA 7", () => go("sb-chat")], ["up", "Upload a file", () => go("sb-file")], ["mail", "Simulate New Email Idea", () => go("sb-mail")]];
  const lab = "text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5";
  return (<>
    <nav className="hidden md:flex w-[56px] shrink-0 flex-col items-center py-3 gap-1.5 glass border-r border-white/60 z-30" aria-label="Sidebar rail">
      {rail.map(([ic, label, fn]) => <Tip key={ic} label={label}><button onClick={fn} aria-label={label} className={cx("h-10 w-10 rounded-xl grid place-items-center transition", ic === "plus" ? "bg-tangerine text-white hover:bg-tangerine-hover" : "text-slate2 hover:bg-ink/[.07]")}><Icon n={ic} s={19} c={ic === "plus" ? "#fff" : "currentColor"} /></button></Tip>)}
    </nav>
    {open && <div className="fixed inset-0 z-40 bg-ink/25 md:hidden" onClick={() => setOpen(false)} />}
    {open && <aside className="fixed md:static inset-y-0 left-0 z-50 md:z-20 w-[290px] md:w-[272px] shrink-0 glass-strong border-r border-white/70 flex flex-col pop" aria-label="Sidebar">
      <div className="md:hidden h-14 shrink-0 px-4 flex items-center text-[13px] font-semibold border-b border-ink/8">RABA 7 menu</div>
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        <button onClick={newProject} className="w-full h-11 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover inline-flex items-center justify-center gap-2"><Icon n="plus" s={16} c="#fff" />New Project</button>
        <div id="sb-chat"><div className={lab}>Chat with RABA 7</div>
          <div className="rounded-[20px] tile p-2.5"><textarea value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} rows={3} placeholder="Describe a new idea in one or two sentences..." aria-label="Raw idea" className="w-full resize-none bg-transparent outline-none text-[13.5px] leading-snug p-1.5" /><div className="flex items-center justify-between"><span className="text-[11px] text-silver pl-1.5">Enter to add</span><button onClick={send} disabled={!v.trim()} aria-label="Add idea" className="h-9 w-9 rounded-full bg-tangerine text-white grid place-items-center disabled:opacity-30"><Icon n="send" s={17} c="#fff" /></button></div></div></div>
        <div id="sb-file"><div className={lab}>Upload a file</div>
          <input ref={fr} type="file" className="hidden" onChange={(e) => { onFile(e.target.files[0]); e.target.value = ""; }} />
          <button onClick={() => fr.current.click()} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); onFile(e.dataTransfer.files[0]); }} className={cx("w-full rounded-[20px] border-2 border-dashed px-3 py-4 text-center transition", drag ? "border-tangerine bg-tangerine/[.06]" : "border-ink/15 hover:border-ink/30")}><span className="mx-auto mb-1 block w-fit text-slate2"><Icon n="up" s={19} /></span><span className="block text-[13px] font-semibold">Drop a file</span><span className="block text-[11.5px] text-slate2">Text, Markdown or CSV, one idea per line</span></button></div>
        <div id="sb-mail" className="rounded-[20px] bg-ink text-white p-3.5">
          <div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine">Incoming email</div>
          <p className="text-[12px] text-white/70 leading-snug mt-1">Ideas sent to <span className="font-mono text-white/90 break-all">{proj.email}</span> arrive here and are checked for duplicates.</p>
          <button onClick={simulate} disabled={!!arrive} className="mt-2.5 w-full h-10 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-60 inline-flex items-center justify-center gap-2"><Icon n="mail" s={15} c="#fff" />{arrive ? "Receiving..." : "Simulate New Email Idea"}</button>
          {arrive && <div className="mt-2.5 rounded-[14px] bg-white/10 p-3 text-[12px] leading-snug pop" aria-live="polite"><div className="flex items-center gap-1.5 text-white/60"><Icon n="mail" s={13} c="#F26522" />New email from <b className="text-white">{arrive.who}</b></div><div className="mt-1 font-semibold">{arrive.subject}</div><div className="mt-1.5 flex items-center gap-2 text-white/80">{arrive.step === 0 ? <><span className="h-3 w-3 rounded-full border-2 border-tangerine border-t-transparent animate-spin" />Checking for duplicates...</> : <><Icon n="check" s={13} c="#F26522" />Check done. Updating the dashboard.</>}</div></div>}
        </div>
        {last && <div className="rounded-[18px] tile px-3.5 py-3 pop"><div className="text-[11px] text-tangerine-hover font-semibold uppercase tracking-[.08em]">Last result</div><div className="text-[12.5px] mt-0.5 leading-snug">{last}</div></div>}
      </div>
    </aside>}
  </>);
}

/* ================= Sticky ribbon ================= */
function Stat({ n, label, sub, tone, flash, onClick, title }) {
  const c = tone === "green" ? "text-[#047857]" : tone === "amber" ? "text-[#B45309]" : "text-ink";
  const Tag = onClick ? "button" : "div";
  return <Tag onClick={onClick} title={title} className={cx("flex items-center gap-2 rounded-full pl-2.5 pr-3.5 h-10 shrink-0 text-left", onClick && "hover:bg-ink/[.05]", tone === "amber" && n > 0 && "bg-[#FEF3C7]/70", flash && "kpi-flash")}><span className={cx("dot-font text-[24px] leading-none min-w-[16px] text-center", c)}>{n}</span><span className="leading-tight"><span className="block text-[12px] font-semibold text-ink">{label}</span>{sub && <span className={cx("block text-[10.5px]", tone === "amber" ? "text-[#B45309]" : tone === "green" ? "text-[#047857]" : "text-silver")}>{sub}</span>}</span></Tag>;
}
function Ribbon({ stats, topic, setTopic, goAttn, wide }) {
  return (
    <div className="sticky top-0 z-30 glass-strong border-b border-white/70" role="region" aria-label="Live figures and topic filters">
      <div className={"mx-auto max-w-[1440px] px-3 sm:px-6 py-2 flex flex-col gap-1.5 " + (wide ? "2xl:flex-row 2xl:items-center 2xl:gap-4" : "xl:flex-row xl:items-center xl:gap-4")}>
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar shrink-0 max-w-full">
          <Stat n={stats.n1} label="Received" sub={null} flash={stats.f[0]} />
          <span className="w-px h-6 bg-ink/10 shrink-0" />
          <Stat n={stats.n2} label="Merged" sub={stats.mergedSub} tone={stats.mergedTone} flash={stats.f[1]} />
          <span className="w-px h-6 bg-ink/10 shrink-0" />
          <Stat n={stats.n3} label="Unique Active" flash={stats.f[2]} />
          <span className="w-px h-6 bg-ink/10 shrink-0" />
          <Stat n={stats.n4} label="Needs Human Attention" sub={stats.attnIds} tone={stats.n4 ? "amber" : "green"} flash={stats.f[3]} onClick={goAttn} title="Jump to the ideas that need a person" />
        </div>
        <div className={cx("flex gap-1.5 overflow-x-auto no-scrollbar min-w-0", wide ? "2xl:ml-auto" : "xl:ml-auto")} role="group" aria-label="Topic filters">{[["All", "All Topics"], ["Environments", "Environments"], ["Data & Security", "Data & Security"], ["Finance & Ops", "Finance & Ops"], ["Workplace", "Workplace"]].map(([k, l]) => <button key={k} onClick={() => setTopic(k)} aria-pressed={topic === k} className={cx("shrink-0 h-9 px-3.5 rounded-full text-[12.5px] font-semibold border transition", topic === k ? "bg-ink text-white border-ink" : "bg-white/70 border-white/80 text-slate2 hover:bg-white")}>{l}</button>)}</div>
      </div>
    </div>
  );
}

/* ================= Overlap preview ================= */
function Preview({ cluster }) {
  return (
    <div className="mt-3 rise rounded-[20px] bg-white/70 border border-tangerine/25 p-3.5 sm:p-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">{cluster.map((m) => <div key={m.id} className="rounded-[16px] bg-white border border-ink/10 px-3 py-2.5"><div className="flex items-center gap-2"><Avatar ini={m.ini} size={24} /><span className="text-[12.5px] font-semibold">{m.who}</span></div><div className="font-mono text-[11px] text-tangerine-hover mt-1.5">{m.id} · {m.score}</div><div className="text-[12.5px] text-slate2 leading-snug">{m.title}</div></div>)}</div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]"><span className="font-semibold text-slate2">Shared ground:</span>{[...SHARED, ...(cluster.length > 3 ? ["Downtime alert"] : [])].map((s) => <Pill key={s} tone="tint">{s}</Pill>)}</div>
      <div className="mt-2.5 text-[12.5px] text-slate2">If fused, these become <b className="text-ink">{FTITLE}</b> at <b className="text-ink">Rank #1</b> with a score of <b className="text-ink">{FSCORE}</b>.</div>
    </div>
  );
}

/* ================= Cards ================= */
const PS = ({ k, v }) => <div className="min-w-0"><div className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver">{k}</div><p className="text-[13px] leading-snug text-slate2 mt-0.5">{v}</p></div>;
function Clarify({ c, onDone }) {
  const Q = c.id === "IDEA-008" ? RQ8 : RQG; const [i, setI] = useState(0); const [a, setA] = useState([]); const [busy, setBusy] = useState(false);
  const pick = (o) => { const n = [...a, o]; setA(n); if (n.length === 3) { setBusy(true); setTimeout(() => onDone(n), 900); } else setI(i + 1); };
  return <div className="mt-3 rounded-[18px] bg-white/80 border border-tangerine/25 p-3.5 rise">{busy ? <div className="flex items-center gap-2.5 text-[13.5px] font-medium"><span className="h-4 w-4 rounded-full border-2 border-tangerine border-t-transparent animate-spin" />Re-reading the idea with your answers...</div> : <><div className="flex gap-1.5 mb-2" aria-hidden="true">{[0, 1, 2].map((k) => <span key={k} className={cx("h-1.5 flex-1 rounded-full", k < a.length ? "bg-tangerine" : k === i ? "bg-tangerine/40" : "bg-ink/10")} />)}</div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver">Question {i + 1} of 3</div><div className="text-[14.5px] font-semibold mb-2">{Q[i][0]}</div><div className="flex flex-wrap gap-2">{Q[i][1].map((o) => <button key={o} onClick={() => pick(o)} className="h-9 px-3.5 rounded-full bg-white border border-ink/12 text-[13px] font-medium hover:border-tangerine hover:text-tangerine-hover">{o}</button>)}</div></>}</div>;
}
function Decide({ onDone }) {
  return <div className="mt-3 rounded-[18px] bg-white/80 border border-tangerine/25 p-3.5 rise"><div className="text-[13.5px] font-semibold mb-2">Record the Admin / HR decision</div><div className="flex flex-wrap gap-2">{DECISIONS.map((o) => <button key={o} onClick={() => onDone(o)} className="h-9 px-3.5 rounded-full bg-white border border-ink/12 text-[13px] font-medium hover:border-tangerine hover:text-tangerine-hover">{o}</button>)}</div></div>;
}
function IdeaCard({ c, rank, extra }) {
  const held = c.attention && !c.resolved; const cluster = c.cluster && !extra.isMerged; const scored = !c.noscore && !held;
  const s = c.src && <span className="inline-flex items-center gap-1 h-[22px] rounded-full border border-ink/10 bg-white/60 px-2 text-[11px] font-medium text-slate2"><Icon n={SRC_ICON[c.src]} s={11} />{c.src}</span>;
  const probl = c.problem || c.desc, sol = c.solution || (cluster ? "Part of the booking cluster; RABA 7 can fuse it with the overlapping ideas." : "");
  return (
    <article data-rowid={c.id} data-member={cluster ? "1" : undefined} style={extra.style} className={cx("rounded-[22px] bg-white/80 border p-4 sm:p-5 flex flex-col", held ? "border-[#F59E0B]/50 shadow-[0_6px_24px_rgba(245,158,11,.12)]" : "border-white", extra.cls)}>
      <div className="flex items-start gap-3">
        <span className="dot-font text-[26px] leading-none text-tangerine min-w-[34px]">#{rank}</span>
        <div className="flex-1 min-w-0"><h4 className="text-[15px] font-semibold leading-snug">{c.title} <span className="font-mono text-[11px] text-silver font-medium whitespace-nowrap">({c.id})</span></h4>
          <div className="mt-1.5 flex items-center gap-2 text-[12px] text-slate2 flex-wrap"><Avatar ini={c.ini} size={22} /><span>{c.who}, {c.city}</span>{s}</div></div>
        <div className="text-right shrink-0">{scored ? <><div className="dot-font text-[28px] leading-none">{c.score}</div><div className="text-[10px] uppercase tracking-[.08em] text-silver mt-0.5">Score</div></> : <div className="text-[11px] font-semibold text-[#B45309] leading-tight">Not<br />scored</div>}</div>
      </div>
      {held && <div className="mt-3 flex items-center gap-2 flex-wrap"><Pill tone="amber"><Icon n="flag" s={12} />Needs Attention • {c.attention === "admin" ? "Human Decision" : "Clarify Spec"}</Pill></div>}
      <div className="mt-3 grid sm:grid-cols-2 gap-3"><PS k="Problem" v={probl} />{sol && <PS k="Solution" v={sol} />}</div>
      {held && <div className="mt-3 rounded-[14px] bg-[#FFFBEB] border border-[#F59E0B]/25 px-3.5 py-2.5 text-[12.5px] leading-snug text-[#92400E]"><b>AI note:</b> {c.note}</div>}
      {c.decision && <div className="mt-3 rounded-[14px] bg-[#ECFDF5] border border-[#10B981]/25 px-3.5 py-2.5 text-[12.5px] text-[#047857]"><b>Decision recorded:</b> {c.decision} by {extra.me}.</div>}
      <div className="mt-auto pt-3 flex items-center gap-2 flex-wrap">
        {cluster ? <Pill tone="amber">Overlap · ready to fuse</Pill> : held ? null : <Pill tone={/Quick/.test(c.status || "") ? "orange" : /Ready/.test(c.status || "") ? "ink" : "line"}>{c.status || "New"}</Pill>}
        {c.badge && !held && <Pill tone="tint">{c.badge}</Pill>}
        <span className="flex-1" />
        {held && c.attention === "admin" && <button onClick={() => extra.open(c.id)} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover">Mark Admin Decision</button>}
        {held && c.attention === "clarify" && <button onClick={() => extra.open(c.id)} className="h-9 px-4 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover">Rescue / Clarify</button>}
      </div>
      {extra.panel === c.id && held && (c.attention === "admin" ? <Decide onDone={(d) => extra.decide(c.id, d)} /> : <Clarify c={c} onDone={(a) => extra.clarify(c.id, a)} />)}
    </article>
  );
}
function MergedCard({ f, acc, setAcc, onUndo, cls, busy }) {
  const best = Math.max(...f.members.map((m) => m.score));
  return (
    <article data-rowid={f.id} className={cx("lg:col-span-2 rounded-[24px] p-5 sm:p-6 border border-tangerine/40 bg-gradient-to-br from-tangerine/[.10] via-white/85 to-white/80 shadow-[0_10px_36px_rgba(242,101,34,.14)]", cls)}>
      <div className="flex items-start gap-3 sm:gap-4">
        <span className="dot-font text-[34px] leading-none text-tangerine min-w-[44px]">#{f.rank}</span>
        <div className="flex-1 min-w-0"><div className="flex items-center gap-2 flex-wrap"><Pill tone="orange">{f.members.length} ideas merged</Pill><Pill tone="ink">Ready for Review</Pill></div>
          <h4 className="text-[18px] sm:text-[20px] font-semibold leading-snug mt-1.5">{f.title} <span className="font-mono text-[12px] text-silver font-medium whitespace-nowrap">({f.id})</span></h4></div>
        <div className="text-right shrink-0"><div className="dot-font text-[38px] leading-none text-tangerine">{f.score}</div><div className="text-[10px] uppercase tracking-[.08em] text-silver mt-0.5">Fused score</div></div>
      </div>
      <div className="mt-3.5 flex items-center gap-2 flex-wrap" aria-label="Co-authors"><span className="text-[10.5px] font-semibold uppercase tracking-[.08em] text-silver mr-1">Co-authors</span>{f.members.map((m) => <span key={m.id} className="inline-flex items-center gap-1.5 h-8 rounded-full bg-white border border-ink/10 pl-1 pr-3 text-[12.5px] font-semibold"><Avatar ini={m.ini} size={24} />{m.who}</span>)}</div>
      <div className="mt-4 grid md:grid-cols-2 gap-4"><PS k="Combined problem" v={FPROBLEM} /><div><PS k="Combined AI solution" v={FSOLUTION} /><div className="mt-2 inline-flex items-center gap-2 h-8 rounded-full bg-ink text-white px-3.5 text-[12.5px] font-semibold"><Icon n="coin" s={14} c="#F26522" />Saves 5 hrs/wk + 25% cloud spend</div></div></div>
      <div className="mt-4 flex items-center gap-2.5 flex-wrap">
        <button onClick={() => setAcc(!acc)} aria-expanded={acc} className="h-10 px-4 rounded-full bg-white border border-ink/15 text-[13px] font-semibold inline-flex items-center gap-2 hover:border-tangerine">View {f.members.length} Merged Ideas<span className={cx("transition", acc && "rotate-180")}><Icon n="down" s={14} /></span></button>
        <span className="flex-1" />
        <button onClick={onUndo} disabled={busy} className="h-9 px-3.5 rounded-full text-[12.5px] font-semibold text-slate2 hover:text-ink hover:bg-ink/[.06] inline-flex items-center gap-1.5 disabled:opacity-50"><Icon n="undo" s={14} />Undo Merge</button>
      </div>
      {acc && <div className="mt-3 rise"><div className="grid md:grid-cols-3 gap-2.5">{f.members.map((m) => <div key={m.id} className="rounded-[18px] bg-white border border-ink/10 px-4 py-3"><div className="flex items-center gap-2"><Avatar ini={m.ini} size={26} /><div className="min-w-0 flex-1"><div className="text-[13px] font-semibold leading-tight">{m.who}</div><div className="font-mono text-[11px] text-tangerine-hover">{m.id}</div></div><span className="dot-font text-[24px] leading-none">{m.score}</span></div><p className="text-[12.5px] text-slate2 leading-snug mt-2">{m.desc || m.title}</p></div>)}</div>
        <div className="mt-2.5 text-[12.5px] text-slate2 flex items-center gap-2 flex-wrap">Score lift: <b className="text-ink">{f.members.map((m) => m.score).join(" · ")}</b><span className="text-tangerine"><Icon n="arrow" s={15} /></span><b className="text-tangerine-hover">{f.score}</b> fused, <b className="text-ink">+{f.score - best}</b> over the best single idea.</div></div>}
    </article>
  );
}

/* ================= App ================= */
function App() {
  const [role, setRole] = useState("admin"); const [roleOpen, setRoleOpen] = useState(false); const [open, setOpen] = useState(false);
  const [projects, setProjects] = useState([DEFAULT_PROJECT]); const [pid, setPid] = useState("p1"); const [pdd, setPdd] = useState(false); const [pm, setPm] = useState(null);
  const [bank, setBank] = useState({ p1: { ideas: IDEAS0, merged: false } });
  const [topic, setTopic] = useState("All"); const [acc, setAcc] = useState(false); const [preview, setPreview] = useState(false); const [panel, setPanel] = useState(null);
  const [fx, setFx] = useState(null); const [dys, setDys] = useState({}); const [toast, setToast] = useState(null); const [last, setLast] = useState(null); const [arrive, setArrive] = useState(null);
  const idc = useRef(9); const simN = useRef(0);
  const me = PERSONAS.find((p) => p.id === role); const proj = projects.find((p) => p.id === pid);
  const P = bank[pid] || { ideas: [], merged: false }; const ideas = P.ideas;
  const setP = (f) => setBank((b) => ({ ...b, [pid]: f(b[pid] || { ideas: [], merged: false }) }));
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(null), 2600); };
  const patch = (id, o) => setP((p) => ({ ...p, ideas: p.ideas.map((i) => (i.id === id ? { ...i, ...o } : i)) }));

  const cluster = ideas.filter((i) => i.cluster); const canMerge = cluster.length >= 2; const isMerged = P.merged && canMerge;
  const fusion = isMerged ? { id: FID, title: FTITLE, topic: "Environments", score: FSCORE, fusion: true, members: cluster } : null;
  const ranked = useMemo(() => {
    const pool = isMerged ? [fusion, ...ideas.filter((i) => !i.cluster)] : ideas; const isTail = (i) => !i.fusion && (i.noscore || (i.attention && !i.resolved));
    const a = pool.filter((i) => !isTail(i)).sort((x, y) => y.score - x.score || String(x.id).localeCompare(String(y.id))); const b = pool.filter(isTail).sort((x, y) => (x.tailOrder ?? 99) - (y.tailOrder ?? 99) || String(x.id).localeCompare(String(y.id)));
    return [...a, ...b].map((c, i) => ({ ...c, rank: i + 1 }));
  }, [ideas, isMerged]);
  const inScope = (c) => topic === "All" || c.topic === topic;
  const rows = ranked.filter(inScope), rawScope = ideas.filter(inScope), clScope = cluster.filter(inScope);
  const attnList = ideas.filter((i) => i.attention && !i.resolved && inScope(i));
  const fRank = (ranked.find((c) => c.fusion) || {}).rank;
  const total = rawScope.length, dm = isMerged ? clScope.length : 0, ready = !isMerged && canMerge ? clScope.length : 0, unique = rows.length;
  const n1 = useCount(total), n2 = useCount(dm), n3 = useCount(unique), n4 = useCount(attnList.length);
  const f = [useChanged(total), useChanged(dm), useChanged(unique), useChanged(attnList.length)];
  const stats = { n1, n2, n3, n4, f, mergedSub: isMerged && clScope.length ? "into #" + fRank : ready ? ready + " overlaps ready" : null, mergedTone: isMerged && clScope.length ? "green" : ready ? "amber" : null, attnIds: attnList.length ? attnList.map((i) => i.id).join(" · ") : "All clear" };

  const measure = () => { const g = document.querySelector('[data-group="Environments"]'); const els = g ? [...g.querySelectorAll("[data-rowid]")] : []; if (!els.length) return {}; const y0 = els[0].getBoundingClientRect().top; const m = {}; els.forEach((el) => { if (el.dataset.member) m[el.dataset.rowid] = Math.round(y0 - el.getBoundingClientRect().top); }); return m; };
  const doMerge = () => { if (fx || !canMerge) return; setDys(measure()); setFx("out"); setTimeout(() => { setP((p) => ({ ...p, merged: true })); setFx("in"); setAcc(true); setPreview(false); say("Fused " + clScope.length + " ideas into Rank #1. Score " + FSCORE + "."); setTimeout(() => setFx(null), 1600); }, 760); };
  const undo = () => { if (fx) return; setFx("split"); setTimeout(() => { setP((p) => ({ ...p, merged: false })); setFx("apart"); say("Merge undone: " + cluster.length + " separate ideas again."); setTimeout(() => setFx(null), 1100); }, 520); };

  const addIdea = (text, via, person) => {
    const who = person || { ini: me.ini, who: me.name, city: me.city }; const clean = redact(text); const est = quickEstimate(clean);
    const near = ideas.map((c) => ({ c, j: jac(clean, c.title) })).sort((a, b) => b.j.pct - a.j.pct)[0];
    const joins = (near && near.j.pct >= 0.25 && near.j.shared.length >= 2 && near.c.cluster) || (/(staging|test (server|environment))/i.test(clean) && /(lock|book|slack|alert|downtime|teardown)/i.test(clean));
    const id = "IDEA-" + String(idc.current++).padStart(3, "0"); const title = clean.replace(/\s+/g, " ").trim().replace(/^./, (m) => m.toUpperCase()); const t = title.length > 78 ? title.slice(0, 76) + "..." : title;
    const vague = !joins && est.vague; const score = person && person.score ? person.score : joins ? Math.min(est.score, 70) : est.score;
    const idea = { id, who: who.who, city: who.city, ini: who.ini, title: t, topic: joins ? "Environments" : est.group, src: srcOf(via), score, cluster: !!joins, keep: person && person.keep, desc: person && person.desc ? person.desc : clean, problem: joins ? undefined : clean, solution: joins ? undefined : "Quick keyword estimate only; a fuller AI review is pending.", status: "Submitted", ...(vague ? { attention: "clarify", tailOrder: 50 + idc.current, note: "Input too vague for autonomous scoring. Human clarification required." } : {}), badge: !joins && !vague && near && near.j.pct >= 0.3 ? "Possible match " + near.c.id : undefined };
    setP((p) => ({ ...p, ideas: [...p.ideas, idea] }));
    const msg = joins ? (isMerged ? "Duplicate match with Rank #1: joined the fused concept." : "Duplicate match with the booking cluster: " + (cluster.length + 1) + " overlaps ready.") : vague ? "Added, but too vague to rank. It needs a human." : "Added as a new idea (quick estimate " + score + ").";
    setLast(id + ": " + msg + (clean !== text ? " Sensitive values were hidden." : "")); say(msg);
  };
  const simulate = async () => { if (arrive) return; const s = INCOMING[simN.current++ % INCOMING.length]; setArrive({ ...s, step: 0 }); await new Promise((r) => setTimeout(r, 1300)); setArrive((a) => a && { ...a, step: 1 }); await new Promise((r) => setTimeout(r, 1100)); addIdea(s.text, "Email", { ini: s.ini, who: s.who, city: s.city, score: s.score, keep: s.keep, desc: s.desc }); setArrive(null); setOpen(false); };
  const clarify = (id, a) => { const c = ideas.find((i) => i.id === id); const sc = c.id === "IDEA-008" ? 78 : Math.min(78, c.score + 36); patch(id, { resolved: true, attention: null, noscore: false, score: sc, status: "Ready for Review", ...(c.id === "IDEA-008" ? { topic: "Environments", problem: "Legacy billing and release-gate code has about 12% test coverage, so regressions reach QA late.", solution: "AI drafts first-version unit tests for " + a[1].toLowerCase() + "; " + a[0].toLowerCase() + " review each one. Target: " + a[2].toLowerCase() + "." } : { solution: "Clarified: for " + a[0].toLowerCase() + ", starting with " + a[1].toLowerCase() + "; success is " + a[2].toLowerCase() + "." }) }); setPanel(null); say("Clarified. " + id + " is now scored " + sc + " and ranked."); };
  const decide = (id, d) => { patch(id, { resolved: true, decision: d, status: "Admin decision recorded" }); setPanel(null); say("Decision recorded: " + d + "."); };
  const makeProject = (name) => { const id = "p" + Date.now(), slug = slugOf(name); setProjects((p) => [...p, { id, name, slug, mail: slug, link: "raba7.adtechcorp.io/" + slug, email: slug.replace(/-/g, "") + "@ideas.adtechcorp.io" }]); setBank((b) => ({ ...b, [id]: { ideas: [], merged: false } })); setPid(id); setTopic("All"); setPreview(false); setPm({ view: id }); say("Project created. Share the link or email to collect ideas."); };
  const copy = async (v, what) => { try { await navigator.clipboard.writeText(v); } catch (e) { const a = document.createElement("textarea"); a.value = v; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (e2) {} a.remove(); } say("Copied " + what); };
  const goAttn = () => { document.querySelector('[data-group="Workplace"]')?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const names = cluster.map((c) => c.id + " (" + c.who.split(" ")[0] + ")"); const nameList = names.length > 1 ? names.slice(0, -1).join(", ") + ", and " + names[names.length - 1] : names.join("");
  const showSuggest = !isMerged && canMerge && clScope.length >= 2;
  const newProject = () => { setPm({ create: true }); };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="shrink-0 h-14 glass border-b border-white/60 z-40 flex items-center gap-1.5 sm:gap-3 px-2 sm:px-4">
        <button onClick={() => setOpen(!open)} aria-label={open ? "Close sidebar" : "Open sidebar"} aria-expanded={open} className="h-10 px-2.5 sm:px-3 rounded-xl hover:bg-ink/[.07] flex items-center gap-2 text-slate2 shrink-0"><Icon n="side" s={19} /><span className="hidden sm:inline text-[12.5px] font-semibold">{open ? "Close" : "Menu"}</span></button>
        <img src="assets/adtech-logo.svg" alt="ADTECH" className="shrink-0 hidden min-[420px]:block" style={{ height: 22 }} />
        <span className="rounded-full bg-white/70 backdrop-blur-xl border border-white/80 px-3 h-8 inline-flex items-center dot-font text-[15px] sm:text-[17px] leading-none shadow-sm whitespace-nowrap shrink-0">RABA 7</span>
        <div className="relative min-w-0 flex-1 xl:flex-none">
          <button onClick={() => setPdd(!pdd)} aria-haspopup="listbox" aria-expanded={pdd} className="h-10 max-w-full sm:max-w-[240px] rounded-full bg-white/70 border border-white/80 hover:bg-white pl-3.5 pr-2.5 flex items-center gap-2 text-left"><span className="truncate text-[13px] font-semibold min-w-0">{proj.name}</span><span className="shrink-0"><Icon n="down" s={14} c="#8E8E8A" /></span></button>
          {pdd && <><div className="fixed inset-0 z-40" onClick={() => setPdd(false)} /><div className="absolute left-0 top-12 w-[280px] z-50 rounded-[20px] glass-strong p-1.5 shadow-2xl pop" role="listbox">{projects.map((x) => <button key={x.id} role="option" aria-selected={x.id === pid} onClick={() => { setPid(x.id); setPdd(false); setTopic("All"); setPreview(false); }} className={cx("w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl text-left text-[13.5px] hover:bg-ink/[.05]", x.id === pid && "bg-ink/[.05] font-semibold")}><span className="flex-1 min-w-0 truncate">{x.name}</span><span className="text-[11px] text-silver shrink-0">{(bank[x.id] || { ideas: [] }).ideas.length} ideas</span>{x.id === pid && <Icon n="check" s={15} c="#F26522" />}</button>)}</div></>}
        </div>
        <div className="flex-1 hidden xl:flex items-center justify-center gap-2.5 min-w-0"><IntakeChip icon="link" value={proj.link} what="intake link" onCopy={copy} /><IntakeChip icon="mail" value={proj.email} what="intake email" onCopy={copy} /></div>
        <div className="relative shrink-0">
          <button onClick={() => setRoleOpen(!roleOpen)} aria-haspopup="listbox" aria-expanded={roleOpen} className="flex items-center gap-2 h-10 pl-1.5 pr-2.5 rounded-full bg-white/70 border border-white/80 hover:bg-white transition text-left"><Avatar ini={me.ini} size={30} dark /><span className="hidden sm:block leading-tight"><span className="block text-[12.5px] font-semibold">{me.role}: {me.name}</span><span className="block text-[10.5px] text-slate2">{me.title}, {me.city}</span></span><span className="sm:hidden text-[12px] font-semibold">{me.role}</span><Icon n="down" s={14} c="#8E8E8A" /></button>
          {roleOpen && <><div className="fixed inset-0 z-40" onClick={() => setRoleOpen(false)} /><div className="absolute right-0 top-12 w-[290px] rounded-[22px] glass-strong p-1.5 pop z-50 shadow-2xl" role="listbox">{PERSONAS.map((p) => <button key={p.id} role="option" aria-selected={p.id === role} onClick={() => { setRole(p.id); setRoleOpen(false); say("Viewing as " + p.name + " (" + p.role + ")"); }} className={cx("w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-ink/[.05]", p.id === role && "bg-ink/[.05]")}><Avatar ini={p.ini} size={34} dark /><span className="leading-tight flex-1"><span className="block text-[13.5px] font-semibold">{p.role}: {p.name}</span><span className="block text-[11.5px] text-slate2">{p.title} · {p.city}</span></span>{p.id === role && <Icon n="check" s={16} c="#F26522" />}</button>)}</div></>}
        </div>
      </header>
      <div className="flex-1 min-h-0 flex">
        <Sidebar open={open} setOpen={setOpen} addIdea={addIdea} simulate={simulate} arrive={arrive} last={last} proj={proj} newProject={newProject} />
        <main className="flex-1 min-w-0 overflow-y-auto scroll-smooth relative">
          <Ribbon stats={stats} topic={topic} setTopic={setTopic} goAttn={goAttn} wide={open} />
          <div className="xl:hidden px-3 sm:px-6 pt-3 flex gap-2 overflow-x-auto no-scrollbar"><IntakeChip icon="link" value={proj.link} what="intake link" onCopy={copy} /><IntakeChip icon="mail" value={proj.email} what="intake email" onCopy={copy} /></div>
          <div className="mx-auto max-w-[1440px] px-3 sm:px-8 pt-4 pb-6 space-y-4">
            {total === 0 && <div className="rounded-[24px] glass px-6 py-12 text-center text-slate2 text-[14px]">{ideas.length === 0 ? "No ideas in this project yet. Share the intake link or email, or add one from the sidebar." : "Nothing in this topic yet."}</div>}
            {GBOX.map((g) => {
              const list = rows.filter((c) => c.topic === g.key); if (!list.length) return null; const isEnv = g.key === "Environments"; const attnHere = list.filter((c) => c.attention && !c.resolved).length;
              return (
                <section key={g.key} data-group={g.key} className="rounded-[26px] glass p-3.5 sm:p-5 scroll-mt-24" aria-label={g.name}>
                  <div className="flex items-center gap-2.5 flex-wrap px-1 pb-3"><h2 className="text-[16px] sm:text-[17px] font-semibold tracking-tight">{g.name}</h2><Pill tone="slate">{list.length} {list.length === 1 ? "idea" : "ideas"}</Pill>{g.sub && <Pill tone={attnHere ? "amber" : "line"}>{attnHere ? g.sub : "All resolved"}</Pill>}</div>
                  {isEnv && showSuggest && <div className="mb-3 rounded-[22px] p-4 border border-tangerine/30 bg-gradient-to-br from-tangerine/[.14] via-white/70 to-white/60 backdrop-blur-xl shadow-[0_8px_30px_rgba(242,101,34,.10)] rise" aria-label="Smart merge suggestion">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-3.5"><div className="flex items-start gap-3 flex-1 min-w-0"><span className="h-10 w-10 rounded-xl bg-tangerine grid place-items-center shrink-0"><Icon n="spark" s={19} c="#fff" /></span><div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine-hover">Smart Merge suggestion</div><p className="text-[14px] sm:text-[15px] leading-snug mt-0.5"><b className="font-semibold">RABA 7 detected {cluster.length} overlapping ideas in Environments ({cluster.length > 3 ? 82 : 84}% similarity):</b> {nameList}.</p></div></div>
                      <div className="flex flex-wrap gap-2.5 shrink-0"><button onClick={doMerge} disabled={!!fx} className="h-11 px-5 rounded-full bg-tangerine text-white text-[13.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-60 shadow-[0_6px_20px_rgba(242,101,34,.35)]">Fuse {cluster.length} Ideas into #1 Super-Concept</button><button onClick={() => setPreview(!preview)} aria-pressed={preview} className={cx("h-11 px-4 rounded-full border text-[13px] font-semibold", preview ? "bg-ink text-white border-ink" : "border-ink/15 bg-white/70 hover:bg-white")}>Preview Overlap</button></div></div>
                    {preview && <Preview cluster={cluster} />}
                  </div>}
                  <div className="grid lg:grid-cols-2 gap-3">
                    {list.map((c, idx) => {
                      if (c.fusion) return <MergedCard key={c.id} f={c} acc={acc} setAcc={setAcc} onUndo={undo} busy={!!fx} cls={fx === "in" ? "fuse-in" : fx === "split" ? "split-out" : ""} />;
                      const member = !isMerged && c.cluster;
                      const cls = member && fx === "out" ? "fuse-out" : member && fx === "apart" ? "row-in" : "";
                      const style = member && fx === "out" ? { "--dy": (dys[c.id] || 0) + "px", animationDelay: idx * 40 + "ms" } : member && fx === "apart" ? { animationDelay: idx * 90 + "ms" } : undefined;
                      return <IdeaCard key={c.id} c={c} rank={c.rank} extra={{ isMerged, cls, style, panel, open: (id) => setPanel(panel === id ? null : id), decide, clarify, me: me.name }} />;
                    })}
                  </div>
                </section>
              );
            })}
          </div>
          <div className="sticky bottom-0 z-20 px-3 sm:px-6 pb-2 pt-4 pointer-events-none bg-gradient-to-t from-[#FBF8F4] via-[#FBF8F4]/85 to-transparent"><p className="mx-auto max-w-[1440px] text-center text-[11.5px] sm:text-[12px] text-silver leading-snug">AI-generated synthesis by RABA 7 — merges, scores, and solutions may contain hallucinations and require human verification.</p></div>
        </main>
      </div>
      {pm && <ProjectModal proj={pm.view ? projects.find((x) => x.id === pm.view) : null} onCreate={(n) => makeProject(n)} onClose={() => setPm(null)} />}
      <Toast t={toast} />
    </div>
  );
}
function IntakeChip({ icon, value, what, onCopy }) {
  return <div className="flex items-center gap-1.5 h-9 rounded-full bg-white/70 border border-white/80 pl-3 pr-1 shrink-0 max-w-full"><span className="text-slate2"><Icon n={icon} s={14} /></span><span className="font-mono text-[12px] truncate">{value}</span><button onClick={() => onCopy(value, what)} aria-label={"Copy " + what} className="h-7 px-2.5 rounded-full bg-ink text-white text-[11.5px] font-semibold hover:bg-ink/85 inline-flex items-center gap-1"><Icon n="copy" s={12} c="#fff" />Copy</button></div>;
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
