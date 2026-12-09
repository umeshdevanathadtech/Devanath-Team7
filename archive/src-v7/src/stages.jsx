/* ---------- primitives ---------- */
const Card = ({ className = "", tone = "light", children, ...r }) => <div className={cx("rounded-[28px]", tone === "dark" ? "glass-dark dots-dark" : "glass", className)} {...r}>{children}</div>;
const TONES = { slate: "bg-ink/[.06] text-slate2", orange: "bg-tangerine-tint text-tangerine-hover", green: "bg-ok/12 text-[#0B0B0C]", red: "bg-risk/10 text-[#D95314]", purple: "bg-fusion/10 text-fusion", ink: "bg-ink text-white", blue: "bg-gemini/10 text-gemini" };
const Pill = ({ tone = "slate", className = "", children }) => <span className={cx("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-medium whitespace-nowrap", TONES[tone], className)}>{children}</span>;
const Label = ({ children, className = "" }) => <div data-sec className={cx("text-[11.5px] font-semibold uppercase tracking-[.08em] text-silver", className)}>{children}</div>;
const Seg = ({ value, onChange, options }) => <div className="inline-flex max-w-full overflow-x-auto no-scrollbar rounded-full bg-ink/[.06] p-1">{options.map((o) => <button key={o.value} onClick={() => onChange(o.value)} className={cx("px-4 h-8 rounded-full text-[13px] font-medium whitespace-nowrap transition", value === o.value ? "bg-white shadow-sm text-ink" : "text-slate2 hover:text-ink")}>{o.label}</button>)}</div>;
const Switch = ({ on, onChange, label }) => <button onClick={() => onChange(!on)} role="switch" aria-checked={on} className="flex items-center gap-3"><span className={cx("relative w-11 h-6 rounded-full transition", on ? "bg-tangerine" : "bg-ink/15")}><span className={cx("absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform", on && "translate-x-5")} /></span><span className="font-medium text-[14px]">{label}</span></button>;
const Bar = ({ pct, color = "#F26522", h = 6 }) => <div className="rounded-full bg-ink/[.07] overflow-hidden" style={{ height: h }}><div className="h-full rounded-full" style={{ width: pct + "%", background: color, transition: "width .8s cubic-bezier(.2,.8,.2,1)" }} /></div>;
const StepHead = ({ n, title, sub, right }) => <div className="flex flex-wrap items-end justify-between gap-4 mb-10"><div><div className="text-[12px] font-semibold uppercase tracking-[.1em] text-tangerine-hover mb-3">Step {n} of 6 · {STEPS6[n - 1].short}</div><h1 className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12]">{title}</h1>{sub && <p className="text-slate2 text-[16px] mt-3 max-w-[62ch]">{sub}</p>}</div>{right}</div>;
const useCount = (t, ms = 800) => { const [v, setV] = useState(0); useEffect(() => { let r, s; const f = (x) => { s = s || x; const p = Math.min(1, (x - s) / ms); setV(Math.round(t * (1 - Math.pow(1 - p, 3)))); if (p < 1) r = requestAnimationFrame(f); }; r = requestAnimationFrame(f); return () => cancelAnimationFrame(r); }, [t]); return v; };
const nowT = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const audit = (set, who, text) => { toast(text); set((st) => ({ audit: [...st.audit, { id: "AUD-" + (2290 + st.audit.length + 1), who, text, t: nowT() }] })); }
const SHORT = { "IDEA-FUSION-01": "Test-server booking", "IDEA-007": "Hide customer data", "IDEA-004": "Safer database changes" };

function StageNav({ n, go, nextOk = true, hint }) {
  return <><div className="mt-12"><StepWhy n={n} /></div><div className="flex items-center justify-between gap-3 mt-10 pt-8 border-t border-ink/10">
    <Btn kind="ghost" onClick={() => go(n - 1)}>← {n > 1 ? STEPS6[n - 2].short : "Dashboard"}</Btn>
    {n < 6 ? <div className="flex items-center gap-3">{!nextOk && <span className="text-[13px] text-slate2 hidden sm:inline">{hint}</span>}<Btn kind="orange" disabled={!nextOk} onClick={() => go(n + 1)}>Next: {STEPS6[n].short} →</Btn></div> : <Btn kind="orange" onClick={() => go(0)}>Back to dashboard</Btn>}
  </div></>;
}

/* ---------- 3 · Refine & score (with Rescue clinic) ---------- */
function Rescue({ s, set, me, bare }) {
  const [shown, setShown] = useState(s.rescued ? 3 : 0);
  const run = () => { RESCUE.questions.forEach((_, i) => setTimeout(() => setShown(i + 1), 650 * (i + 1))); setTimeout(() => { set({ rescued: true }); audit(set, me, "IDEA-008 rescued: 34 → 86"); }, 650 * 3 + 300); };
  return (
    <Card className={cx("p-6 sm:p-8 rise", bare && "!bg-transparent !border-0 !shadow-none !p-2")}>
      <div className="flex flex-wrap items-center gap-6"><Ring v={s.rescued ? RESCUE.to : RESCUE.from} size={104} sw={7} />
        <div className="flex-1 min-w-[240px]"><div className="flex items-center gap-2 mb-1"><span className="font-mono text-[11px] text-silver">IDEA-008</span>{s.rescued ? <Pill tone="green">Promoted to review</Pill> : <Pill tone="orange">Rescue clinic</Pill>}</div>
          <div className="text-[21px] font-semibold tracking-tight">{s.rescued ? RESCUE.newTitle : "“App Idea”"}</div>
          <p className="text-slate2 text-[14px] mt-1">{s.rescued ? "Now specific, measurable and owned — from 34 to 86." : "Too vague to rank, but not rejected. RABA 7 asks the submitter three questions."}</p><div className="mt-3"><Person id={RESCUE.by} size={30} /></div></div>
        {!s.rescued && <Btn kind="orange" onClick={run} disabled={shown > 0}>{shown > 0 ? "Collecting answers…" : "Get the submitter’s answers"}</Btn>}</div>
      <div className="grid md:grid-cols-3 gap-3 mt-6">{RESCUE.questions.map((x, i) => <div key={i} className="rounded-[20px] tile p-4"><div className="flex gap-2.5"><span className="w-6 h-6 shrink-0 rounded-full bg-tangerine text-white grid place-items-center text-[11px] font-bold">{i + 1}</span><span className="font-semibold text-[13.5px]">{x.q}</span></div>{i < shown && <div className="mt-3 flex gap-2 rise"><Avatar id="nikhil" size={22} /><span className="text-[13px] text-slate2">{x.a}</span></div>}</div>)}</div>
    </Card>
  );
}
function SpecRow({ x, e, me, onChange }) {
  const [edit, setEdit] = useState(false); const [draft, setDraft] = useState("");
  const mode = e && e.mode; const text = mode === "human" ? e.text : mode === "ai" ? x.up : x.base;
  const start = () => { setDraft(text); setEdit(true); };
  const save = () => { const v = draft.trim(); if (v) onChange({ mode: "human", text: v, by: me }); setEdit(false); };
  return (
    <div className={cx("rounded-[20px] tile px-4 py-3.5 transition", mode === "human" && "border-ink/40", mode === "ai" && "border-tangerine/40")}>
      <div className="flex flex-wrap items-center gap-2 mb-1.5"><Pill tone={mode === "human" ? "ink" : mode === "ai" ? "orange" : "slate"}>{mode === "human" ? "✎ Corrected by " + PEOPLE[e.by].name.split(" ")[0] : mode === "ai" ? "AI suggestion applied" : "Original"}</Pill>{mode && <span className="text-[11.5px] text-silver line-through truncate max-w-[60%]">{x.base}</span>}</div>
      {edit ? <div className="flex flex-col sm:flex-row gap-2"><textarea autoFocus value={draft} onChange={(ev) => setDraft(ev.target.value)} rows={2} aria-label="Edit this improvement" className="flex-1 min-w-0 rounded-2xl border border-ink/15 px-4 py-2.5 text-[14px] outline-none focus:border-tangerine/60 resize-none bg-white" />
        <div className="flex sm:flex-col gap-2"><Btn kind="dark" className="!h-9 !px-4 !text-[13px]" onClick={save}>Save</Btn><Btn kind="ghost" className="!h-9 !px-4 !text-[13px]" onClick={() => setEdit(false)}>Cancel</Btn></div></div>
        : <div className="flex flex-col sm:flex-row sm:items-center gap-3"><p className="flex-1 text-[14px] font-medium min-w-0">{text}</p>
          <div className="flex flex-wrap gap-2 shrink-0">
            {mode !== "ai" && <button onClick={() => onChange({ mode: "ai" })} className="h-8 px-3.5 rounded-full bg-tangerine/12 text-[#D95314] text-[12.5px] font-semibold hover:bg-tangerine/20">{mode === "human" ? "Use AI’s version" : "Replace with AI"}</button>}
            <button onClick={start} className="h-8 px-3.5 rounded-full glass text-[12.5px] font-medium hover:bg-white">Edit</button>
            {mode && <button onClick={() => onChange(null)} className="h-8 px-3.5 rounded-full glass text-[12.5px] font-medium hover:bg-white">Back to original</button>}</div></div>}
      {!mode && !edit && <p className="text-[12.5px] text-slate2 mt-2"><b className="text-[#D95314]">AI suggests: </b>{x.up}</p>}
    </div>
  );
}
function Refine({ s, set, go, me }) {
  const tab = s.selected; const [runs, setRuns] = useState(200);
  const idea = TOP[tab]; const improved = idea && !!s.improved[idea.id];
  const sc0 = idea && scoreFor(idea.id, s); const base = idea && (s.mode === "manual" ? idea.brains[s.brain].score + (s.incognito ? 0 : sc0.adj) : sc0.shown);
  const conf = idea && Math.min(99, base + (improved ? idea.boosted - idea.confidence : 0));
  const edits = s.edits || {};
  const commit = (next) => { const any = idea.spec.some((_, k) => (next[idea.id + k] || {}).mode); set((st) => ({ edits: next, improved: { ...st.improved, [idea.id]: any } })); };
  const setRow = (i, v) => { const n = { ...edits }; if (v) n[idea.id + i] = v; else delete n[idea.id + i]; commit(n); if (v) audit(set, me, (v.mode === "human" ? "Corrected improvement " : "AI replaced improvement ") + (i + 1) + " of " + idea.id); };
  const setAll = (on) => { const n = { ...edits }; idea.spec.forEach((x, i) => { if (on) { if (!n[idea.id + i]) n[idea.id + i] = { mode: "ai" }; } else delete n[idea.id + i]; }); commit(n); };
  const cost = idea && Math.round(idea.compute.baseCost * (runs / 200) * (improved ? 1.15 : 1));
  return (
    <div>
      <StepHead n={2} title="Sharpen the idea, then score it" sub="Three AI models score each top idea. Let RABA 7 choose the model, or pick one yourself, then apply its improvements."
        right={<div className="flex flex-col items-start sm:items-end gap-2"><Seg value={s.mode} onChange={(v) => set({ mode: v })} options={[{ value: "auto", label: "Auto — RABA 7 chooses" }, { value: "manual", label: "I choose the model" }]} />
          {s.mode === "manual" && <div className="flex gap-1.5 pop">{Object.entries(BRAINS).map(([k, b]) => <button key={k} onClick={() => set({ brain: k })} className={cx("flex items-center gap-1.5 rounded-full px-3 h-8 text-[12.5px] font-medium border", s.brain === k ? "bg-white" : "border-transparent text-slate2 hover:bg-ink/[.05]")} style={s.brain === k ? { borderColor: b.color, color: b.color } : {}}><span className="h-2 w-2 rounded-full" style={{ background: b.color }} />{b.name}</button>)}</div>}</div>} />
      {(
        <div key={idea.id} className="space-y-6 rise">
          <Card className="p-6 sm:p-8 bg-tangerine-tint/50 border-tangerine/20"><div className="flex flex-wrap items-center gap-2 mb-3"><Pill tone="ink">#{rankOf(idea.id, s)}</Pill><span className="font-mono text-[11px] text-silver">{idea.id}</span><AvatarStack ids={idea.authors} size={24} /><Pill tone={improved ? "orange" : "slate"} className="ml-auto">{improved ? "Improved version" : "Original version"}</Pill></div>
            <h2 className="text-[22px] font-semibold tracking-tight mb-4">{P(idea.id).title}</h2>
            <div className="grid md:grid-cols-3 gap-6">{[["What it is", idea.brief.what], ["Why it wins", idea.brief.why], ["Target results", idea.brief.kpi]].map(([k, v]) => <div key={k}><Label className="!text-tangerine-hover mb-1">{k}</Label><p className="font-medium text-[14.5px]">{v}</p></div>)}</div></Card>
          <div className="grid md:grid-cols-3 gap-6">
            <Card tone="dark" className="p-6 sm:p-8 sm:p-8 flex items-center gap-6 cursor-pointer lift" onClick={() => window.__basis("score", idea.id)} role="button" tabIndex={0} title="Why this score?"><Ring v={conf} size={96} sw={7} dark /><div><Label>{s.incognito ? "General score" : "Company score"} · why? ›</Label><div className="text-[13px] text-slate2 mt-1">{s.mode === "manual" ? `${BRAINS[s.brain].name} only` : "Blend of all three models"}</div>{improved && <Pill tone="orange" className="mt-2">+{idea.boosted - idea.confidence} boost</Pill>}</div></Card>
            <Card className="p-6 sm:p-8 cursor-pointer lift" onClick={() => window.__basis("future", idea.id)} role="button" tabIndex={0} title="Why this rating?"><Label>Still useful in 3 years · why? ›</Label><div className="flex items-baseline gap-1 mt-2"><span className="dot-font text-[48px] leading-none">{idea.futureProof}</span><span className="text-silver">/ 10</span></div><div className="flex gap-1 mt-3">{Array.from({ length: 10 }, (_, i) => <span key={i} className={cx("h-2 flex-1 rounded-full", i < idea.futureProof ? "bg-tangerine" : "bg-ink/[.08]")} />)}</div></Card>
            <Card className="p-6 sm:p-8"><Label>AI helpers & daily cost</Label><div className="font-semibold mt-2">{idea.compute.agents.length} helper{idea.compute.agents.length > 1 ? "s" : ""} · about <span className="text-tangerine-hover">${cost}</span>/day</div><div className="flex flex-wrap gap-1.5 mt-2">{idea.compute.agents.map((a) => <Pill key={a} tone="ink">{a}</Pill>)}</div>
              <div className="mt-4 flex items-center gap-3 text-[12.5px] text-slate2"><span className="whitespace-nowrap">{runs} runs/day</span><input type="range" min="50" max="1000" step="50" value={runs} onChange={(e) => setRuns(+e.target.value)} className="flex-1 min-w-0 accent-[#F26522]" aria-label="Runs per day" /></div></Card>
          </div>
          <div className="grid md:grid-cols-3 gap-6">{Object.entries(BRAINS).map(([k, b]) => { const active = s.mode === "auto" || s.brain === k; return (
            <Card key={k} className={cx("p-5 border-t-[3px] transition", !active && "opacity-40 grayscale")} style={{ borderTopColor: b.color }}><div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: b.color }} /><b>{b.name}</b><span className="text-[12px] text-silver">{b.lens}</span></div><span className="dot-font text-[30px]" style={{ color: b.color }}>{idea.brains[k].score}</span></div><p className="text-[13.5px] text-slate2 mt-2">{idea.brains[k].note}</p></Card>); })}</div>
          <Card className={cx("p-5 sm:p-6 transition", improved && "border-tangerine/40 ring-4 ring-tangerine/10")}>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-2"><div><Label>Make it stronger</Label><div data-sec className="text-[18px] font-semibold">Improvements: AI suggests, a person has the last word</div></div><Switch on={improved} onChange={(v) => { setAll(v); if (v) audit(set, me, `Applied all AI improvements to ${idea.id}`); }} label="Use all AI suggestions" /></div>
            <p className="text-[13px] text-slate2 mb-4">Each line is one slot. The AI can replace it, and you can correct the wording in the same slot. Your edit always wins over the AI.</p>
            <div className="space-y-2.5">{idea.spec.map((x, i) => <SpecRow key={idea.id + i} x={x} e={edits[idea.id + i]} me={me} onChange={(v) => setRow(i, v)} />)}</div>
            <div className="mt-4 flex flex-wrap gap-2 text-[12.5px] text-slate2"><span className="rounded-full bg-ink/[.06] px-3 py-1">{idea.spec.filter((_, i) => (edits[idea.id + i] || {}).mode === "ai").length} by AI</span><span className="rounded-full bg-ink/[.06] px-3 py-1">{idea.spec.filter((_, i) => (edits[idea.id + i] || {}).mode === "human").length} corrected by a person</span><span className="rounded-full bg-ink/[.06] px-3 py-1">{idea.spec.filter((_, i) => !(edits[idea.id + i] || {}).mode).length} original</span></div></Card>
        </div>)}
      <StageNav n={2} go={go} />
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
      {isAdmin ? <div className="flex flex-wrap gap-2 mb-5">{["Submitted", "Under Review", "Approved", "Needs Revision", "Parked"].map((v) => <Btn key={v} kind={v === "Approved" ? "orange" : "ghost"} className="!h-9" disabled={status === v} onClick={() => decide(v)}>{v}</Btn>)}</div> : <p className="text-[13px] text-slate2 mb-5">🔒 Only the leader changes the status. You can leave notes for reviewers.</p>}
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
      <div className="space-y-2.5"><Label>Matching tickets</Label>{tickets.map((t) => <div key={t.id} className={cx("rounded-2xl border p-3.5", t.idea === idea.id ? "border-tangerine/40" : "border-ink/10")}><div className="flex items-center gap-2 flex-wrap"><span className="font-mono text-[12px] font-medium">{t.id}</span><Pill tone={t.tag === "Incident" || t.tag === "Audit" ? "red" : "slate"}>{t.tag}</Pill>{key[idea.id] === t.id && <Pill tone="orange">Best match</Pill>}<span className="ml-auto text-[11.5px] text-silver">{t.status}</span></div><div className="mt-1.5 flex items-center gap-2 flex-wrap"><SourceTag id="jira" /><span className="text-[11px] text-silver">synced 12 min ago</span></div><div className="text-[13.5px] mt-1">{t.title}</div></div>)}</div>
      <div className="space-y-2.5"><Label>Code the company already has</Label>{idea.vault.code.map((c) => <div key={c.path} className="rounded-2xl overflow-hidden border border-ink/10"><div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white"><div className="font-mono text-[11.5px] truncate"><span className="text-slate2">{c.repo}/</span>{c.path}</div><div className="flex gap-1.5 shrink-0"><SourceTag id="github" /><Pill>{c.lang}</Pill><Pill tone="green">saves {c.weeks} wk</Pill></div></div><pre className="bg-ink text-[#F9FAFB] font-mono text-[11.5px] leading-relaxed px-4 py-3 overflow-x-auto">{c.snippet}</pre></div>)}</div>
    </div>
  );
}
function RiskVault({ s, set, me, isAdmin, go }) {
  const idea = TOP[s.selected];
  return (
    <div>
      <StepHead n={3} title="What could go wrong, and who else sells this" sub="Each risk has an owner: the AI, a person, or the admin. Then see what is already on the market." />
      <RiskHandling s={s} set={set} me={me} isAdmin={isAdmin} idea={idea} />
      <Competitors idea={idea} />
      <StageNav n={3} go={go} />
    </div>
  );
}

/* ---------- 5 · Pipeline & pod ---------- */
function Pipeline({ s, set, isAdmin, go, me }) {
  const idea = TOP[s.selected]; const [view, setView] = useState("vault"); const scratch = weeks(idea, "scratch"), vault = weeks(idea, "vault"); const colors = ["bg-slate2", "bg-tangerine", "bg-tangerine-soft", "bg-silver"];
  const saved = useCount(scratch - vault);
  return (
    <div>
      <StepHead n={4} title="Plan the build and staff it" sub="Compare building from scratch with reusing company code, then see the best-matched team." />
      
      <ReusePanel s={s} set={set} me={me} isAdmin={isAdmin} idea={idea} />
      <Card className="p-6 sm:p-8 mb-6"><div className="flex flex-wrap items-center justify-between gap-4 mb-6"><div><Label>Four-phase roadmap</Label><div data-sec className="text-[18px] font-semibold">From scratch vs. reusing company code</div></div><Seg value={view} onChange={setView} options={[{ value: "scratch", label: `From scratch · ${scratch} wks` }, { value: "vault", label: `Reusing code · ${vault} wks` }]} /></div>
        <div className="grid md:grid-cols-[1fr_190px] gap-6 items-center"><div className="space-y-4">{[["scratch", "From scratch"], ["vault", "Reusing company code"]].map(([k, l]) => <div key={k} className={cx("transition-opacity", view === k ? "opacity-100" : "opacity-40")}><div className="flex justify-between text-[12.5px] font-semibold mb-1.5"><span>{l}</span><span>{k === "scratch" ? scratch : vault} weeks</span></div><div className="flex gap-1 h-10">{idea.phases.map((p, i) => <div key={p.name} className={cx(colors[i], "rounded-xl text-white text-[11px] font-semibold flex items-center px-2.5 overflow-hidden whitespace-nowrap")} style={{ width: (p[k] / scratch) * 100 + "%", transition: "width .6s" }} title={`${p.name}: ${p[k]} weeks`}>{p.name} · {p[k]}w</div>)}</div></div>)}</div>
          <div className="rounded-[28px] glass-dark dots-dark p-5 text-center"><div className="dot-font text-[64px] leading-none text-tangerine">{saved}</div><div className="font-semibold mt-1">weeks saved</div><div className="text-[12px] text-white/60 mt-1">by reusing ADTECH code</div></div></div></Card>
      <Card className="p-6 sm:p-8"><div className="flex flex-wrap items-center justify-between gap-3 mb-5"><div><Label>Auto-assembled</Label><div data-sec className="text-[18px] font-semibold">Matched team</div></div>{s.podConfirmed ? <Pill tone="green">✓ Team confirmed · invites sent</Pill> : isAdmin ? <Btn kind="orange" onClick={() => { set({ podConfirmed: true }); audit(set, me, "Confirmed the delivery team and sent invites"); }}>Confirm team & notify</Btn> : <Pill>Waiting for the leader</Pill>}</div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">{POD.map((m, i) => <div key={m.who} className="rounded-[20px] tile p-5 flex flex-col gap-3 rise" style={{ animationDelay: i * 80 + "ms" }}><div className="flex items-center gap-3"><Avatar id={m.who} size={50} /><div className="min-w-0"><div className="font-semibold truncate">{PEOPLE[m.who].name}</div><div className="text-[12px] text-tangerine-hover font-medium">{m.role}</div></div></div><div><div className="flex justify-between text-[12px] mb-1"><span className="text-slate2">Skill match</span><b>{m.match}%</b></div><Bar pct={m.match} /></div><div className="flex flex-wrap gap-1.5">{m.tags.map((t) => <Pill key={t}>{t}</Pill>)}</div><div className={cx("flex items-center gap-2 text-[12.5px] font-medium", m.bandwidth === "Available" ? "text-[#0B0B0C]" : "text-tangerine-hover")}><span className={cx("h-2 w-2 rounded-full", m.bandwidth === "Available" ? "bg-ok" : "bg-tangerine")} />{m.bandwidth}</div></div>)}</div></Card>
      <StageNav n={4} go={go} />
    </div>
  );
}
Object.assign(window, { Card, Pill, Label, Seg, Switch, Bar, StepHead, useCount, nowT, audit, SHORT, StageNav, Refine, Rescue, Committee, RiskVault, Pipeline });
