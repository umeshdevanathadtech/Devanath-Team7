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
const GROUPS = ["Environments", "Security & Data", "Finance & Ops", "Workplace"];
const PERSONAS = [
  { id: "admin", name: "Vikramaditya Nair", role: "Admin", title: "VP Engineering", city: "Bengaluru", ini: "VN" },
  { id: "user", name: "Ananya Sharma", role: "User", title: "QA Lead", city: "Hyderabad", ini: "AS" },
];
const IDEAS0 = [
  { id: "IDEA-001", who: "Rohan Kulkarni", city: "Pune", ini: "RK", title: "Slack bot to book a staging server in 2-hour blocks", topic: "Environments", src: "Link", score: 72, cluster: true, keep: "Slack 2-hr booking" },
  { id: "IDEA-002", who: "Meera Krishnan", city: "Chennai", ini: "MK", title: "Teams calendar lock for test environments", topic: "Environments", src: "Email", score: 68, cluster: true, keep: "Teams calendar lock" },
  { id: "IDEA-003", who: "Karthik Reddy", city: "Hyderabad", ini: "KR", title: "CI/CD test guard with nightly container teardown", topic: "Environments", src: "File", score: 79, cluster: true, keep: "CI/CD test guard & nightly container teardown" },
  { id: "IDEA-004", who: "Siddharth Verma", city: "Bengaluru", ini: "SV", title: "Catch Risky Database Changes Before Deploy", topic: "Security & Data", src: "File", score: 76 },
  { id: "IDEA-005", who: "Priya Deshmukh", city: "Mumbai", ini: "PD", title: "Sync Leave Records with Client Bills", topic: "Finance & Ops", src: "Email", score: 71, badge: "Quick win" },
  { id: "IDEA-006", who: "Arjun Menon", city: "Kochi", ini: "AM", title: "Coffee Machine on 3rd Floor", topic: "Workplace", src: "Link", score: 9, badge: "Office Perk" },
  { id: "IDEA-007", who: "Divya Sundaram", city: "Chennai", ini: "DS", title: "Hide Customer Personal Data in Test Copies", topic: "Security & Data", src: "Chat", score: 84 },
  { id: "IDEA-008", who: "Nikhil Joshi", city: "Hyderabad", ini: "NJ", title: "AI Unit Tests for Old Code", topic: "Environments", src: "Chat", score: 34, badge: "Needs Clarification" },
];
const FID = "IDEA-FUSION-01", FTITLE = "Unified Test Server Booking & Auto-Lock", FSCORE = 86, SHARED = ["Staging server", "Booking slots", "Environment lock", "Idle teardown"];
const DEFAULT_PROJECT = { id: "p1", name: "InnovateX 2026", slug: "innovatex", mail: "ideas", link: "raba7.adtechcorp.io/innovatex", email: "ideas@adtechcorp.io" };
const slugOf = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "") || "project";
const INCOMING = [
  { via: "Email", who: "Sanjay Iyer", city: "Coimbatore", ini: "SI", subject: "Slack alert for staging server downtime", text: "Slack alert for staging server downtime", score: 61, keep: "Slack alert when a staging server goes down" },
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
const Pill = ({ tone = "slate", children, className = "" }) => <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 h-[24px] text-[11.5px] font-semibold whitespace-nowrap", { orange: "bg-tangerine text-white", tint: "bg-tangerine/12 text-tangerine-hover", ink: "bg-ink text-white", slate: "bg-ink/[.07] text-slate2", amber: "bg-[#FEF3C7] text-[#B45309]", line: "border border-ink/15 text-slate2 bg-white/60" }[tone], className)}>{children}</span>;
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


/* ================= Sidebar ================= */
function Sidebar({ open, setOpen, addIdea, simulate, arrive, last, proj }) {
  const [v, setV] = useState(""); const [drag, setDrag] = useState(false); const fr = useRef(null);
  const send = () => { const t = v.trim(); if (!t) return; addIdea(t, "Chat"); setV(""); };
  const onFile = (f) => { if (!f) return; const rd = new FileReader(); rd.onload = () => { const raw = String(rd.result || ""); const lines = raw.split("\n").map((x) => x.trim()).filter((x) => x.length > 12 && !/^PK|^%PDF/.test(x)).slice(0, 3); (lines.length ? lines : ["Ideas from " + f.name]).forEach((l) => addIdea(l, "File")); }; rd.onerror = () => addIdea("Ideas from " + f.name, "File"); rd.readAsText(f.slice(0, 20000)); };
  const items = [["chat", "Chat with RABA 7"], ["up", "Upload a file"], ["mail", "Simulate Incoming Email Idea"]];
  return (<>
    <nav className="hidden md:flex w-[56px] shrink-0 flex-col items-center py-3 gap-1.5 glass border-r border-white/60 z-30" aria-label="Sidebar rail">
      <Tip label={open ? "Collapse the sidebar" : "Expand the sidebar"}><button onClick={() => setOpen(!open)} aria-label={open ? "Collapse the sidebar" : "Expand the sidebar"} aria-expanded={open} className="h-10 w-10 rounded-xl grid place-items-center text-slate2 hover:bg-ink/[.07]"><Icon n="side" s={19} /></button></Tip>
      <span className="w-6 h-px bg-ink/10 my-1" />
      {items.map(([ic, label]) => <Tip key={ic} label={label}><button onClick={() => setOpen(true)} aria-label={label} className="h-10 w-10 rounded-xl grid place-items-center text-slate2 hover:bg-ink/[.07]"><Icon n={ic} s={19} /></button></Tip>)}
    </nav>
    {open && <div className="fixed inset-0 z-40 bg-ink/25 md:hidden" onClick={() => setOpen(false)} />}
    {open && <aside className="fixed md:static inset-y-0 left-0 z-50 md:z-20 w-[280px] md:w-[272px] shrink-0 glass-strong border-r border-white/70 flex flex-col pop" aria-label="Intake drawer">
      <div className="h-14 shrink-0 flex items-center justify-between px-4 border-b border-ink/8"><span className="text-[13px] font-semibold">Add ideas</span><button onClick={() => setOpen(false)} aria-label="Collapse the drawer" className="h-8 w-8 rounded-lg hover:bg-ink/[.07] grid place-items-center"><Icon n="side" s={17} /></button></div>
      <div className="flex-1 overflow-y-auto p-3 space-y-3.5">
        <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5">Chat with RABA 7</div>
          <div className="rounded-[20px] tile p-2.5"><textarea value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} rows={3} placeholder="Describe a new idea in one or two sentences..." aria-label="Raw idea" className="w-full resize-none bg-transparent outline-none text-[13.5px] leading-snug p-1.5" /><div className="flex items-center justify-between"><span className="text-[11px] text-silver pl-1.5">Enter to add</span><button onClick={send} disabled={!v.trim()} aria-label="Add idea" className="h-9 w-9 rounded-full bg-tangerine text-white grid place-items-center disabled:opacity-30"><Icon n="send" s={17} c="#fff" /></button></div></div></div>
        <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-1.5">Upload a file</div>
          <input ref={fr} type="file" className="hidden" onChange={(e) => { onFile(e.target.files[0]); e.target.value = ""; }} />
          <button onClick={() => fr.current.click()} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); onFile(e.dataTransfer.files[0]); }} className={cx("w-full rounded-[20px] border-2 border-dashed px-3 py-4 text-center transition", drag ? "border-tangerine bg-tangerine/[.06]" : "border-ink/15 hover:border-ink/30")}><span className="mx-auto mb-1 block w-fit text-slate2"><Icon n="up" s={19} /></span><span className="block text-[13px] font-semibold">Drop a file</span><span className="block text-[11.5px] text-slate2">Text, Markdown or CSV, one idea per line</span></button></div>
        <div className="rounded-[20px] bg-ink text-white p-3.5">
          <div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine">Simulate Incoming Email Idea</div>
          <p className="text-[12px] text-white/70 leading-snug mt-1">Ideas sent to <span className="font-mono text-white/90 break-all">{proj.email}</span> arrive here and are checked for duplicates.</p>
          <button onClick={simulate} disabled={!!arrive} className="mt-2.5 w-full h-10 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover disabled:opacity-60 inline-flex items-center justify-center gap-2"><Icon n="mail" s={15} c="#fff" />{arrive ? "Receiving..." : "Simulate Incoming Email Idea"}</button>
          {arrive && <div className="mt-2.5 rounded-[14px] bg-white/10 p-3 text-[12px] leading-snug pop" aria-live="polite"><div className="flex items-center gap-1.5 text-white/60"><Icon n="mail" s={13} c="#F26522" />New email from <b className="text-white">{arrive.who}</b></div><div className="mt-1 font-semibold">{arrive.subject}</div><div className="mt-1.5 flex items-center gap-2 text-white/80">{arrive.step === 0 ? <><span className="h-3 w-3 rounded-full border-2 border-tangerine border-t-transparent animate-spin" />Checking for duplicates...</> : <><Icon n="check" s={13} c="#F26522" />Check done. Updating the dashboard.</>}</div></div>}
        </div>
        {last && <div className="rounded-[18px] tile px-3.5 py-3 pop"><div className="text-[11px] text-tangerine-hover font-semibold uppercase tracking-[.08em]">Last result</div><div className="text-[12.5px] mt-0.5 leading-snug">{last}</div></div>}
      </div>
    </aside>}
  </>);
}

/* ================= KPI ================= */
function Kpi({ icon, label, value, suffix, sub, tone, changed }) {
  const col = tone === "amber" ? "text-[#B45309]" : tone === "green" ? "text-[#047857]" : "text-slate2";
  const dot = tone === "amber" ? "bg-[#F59E0B]" : tone === "green" ? "bg-[#10B981]" : "bg-silver";
  return (
    <div className={cx("rounded-[24px] glass p-5 min-h-[142px] flex flex-col", changed && "kpi-flash")}>
      <div className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[.08em] text-slate2"><span className="h-7 w-7 rounded-lg bg-ink/[.06] grid place-items-center text-ink"><Icon n={icon} s={15} /></span>{label}</div>
      <div className="mt-3 flex items-baseline gap-1"><span className="dot-font text-[40px] leading-none tracking-tight">{value}</span>{suffix && <span className="dot-font text-[24px] text-slate2">{suffix}</span>}</div>
      <div className={cx("mt-auto pt-2 text-[12.5px] leading-snug font-medium flex items-center gap-1.5", col)}><span className={cx("h-1.5 w-1.5 rounded-full shrink-0", dot)} />{sub}</div>
    </div>
  );
}

/* ================= Lineage drawer ================= */
function Lineage({ f, onSplit }) {
  const best = Math.max(...f.members.map((m) => m.score));
  return (
    <div className="px-4 sm:px-6 py-5 bg-ink/[.035] border-t border-ink/8 rise">
      <div className="grid lg:grid-cols-[1.5fr_1fr_1fr] gap-4">
        <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-2">Contribution breakdown</div>
          <div className="space-y-2">{f.members.map((m) => <div key={m.id} className="flex items-start gap-3 rounded-[16px] tile px-3.5 py-2.5"><Avatar ini={m.ini} size={30} /><div className="min-w-0"><div className="text-[13px] font-semibold leading-tight">{m.who} <span className="font-mono text-[11px] text-tangerine-hover font-medium">{m.id}</span></div><div className="text-[12.5px] text-slate2 leading-snug">{m.keep || m.title}</div></div></div>)}</div></div>
        <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-2">Score lift</div>
          <div className="rounded-[16px] tile px-3.5 py-3"><div className="flex flex-wrap items-center gap-1.5">{f.members.map((m, i) => <React.Fragment key={m.id}>{i > 0 && <span className="text-silver text-[12px]">+</span>}<span className="h-8 min-w-[40px] px-2 rounded-full bg-ink/[.07] grid place-items-center text-[13px] font-semibold">{m.score}</span></React.Fragment>)}</div>
            <div className="flex items-center gap-2 mt-2.5"><span className="text-tangerine"><Icon n="arrow" s={20} /></span><span className="dot-font text-[34px] leading-none text-tangerine">{FSCORE}</span><span className="text-[12px] text-slate2 leading-snug">Fused score,<br /><b className="text-ink">+{FSCORE - best}</b> over the best single idea</span></div></div></div>
        <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-2">Combined ROI</div>
          <div className="rounded-[16px] bg-ink text-white px-4 py-3.5"><div className="flex items-baseline gap-1.5"><span className="dot-font text-[26px] leading-none text-tangerine">5</span><span className="text-[13px] font-semibold">hrs/week QA saved</span></div><div className="flex items-baseline gap-1.5 mt-1.5"><span className="dot-font text-[26px] leading-none text-tangerine">25%</span><span className="text-[13px] font-semibold">cloud staging cost cut</span></div></div>
          <button onClick={onSplit} className="mt-3 h-10 w-full rounded-full border border-ink/15 bg-white/70 text-[12.5px] font-semibold hover:bg-white">Unmerge / Split</button></div>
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

/* ================= App ================= */
function App() {
  const [role, setRole] = useState("admin"); const [roleOpen, setRoleOpen] = useState(false); const [open, setOpen] = useState(false);
  const [projects, setProjects] = useState([DEFAULT_PROJECT]); const [pid, setPid] = useState("p1"); const [pdd, setPdd] = useState(false); const [pm, setPm] = useState(null);
  const [bank, setBank] = useState({ p1: { ideas: IDEAS0, merged: false } });
  const [topic, setTopic] = useState("All"); const [lin, setLin] = useState(false); const [preview, setPreview] = useState(false);
  const [fx, setFx] = useState(null); const [dys, setDys] = useState({}); const [toast, setToast] = useState(null); const [last, setLast] = useState(null); const [arrive, setArrive] = useState(null);
  const idc = useRef(9); const simN = useRef(0);
  const me = PERSONAS.find((p) => p.id === role); const proj = projects.find((p) => p.id === pid);
  const P = bank[pid] || { ideas: [], merged: false }; const ideas = P.ideas;
  const setP = (f) => setBank((b) => ({ ...b, [pid]: f(b[pid] || { ideas: [], merged: false }) }));
  const say = (t) => { setToast(t); clearTimeout(say.t); say.t = setTimeout(() => setToast(null), 2600); };

  const cluster = ideas.filter((i) => i.cluster); const canMerge = cluster.length >= 2; const isMerged = P.merged && canMerge;
  const fusion = isMerged ? { id: FID, title: FTITLE, topic: "Environments", score: FSCORE, fusion: true, members: cluster, srcs: [...new Set(cluster.map((c) => c.src))] } : null;
  const ranked = useMemo(() => [...(isMerged ? [fusion, ...ideas.filter((i) => !i.cluster)] : ideas)].sort((a, b) => b.score - a.score || String(a.id).localeCompare(String(b.id))).map((c, i) => ({ ...c, rank: i + 1 })), [ideas, isMerged]);
  const inScope = (c) => topic === "All" || c.topic === topic;
  const rows = ranked.filter(inScope), rawScope = ideas.filter(inScope), clScope = cluster.filter(inScope);
  const fRank = (ranked.find((c) => c.fusion) || {}).rank;
  const total = rawScope.length, dm = isMerged ? clScope.length : 0, ready = !isMerged && canMerge ? clScope.length : 0, unique = rows.length, top = rows.length ? Math.max(...rows.map((r) => r.score)) : null;
  const srcCount = new Set(rawScope.map((i) => i.src)).size;
  const n1 = useCount(total), n2 = useCount(dm), n3 = useCount(unique), n4 = useCount(top == null ? 0 : top);
  const ch = [useChanged(total), useChanged(dm), useChanged(unique), useChanged(top)];
  const counts = { All: ideas.length }; GROUPS.forEach((g) => (counts[g] = ideas.filter((i) => i.topic === g).length));

  const measure = () => { const rowsEls = [...document.querySelectorAll("[data-rowid]")]; if (!rowsEls.length) return {}; const y0 = rowsEls[0].getBoundingClientRect().top; const m = {}; rowsEls.forEach((el) => { if (el.dataset.member) m[el.dataset.rowid] = Math.round(y0 - el.getBoundingClientRect().top); }); return m; };
  const doMerge = () => { if (fx || !canMerge) return; setDys(measure()); setFx("out"); setTimeout(() => { setP((p) => ({ ...p, merged: true })); setFx("in"); setLin(true); setPreview(false); say("Fused " + clScope.length + " ideas into Rank #1. Score " + FSCORE + "."); setTimeout(() => setFx(null), 1600); }, 760); };
  const doSplit = () => { if (fx) return; setFx("split"); setLin(false); setTimeout(() => { setP((p) => ({ ...p, merged: false })); setFx("apart"); say("Split back into " + cluster.length + " separate ideas."); setTimeout(() => setFx(null), 1100); }, 520); };

  const addIdea = (text, via, person) => {
    const who = person || { ini: me.ini, who: me.name, city: me.city }; const clean = redact(text); const est = quickEstimate(clean);
    const near = ideas.map((c) => ({ c, j: jac(clean, c.title) })).sort((a, b) => b.j.pct - a.j.pct)[0];
    const joins = (near && near.j.pct >= 0.25 && near.j.shared.length >= 2 && near.c.cluster) || (/(staging|test (server|environment))/i.test(clean) && /(lock|book|slack|alert|downtime|teardown)/i.test(clean));
    const id = "IDEA-" + String(idc.current++).padStart(3, "0"); const title = clean.replace(/\s+/g, " ").trim().replace(/^./, (m) => m.toUpperCase()); const t = title.length > 78 ? title.slice(0, 76) + "..." : title;
    const score = person && person.score ? person.score : joins ? Math.min(est.score, 70) : est.score;
    const idea = { id, who: who.who, city: who.city, ini: who.ini, title: t, topic: joins ? "Environments" : est.group, src: srcOf(via), score, cluster: !!joins, keep: person && person.keep, badge: !joins && est.vague ? "Needs Clarification" : !joins && near && near.j.pct >= 0.3 ? "Possible match " + near.c.id : "New" };
    setP((p) => ({ ...p, ideas: [...p.ideas, idea] }));
    const msg = joins ? (isMerged ? "Duplicate match with Rank #1: joined the fused concept." : "Duplicate match with the booking cluster: " + (cluster.length + 1) + " overlaps ready.") : est.vague ? "Added, but it is too vague to rank well. Needs clarification." : "Added as a new idea (quick estimate " + score + ").";
    setLast(id + ": " + msg + (clean !== text ? " Sensitive values were hidden." : "")); say(msg);
  };
  const simulate = async () => { if (arrive) return; const s = INCOMING[simN.current++ % INCOMING.length]; setArrive({ ...s, step: 0 }); await new Promise((r) => setTimeout(r, 1300)); setArrive((a) => a && { ...a, step: 1 }); await new Promise((r) => setTimeout(r, 1100)); addIdea(s.text, "Email", { ini: s.ini, who: s.who, city: s.city, score: s.score, keep: s.keep }); setArrive(null); setOpen(false); };
  const makeProject = (name) => { const id = "p" + Date.now(), slug = slugOf(name); setProjects((p) => [...p, { id, name, slug, mail: slug, link: "raba7.adtechcorp.io/" + slug, email: slug.replace(/-/g, "") + "@ideas.adtechcorp.io" }]); setBank((b) => ({ ...b, [id]: { ideas: [], merged: false } })); setPid(id); setTopic("All"); setLin(false); setPreview(false); setPm({ view: id }); say("Project created. Share the link or email to collect ideas."); };
  const copy = async (v, what) => { try { await navigator.clipboard.writeText(v); } catch (e) { const a = document.createElement("textarea"); a.value = v; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (e2) {} a.remove(); } say("Copied " + what); };
  const names = cluster.map((c) => c.id + " (" + c.who.split(" ")[0] + ")"); const nameList = names.length > 1 ? names.slice(0, -1).join(", ") + ", and " + names[names.length - 1] : names.join("");
  const showSuggest = !isMerged && canMerge && clScope.length >= 2;

  const GRID = "lg:grid lg:grid-cols-[56px_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)_130px] lg:items-center lg:gap-4";
  const srcPills = (c) => (c.fusion ? c.srcs : [c.src]).map((s) => <span key={s} className="inline-flex items-center gap-1 h-[22px] rounded-full border border-ink/10 bg-white/60 px-2 text-[11px] font-medium text-slate2"><Icon n={SRC_ICON[s]} s={11} />{s}</span>);
  const statusCell = (c) => {
    if (c.fusion) return <div className="flex flex-wrap items-center gap-2"><button onClick={() => setLin(!lin)} aria-expanded={lin} className="glow-pill inline-flex items-center gap-1.5 rounded-full h-[30px] pl-3 pr-2 text-[12px] font-semibold bg-tangerine text-white">{c.members.length} Merged ({c.members.map((m) => m.id.slice(-3)).join(" + ")})<span className={cx("transition", lin && "rotate-180")}><Icon n="down" s={14} c="#fff" /></span></button><button onClick={doSplit} className="h-[30px] px-3 rounded-full border border-ink/15 bg-white/70 text-[12px] font-semibold hover:bg-white">Unmerge / Split</button></div>;
    if (c.cluster) return <Pill tone="amber">Overlap · ready to fuse</Pill>;
    if (c.badge) return <Pill tone={/Clarif|Possible/.test(c.badge) ? "tint" : "slate"}>{c.badge}</Pill>;
    return <Pill tone="line">Standalone</Pill>;
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="shrink-0 glass border-b border-white/60 z-40">
        <div className="h-14 flex items-center gap-1.5 sm:gap-3 px-2 sm:px-4">
          <button onClick={() => setOpen(!open)} aria-label={open ? "Collapse the sidebar" : "Expand the sidebar"} aria-expanded={open} className="md:hidden h-10 w-10 rounded-xl hover:bg-ink/[.07] grid place-items-center text-slate2"><Icon n="side" s={19} /></button>
          <img src="assets/adtech-logo.svg" alt="ADTECH" className="shrink-0 hidden min-[420px]:block" style={{ height: 22 }} />
          <span className="rounded-full bg-white/70 backdrop-blur-xl border border-white/80 px-3 h-8 inline-flex items-center dot-font text-[15px] sm:text-[17px] leading-none shadow-sm whitespace-nowrap shrink-0">RABA 7</span>
          <div className="relative min-w-0 flex-1 xl:flex-none">
            <button onClick={() => setPdd(!pdd)} aria-haspopup="listbox" aria-expanded={pdd} className="h-10 max-w-full sm:max-w-[240px] rounded-full bg-white/70 border border-white/80 hover:bg-white pl-3.5 pr-2.5 flex items-center gap-2 text-left"><span className="truncate text-[13px] font-semibold min-w-0">{proj.name}</span><span className="shrink-0"><Icon n="down" s={14} c="#8E8E8A" /></span></button>
            {pdd && <><div className="fixed inset-0 z-40" onClick={() => setPdd(false)} /><div className="absolute left-0 top-12 w-[280px] z-50 rounded-[20px] glass-strong p-1.5 shadow-2xl pop" role="listbox">{projects.map((x) => <button key={x.id} role="option" aria-selected={x.id === pid} onClick={() => { setPid(x.id); setPdd(false); setTopic("All"); setLin(false); setPreview(false); }} className={cx("w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl text-left text-[13.5px] hover:bg-ink/[.05]", x.id === pid && "bg-ink/[.05] font-semibold")}><span className="flex-1 min-w-0 truncate">{x.name}</span><span className="text-[11px] text-silver shrink-0">{(bank[x.id] || { ideas: [] }).ideas.length} ideas</span>{x.id === pid && <Icon n="check" s={15} c="#F26522" />}</button>)}</div></>}
          </div>
          <div className="flex-1 hidden xl:flex items-center justify-center gap-2.5 min-w-0">
            <IntakeChip icon="link" value={proj.link} what="intake link" onCopy={copy} /><IntakeChip icon="mail" value={proj.email} what="intake email" onCopy={copy} />
            <button onClick={() => setPm({ create: true })} className="h-9 px-3.5 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover inline-flex items-center gap-1.5 shrink-0"><Icon n="plus" s={14} c="#fff" />New Project</button>
          </div>
          
          <div className="relative shrink-0">
            <button onClick={() => setRoleOpen(!roleOpen)} aria-haspopup="listbox" aria-expanded={roleOpen} className="flex items-center gap-2 h-10 pl-1.5 pr-2.5 rounded-full bg-white/70 border border-white/80 hover:bg-white transition text-left"><Avatar ini={me.ini} size={30} dark /><span className="hidden sm:block leading-tight"><span className="block text-[12.5px] font-semibold">{me.role}: {me.name}</span><span className="block text-[10.5px] text-slate2">{me.title}, {me.city}</span></span><span className="sm:hidden text-[12px] font-semibold">{me.role}</span><Icon n="down" s={14} c="#8E8E8A" /></button>
            {roleOpen && <><div className="fixed inset-0 z-40" onClick={() => setRoleOpen(false)} /><div className="absolute right-0 top-12 w-[290px] rounded-[22px] glass-strong p-1.5 pop z-50 shadow-2xl" role="listbox">{PERSONAS.map((p) => <button key={p.id} role="option" aria-selected={p.id === role} onClick={() => { setRole(p.id); setRoleOpen(false); say("Viewing as " + p.name + " (" + p.role + ")"); }} className={cx("w-full flex items-center gap-3 p-2.5 rounded-2xl text-left hover:bg-ink/[.05]", p.id === role && "bg-ink/[.05]")}><Avatar ini={p.ini} size={34} dark /><span className="leading-tight flex-1"><span className="block text-[13.5px] font-semibold">{p.role}: {p.name}</span><span className="block text-[11.5px] text-slate2">{p.title} · {p.city}</span></span>{p.id === role && <Icon n="check" s={16} c="#F26522" />}</button>)}</div></>}
          </div>
        </div>
        <div className="xl:hidden flex items-center gap-2 px-2.5 sm:px-4 pb-2.5 overflow-x-auto no-scrollbar"><IntakeChip icon="link" value={proj.link} what="intake link" onCopy={copy} /><IntakeChip icon="mail" value={proj.email} what="intake email" onCopy={copy} /><button onClick={() => setPm({ create: true })} aria-label="New Project" className="h-9 px-3.5 rounded-full bg-tangerine text-white text-[12.5px] font-semibold hover:bg-tangerine-hover inline-flex items-center gap-1.5 shrink-0"><Icon n="plus" s={14} c="#fff" />New Project</button></div>
      </header>
      <div className="flex-1 min-h-0 flex">
        <Sidebar open={open} setOpen={setOpen} addIdea={addIdea} simulate={simulate} arrive={arrive} last={last} proj={proj} />
        <main className="flex-1 min-w-0 overflow-y-auto scroll-smooth">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 pt-6 pb-10">
            <section className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4" aria-label="Key figures">
              <Kpi icon="funnel" label="Total Received" value={n1} sub={total ? "from " + srcCount + " intake channel" + (srcCount > 1 ? "s" : "") : "No ideas yet"} changed={ch[0]} />
              <Kpi icon="spark" label="Duplicates Merged" value={n2} sub={isMerged && clScope.length ? "Consolidated into #" + fRank : ready ? ready + " overlaps ready" : "No overlaps found"} tone={isMerged && clScope.length ? "green" : ready ? "amber" : null} changed={ch[1]} />
              <Kpi icon="doc" label="Unique Ranked Concepts" value={n3} sub={total === 0 ? "Nothing ranked yet" : isMerged && clScope.length ? "Down from " + total + " raw ideas" : "Same as raw, none merged"} changed={ch[2]} />
              <Kpi icon="gauge" label="Top Concept Score" value={top == null ? "—" : n4} suffix={top == null ? "" : "%"} sub={top == null ? "Nothing to score" : rows[0].fusion ? "Fused concept leads" : rows[0].id + " leads"} changed={ch[3]} />
            </section>

            {showSuggest && <section className="mt-4 rounded-[24px] p-4 sm:p-5 border border-tangerine/30 bg-gradient-to-br from-tangerine/[.14] via-white/70 to-white/60 backdrop-blur-xl shadow-[0_8px_30px_rgba(242,101,34,.10)] rise" aria-label="Smart merge suggestion">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="flex items-start gap-3.5 flex-1 min-w-0"><span className="h-10 w-10 rounded-xl bg-tangerine grid place-items-center shrink-0"><Icon n="spark" s={19} c="#fff" /></span>
                  <div><div className="text-[11px] font-semibold uppercase tracking-[.08em] text-tangerine-hover">Smart Merge suggestion</div><p className="text-[14.5px] sm:text-[15.5px] leading-snug mt-0.5"><b className="font-semibold">RABA 7 detected {cluster.length} overlapping ideas in Environments ({cluster.length > 3 ? 82 : 84}% similarity):</b> {nameList}.</p></div></div>
                <div className="flex flex-wrap gap-2.5 shrink-0"><button onClick={doMerge} disabled={!!fx} className="h-12 px-5 rounded-full bg-tangerine text-white text-[14px] font-semibold hover:bg-tangerine-hover disabled:opacity-60 shadow-[0_6px_20px_rgba(242,101,34,.35)]">Fuse {cluster.length} Ideas into #1 Super-Concept</button>
                  <button onClick={() => setPreview(!preview)} aria-pressed={preview} className={cx("h-12 px-4 rounded-full border text-[13px] font-semibold", preview ? "bg-ink text-white border-ink" : "border-ink/15 bg-white/70 hover:bg-white")}>Preview Overlap</button></div>
              </div>
              {preview && <Preview cluster={cluster} />}
            </section>}
            {isMerged && !showSuggest && <div className="mt-4 rounded-[18px] bg-[#ECFDF5] border border-[#10B981]/25 px-4 py-2.5 text-[13px] text-[#047857] font-medium flex items-center gap-2 rise"><Icon n="check" s={16} />{cluster.length} overlapping ideas are fused into Rank #{fRank}. Open the Merged pill to see who contributed what.</div>}

            <section className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1" role="group" aria-label="Topic slicers">{["All", ...GROUPS].map((g) => <button key={g} onClick={() => { setTopic(g); setLin(false); }} aria-pressed={topic === g} className={cx("shrink-0 h-10 px-4 rounded-full text-[13px] font-semibold transition border", topic === g ? "bg-ink text-white border-ink" : "bg-white/70 border-white/80 text-slate2 hover:bg-white")}>{g} <span className={cx("ml-1", topic === g ? "text-white/60" : "text-silver")}>({counts[g]})</span></button>)}</section>

            <section className="mt-3" aria-label="Ranking table">
              <div className="rounded-[24px] glass overflow-hidden" role="table" aria-label="Ranked ideas">
                <div role="row" className={cx("hidden px-5 py-3 border-b border-ink/8 text-[11px] font-semibold uppercase tracking-[.08em] text-silver bg-white/40", GRID)}><span role="columnheader">Rank</span><span role="columnheader">Idea title &amp; producer</span><span role="columnheader">Topic</span><span role="columnheader">Source</span><span role="columnheader">Merge / Status</span><span role="columnheader">Score</span></div>
                {rows.length === 0 && <div className="px-6 py-12 text-center text-slate2 text-[14px]">{total === 0 ? "No ideas in this view yet. Share the intake link or email, or add one from the sidebar." : "Nothing matches this topic."}</div>}
                {rows.map((c, idx) => {
                  const member = !isMerged && c.cluster; const first = c.fusion;
                  const cls = c.fusion ? (fx === "in" ? "fuse-in" : fx === "split" ? "split-out" : "") : member && fx === "out" ? "fuse-out" : member && fx === "apart" ? "row-in" : "";
                  return (
                    <div key={c.id} className={cx("border-b border-ink/8 last:border-0 transition-colors", cls, !fx && "hover:bg-white/50")} data-rowid={c.id} data-member={member ? "1" : undefined} style={member && fx === "out" ? { "--dy": (dys[c.id] || 0) + "px", animationDelay: idx * 40 + "ms" } : member && fx === "apart" ? { animationDelay: idx * 90 + "ms" } : undefined}>
                      <div role="row" className={cx("px-4 sm:px-5 py-4 grid gap-y-3", GRID, c.fusion && "bg-tangerine/[.06]")}>
                        <div role="cell"><span className={cx("dot-font text-[28px] leading-none", c.fusion ? "text-tangerine" : "text-ink")}>#{c.rank}</span></div>
                        <div role="cell" className="min-w-0"><div className="text-[14.5px] font-semibold leading-snug">{c.title}</div>
                          <div className="mt-1.5 flex items-center gap-2 text-[12px] text-slate2 flex-wrap">{c.fusion ? <><span className="flex -space-x-2">{c.members.map((m) => <Avatar key={m.id} ini={m.ini} size={22} />)}</span><span className="font-mono text-[11px] text-tangerine-hover">{c.id}</span><span>{c.members.map((m) => m.who.split(" ")[0]).join(", ")}</span></> : <><Avatar ini={c.ini} size={22} /><span className="font-mono text-[11px] text-silver">{c.id}</span><span>{c.who}, {c.city}</span></>}</div></div>
                        <div role="cell" className="text-[13px] font-medium"><span className="lg:hidden text-[10.5px] uppercase tracking-[.08em] font-semibold text-silver block">Topic</span>{c.topic}</div>
                        <div role="cell"><span className="lg:hidden text-[10.5px] uppercase tracking-[.08em] font-semibold text-silver block mb-1">Source</span><div className="flex flex-wrap gap-1">{srcPills(c)}</div></div>
                        <div role="cell"><span className="lg:hidden text-[10.5px] uppercase tracking-[.08em] font-semibold text-silver block mb-1">Merge / status</span>{statusCell(c)}</div>
                        <div role="cell"><span className="lg:hidden text-[10.5px] uppercase tracking-[.08em] font-semibold text-silver block mb-1">Score</span><div className="flex items-center gap-3"><span className={cx("dot-font text-[30px] leading-none", c.fusion && "text-tangerine")}>{c.score}</span><div className="flex-1 min-w-[48px] max-w-[90px] h-1.5 rounded-full bg-ink/[.08] overflow-hidden"><div className="h-full rounded-full bg-tangerine transition-all duration-700" style={{ width: c.score + "%" }} /></div></div></div>
                      </div>
                      {c.fusion && lin && <Lineage f={c} onSplit={doSplit} />}
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-center text-[12px] text-silver">AI-generated by RABA 7 — verify merges and scores before final approval.</p>
            </section>
          </div>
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
