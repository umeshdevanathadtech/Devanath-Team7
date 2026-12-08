/* ---------- primitives ---------- */
const Card = ({ className = "", tone = "light", children, ...r }) => <div className={cx("rounded-[28px]", tone === "dark" ? "glass-dark dots-dark" : "glass", className)} {...r}>{children}</div>;
const TONES = { slate: "bg-ink/[.06] text-slate2", orange: "bg-tangerine-tint text-tangerine-hover", green: "bg-ok/12 text-[#0B0B0C]", red: "bg-risk/10 text-[#D95314]", purple: "bg-fusion/10 text-fusion", ink: "bg-ink text-white", blue: "bg-gemini/10 text-gemini" };
const Pill = ({ tone = "slate", className = "", children }) => <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-medium whitespace-nowrap", TONES[tone], className)}>{children}</span>;
const Label = ({ children, className = "" }) => <div data-sec className={cx("text-[11.5px] font-semibold uppercase tracking-[.08em] text-silver", className)}>{children}</div>;
const Seg = ({ value, onChange, options }) => <div className="inline-flex max-w-full overflow-x-auto no-scrollbar rounded-full bg-ink/[.06] p-1">{options.map((o) => <button key={o.value} onClick={() => onChange(o.value)} className={cx("px-4 h-8 rounded-full text-[13px] font-medium whitespace-nowrap transition", value === o.value ? "bg-white shadow-sm text-ink" : "text-slate2 hover:text-ink")}>{o.label}</button>)}</div>;
const Switch = ({ on, onChange, label }) => <button onClick={() => onChange(!on)} role="switch" aria-checked={on} className="flex items-center gap-3"><span className={cx("relative w-11 h-6 rounded-full transition", on ? "bg-tangerine" : "bg-ink/15")}><span className={cx("absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform", on && "translate-x-5")} /></span><span className="font-medium text-[14px]">{label}</span></button>;
const Bar = ({ pct, color = "#F26522", h = 6 }) => <div className="rounded-full bg-ink/[.07] overflow-hidden" style={{ height: h }}><div className="h-full rounded-full" style={{ width: pct + "%", background: color, transition: "width .8s cubic-bezier(.2,.8,.2,1)" }} /></div>;
const StepHead = ({ n, title, sub, right }) => <div className="flex flex-wrap items-end justify-between gap-4 mb-10"><div><div className="text-[12px] font-semibold uppercase tracking-[.1em] text-tangerine-hover mb-3">Step {n} of 7 · {STAGES7[n - 1].short}</div><h1 className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.05]">{title}</h1>{sub && <p className="text-slate2 text-[16px] mt-2 max-w-[62ch]">{sub}</p>}</div>{right}</div>;
const useCount = (t, ms = 800) => { const [v, setV] = useState(0); useEffect(() => { let r, s; const f = (x) => { s = s || x; const p = Math.min(1, (x - s) / ms); setV(Math.round(t * (1 - Math.pow(1 - p, 3)))); if (p < 1) r = requestAnimationFrame(f); }; r = requestAnimationFrame(f); return () => cancelAnimationFrame(r); }, [t]); return v; };
const nowT = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const audit = (set, who, text) => { toast(text); set((st) => ({ audit: [...st.audit, { id: "AUD-" + (2290 + st.audit.length + 1), who, text, t: nowT() }] })); }
const SHORT = { "IDEA-FUSION-01": "Test-server booking", "IDEA-007": "Hide customer data", "IDEA-004": "Safer database changes" };

function IdeaPicker({ s, set }) {
  return <div className="flex gap-2 overflow-x-auto no-scrollbar mb-7">{topIds.map((id) => <button key={id} onClick={() => set({ selected: id })} className={cx("whitespace-nowrap rounded-full px-4 h-9 text-[13.5px] font-medium border transition", s.selected === id ? "bg-ink text-white border-ink" : "border-ink/12 text-slate2 hover:bg-ink/[.04]")}>#{TOP[id].rank} {SHORT[id]}</button>)}</div>;
}
function StageNav({ n, go, nextOk = true, hint }) {
  return <div className="flex items-center justify-between gap-3 mt-16 pt-8 border-t border-ink/10">
    {n > 1 ? <Btn kind="ghost" onClick={() => go(n - 1)}>← {STAGES7[n - 2].short}</Btn> : <Btn kind="ghost" onClick={() => go(0)}>← Overview</Btn>}
    {n < 7 ? <div className="flex items-center gap-3">{!nextOk && <span className="text-[13px] text-slate2 hidden sm:inline">{hint}</span>}<Btn kind="orange" disabled={!nextOk} onClick={() => go(n + 1)}>Next: {STAGES7[n].short} →</Btn></div> : <Btn kind="orange" onClick={() => go(0)}>Back to overview</Btn>}
  </div>;
}

/* ---------- 1 · Intake ---------- */
function Intake({ s, set, me, go, onFile, openMeeting }) {
  const [text, setText] = useState(""); const [drag, setDrag] = useState(false); const fr = useRef(null); const end = useRef(null); const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  useEffect(() => { end.current && end.current.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [s.hub.length]);
  const later = (f, ms) => tm.current.push(setTimeout(f, ms));
  const push = (...m) => set((st) => ({ hub: [...st.hub, ...m] }));
  const loadBatch = () => { if (s.batch) return push({ from: "raba", kind: "text", text: "The 8-idea batch is already loaded." }); push({ from: "user", kind: "text", text: "Load the InnovateX 8-idea batch." }); later(() => { set({ batch: true }); push({ from: "raba", kind: "batch" }); audit(set, me, "Loaded the 8-idea InnovateX batch"); }, 600); };
  const file = (f) => { if (!f) return; push({ from: "user", kind: "file", name: f.name, size: Math.max(1, Math.round(f.size / 1024)) }); later(() => { push({ from: "raba", kind: "text", text: `Read “${f.name}”. I found 8 idea submissions in the InnovateX format.` }); if (!s.batch) { set({ batch: true }); push({ from: "raba", kind: "batch" }); } }, 700); };
  const submit = (e) => { e.preventDefault(); const t = text.trim(); if (!t) return; setText(""); push({ from: "user", kind: "text", text: t });
    const w = t.replace(/[^\w\s-]/g, "").split(/\s+/).slice(0, 7).join(" "); later(() => { const title = w.charAt(0).toUpperCase() + w.slice(1); set((st) => ({ extra: [...st.extra, { id: "IDEA-NEW-" + (st.extra.length + 1), title, raw: t, by: me }] })); push({ from: "raba", kind: "captured", title, raw: t }); audit(set, me, `Submitted a new idea: “${title}”`); }, 700); };
  const Bubble = ({ children, user }) => <div className={cx("flex gap-3 rise", user && "justify-end")}>{!user && <Spark s={14} />}<div className={cx("max-w-[92%] text-[14.5px]", user ? "rounded-[18px] bg-ink/[.06] px-4 py-2.5" : "")}>{children}</div></div>;
  return (
    <div>
      <StepHead n={1} title={`Hi ${PEOPLE[me].name.split(" ")[0]}, what should we improve?`} sub="Type an idea, drop a file, load the eight submitted ideas, or let RABA 7 listen in on a meeting." />
      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <Card className={cx("flex flex-col min-h-[500px] relative transition", drag && "border-tangerine ring-4 ring-tangerine/15")} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); file(e.dataTransfer.files[0]); }}>
          <div className="flex-1 p-5 space-y-6 overflow-y-auto max-h-[540px]">
            <Bubble><p>Hello — I’m <b>RABA 7</b>. I turn ideas into scored, de-duplicated, buildable proposals.</p>
              <div className="flex flex-wrap gap-2 mt-3"><Btn kind="orange" className="!h-9" onClick={loadBatch}>Load the 8-idea batch</Btn><Btn kind="ghost" className="!h-9" onClick={() => fr.current.click()}>Upload a file</Btn></div></Bubble>
            {s.hub.map((m, i) => {
              if (m.from === "user" && m.kind === "file") return <Bubble key={i} user>📎 <b>{m.name}</b> <span className="text-slate2 text-[12px]">{m.size} KB</span></Bubble>;
              if (m.from === "user") return <Bubble key={i} user>{m.text}</Bubble>;
              if (m.kind === "batch") return <Bubble key={i}><p className="mb-3"><b>8 ideas loaded</b> from 8 people across QA, Dev, DevOps, DBA, PMO and Admin.</p><div className="grid sm:grid-cols-2 gap-2.5">{IDEAS.map((x, j) => <div key={x.id} className="rounded-[20px] tile p-3 rise" style={{ animationDelay: j * 60 + "ms" }}><div className="flex items-center gap-2 mb-1"><span className="font-mono text-[10.5px] text-silver">{x.id}</span><Pill>{x.dept}</Pill></div><div className="text-[13.5px] font-medium leading-snug mb-2">{P(x.id).title}</div><Person id={x.by} size={22} /></div>)}</div></Bubble>;
              if (m.kind === "captured") return <Bubble key={i}><p className="mb-2">Captured as a structured idea:</p><div className="rounded-[20px] tile p-3.5"><div className="flex items-center gap-2 mb-1"><span className="font-mono text-[10.5px] text-silver">NEW</span><Pill tone="orange">Submitted</Pill></div><div className="font-semibold">{m.title}</div><div className="text-[13px] text-slate2">“{m.raw}”</div><div className="text-[12px] text-silver mt-1">The duplicate check runs in the next step.</div></div></Bubble>;
              if (m.kind === "meeting") return <Bubble key={i}><p className="mb-2">From <b>{MEETING.title}</b> I added 3 pain points and linked each to an existing idea:</p><div className="space-y-2">{MEETING.extracted.map((x) => <div key={x.title} className="flex items-center justify-between gap-3 rounded-[20px] tile px-3.5 py-2.5"><span className="font-medium text-[13.5px]">{x.title}</span><Pill tone={x.tone}>{x.maps}</Pill></div>)}</div></Bubble>;
              return <Bubble key={i}>{m.text}</Bubble>;
            })}
            <div ref={end} />
          </div>
          {drag && <div className="absolute inset-3 rounded-[20px] border-2 border-dashed border-tangerine bg-tangerine-tint/80 grid place-items-center text-tangerine-hover font-semibold">Drop the file to read it</div>}
          <form onSubmit={submit} className="p-4 border-t border-ink/8 flex items-center gap-2">
            <input ref={fr} type="file" className="hidden" onChange={(e) => file(e.target.files[0])} />
            <button type="button" onClick={() => fr.current.click()} className="h-10 w-10 shrink-0 rounded-full border border-ink/12 text-slate2 hover:text-tangerine hover:border-tangerine" aria-label="Attach a file"><Icon n="plus" s={16} /></button>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe a problem or idea…" className="flex-1 h-10 rounded-full border border-ink/12 px-5 outline-none focus:border-tangerine/60" />
            <Btn kind="dark" type="submit">Send</Btn>
          </form>
        </Card>
        <div className="space-y-6">
          <Card className="p-5"><Label className="mb-2">Meeting capture</Label><div className="font-semibold mb-1">RABA 7 in your calls</div><p className="text-[13.5px] text-slate2 mb-4">It joins a Teams or Meet call, listens for pain points and turns them into idea cards.</p><Btn kind="orange" onClick={openMeeting} className="w-full">Invite RABA 7 to a meeting</Btn></Card>
          <Card className="p-5"><Label className="mb-3">In the queue</Label><div className="dot-font text-[48px] leading-none">{(s.batch ? 8 : 0) + s.extra.length}</div><div className="text-[13px] text-slate2 mb-3">ideas waiting</div>{s.extra.map((x) => <div key={x.id} className="text-[13px] py-1.5 border-t border-ink/8 flex items-center gap-2"><Pill tone="orange">New</Pill><span className="truncate">{x.title}</span></div>)}</Card>
        </div>
      </div>
      <StageNav n={1} go={go} nextOk={s.batch} hint="Load the 8-idea batch to continue" />
    </div>
  );
}

/* ---------- 2 · Breakdown & fuse ---------- */
function Breakdown({ s, set, go, me }) {
  const [fusing, setFusing] = useState(false);
  const fuse = () => { setFusing(true); setTimeout(() => { set({ fused: true }); setFusing(false); audit(set, me, "Fused IDEA-001, 002 and 003 into IDEA-FUSION-01"); }, 900); };
  const route = { "IDEA-004": <Pill tone="orange">Top 3 · #3</Pill>, "IDEA-005": <Pill tone="green">Quick win</Pill>, "IDEA-006": <Pill>Facilities</Pill>, "IDEA-007": <Pill tone="orange">Top 3 · #2</Pill>, "IDEA-008": <Pill tone="orange">Rescue clinic · 34%</Pill> };
  const rows = s.fused ? IDEAS.filter((i) => !DUP_IDS.includes(i.id)) : IDEAS;
  return (
    <div>
      <StepHead n={2} title="Every idea, side by side" sub="RABA 7 reads each idea for its problem, how it works, effort and impact — and spots ideas that are really the same idea." />
      {!s.fused ? (
        <Card className="p-5 mb-6 flex flex-wrap items-center gap-6 border-l-4 !border-l-fusion">
          <div className="flex-1 min-w-[240px]"><div className="flex items-center gap-2"><b>Three ideas say the same thing</b><Pill tone="purple">84% overlap</Pill></div><p className="text-slate2 text-[13.5px] mt-1">IDEA-001 (QA), 002 (Dev) and 003 (DevOps) all describe test-server collisions — booking, scheduling and locking the same server.</p></div>
          <AvatarStack ids={["rohan", "meera", "karthik"]} />
          <Btn kind="orange" onClick={fuse} disabled={fusing}>{fusing ? "Joining…" : "Join overlapping ideas"}</Btn>
        </Card>
      ) : (
        <Card className="p-5 mb-6 pop bg-fusion/[.04] border-fusion/25"><div className="flex flex-wrap items-center gap-6"><Pill tone="ink">#1</Pill><div className="flex-1 min-w-[240px]"><div className="font-mono text-[11px] text-slate2">IDEA-FUSION-01 · joined from IDEA-001 + 002 + 003</div><div className="text-[19px] font-semibold">{titleOf("IDEA-FUSION-01")}</div></div><AvatarStack ids={["rohan", "meera", "karthik"]} size={32} /><div className="text-[12px] leading-tight"><b>Co-authors</b><br /><span className="text-slate2">Rohan · Meera · Karthik</span></div></div></Card>
      )}
      <Card className="overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-left text-[13.5px] min-w-[900px]">
        <thead><tr className="text-[11px] uppercase tracking-[.06em] text-silver">{["Idea & submitter", "The problem", "How it works", "Effort", "Expected impact", s.fused ? "Route" : ""].map((h, i) => <th key={i} className="px-5 py-3.5 font-semibold">{h}</th>)}</tr></thead>
        <tbody>
          {s.fused && <tr className="bg-fusion/[.04] border-t border-ink/8 pop"><td className="px-5 py-4 align-top"><div className="font-mono text-[10.5px] text-fusion">IDEA-FUSION-01</div><div className="font-semibold mb-2">{titleOf("IDEA-FUSION-01")}</div><AvatarStack ids={["rohan", "meera", "karthik"]} size={24} /></td><td className="px-5 py-4 align-top text-slate2">{P("IDEA-FUSION-01").problem}</td><td className="px-5 py-4 align-top text-slate2">{P("IDEA-FUSION-01").fix}</td><td className="px-5 py-4 align-top"><Pill>Medium</Pill></td><td className="px-5 py-4 align-top text-slate2">{P("IDEA-FUSION-01").win}</td><td className="px-5 py-4 align-top"><Pill tone="orange">Top 3 · #1</Pill></td></tr>}
          {rows.map((i) => { const dup = !s.fused && DUP_IDS.includes(i.id); return (
            <tr key={i.id} className={cx("border-t border-ink/8 transition-all duration-500", dup && "bg-fusion/[.05]", fusing && dup && "opacity-30 scale-[.99]")}>
              <td className="px-5 py-4 align-top"><div className="flex items-center gap-2"><span className="font-mono text-[10.5px] text-silver">{i.id}</span>{dup && <Pill tone="purple">84% overlap</Pill>}</div><div className="font-semibold mb-2">{P(i.id).title}</div><Person id={i.by} size={24} sub={PEOPLE[i.by].role} /></td>
              <td className="px-5 py-4 align-top text-slate2">{P(i.id).problem || i.problem}</td><td className="px-5 py-4 align-top text-slate2">{P(i.id).fix || i.mechanism}</td><td className="px-5 py-4 align-top"><Pill>{i.effort}</Pill></td><td className="px-5 py-4 align-top text-slate2">{i.impact}</td><td className="px-5 py-4 align-top">{s.fused && route[i.id]}</td></tr>); })}
          {s.extra.map((x) => <tr key={x.id} className="border-t border-ink/8 bg-tangerine-tint/40"><td className="px-5 py-4 align-top"><div className="font-mono text-[10.5px] text-silver">{x.id}</div><div className="font-semibold mb-2">{x.title}</div><Person id={x.by} size={24} /></td><td className="px-5 py-4 align-top text-slate2" colSpan={4}>“{x.raw}”</td><td className="px-5 py-4 align-top"><Pill tone="orange">New</Pill></td></tr>)}
        </tbody></table></div></Card>
      <StageNav n={2} go={go} nextOk={s.fused} hint="Join the overlapping ideas to continue" />
    </div>
  );
}

/* ---------- 3 · Refine & score (with Rescue clinic) ---------- */
function Rescue({ s, set, me }) {
  const [shown, setShown] = useState(s.rescued ? 3 : 0);
  const run = () => { RESCUE.questions.forEach((_, i) => setTimeout(() => setShown(i + 1), 650 * (i + 1))); setTimeout(() => { set({ rescued: true }); audit(set, me, "IDEA-008 rescued: 34 → 86"); }, 650 * 3 + 300); };
  return (
    <Card className="p-6 sm:p-8 rise">
      <div className="flex flex-wrap items-center gap-6"><Ring v={s.rescued ? RESCUE.to : RESCUE.from} size={104} sw={7} />
        <div className="flex-1 min-w-[240px]"><div className="flex items-center gap-2 mb-1"><span className="font-mono text-[11px] text-silver">IDEA-008</span>{s.rescued ? <Pill tone="green">Promoted to review</Pill> : <Pill tone="orange">Rescue clinic</Pill>}</div>
          <div className="text-[21px] font-semibold tracking-tight">{s.rescued ? RESCUE.newTitle : "“App Idea”"}</div>
          <p className="text-slate2 text-[14px] mt-1">{s.rescued ? "Now specific, measurable and owned — from 34 to 86." : "Too vague to rank, but not rejected. RABA 7 asks the submitter three questions."}</p><div className="mt-3"><Person id={RESCUE.by} size={30} /></div></div>
        {!s.rescued && <Btn kind="orange" onClick={run} disabled={shown > 0}>{shown > 0 ? "Collecting answers…" : "Get the submitter’s answers"}</Btn>}</div>
      <div className="grid md:grid-cols-3 gap-3 mt-6">{RESCUE.questions.map((x, i) => <div key={i} className="rounded-[20px] tile p-4"><div className="flex gap-2.5"><span className="w-6 h-6 shrink-0 rounded-full bg-tangerine text-white grid place-items-center text-[11px] font-bold">{i + 1}</span><span className="font-semibold text-[13.5px]">{x.q}</span></div>{i < shown && <div className="mt-3 flex gap-2 rise"><Avatar id="nikhil" size={22} /><span className="text-[13px] text-slate2">{x.a}</span></div>}</div>)}</div>
    </Card>
  );
}
function Refine({ s, set, go, me }) {
  const [tab, setTab] = useState(s.selected); const [runs, setRuns] = useState(200);
  const choose = (v) => { setTab(v); if (TOP[v]) set({ selected: v }); };
  const idea = TOP[tab]; const improved = idea && !!s.improved[idea.id];
  const base = idea && (s.mode === "manual" ? idea.brains[s.brain].score : idea.confidence);
  const conf = idea && Math.min(99, base + (improved ? idea.boosted - idea.confidence : 0));
  const cost = idea && Math.round(idea.compute.baseCost * (runs / 200) * (improved ? 1.15 : 1));
  const tabs = [...topIds.map((id) => ({ v: id, l: `#${TOP[id].rank} ${SHORT[id]}` })), { v: "IDEA-008", l: "Rescue clinic" }];
  return (
    <div>
      <StepHead n={3} title="Sharpen the idea, then score it" sub="Three AI models score each top idea. Let RABA 7 choose the model, or pick one yourself, then apply its improvements."
        right={<div className="flex flex-col items-start sm:items-end gap-2"><Seg value={s.mode} onChange={(v) => set({ mode: v })} options={[{ value: "auto", label: "Auto — RABA 7 chooses" }, { value: "manual", label: "I choose the model" }]} />
          {s.mode === "manual" && <div className="flex gap-1.5 pop">{Object.entries(BRAINS).map(([k, b]) => <button key={k} onClick={() => set({ brain: k })} className={cx("flex items-center gap-1.5 rounded-full px-3 h-8 text-[12.5px] font-medium border", s.brain === k ? "bg-white" : "border-transparent text-slate2 hover:bg-ink/[.05]")} style={s.brain === k ? { borderColor: b.color, color: b.color } : {}}><span className="h-2 w-2 rounded-full" style={{ background: b.color }} />{b.name}</button>)}</div>}</div>} />
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-7">{tabs.map((t) => <button key={t.v} onClick={() => choose(t.v)} className={cx("whitespace-nowrap rounded-full px-4 h-9 text-[13.5px] font-medium border", tab === t.v ? "bg-ink text-white border-ink" : "border-ink/12 text-slate2 hover:bg-ink/[.04]")}>{t.l}</button>)}</div>
      {tab === "IDEA-008" ? <Rescue s={s} set={set} me={me} /> : (
        <div key={idea.id} className="space-y-6 rise">
          <Card className="p-6 sm:p-8 bg-tangerine-tint/50 border-tangerine/20"><div className="flex flex-wrap items-center gap-2 mb-3"><Pill tone="ink">#{idea.rank}</Pill><span className="font-mono text-[11px] text-silver">{idea.id}</span><AvatarStack ids={idea.authors} size={24} /><Pill tone={improved ? "orange" : "slate"} className="ml-auto">{improved ? "Improved version" : "Original version"}</Pill></div>
            <h2 className="text-[22px] font-semibold tracking-tight mb-4">{P(idea.id).title}</h2>
            <div className="grid md:grid-cols-3 gap-6">{[["What it is", idea.brief.what], ["Why it wins", idea.brief.why], ["Target results", idea.brief.kpi]].map(([k, v]) => <div key={k}><Label className="!text-tangerine-hover mb-1">{k}</Label><p className="font-medium text-[14.5px]">{v}</p></div>)}</div></Card>
          <div className="grid md:grid-cols-3 gap-6">
            <Card tone="dark" className="p-6 sm:p-8 sm:p-8 flex items-center gap-6"><Ring v={conf} size={96} sw={7} dark /><div><Label>Score</Label><div className="text-[13px] text-slate2 mt-1">{s.mode === "manual" ? `${BRAINS[s.brain].name} only` : "Blend of all three models"}</div>{improved && <Pill tone="orange" className="mt-2">+{idea.boosted - idea.confidence} boost</Pill>}</div></Card>
            <Card className="p-6 sm:p-8"><Label>Still useful in 3 years</Label><div className="flex items-baseline gap-1 mt-2"><span className="dot-font text-[48px] leading-none">{idea.futureProof}</span><span className="text-silver">/ 10</span></div><div className="flex gap-1 mt-3">{Array.from({ length: 10 }, (_, i) => <span key={i} className={cx("h-2 flex-1 rounded-full", i < idea.futureProof ? "bg-tangerine" : "bg-ink/[.08]")} />)}</div></Card>
            <Card className="p-6 sm:p-8"><Label>AI helpers & daily cost</Label><div className="font-semibold mt-2">{idea.compute.agents.length} helper{idea.compute.agents.length > 1 ? "s" : ""} · about <span className="text-tangerine-hover">${cost}</span>/day</div><div className="flex flex-wrap gap-1.5 mt-2">{idea.compute.agents.map((a) => <Pill key={a} tone="ink">{a}</Pill>)}</div>
              <div className="mt-4 flex items-center gap-3 text-[12.5px] text-slate2"><span className="whitespace-nowrap">{runs} runs/day</span><input type="range" min="50" max="1000" step="50" value={runs} onChange={(e) => setRuns(+e.target.value)} className="flex-1 accent-[#F26522]" aria-label="Runs per day" /></div></Card>
          </div>
          <div className="grid md:grid-cols-3 gap-6">{Object.entries(BRAINS).map(([k, b]) => { const active = s.mode === "auto" || s.brain === k; return (
            <Card key={k} className={cx("p-5 border-t-[3px] transition", !active && "opacity-40 grayscale")} style={{ borderTopColor: b.color }}><div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: b.color }} /><b>{b.name}</b><span className="text-[12px] text-silver">{b.lens}</span></div><span className="dot-font text-[30px]" style={{ color: b.color }}>{idea.brains[k].score}</span></div><p className="text-[13.5px] text-slate2 mt-2">{idea.brains[k].note}</p></Card>); })}</div>
          <Card className={cx("p-6 transition", improved && "border-tangerine/40 ring-4 ring-tangerine/10")}>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5"><div><Label>Make it stronger</Label><div data-sec className="text-[18px] font-semibold">Improvements RABA 7 suggests</div></div><Switch on={improved} onChange={(v) => { set((st) => ({ improved: { ...st.improved, [idea.id]: v } })); if (v) audit(set, me, `Applied improvements to ${idea.id}`); }} label="Apply improvements" /></div>
            <div className="space-y-2.5">{idea.spec.map((x, i) => <div key={i} className="grid md:grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-[20px] tile px-4 py-3"><span className={cx("text-[13.5px] transition", improved ? "text-silver line-through" : "font-medium")}>{x.base}</span><span className={cx("text-tangerine transition", improved ? "opacity-100" : "opacity-20")}>→</span><span className={cx("text-[13.5px] font-semibold transition-all duration-500", improved ? "opacity-100" : "opacity-0 -translate-x-2")}>{x.up}</span></div>)}</div></Card>
        </div>)}
      <StageNav n={3} go={go} />
    </div>
  );
}

/* ---------- 4 · Risks & library (+ committee) ---------- */
function Committee({ s, set, idea, me, isAdmin }) {
  const [text, setText] = useState(""); const status = s.status[idea.id] || "Under Review"; const comments = s.comments[idea.id] || [];
  const post = (e) => { e.preventDefault(); if (!text.trim()) return; set((st) => ({ comments: { ...st.comments, [idea.id]: [...(st.comments[idea.id] || []), { who: me, text: text.trim(), tag: isAdmin ? "Committee" : "Submitter note" }] } })); setText(""); };
  const decide = (v) => { set((st) => ({ status: { ...st.status, [idea.id]: v }, comments: { ...st.comments, [idea.id]: [...(st.comments[idea.id] || []), { who: me, text: `Status changed to ${v}.`, tag: "Decision" }] } })); audit(set, me, `${idea.id} marked “${v}”`); };
  const flow = ["Submitted", "Under Review", "Approved"]; const idx = status === "Approved" ? 3 : flow.indexOf(status);
  return (
    <Card className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5"><div><Label>Committee</Label><div data-sec className="text-[18px] font-semibold">Review & decision</div></div><StatusPill s={status} /></div>
      <div className="flex items-center gap-2 mb-5">{flow.map((f, i) => <React.Fragment key={f}><div className={cx("flex items-center gap-2 text-[13px] font-medium", idx >= i ? "text-ink" : "text-silver")}><span className={cx("h-6 w-6 rounded-full grid place-items-center text-[11px]", idx > i ? "bg-ok text-white" : idx === i ? "bg-tangerine text-white" : "bg-ink/[.07]")}>{idx > i ? "✓" : i + 1}</span><span className="hidden sm:inline">{f}</span></div>{i < 2 && <div className={cx("flex-1 h-[3px] rounded-full", idx > i ? "bg-ok" : "bg-ink/[.07]")} />}</React.Fragment>)}</div>
      {isAdmin ? <div className="flex flex-wrap gap-2 mb-5">{["Under Review", "Approved", "Needs Revision", "Parked"].map((v) => <Btn key={v} kind={v === "Approved" ? "orange" : "ghost"} className="!h-9" disabled={status === v} onClick={() => decide(v)}>{v}</Btn>)}</div> : <p className="text-[13px] text-slate2 mb-5">🔒 Only the leader changes the status. You can leave notes for reviewers.</p>}
      <div className="space-y-2.5 mb-4 max-h-64 overflow-y-auto">{comments.map((c, i) => <div key={i} className="flex gap-3 rounded-[20px] tile p-3 rise"><Avatar id={c.who} size={32} /><div className="min-w-0"><div className="flex items-center gap-2 flex-wrap"><b className="text-[13.5px]">{PEOPLE[c.who].name}</b><Pill tone={c.tag === "Decision" ? "orange" : c.tag === "Committee" ? "ink" : "slate"}>{c.tag}</Pill></div><p className="text-[13.5px] text-slate2 mt-0.5">{c.text}</p></div></div>)}</div>
      <form onSubmit={post} className="flex gap-2"><input value={text} onChange={(e) => setText(e.target.value)} placeholder={isAdmin ? "Add committee feedback…" : "Add a note for reviewers…"} className="flex-1 h-10 rounded-full border border-ink/12 px-5 outline-none focus:border-tangerine/60" /><Btn kind="dark" type="submit">Post</Btn></form>
    </Card>
  );
}
function VaultContent({ idea }) {
  const key = { "IDEA-FUSION-01": "OPS-884", "IDEA-007": "SEC-AUDIT-109", "IDEA-004": "JIRA-DB-412" };
  const tickets = Object.values(TOP).flatMap((t) => t.vault.tickets.map((x) => ({ ...x, idea: t.id }))).sort((a, b) => (a.idea === idea.id ? -1 : b.idea === idea.id ? 1 : 0)).slice(0, 5);
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="space-y-2.5"><Label>Matching tickets</Label>{tickets.map((t) => <div key={t.id} className={cx("rounded-2xl border p-3.5", t.idea === idea.id ? "border-tangerine/40" : "border-ink/10")}><div className="flex items-center gap-2 flex-wrap"><span className="font-mono text-[12px] font-medium">{t.id}</span><Pill tone={t.tag === "Incident" || t.tag === "Audit" ? "red" : "slate"}>{t.tag}</Pill>{key[idea.id] === t.id && <Pill tone="orange">Best match</Pill>}<span className="ml-auto text-[11.5px] text-silver">{t.status}</span></div><div className="text-[13.5px] mt-1">{t.title}</div></div>)}</div>
      <div className="space-y-2.5"><Label>Code the company already has</Label>{idea.vault.code.map((c) => <div key={c.path} className="rounded-2xl overflow-hidden border border-ink/10"><div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white"><div className="font-mono text-[11.5px] truncate"><span className="text-slate2">{c.repo}/</span>{c.path}</div><div className="flex gap-1.5 shrink-0"><Pill>{c.lang}</Pill><Pill tone="green">saves {c.weeks} wk</Pill></div></div><pre className="bg-ink text-[#F9FAFB] font-mono text-[11.5px] leading-relaxed px-4 py-3 overflow-x-auto">{c.snippet}</pre></div>)}</div>
    </div>
  );
}
function RiskVault({ s, set, me, isAdmin, go }) {
  const idea = TOP[s.selected]; const unlocked = isAdmin || s.vaultApproved;
  useEffect(() => { if (unlocked && !s.vaultSeen) set({ vaultSeen: true }); }, [unlocked]);
  return (
    <div>
      <StepHead n={4} title="What could go wrong — and what we already have" sub="First a six-month ‘what if it fails’ review. Then a search through the company’s tickets and code. The library needs the leader’s approval." />
      <IdeaPicker s={s} set={set} />
      <Card className="p-6 sm:p-8 mb-6"><div className="flex items-center gap-3 mb-5"><div className="h-10 w-10 rounded-xl bg-risk/10 text-risk grid place-items-center font-bold">!</div><div><Label>Looking six months ahead</Label><div data-sec className="text-[18px] font-semibold">What could go wrong, and the fix</div></div></div>
        <div className="grid md:grid-cols-3 gap-4">{idea.risks.map((r, i) => <div key={i} className="rounded-[20px] tile p-4"><div className="text-[13.5px] font-semibold text-[#D95314]">If: {r.risk}</div><div className="h-px bg-ink/10 my-3" /><div className="text-[13.5px]"><span className="text-[#0B0B0C] font-semibold">Safeguard: </span>{r.fix}</div></div>)}</div></Card>
      <Card className="p-6 sm:p-8 mb-6 relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5"><div className="flex items-center gap-3"><Pill tone="ink">Library</Pill><div data-sec className="text-[18px] font-semibold">Company tickets & code</div></div>{unlocked ? <Pill tone="green">🔓 {isAdmin ? "Leader access" : "Access granted by Vikramaditya Nair"}</Pill> : <Pill>🔒 Restricted</Pill>}</div>
        <div className={cx("transition-all duration-500", !unlocked && "blur-md select-none pointer-events-none opacity-70")} aria-hidden={!unlocked}><VaultContent idea={idea} /></div>
        {!unlocked && <div className="absolute inset-0 top-20 grid place-items-center p-6"><div className="rounded-[24px] bg-white border border-ink/10 shadow-[0_20px_50px_-15px_rgba(17,24,39,.35)] p-7 max-w-md text-center pop">
          <div className="h-14 w-14 mx-auto rounded-[20px] glass-dark grid place-items-center text-[22px] mb-3">🔒</div><div data-sec className="text-[18px] font-semibold">Tickets and code are protected</div><p className="text-slate2 text-[14px] mt-1">RABA 7 found matches, but members need the leader’s approval to see internal tickets and source code.</p>
          {!s.vaultRequested ? <Btn kind="dark" className="mt-5" onClick={() => { set({ vaultRequested: true }); audit(set, me, "Requested library access"); }}>Request library access</Btn>
            : <div className="mt-5 space-y-4"><div className="flex items-center justify-center gap-2 text-[13.5px]"><Avatar id="vikram" size={26} /><span>Request sent to <b>Vikramaditya Nair</b></span></div><div className="flex justify-center"><Switch on={false} onChange={() => { set({ vaultApproved: true }); audit(set, "vikram", `Granted library access to ${PEOPLE[me].name}`); }} label="Demo: approve as the leader" /></div></div>}</div></div>}
      </Card>
      {unlocked && <Committee s={s} set={set} idea={idea} me={me} isAdmin={isAdmin} />}
      <StageNav n={4} go={go} />
    </div>
  );
}

/* ---------- 5 · Pipeline & pod ---------- */
function Pipeline({ s, set, isAdmin, go, me }) {
  const idea = TOP[s.selected]; const [view, setView] = useState("vault"); const scratch = weeks(idea, "scratch"), vault = weeks(idea, "vault"); const colors = ["bg-slate2", "bg-tangerine", "bg-tangerine-soft", "bg-silver"];
  const saved = useCount(scratch - vault);
  return (
    <div>
      <StepHead n={5} title="Plan the build and staff it" sub="Compare building from scratch with reusing company code, then see the best-matched team." />
      <IdeaPicker s={s} set={set} />
      <Card className="p-6 sm:p-8 mb-6"><div className="flex flex-wrap items-center justify-between gap-4 mb-6"><div><Label>Four-phase roadmap</Label><div data-sec className="text-[18px] font-semibold">From scratch vs. reusing company code</div></div><Seg value={view} onChange={setView} options={[{ value: "scratch", label: `From scratch · ${scratch} wks` }, { value: "vault", label: `Reusing code · ${vault} wks` }]} /></div>
        <div className="grid md:grid-cols-[1fr_190px] gap-6 items-center"><div className="space-y-4">{[["scratch", "From scratch"], ["vault", "Reusing company code"]].map(([k, l]) => <div key={k} className={cx("transition-opacity", view === k ? "opacity-100" : "opacity-40")}><div className="flex justify-between text-[12.5px] font-semibold mb-1.5"><span>{l}</span><span>{k === "scratch" ? scratch : vault} weeks</span></div><div className="flex gap-1 h-10">{idea.phases.map((p, i) => <div key={p.name} className={cx(colors[i], "rounded-xl text-white text-[11px] font-semibold flex items-center px-2.5 overflow-hidden whitespace-nowrap")} style={{ width: (p[k] / scratch) * 100 + "%", transition: "width .6s" }} title={`${p.name}: ${p[k]} weeks`}>{p.name} · {p[k]}w</div>)}</div></div>)}</div>
          <div className="rounded-[28px] glass-dark dots-dark p-5 text-center"><div className="dot-font text-[64px] leading-none text-tangerine">{saved}</div><div className="font-semibold mt-1">weeks saved</div><div className="text-[12px] text-white/60 mt-1">by reusing ADTECH code</div></div></div></Card>
      <Card className="p-6 sm:p-8"><div className="flex flex-wrap items-center justify-between gap-3 mb-5"><div><Label>Auto-assembled</Label><div data-sec className="text-[18px] font-semibold">Matched team</div></div>{s.podConfirmed ? <Pill tone="green">✓ Team confirmed · invites sent</Pill> : isAdmin ? <Btn kind="orange" onClick={() => { set({ podConfirmed: true }); audit(set, me, "Confirmed the delivery team and sent invites"); }}>Confirm team & notify</Btn> : <Pill>Waiting for the leader</Pill>}</div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">{POD.map((m, i) => <div key={m.who} className="rounded-[20px] tile p-5 flex flex-col gap-3 rise" style={{ animationDelay: i * 80 + "ms" }}><div className="flex items-center gap-3"><Avatar id={m.who} size={50} /><div className="min-w-0"><div className="font-semibold truncate">{PEOPLE[m.who].name}</div><div className="text-[12px] text-tangerine-hover font-medium">{m.role}</div></div></div><div><div className="flex justify-between text-[12px] mb-1"><span className="text-slate2">Skill match</span><b>{m.match}%</b></div><Bar pct={m.match} /></div><div className="flex flex-wrap gap-1.5">{m.tags.map((t) => <Pill key={t}>{t}</Pill>)}</div><div className={cx("flex items-center gap-2 text-[12.5px] font-medium", m.bandwidth === "Available" ? "text-[#0B0B0C]" : "text-tangerine-hover")}><span className={cx("h-2 w-2 rounded-full", m.bandwidth === "Available" ? "bg-ok" : "bg-tangerine")} />{m.bandwidth}</div></div>)}</div></Card>
      <StageNav n={5} go={go} />
    </div>
  );
}
Object.assign(window, { Card, Pill, Label, Seg, Switch, Bar, StepHead, useCount, nowT, audit, SHORT, IdeaPicker, StageNav, Intake, Breakdown, Refine, Rescue, Committee, RiskVault, Pipeline });
