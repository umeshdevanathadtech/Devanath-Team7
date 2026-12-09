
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
  const tone = { ok: "text-[#047857]", bad: "text-[#B91C1C]", warn: "text-[#B45309]", info: "text-slate2" };
  return (<div className="space-y-3">
    <div className="grid sm:grid-cols-3 gap-2.5">{srv.map((x) => <div key={x.n} className={cx("rounded-[18px] border p-3.5 bg-white", x.by ? "border-tangerine/40" : "border-ink/10")}>
      <div className="flex items-center gap-2"><Icon n="server" s={16} c={x.by ? "#F26522" : "#6B7280"} /><span className="font-mono text-[12.5px] font-semibold flex-1">{x.n}</span><span className={cx("h-2.5 w-2.5 rounded-full", x.by ? "bg-tangerine" : "bg-[#10B981]")} /></div>
      <div className="text-[12px] text-slate2 mt-1.5 min-h-[34px] leading-snug">{x.by ? <><b className="text-ink">Locked by {x.by}</b><br />{x.left} min left</> : x.idle ? "Free, but containers are idle" : "Free"}</div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {!x.by && <button onClick={() => book(x.n)} className="h-8 px-3 rounded-full bg-tangerine text-white text-[12px] font-semibold hover:bg-tangerine-hover">Book 2h</button>}
        <button onClick={() => deploy(x)} className="h-8 px-3 rounded-full border border-ink/15 text-[12px] font-semibold hover:border-tangerine bg-white">Deploy</button>
        {x.by === first && <button onClick={() => lose(x)} className="h-8 px-3 rounded-full border border-ink/15 text-[12px] font-semibold hover:border-tangerine bg-white">Lose heartbeat</button>}
      </div></div>)}</div>
    <button onClick={teardown} className="h-9 px-4 rounded-full bg-ink text-white text-[12.5px] font-semibold hover:bg-ink/85 inline-flex items-center gap-1.5"><Icon n="clock" s={14} c="#F26522" />Run nightly teardown</button>
    <div className="rounded-[16px] bg-ink/[.04] p-3 space-y-1.5 min-h-[96px]" aria-live="polite">{log.map(([k, t], i) => <div key={i} className={cx("text-[12.5px] leading-snug", tone[k])}>{t}</div>)}</div>
  </div>);
}
function MaskSim() {
  const [on, setOn] = useState(false);
  const rows = [["Neha Rao", "neha.rao@example.com", "98450 12345", "ABCDE1234F", "2345 6789 1234"], ["Imran Sheikh", "imran.s@example.com", "99001 22334", "PQRST5678K", "4567 8901 2345"], ["Lakshmi Iyer", "lakshmi.i@example.com", "98860 55667", "LMNOP9012Q", "6789 0123 4567"]];
  const fake = (i) => ["Asha Verma", "user" + (4821 + i) + "@test.example", "90000 4" + (821 + i), "XXXXX0000X", "XXXX XXXX " + (4821 + i)];
  const heads = ["Name", "Email", "Phone", "PAN", "Aadhaar"];
  return (<div className="space-y-3">
    <div className="flex items-center gap-3 flex-wrap"><button role="switch" aria-checked={on} onClick={() => setOn(!on)} className={cx("h-10 pl-4 pr-1.5 rounded-full border text-[13px] font-semibold inline-flex items-center gap-3 transition", on ? "bg-ink text-white border-ink" : "bg-white border-ink/15 hover:border-tangerine")}>Mask private data<span className={cx("h-7 min-w-[50px] px-2.5 rounded-full grid place-items-center text-[11px] font-bold", on ? "bg-tangerine text-white" : "bg-ink/[.08] text-slate2")}>{on ? "ON" : "OFF"}</span></button><span className="text-[12.5px] text-slate2">{on ? "15 of 15 private values replaced. Row shapes are kept so tests still run." : "5 private columns found in this copy. Sample data only."}</span></div>
    <div className="overflow-x-auto rounded-[16px] border border-ink/10 bg-white"><table className="w-full text-[12.5px] min-w-[560px]"><thead><tr className="text-left text-silver text-[10.5px] uppercase tracking-[.08em]">{heads.map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i} className="border-t border-ink/[.06]">{(on ? fake(i) : r).map((v, j) => <td key={j} className={cx("px-3 py-2 font-mono whitespace-nowrap", on ? "text-[#047857]" : "text-ink")}>{v}</td>)}</tr>)}</tbody></table></div>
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
    <div className="space-y-1.5" role="radiogroup" aria-label="Database change">{Q.map((x, k) => <button key={k} role="radio" aria-checked={i === k} onClick={() => { setI(k); setDone(false); }} className={cx("w-full text-left rounded-[14px] border px-3.5 py-2.5 font-mono text-[12px] transition", i === k ? "border-tangerine bg-tangerine/[.06]" : "border-ink/10 bg-white hover:border-ink/30")}>{x.sql}</button>)}</div>
    <button onClick={() => setDone(true)} className="h-10 px-5 rounded-full bg-tangerine text-white text-[13px] font-semibold hover:bg-tangerine-hover">Scan this change</button>
    {done && <div className={cx("rounded-[16px] border p-3.5 pop", q.risk === "High" ? "border-[#EF4444]/35 bg-[#FEF2F2]" : "border-[#10B981]/35 bg-[#ECFDF5]")}><div className="text-[13px] font-semibold">Risk: {q.risk}</div><ul className="mt-1.5 space-y-1">{q.f.map((t, k) => <li key={k} className="text-[12.5px] leading-snug text-slate2">• {t}</li>)}</ul></div>}
  </div>);
}
function Prototype({ ideaId, me, onClose }) {
  const p = protoFor(ideaId);
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  return (<div className="fixed inset-0 z-[90] grid place-items-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={p.title}>
    <div className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={onClose} />
    <div className="relative w-full max-w-[720px] max-h-[92vh] overflow-y-auto rounded-[28px] glass-strong shadow-2xl pop p-5 sm:p-6">
      <div className="flex items-start gap-3"><span className="h-11 w-11 rounded-xl bg-tangerine grid place-items-center shrink-0"><Icon n="play" s={18} c="#fff" /></span><div className="flex-1 min-w-0"><div className="flex items-center gap-2 flex-wrap"><span className="font-mono text-[11px] text-silver">{ideaId}</span><Pill tone="tint">Sample prototype</Pill></div><h2 className="text-[19px] font-semibold leading-snug mt-0.5">{p.title}</h2><p className="text-[13px] text-slate2 mt-0.5">{p.sub}</p></div><button onClick={onClose} aria-label="Close prototype" className="h-9 w-9 rounded-full hover:bg-ink/[.07] grid place-items-center"><Icon n="x" s={16} /></button></div>
      <div className="mt-4">{p.kind === "lock" ? <LockSim me={me} /> : p.kind === "mask" ? <MaskSim /> : <SqlSim />}</div>
      <p className="mt-4 text-[11px] text-silver leading-snug">Demo with sample data. Nothing is deployed or changed. AI-generated by RABA 7; verify before building.</p>
    </div></div>);
}
