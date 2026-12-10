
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
  return (<div><svg viewBox="0 0 640 176" width="100%" className="max-h-[200px]" role="img" aria-label="Database loop: reuse flows in, impact flows out to the project manager, learnings return to the database">
    <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#44403C" /></marker><marker id="ao" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#F26522" /></marker></defs>
    <g><rect x="6" y="30" width="184" height="66" rx="16" fill="#fff" stroke="#E4E2DD" /><g transform="translate(22 50)"><path d="M2 5c0-2 4-3.5 9-3.5S20 3 20 5s-4 3.5-9 3.5S2 7 2 5zM2 5v8c0 2 4 3.5 9 3.5s9-1.5 9-3.5V5" fill="none" stroke="#44403C" strokeWidth="1.6" /></g><text x="54" y="60" fontSize="12.5" fontWeight="700" fill="#44403C">AdTech Database</text><text x="54" y="77" fontSize="10.5" fill="#57534E">code · tickets · meetings</text></g>
    <g><circle cx="320" cy="63" r="42" fill="#F26522" /><circle cx="320" cy="63" r="48" fill="none" stroke="#F26522" strokeOpacity=".3" strokeDasharray="3 5" className="spin" style={{ transformOrigin: "320px 63px" }} /><text x="320" y="60" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#fff">THIS IDEA</text><text x="320" y="77" textAnchor="middle" fontSize="11.5" fill="#fff" fillOpacity=".9">{idea}</text></g>
    <g><rect x="450" y="30" width="184" height="66" rx="16" fill="#44403C" /><g transform="translate(468 48)"><circle cx="10" cy="6" r="4.5" fill="none" stroke="#fff" strokeWidth="1.6" /><path d="M2 20a8 8 0 0116 0" fill="none" stroke="#fff" strokeWidth="1.6" /></g><text x="500" y="60" fontSize="12.5" fontWeight="700" fill="#fff">Project Manager</text><text x="500" y="77" fontSize="10.5" fill="#fff" fillOpacity=".75">{target}</text></g>
    <path d="M198 63 H268" stroke="#44403C" strokeWidth="1.6" strokeDasharray="5 4" className="flow" markerEnd="url(#ah)" fill="none" /><text x="233" y="52" textAnchor="middle" fontSize="10" letterSpacing=".3" fill="#57534E">REUSE IN</text>
    <path d="M376 63 H442" stroke="#F26522" strokeWidth="1.8" strokeDasharray="5 4" className="flow" markerEnd="url(#ao)" fill="none" /><text x="409" y="52" textAnchor="middle" fontSize="10" letterSpacing=".3" fill="#C2410C">IMPACT OUT</text>
    <path d="M542 100 V124 Q542 140 526 140 H114 Q98 140 98 124 V103" stroke="#44403C" strokeOpacity=".45" strokeWidth="1.4" strokeDasharray="5 4" className="flow slow" markerEnd="url(#ah)" fill="none" /><text x="320" y="162" textAnchor="middle" fontSize="10.5" letterSpacing=".6" fill="#57534E">LEARNINGS RETURN TO THE DATABASE</text>
  </svg></div>);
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
