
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
  return (<svg width={w} height={h} viewBox={"0 0 " + w + " " + h} aria-hidden="true" className="shrink-0"><polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#111111" strokeOpacity=".35" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" /><circle cx={last[0]} cy={last[1]} r="3" fill="#F26522" /></svg>);
}
function Ring({ pct, size = 52, stroke = 4, children }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r; const m = useMounted();
  return (<span className="relative inline-grid place-items-center shrink-0" style={{ width: size, height: size }}><svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden="true"><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E4E2DD" strokeWidth={stroke} /><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F26522" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={m ? c * (1 - pct / 100) : c} style={{ transition: "stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)" }} /></svg>{children}</span>);
}
function RiskGrid({ items }) {
  const cell = (L, I) => 0.04 + 0.075 * (L * I) / 1;
  return (<div className="flex gap-3 items-stretch"><div className="flex flex-col justify-between text-[10px] uppercase tracking-[.08em] text-silver py-1 text-right"><span>High</span><span className="-rotate-90 origin-center whitespace-nowrap translate-y-0">Impact</span><span>Low</span></div>
    <div className="flex-1 min-w-0"><div className="relative aspect-[1.35/1] max-w-[300px] rounded-xl overflow-hidden border border-line">
      {[3, 2, 1].map((I) => [1, 2, 3].map((L) => <div key={I + "-" + L} className="absolute" style={{ left: (L - 1) * 33.333 + "%", top: (3 - I) * 33.333 + "%", width: "33.333%", height: "33.333%", background: "rgba(242,101,34," + cell(L, I) + ")", borderRight: L < 3 ? "1px solid #E4E2DD" : "0", borderBottom: I > 1 ? "1px solid #E4E2DD" : "0" }} />))}
      {items.map((it, i) => { const L = it.done ? 1 : it.L, I = it.done ? Math.max(1, it.I - 1) : it.I; return <span key={i} title={it.n} className={cx("absolute h-7 w-7 -ml-3.5 -mt-3.5 rounded-full grid place-items-center text-[11px] font-bold border-2 transition-all duration-[900ms]", it.done ? "bg-white text-ink border-ink" : "bg-tangerine text-white border-white")} style={{ left: (L - 1) * 33.333 + 16.666 + (i ? 7 : -7) + "%", top: (3 - I) * 33.333 + 16.666 + "%", transitionTimingFunction: "cubic-bezier(.2,.8,.2,1)" }}>{i + 1}</span>; })}
    </div><div className="flex justify-between text-[10px] uppercase tracking-[.08em] text-silver mt-1 max-w-[300px]"><span>Unlikely</span><span>Likelihood</span><span>Likely</span></div></div></div>);
}
function LoopDiagram({ idea, target }) {
  return (<svg viewBox="0 0 640 150" width="100%" className="max-h-[170px]" role="img" aria-label="Database loop: reuse flows in, impact flows out to the project manager, learnings return to the database">
    <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#111111" /></marker><marker id="ao" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#F26522" /></marker></defs>
    <g><rect x="12" y="38" width="150" height="62" rx="14" fill="#fff" stroke="#E4E2DD" /><g transform="translate(28 55)"><path d="M2 5c0-2 4-3.5 9-3.5S20 3 20 5s-4 3.5-9 3.5S2 7 2 5zM2 5v8c0 2 4 3.5 9 3.5s9-1.5 9-3.5V5" fill="none" stroke="#111111" strokeWidth="1.6" /></g><text x="60" y="66" fontSize="11" fontWeight="700" fill="#111111">AdTech Database</text><text x="60" y="82" fontSize="10" fill="#57534E">code · tickets · meetings</text></g>
    <g><circle cx="320" cy="69" r="44" fill="#F26522" /><circle cx="320" cy="69" r="52" fill="none" stroke="#F26522" strokeOpacity=".3" strokeDasharray="3 5" className="spin" style={{ transformOrigin: "320px 69px" }} /><text x="320" y="65" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">THIS IDEA</text><text x="320" y="82" textAnchor="middle" fontSize="10" fill="#fff" fillOpacity=".85">{idea}</text></g>
    <g><rect x="478" y="38" width="150" height="62" rx="14" fill="#111111" /><g transform="translate(494 54)"><circle cx="10" cy="6" r="4.5" fill="none" stroke="#fff" strokeWidth="1.6" /><path d="M2 20a8 8 0 0116 0" fill="none" stroke="#fff" strokeWidth="1.6" /></g><text x="526" y="66" fontSize="11" fontWeight="700" fill="#fff">Project Manager</text><text x="526" y="82" fontSize="10" fill="#fff" fillOpacity=".7">{target}</text></g>
    <path d="M164 69 H262" stroke="#111111" strokeWidth="1.6" className="flow" markerEnd="url(#ah)" fill="none" /><text x="213" y="58" textAnchor="middle" fontSize="9.5" fill="#57534E">REUSE IN</text>
    <path d="M378 69 H474" stroke="#F26522" strokeWidth="1.8" className="flow" markerEnd="url(#ao)" fill="none" /><text x="426" y="58" textAnchor="middle" fontSize="9.5" fill="#C2410C">IMPACT OUT</text>
    <path d="M553 104 C553 146 87 146 87 106" stroke="#111111" strokeOpacity=".4" strokeWidth="1.4" className="flow slow" markerEnd="url(#ah)" fill="none" /><text x="320" y="142" textAnchor="middle" fontSize="9.5" fill="#57534E">LEARNINGS RETURN TO THE DATABASE</text>
  </svg>);
}
function Gantt({ rows, total, scratch, wk = 0, owners = [], saved }) {
  const m = useMounted(); const pct = (x) => (x / scratch) * 100; const ticks = Array.from({ length: Math.floor(scratch) + 1 }, (_, i) => i);
  const done = Math.min(wk, total);
  return (<div className="overflow-x-auto"><div className="min-w-[640px]">
    <div className="grid grid-cols-[150px_1fr] gap-x-3 items-end mb-1"><span className="text-[10px] uppercase tracking-[.08em] text-silver">Phase</span><div className="relative h-5">{ticks.map((t) => <span key={t} className="absolute -translate-x-1/2 text-[10px] font-mono text-silver" style={{ left: pct(t) + "%" }}>{t}</span>)}</div></div>
    <div className="relative">
      <div className="absolute inset-y-0 left-[162px] right-0 pointer-events-none">{ticks.map((t) => <span key={t} className="absolute inset-y-0 border-l border-dashed border-line" style={{ left: pct(t) + "%" }} />)}{wk > 0 && <span className="absolute inset-y-0 border-l-2 border-tangerine z-10 transition-all duration-700" style={{ left: pct(done) + "%" }}><span className="absolute -top-0.5 -translate-x-1/2 -translate-y-full bg-tangerine text-white text-[9.5px] font-bold rounded-full px-1.5 whitespace-nowrap">Wk {fmtW(done)}</span></span>}</div>
      <div className="space-y-2 relative">
        <div className="grid grid-cols-[150px_1fr] gap-x-3 items-center"><span className="text-[12px] text-slate2">Without AdTech DB</span><div className="relative h-7"><div className="absolute inset-y-1 left-0 rounded-md border border-dashed border-ink/30 bg-stone transition-all duration-[900ms]" style={{ width: m ? "100%" : "0%", backgroundImage: "repeating-linear-gradient(135deg,transparent 0 6px,rgba(17,17,17,.06) 6px 7px)" }}><span className="absolute inset-0 grid place-items-center text-[10.5px] font-mono text-slate2">{fmtW(scratch)} weeks · from scratch</span></div></div></div>
        {rows.map((r, i) => { const f = clamp((done - r.s) / (r.end - r.s), 0, 1); return (<div key={i} className="grid grid-cols-[150px_1fr] gap-x-3 items-center"><div className="min-w-0"><div className="text-[12.5px] font-semibold leading-tight truncate">{r.name}</div><div className="text-[10.5px] font-mono text-silver">{r.label}</div></div>
          <div className="relative h-8"><div className="absolute inset-y-0.5 rounded-lg bg-tangerine/15 border border-tangerine/40 overflow-hidden transition-all duration-[900ms]" style={{ left: pct(r.s) + "%", width: m ? pct(r.end - r.s) + "%" : "0%", transitionDelay: i * 120 + "ms" }}><div className="absolute inset-y-0 left-0 bg-tangerine transition-all duration-700" style={{ width: f * 100 + "%" }} /></div>
            <span className="absolute top-1/2 h-3 w-3 -ml-1.5 -mt-1.5 rotate-45 bg-ink border-2 border-white transition-all duration-[900ms]" style={{ left: m ? pct(r.end) + "%" : "0%", transitionDelay: i * 120 + "ms" }} />
            {owners[i] && <span className="absolute top-1/2 -translate-y-1/2 flex -space-x-1.5" style={{ left: "calc(" + pct(r.s) + "% + 6px)" }}>{owners[i].map((o) => <Avatar key={o} ini={o} size={20} dark />)}</span>}</div></div>); })}
        <div className="grid grid-cols-[150px_1fr] gap-x-3 items-center"><span className="text-[12px] font-semibold">Saved with AdTech DB</span><div className="relative h-7"><div className="absolute top-1/2 border-t-2 border-dotted border-ink/40 transition-all duration-[900ms]" style={{ left: pct(total) + "%", width: m ? pct(scratch - total) + "%" : "0%" }} /><span className="absolute top-1/2 -translate-y-1/2 text-[11px] font-mono font-semibold bg-ink text-white rounded-full px-2.5 py-0.5 whitespace-nowrap" style={{ left: pct(total) + "%" }}>−{fmtW(scratch - total)} wks · {saved}%</span></div></div>
      </div></div></div></div>);
}
function MergeFlow({ members, score, name }) {
  const n = members.length; const H = 36 + n * 46; const cy = H / 2;
  return (<svg viewBox={"0 0 640 " + H} width="100%" className="max-w-[760px]" role="img" aria-label={"Merge flow: " + n + " ideas become " + name}>
    <defs><marker id="mf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#F26522" /></marker></defs>
    {members.map((m, i) => { const y = 18 + i * 46 + 17; return (<g key={m.id}><path d={"M236 " + y + " C330 " + y + " 340 " + cy + " 438 " + cy} fill="none" stroke="#F26522" strokeWidth="1.6" className="flow" markerEnd="url(#mf)" />
      <rect x="6" y={y - 17} width="230" height="34" rx="9" fill="#fff" stroke="#E4E2DD" /><rect x="12" y={y - 11} width="78" height="22" rx="11" fill="#111111" /><text x="51" y={y + 4} textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill="#fff">{m.id}</text><text x="100" y={y + 4} fontSize="11.5" fill="#111111">{m.who}</text><text x="224" y={y + 5} textAnchor="end" fontSize="15" fontFamily="Doto, monospace" fontWeight="800" fill="#57534E">{m.score}</text></g>); })}
    <circle cx="486" cy={cy} r="46" fill="#F26522" /><circle cx="486" cy={cy} r="55" fill="none" stroke="#F26522" strokeOpacity=".35" strokeDasharray="3 5" className="spin" style={{ transformOrigin: "486px " + cy + "px" }} /><text x="486" y={cy - 8} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff" fillOpacity=".85" letterSpacing="1">FUSED</text><text x="486" y={cy + 20} textAnchor="middle" fontSize="30" fontFamily="Doto, monospace" fontWeight="800" fill="#fff">{score}</text>
  </svg>);
}
