/* ---------- shared bits ---------- */
const Ring = ({ v, size = 56, sw = 5, dark = false }) => {
  const r = (size - sw) / 2, c = 2 * Math.PI * r;
  return <div className="relative shrink-0" style={{ width: size, height: size }}>
    <svg width={size} height={size} className="-rotate-90"><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={dark ? "rgba(255,255,255,.14)" : "rgba(11,11,12,.10)"} strokeWidth={sw} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F26522" strokeWidth={sw} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} style={{ transition: "stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)" }} /></svg>
    <div className={cx("absolute inset-0 grid place-items-center dot-font", dark && "text-white")} style={{ fontSize: size * .34 }}>{v}</div></div>;
};
const StatusPill = ({ s }) => {
  const m = { Submitted: "bg-ink/[.06] text-slate2", "Under Review": "bg-gemini/10 text-gemini", Approved: "bg-ok/12 text-[#0B0B0C]", "Needs Revision": "bg-tangerine-tint text-tangerine-hover", Parked: "bg-ink/[.06] text-silver" }[s] || "bg-ink/[.06] text-slate2";
  return <span className={cx("inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-medium", m)}>{s}</span>;
};
const Person = ({ id, size = 36, sub }) => { const p = PEOPLE[id]; return <div className="flex items-center gap-2.5 min-w-0"><Avatar id={id} size={size} /><div className="min-w-0 leading-tight"><div className="font-semibold truncate text-[14px]">{p.name}</div><div className="text-[12px] text-slate2 truncate">{sub || `${p.role} · ${p.city}`}</div></div></div>; };
const Eyebrow = ({ children }) => <div data-sec className="text-[12px] font-semibold uppercase tracking-[.1em] text-silver mb-5">{children}</div>;
const H2 = ({ children, sub }) => <div className="mb-6"><h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-tight">{children}</h2>{sub && <p className="text-slate2 text-[15px] mt-1.5 max-w-[60ch]">{sub}</p>}</div>;
const Page = ({ children, wide }) => <div className={cx("mx-auto w-full px-5 sm:px-10 py-10 sm:py-16", wide ? "max-w-[1080px] xl:max-w-[1240px] 2xl:max-w-[1520px]" : "max-w-[920px] xl:max-w-[1040px]")}>{children}</div>;
const Btn = ({ kind = "dark", className = "", ...p }) => <button {...p} className={cx("h-11 px-6 rounded-full text-[14px] font-semibold transition disabled:opacity-40", kind === "dark" && "bg-ink text-white hover:bg-black", kind === "orange" && "bg-tangerine text-white hover:bg-tangerine-hover", kind === "ghost" && "glass text-ink hover:bg-white", className)} />;

/* ---------- Sign in ---------- */
function SignIn({ onLogin }) {
  return (
    <div className="min-h-screen grid place-items-center px-5 py-10">
      <div className="w-full max-w-[460px] text-center rise">
        <div className="flex justify-center mb-8"><Logo h={30} /></div>
        <h1 className="text-[34px] font-semibold tracking-[-0.03em] mb-2">Welcome to RABA 7</h1>
        <p className="text-slate2 text-[16px] mb-9">From raw idea to running pilot — in plain words.</p>
        <div className="space-y-3 text-left">
          {PERSONAS.map((p) => (
            <button key={p.id} onClick={() => onLogin({ id: p.id, role: p.role })} className="w-full flex items-center gap-4 p-4 rounded-[20px] tile hover:border-tangerine/50 hover:shadow-[0_10px_30px_-14px_rgba(242,101,34,.5)] transition text-left">
              <Avatar id={p.id} size={46} />
              <div className="flex-1 min-w-0"><div className="font-semibold">{PEOPLE[p.id].name}</div><div className="text-[13px] text-slate2">{p.label} · {p.d}</div></div>
              <Icon n="chev" s={18} c="#9CA3AF" />
            </button>))}
        </div>
        <p className="text-[12px] text-silver mt-8">Demo sign-in for ADTECH. No password needed. All people, tickets and code are sample data.</p>
      </div>
    </div>
  );
}

/* ---------- Dashboard ---------- */
const related = (id) => ({ news: NEWS.filter((n) => n.idea === id), vid: VIDEOS.find((v) => v.idea === id) });
function Reading({ id, compact }) {
  const r = related(id); const items = [...r.news.slice(0, compact ? 1 : 3).map((n) => ({ k: "Article", t: n.title, u: n.url, s: n.src })), ...(r.vid ? [{ k: "Video", t: r.vid.title, u: r.vid.url, s: "YouTube" }] : [])];
  if (!items.length) return null;
  return <div className={cx("space-y-2", !compact && "grid sm:grid-cols-2 gap-3 space-y-0")}>{items.map((x) => <a key={x.u} href={x.u} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-start gap-2.5 rounded-2xl tile px-3.5 py-2.5 hover:bg-white/80 transition"><span className={cx("shrink-0 mt-0.5 rounded-full px-2 py-0.5 text-[10.5px] font-semibold", x.k === "Video" ? "bg-ink text-white" : "bg-tangerine-tint text-tangerine-hover")}>{x.k}</span><span className="text-[13px] leading-snug flex-1">{x.t}<span className="block text-[11.5px] text-silver">{x.s} ↗</span></span></a>)}</div>;
}
function RankCard({ id, onOpen, status, s }) {
  const t = TOP[id], p = P(id); const sc = scoreFor(id, s); const [rd, setRd] = useState(false);
  return (
    <div className="rounded-[24px] overflow-hidden lift glass flex flex-col cursor-pointer group" onClick={() => onOpen(id)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && onOpen(id)}>
      <div className="p-4 sm:p-5 flex-1">
        <div className="flex items-center justify-between mb-2.5"><span className="dot-font text-[22px] text-tangerine">#{rankOf(id, s)}</span><StatusPill s={status} /></div>
        <h3 className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] leading-snug mb-1.5">{p.title}</h3>
        <p className="text-[13.5px] text-slate2 line-clamp-3">{p.short}</p>
        <button onClick={(e) => { e.stopPropagation(); setRd(!rd); }} aria-expanded={rd} className="mt-3 text-[12.5px] font-medium text-slate2 hover:text-ink underline underline-offset-2">{rd ? "Hide reading" : "Related reading"}</button>
        {rd && <div className="mt-2 rise"><Reading id={id} compact /></div>}
      </div>
      <div className="glass-dark dots-dark px-4 sm:px-5 py-3 flex items-center gap-3 !rounded-none">
        <button onClick={(e) => { e.stopPropagation(); window.__basis("score", id); }} title="Why this score?" className="flex items-center gap-3 text-left rounded-xl -ml-2 pl-2 pr-3 py-1 hover:bg-white/10"><span className="dot-font text-[32px] leading-none text-tangerine">{sc.shown}</span><span className="text-[11.5px] leading-tight text-white/60">{s.incognito ? "general" : "company"} score<br />why? ›</span></button>
        <span className="ml-auto text-[13px] font-medium text-white group-hover:text-tangerine transition flex items-center gap-1">Open<Icon n="chev" s={14} /></span>
      </div>
    </div>
  );
}
function SubmittedRow({ idea, open, onToggle, merged }) {
  const p = P(idea.id); const title = p.title || idea.title; const short = p.short || idea.problem;
  return (
    <div className={cx("transition", merged && "opacity-50")}>
      <button onClick={onToggle} aria-expanded={open} className="w-full text-left flex items-start gap-4 px-6 sm:px-8 py-6 hover:bg-white/50 transition">
        <Avatar id={idea.by} size={44} />
        <div className="flex-1 min-w-0"><div className="flex items-center gap-2 mb-1 flex-wrap"><span className="font-mono text-[11px] text-silver">{idea.id}</span><Pill>{idea.dept}</Pill>{merged && <Pill tone="ink">Merged into #1</Pill>}{idea.isNew && <Pill tone="orange">New</Pill>}</div>
          <div className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] leading-snug">{title}</div><div className="text-[14.5px] text-slate2 mt-1">{short}</div></div>
        <span className={cx("mt-2 text-silver transition", open && "rotate-180")}><Icon n="down" s={18} /></span>
      </button>
      {open && <div className="px-6 sm:px-8 pb-7 pl-[88px] sm:pl-[96px] rise"><div className="rounded-[20px] tile p-5 grid sm:grid-cols-2 gap-x-8 gap-y-4 text-[14px]">
        <div className="sm:col-span-2 text-[12px] text-slate2">Submitted by <b className="text-ink">{PEOPLE[idea.by].name}</b> · {PEOPLE[idea.by].role}</div>
        <div><Label className="mb-1">The problem</Label>{idea.problem}</div><div><Label className="mb-1">How it would work</Label>{idea.mechanism}</div>
        <div><Label className="mb-1">Effort</Label>{idea.effort}</div><div><Label className="mb-1">Expected impact</Label>{idea.impact}</div></div></div>}
    </div>
  );
}

function AddIdea({ me, set, openMeeting, s2 }) {
  const [v, setV] = useState(""); const fr = useRef(null);
  const add = (title, raw) => { set((st) => { const nid = "IDEA-NEW-" + (st.extra.length + 1); return { extra: [...st.extra, { id: nid, title, raw, by: me }], status: { ...st.status, [nid]: "Submitted" } }; }); audit(set, me, `Submitted a new idea: “${title}”`); };
  const addText = (t) => { const w = t.replace(/[^\w\s-]/g, "").split(/\s+/).slice(0, 7).join(" "); add(w.charAt(0).toUpperCase() + w.slice(1), t); setV(""); };
  const sub = (e) => { e.preventDefault(); const t = v.trim(); if (!t) return; const f = scanSensitive(t);
    if (f.length && window.__guard) { window.__guard({ text: t, findings: f, onRedact: (r) => addText(r), onProceed: () => addText(t), onSuite: () => { setV(""); } }); return; }
    addText(t); };
  return (
    <form onSubmit={sub} className="rounded-[28px] glass p-5 sm:p-6 flex flex-wrap items-center gap-3">
      <input ref={fr} type="file" className="hidden" onChange={(e) => { const f = e.target.files[0]; if (f) { add("Ideas from " + f.name, "Uploaded file: " + f.name); } e.target.value = ""; }} />
      <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Add your own idea in one sentence…" aria-label="New idea" className="flex-1 min-w-[220px] h-11 rounded-full tile px-5 outline-none focus:border-tangerine/60" />
      {v.trim().split(/\s+/).length >= 3 && (() => { const ov = findOverlaps(v, [...IDEAS, ...(s2 || [])]); return ov.length ? <p className="basis-full text-[12.5px] text-slate2 px-2">Heads up: {ov[0].level === "copy" ? "likely a copy of" : "related to"} <b className="text-ink">{ov[0].title}</b> ({ov[0].pct}% of the words match{ov[0].topic ? ", same topic: " + ov[0].topic : ""}). You can still add it; the AI check will explain.</p> : null; })()}
      <Btn kind="dark" type="submit">Add idea</Btn><Btn kind="ghost" type="button" onClick={() => fr.current.click()}>Upload a file</Btn><Btn kind="ghost" type="button" onClick={openMeeting}>From a meeting</Btn>
    </form>
  );
}

function IdeaLine({ idea, s, open, onToggle }) {
  const tags = conceptsFor(idea.id, s); const dup = DUP_IDS.includes(idea.id); const p = P(idea.id); const title = p.title || idea.title;
  const tag = idea.isNew ? ["New", "orange"] : dup ? (s.fused ? ["Merged → #1", "slate"] : ["To merge", "orange"]) : TOP[idea.id] ? ["Top 3", "ink"] : idea.id === "IDEA-008" ? ["Rescue", "orange"] : ["Stands alone", "slate"];
  return (
    <div className={cx("border-b border-ink/8 last:border-0 transition", dup && s.fused && "opacity-55")}>
      <button onClick={onToggle} aria-expanded={open} className="w-full flex items-center gap-3 px-4 sm:px-5 py-3 text-left hover:bg-white/60 transition">
        <Avatar id={idea.by} size={30} />
        <span className="font-mono text-[10.5px] text-silver shrink-0 hidden sm:block">{idea.id.replace("IDEA-", "")}</span>
        <span className="flex-1 min-w-0"><span className="block text-[14.5px] font-semibold leading-snug sm:truncate">{title}</span><span className="hidden sm:block text-[12.5px] text-slate2 leading-snug truncate">{p.short || idea.problem}</span><span className="hidden sm:flex mt-1"><TopicTags tags={tags} max={2} /></span><span className="sm:hidden mt-1.5 flex"><Pill tone={tag[1]}>{tag[0]}</Pill></span></span>
        <span className="hidden sm:inline-flex shrink-0"><Pill tone={tag[1]}>{tag[0]}</Pill></span>
        <span className={cx("text-silver transition shrink-0", open && "rotate-180")}><Icon n="down" s={16} /></span>
      </button>
      {open && <div className="px-4 sm:px-5 pb-4 sm:pl-[78px] rise"><div className="rounded-[18px] bg-ink/[.035] p-4 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-[13.5px] leading-relaxed">
        <div className="sm:col-span-2 text-[12px] text-slate2">Submitted by <b className="text-ink">{PEOPLE[idea.by].name}</b> · {idea.dept}</div>
        <div><Label className="mb-1">The problem</Label>{idea.problem}</div><div><Label className="mb-1">How it would work</Label>{idea.mechanism}</div>
        <div><Label className="mb-1">Effort</Label>{idea.effort}</div><div><Label className="mb-1">Expected impact</Label>{idea.impact}</div>
        <MicrosoftChip id={idea.id} s={s} />
        {idea.isNew ? <AiCheck idea={idea} pool={[...IDEAS, ...(s.extra || []).map((x) => ({ id: x.id, title: x.title, problem: x.raw }))]} /> : <div className="sm:col-span-2 mt-1"><Label className="mb-2">Scored on four criteria</Label><CritBars id={idea.id} s={s} idea={idea} compact /></div>}</div></div>}
    </div>
  );
}
function Dashboard({ user, s, set, me, openIdea, openMeeting, openChat }) {
  const st = s.status; const [openId, setOpenId] = useState(null); const [fusing, setFusing] = useState(false); const [topic, setTopic] = useState("all");
  const all = [...IDEAS, ...s.extra.map((x) => ({ id: x.id, by: x.by, dept: "New", isNew: true, title: x.title, problem: x.raw, mechanism: "Added from the dashboard", effort: "To be assessed", impact: "To be assessed" }))];
  const hasTopic = (id) => topic === "all" || conceptsFor(id, s).some((c) => c.k === topic);
  const tcounts = {}; all.forEach((i) => conceptsFor(i.id, s).forEach((c) => { tcounts[c.k] = (tcounts[c.k] || 0) + 1; }));
  const shownIdeas = all.filter((i) => hasTopic(i.id));
  const fuse = () => { setFusing(true); setTimeout(() => { set({ fused: true }); setFusing(false); audit(set, me, "Merged IDEA-001, 002 and 003 into one idea"); }, 900); };
  const others = ["IDEA-005", "IDEA-006"]; const rescueScore = s.rescued ? RESCUE.to : RESCUE.from;
  const pending = Object.keys(st).filter((k) => st[k] === "Under Review").length;
  const stats = [[String(all.length), "submitted"], [s.fused ? "1" : "3", s.fused ? "merged" : "to merge"], [s.fused ? String(scoreFor("IDEA-FUSION-01", s).shown) : "—", "top score", s.fused], [String(rescueScore), s.rescued ? "rescued" : "needs rescue"]];
  return (
    <Page wide>
      <header className="mb-5 rise flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.035em] leading-[1.12] mb-1.5">Your ideas.</h1>
          <p className="text-slate2 text-[15px] max-w-[54ch]">Merge the copies, then see the ranking. Open a top idea to go step by step.</p></div>
        <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full sm:w-auto">{stats.map(([v, l, a]) => <div key={l} role={a ? "button" : undefined} tabIndex={a ? 0 : undefined} onClick={a ? () => window.__basis("score", "IDEA-FUSION-01") : undefined} onKeyDown={a ? (e) => e.key === "Enter" && window.__basis("score", "IDEA-FUSION-01") : undefined} title={a ? "Why this score?" : undefined} className={cx("rounded-[18px] tile px-1.5 sm:px-4 py-2.5 text-center sm:text-left min-w-0", a && "cursor-pointer lift hover:border-tangerine/50")}><div className="dot-font text-[22px] sm:text-[28px] leading-none">{v}</div><div className="text-[10.5px] sm:text-[12px] leading-tight text-slate2 mt-1">{l}</div></div>)}</div>
      </header>
      <TopicFilter value={topic} onChange={setTopic} counts={tcounts} />
      <div className="grid 2xl:grid-cols-2 gap-4 items-start">
      <div className="space-y-4 min-w-0">
        {<Acc open title="Submitted ideas" meta={all.length + " ideas" + (s.fused ? " · 3 merged" : " · 3 to merge")}>
          <div className="rounded-[22px] tile overflow-hidden mb-4">{shownIdeas.length === 0 && <div className="px-5 py-6 text-[13.5px] text-slate2">No ideas on this topic yet.</div>}{shownIdeas.map((i) => <IdeaLine key={i.id} idea={i} s={s} open={openId === i.id} onToggle={() => setOpenId(openId === i.id ? null : i.id)} />)}</div>
          <AddIdea me={me} set={set} openMeeting={openMeeting} s2={s.extra.map((x) => ({ id: x.id, title: x.title, problem: x.raw }))} />
        </Acc>}


        {<Acc open title={s.fused ? "Merged" : "Merge copies"} meta={s.fused ? "3 ideas became 1" : "3 copies · 84% overlap"}>
          {!s.fused ? (
          <div className="rounded-[22px] tile border-l-4 !border-l-tangerine p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-[240px]"><div className="flex items-center gap-2 mb-1"><Pill tone="orange">84% overlap</Pill><b className="text-[16px] tracking-tight">Three ideas say the same thing</b></div>
                <p className="text-slate2 text-[13.5px]">All three are about test servers being overwritten. Merge them so you review it once.</p><MergeProof /><DupCriteria className="mt-3" /></div>
              <Btn kind="orange" className="!h-10 !px-6" onClick={fuse} disabled={fusing}>{fusing ? "Merging…" : "Merge them"}</Btn>
            </div>
          </div>
          ) : (
          <div className="rounded-[28px] glass p-6 sm:p-8 pop flex flex-wrap items-center gap-5"><span className="h-11 w-11 rounded-full bg-ink grid place-items-center"><Icon n="check" s={18} c="#F26522" /></span>
            <div className="flex-1 min-w-[240px]"><div className="text-[12px] text-silver font-mono">IDEA-FUSION-01 · from IDEA-001 + 002 + 003</div><div className="text-[20px] font-semibold tracking-tight">{P("IDEA-FUSION-01").title}</div></div><AvatarStack ids={["rohan", "meera", "karthik"]} size={34} /></div>
          )}
        </Acc>}

      </div>
      <div className="space-y-4 min-w-0">
        {<Acc open title="Ranking" meta={s.fused ? "Top 3 by score" : "Merge first"}>
          {!s.fused ? <div className="rounded-[24px] tile border-dashed p-8 text-center dots-light"><div className="dot-font text-[36px] mb-1 text-silver">?</div><p className="text-slate2 text-[14.5px]">Merge the copies first. Then RABA 7 ranks every idea by score.</p></div> : (<>
            <div className="grid md:grid-cols-3 2xl:grid-cols-1 gap-3 sm:gap-4">{rankedTop(s).map((id) => <RankCard key={id} id={id} s={s} status={st[id] || "Under Review"} onOpen={openIdea} />)}</div>
            <div className="mt-5"><div className="flex items-center justify-between mb-2"><Label>Full ranking · all {fullRanking(s).length} ideas</Label><span className="text-[11.5px] text-silver">{s.incognito ? "general scores" : "company scores"}</span></div>
              <div className="rounded-[22px] tile overflow-hidden">{fullRanking(s).filter((r) => hasTopic(r.id)).map((r) => <div key={r.id} className={cx("flex items-center gap-3 px-4 py-2.5 border-b border-ink/8 last:border-0", r.kind === "rescue" && "bg-tangerine/[.06]")}>
                <span className="dot-font text-[20px] w-9 shrink-0 text-tangerine">#{r.rank}</span>
                <span className="flex-1 min-w-0"><span className="block text-[14px] font-semibold leading-snug truncate">{r.title}</span><span className="block h-1.5 mt-1.5 rounded bg-ink/[.07] overflow-hidden"><span className="block h-1.5 rounded bg-tangerine" style={{ width: r.score + "%" }} /></span></span>
                <span className="hidden sm:block"><Pill tone={r.kind === "rescue" ? "orange" : r.kind === "top" ? "ink" : "slate"}>{r.tag}</Pill></span>
                <button onClick={() => r.kind === "top" ? window.__basis("score", r.id) : r.kind === "rescue" ? document.getElementById("rescue")?.scrollIntoView({ behavior: "smooth", block: "center" }) : null} disabled={r.kind === "rest"} title={r.kind === "top" ? "Why this score?" : undefined} className="dot-font text-[22px] w-12 text-right shrink-0 disabled:cursor-default">{r.score}</button></div>)}</div>
              <p className="text-[12px] text-silver mt-2">IDEA-001, 002 and 003 are copies, so they are ranked inside #{rankOf("IDEA-FUSION-01", s)}. Scores for #5 and #6 are quick estimates.</p></div>
          </>)}
        </Acc>}

        {s.fused && <div id="rescue" className="rounded-[26px] ring-2 ring-tangerine/50"><Acc title="#4 · Rescue clinic" meta={s.rescued ? "Rescued, in the review queue" : "Too vague to rank. RABA 7 can help."}>
              <div className="px-6 sm:px-8 pt-6 flex flex-wrap items-center gap-3"><span className="dot-font text-[26px] text-tangerine">#4</span><Pill tone="ink">Rescue clinic</Pill><span className="text-[13.5px] text-slate2">{s.rescued ? "Rescued and moved into the review queue." : "Too vague to rank — RABA 7 can help the author fix it."}</span></div>
              <div className="p-3 sm:p-4"><Rescue s={s} set={set} me={me} bare /></div>
              <div className="px-6 sm:px-8 pb-6"><div className="text-[11px] font-semibold uppercase tracking-[.1em] text-silver mb-2">Related video</div><Reading id="IDEA-008" compact /></div>
        </Acc></div>}

      </div>
      </div>
    </Page>
  );
}

function Chain({ id }) {
  const t = TOP[id]; const [open, setOpen] = useState(0); const merged = id === "IDEA-FUSION-01";
  const steps = [
    { h: "RABA 7 read the idea", b: <p>{P(id).problem} It translated the idea into one clear sentence: <i>{t.brief.what}</i></p> },
    { h: merged ? "It noticed three ideas were really one" : "It checked nobody else had the same idea", b: merged
      ? <div><p className="mb-3">Three people on three teams suggested almost the same thing. They overlap by 84%, so reviewing them separately would waste everyone’s time.</p>
        <div className="grid sm:grid-cols-3 gap-2.5">{MERGED.map((m) => <div key={m} className="rounded-xl bg-canvas p-3 text-[13px]"><div className="font-semibold mb-1">{P(m).title}</div><div className="text-slate2">by {PEOPLE[IDEAS.find((i) => i.id === m).by].name}</div></div>)}</div></div>
      : <p>No other idea overlaps with this one, so it stands alone. It shares a scanner with “Catch risky database changes”, so the two teams can build it together.</p> },
    { h: "It asked three AI models and compared", b: <div><p className="mb-3">Each model scores the idea on its own, then RABA 7 looks at where they agree.</p>
      <div className="space-y-3">{Object.entries(t.brains).map(([m, b]) => <div key={m}><div className="flex justify-between text-[13.5px] mb-1"><span className="flex items-center gap-2 font-medium"><span className={cx("h-2.5 w-2.5 rounded-full", MODELS[m].dot)} />{MODELS[m].name} <span className="text-silver font-normal">· {MODELS[m].note}</span></span><span className="tabular-nums font-semibold">{b.score}</span></div>
        <div className="h-1.5 rounded bg-ink/[.07]"><div className="h-1.5 rounded" style={{ width: b.score + "%", background: MODELS[m].color }} /></div><p className="text-[13px] text-slate2 mt-1">{b.note}</p></div>)}</div></div> },
    { h: "It looked at what the company already has", b: <div><p className="mb-3">Past problems and existing code that make this easier:</p>
      <ul className="space-y-1.5 mb-3">{t.vault.tickets.map((k) => <li key={k.id} className="text-[14px]"><span className="font-mono text-[12px] bg-ink/[.06] rounded px-1.5 py-0.5 mr-2">{k.id}</span>{k.title}</li>)}</ul>
      <p className="text-slate2">Reusing code in {t.vault.code.map((c) => c.repo).join(" and ")} turns about {weeks(t, "scratch")} weeks of work into about {weeks(t, "vault")}.</p></div> },
    { h: `It gave a final score: ${t.confidence}`, b: <p>The three models average to <b>{t.confidence}/100</b>. If the team makes the changes listed under “How to make it stronger”, RABA 7 expects <b>{t.boosted}/100</b>. Ranked <b>#{t.rank}</b> of 8.</p> },
  ];
  return (
    <ol className="relative">
      {steps.map((s, i) => (
        <li key={i} className="relative pl-10 pb-5 last:pb-0">
          {i < steps.length - 1 && <span className="absolute left-[13px] top-7 bottom-0 w-px bg-ink/10" />}
          <button onClick={() => setOpen(open === i ? -1 : i)} className="absolute left-0 top-0 h-[27px] w-[27px] rounded-full grid place-items-center text-[12px] font-semibold bg-ink text-white" aria-label={`Step ${i + 1}`}>{i + 1}</button>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex items-center gap-2 text-left font-semibold text-[16px] tracking-[-0.01em]">{s.h}<span className={cx("text-silver transition", open === i && "rotate-180")}><Icon n="down" s={15} /></span></button>
          {open === i && <div className="mt-2.5 text-[14.5px] text-slate2 rise">{s.b}</div>}
        </li>))}
    </ol>
  );
}

function Overview({ s, set, user, me, prefs, setPrefs, go }) {
  const id = s.selected; const t = TOP[id], p = P(id); const st = s.status[id] || "Under Review";
  const chat = useChat([], null);
  const ask = (q) => chat.send(q, { models: prefs.models, extended: prefs.extended, search: prefs.search, ctx: id });
  const originals = id === "IDEA-FUSION-01" ? DUP_IDS.map((d) => IDEAS.find((x) => x.id === d)) : [IDEAS.find((x) => x.id === id)];
  const [open, setOpen] = useState(null);
  const avg = Math.round(Object.values(t.brains).reduce((a, b) => a + b.score, 0) / 3);
  const sc = scoreFor(id, s); const stats = [[sc.shown, (s.incognito ? "general" : "company") + " score · why? ›", "score"], [avg, "AI models agree"], [futureShown(id, s).shown + "/10", (s.incognito ? "general" : "company") + " future-proof · why? ›", "future"], [originals.length, originals.length > 1 ? "ideas merged" : "submission"]];
  return (
    <div className="space-y-5">
      <section className="rounded-[28px] glass p-6 sm:p-8 rise">
        <div className="flex items-center gap-3 mb-3"><span className="dot-font text-[26px] text-tangerine">#{rankOf(id, s)}</span><span className="text-[13px] text-slate2">of 6 ranked</span><StatusPill s={st} /></div>
        <h1 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] mb-2">{p.title}</h1>
        <p className="text-slate2 text-[16px] max-w-[60ch]">{p.short}</p>
        <div className="flex items-center gap-3 text-[13.5px] text-slate2 mt-4"><AvatarStack ids={t.authors} size={28} /><span>{t.authors.map((a) => PEOPLE[a].name).join(", ")}</span></div>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">{stats.map(([a, b, k], i) => <div key={b} role={k ? "button" : undefined} tabIndex={k ? 0 : undefined} onClick={k ? () => window.__basis(k, id) : undefined} onKeyDown={k ? (e) => e.key === "Enter" && window.__basis(k, id) : undefined} className={cx("rounded-[20px] px-4 py-3.5", i === 0 ? "glass-dark dots-dark text-white" : "tile", k && "cursor-pointer lift")}><div className={cx("dot-font text-[28px] leading-none", i === 0 && "text-tangerine")}>{a}</div><div className={cx("text-[12px] mt-1.5", i === 0 ? "text-white/60" : "text-slate2")}>{b}</div></div>)}</div>
      </section>

      <Story p={p} />

      <div className="grid 2xl:grid-cols-2 gap-5 items-start">
      <Acc open title="Process trail" meta="How this answer was made · replay"><Trail id={id} s={s} /></Acc>
      <Acc title="What Microsoft already offers" meta={msFor(id, s).cov + " · public products"}><MicrosoftWatch id={id} s={s} /></Acc>
      <Acc title="Why it scored this" meta={`3 AI models · ${avg} on average`}>
        <div className="space-y-4">{Object.entries(t.brains).map(([m, b]) => <div key={m}><div className="flex justify-between text-[13.5px] mb-1"><span className="flex items-center gap-2 font-medium"><span className="h-2.5 w-2.5 rounded-full" style={{ background: MODELS[m].color }} />{BRAINS[m].name}<span className="text-silver font-normal text-[12px]">{BRAINS[m].lens}</span></span><b>{b.score}</b></div><div className="h-1.5 rounded bg-ink/[.07]"><div className="h-1.5 rounded" style={{ width: b.score + "%", background: MODELS[m].color }} /></div><p className="text-[13px] text-slate2 mt-1">{b.note}</p></div>)}</div>
        <div className="mt-5 rounded-xl bg-ink/[.04] px-4 py-3 text-[13.5px]"><b>In one line: </b>{t.brief.what}</div>
      </Acc>
      <Acc title="What was submitted" meta={originals.length > 1 ? `${originals.length} ideas merged into this one` : "The original submission"}><div className="rounded-[20px] tile divide-y divide-ink/8 overflow-hidden">{originals.map((o) => <SubmittedRow key={o.id} idea={o} open={open === o.id} onToggle={() => setOpen(open === o.id ? null : o.id)} />)}</div></Acc>
      <Acc title="How RABA 7 reached this answer" meta="5 short steps"><Chain id={id} /></Acc>
      <Acc title="Related reading" meta="Articles and videos"><Reading id={id} /></Acc>
      <Acc title="Ask RABA 7 about this idea" meta="Pick a model, or compare several">
        {chat.msgs.length > 0 && <div className="mb-5"><Thread msgs={chat.msgs} onChip={ask} /></div>}
        <Composer onSend={ask} busy={chat.busy} onStop={chat.stop} prefs={prefs} setPrefs={setPrefs} placeholder={`Ask about “${p.title}”…`} up compact />
        {!chat.msgs.length && <div className="flex flex-wrap gap-2 mt-4">{["Explain this in one minute", "What could go wrong with this?", "How long will this take?", "Who should build it?"].map((c) => <button key={c} onClick={() => ask(c)} className="text-[13px] px-4 py-2 rounded-full glass hover:bg-white">{c}</button>)}</div>}
      </Acc>
      </div>
      <StageNav n={1} go={go} />
    </div>
  );
}
Object.assign(window, { SignIn, Dashboard, Overview, StatusPill, Page, H2, Eyebrow, Btn, Ring, Person, Reading });
