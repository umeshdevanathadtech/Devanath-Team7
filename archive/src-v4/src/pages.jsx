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
const Page = ({ children, wide }) => <div className={cx("mx-auto w-full px-5 sm:px-10 py-10 sm:py-16", wide ? "max-w-[1080px]" : "max-w-[920px]")}>{children}</div>;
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
function IdeaCard({ id, onOpen, status }) {
  const t = TOP[id], p = P(id);
  return (
    <button onClick={() => onOpen(id)} className="group text-left rounded-[28px] overflow-hidden lift glass flex flex-col">
      <div className="p-6 sm:p-7 flex-1">
        <div className="flex items-center justify-between mb-6"><span className="dot-font text-[22px] text-tangerine">#{t.rank}</span><StatusPill s={status} /></div>
        <h3 className="text-[20px] font-semibold tracking-[-0.02em] leading-snug mb-3">{p.title}</h3>
        <p className="text-[14.5px] text-slate2">{p.short}</p>
      </div>
      <div className="glass-dark dots-dark px-6 sm:px-7 py-5 flex items-center gap-4 !rounded-none">
        <div className="dot-font text-[44px] leading-none text-tangerine">{t.confidence}</div>
        <div className="text-[12px] leading-tight text-white/60">score<br />out of 100</div>
        <span className="ml-auto text-[13px] font-medium text-white group-hover:text-tangerine transition flex items-center gap-1">See why<Icon n="chev" s={14} /></span>
      </div>
    </button>
  );
}
function nextStep(s) {
  if (!s.batch) return [1, "Start by loading the ideas", "Load the 8 submitted ideas, upload a file, or capture ideas from a meeting."];
  if (!s.fused) return [2, "Three ideas say the same thing", "Join the overlapping ideas so you only review them once."];
  if (!Object.values(s.improved).some(Boolean) && !s.rescued) return [3, "Sharpen and score the top ideas", "Apply the improvements and rescue the vague idea."];
  if (!s.vaultSeen) return [4, "Check risks and what the company already has", "See what could go wrong and unlock the vault."];
  if (!s.podConfirmed) return [5, "Plan the build and pick the team", "Compare the roadmaps and confirm the team."];
  if (!Object.values(s.built).some(Boolean)) return [6, "Try a prototype", "Build a clickable mini-version of an idea."];
  return [7, "Approve and track results", "Move the best idea into execution and watch the impact."];
}
function Dashboard({ user, s, go, openIdea }) {
  const st = s.status; const pending = Object.keys(st).filter((k) => st[k] === "Under Review").length;
  const others = ["IDEA-005", "IDEA-008", "IDEA-006"]; const [n, nt, nd] = nextStep(s);
  const done = [s.batch, s.fused, Object.values(s.improved).some(Boolean) || s.rescued, s.vaultSeen, s.podConfirmed, Object.values(s.built).some(Boolean), st["IDEA-FUSION-01"] === "Approved"];
  const nd7 = done.filter(Boolean).length;
  return (
    <Page wide>
      <header className="mb-12 rise">
        <h1 className="text-[36px] sm:text-[52px] font-semibold tracking-[-0.04em] leading-[1.02] mb-4">Eight ideas came in.<br />Here’s what matters.</h1>
        <p className="text-slate2 text-[17px] max-w-[52ch]">RABA 7 read every idea, merged the copies, scored them and picked three. Tap one to see why — or follow the seven steps.</p>
      </header>
      <div className="grid lg:grid-cols-2 gap-6 mb-16">
        <button onClick={() => go(n)} className="text-left rounded-[28px] glass-dark dots-dark p-7 sm:p-8 flex flex-col lift group min-h-[240px]">
          <div className="flex items-center justify-between mb-auto"><span className="text-[11.5px] font-semibold uppercase tracking-[.1em] text-white/50">Next step</span><span className="dot-font text-[56px] leading-none text-tangerine">{n}</span></div>
          <div className="mt-8"><div className="text-[24px] font-semibold tracking-[-0.02em] leading-tight mb-2">{nt}</div><div className="text-[14.5px] text-white/60 mb-6 max-w-[40ch]">{nd}</div>
            <span className="inline-flex h-11 px-6 rounded-full bg-white text-ink text-[14px] font-semibold items-center group-hover:bg-tangerine group-hover:text-white transition">Continue →</span></div>
        </button>
        <div className="rounded-[28px] glass p-7 sm:p-8 flex flex-col">
          <div className="flex items-center justify-between mb-6"><span className="text-[11.5px] font-semibold uppercase tracking-[.1em] text-silver">Today</span><span className="text-[13px] text-slate2"><b className="text-ink">{nd7}</b> of 7 steps done</span></div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 mb-6">
            {[[String(8 + s.extra.length), "ideas in"], [s.fused ? "1" : "3", s.fused ? "merged idea" : "copies to merge"], ["3", "recommended"], [user.role === "admin" ? String(pending) : "—", user.role === "admin" ? "need your decision" : "decided by leader"]].map(([v, l]) => (
              <div key={l}><div className="dot-font text-[44px] leading-none">{v}</div><div className="text-[13px] text-slate2 mt-1.5">{l}</div></div>))}
          </div>
          <div className="mt-auto"><Bar pct={(nd7 / 7) * 100} h={8} /></div>
        </div>
      </div>

      <Eyebrow>Recommended</Eyebrow>
      <div className="grid md:grid-cols-3 gap-6 mb-16">{topIds.map((id) => <IdeaCard key={id} id={id} status={st[id] || "Under Review"} onOpen={openIdea} />)}</div>

      <Eyebrow>The seven steps</Eyebrow>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 mb-16">
        {STAGES7.map((x, i) => <button key={x.id} onClick={() => go(i + 1)} className={cx("text-left rounded-[24px] p-5 lift min-h-[132px] flex flex-col", done[i] ? "glass-dark" : "glass")}>
          <span className={cx("dot-font text-[32px] leading-none mb-auto", done[i] ? "text-tangerine" : "text-ink")}>{done[i] ? "✓" : i + 1}</span>
          <div className="mt-5"><div className="font-semibold text-[15px] leading-tight">{x.short}</div><div className={cx("text-[12px] mt-1 leading-snug", done[i] ? "text-white/55" : "text-slate2")}>{x.title}</div></div></button>)}
      </div>

      <Eyebrow>Also submitted</Eyebrow>
      <div className="rounded-[28px] glass overflow-hidden mb-16">
        {others.map((id) => (
          <button key={id} onClick={() => openIdea(id)} className="w-full flex items-center gap-4 px-6 py-5 border-b border-ink/8 last:border-0 text-left group hover:bg-white/50 transition">
            <Avatar id={id === "IDEA-005" ? "priya" : id === "IDEA-006" ? "arjun" : "nikhil"} size={40} />
            <div className="flex-1 min-w-0"><div className="font-semibold text-[15px]">{P(id).title}</div><div className="text-[13.5px] text-slate2 truncate">{P(id).short}</div></div>
            <StatusPill s={st[id] || "Under Review"} /><span className="text-silver group-hover:text-tangerine"><Icon n="chev" s={16} /></span>
          </button>))}
        {s.extra.map((x) => <div key={x.id} className="flex items-center gap-4 px-6 py-5 border-b border-ink/8 last:border-0"><Avatar id={x.by} size={40} /><div className="flex-1 min-w-0"><div className="font-semibold text-[15px]">{x.title}</div><div className="text-[13.5px] text-slate2 truncate">{x.raw}</div></div><Pill tone="orange">New</Pill></div>)}
      </div>

      <Eyebrow>Worth reading</Eyebrow>
      <div className="grid md:grid-cols-3 gap-6">
        {[NEWS[0], NEWS[2], NEWS[5]].map((n, i) => (
          <a key={n.url} href={n.url} target="_blank" rel="noreferrer" className={cx("rounded-[28px] p-6 lift block", i === 1 ? "glass-dark dots-dark" : "glass")}>
            <div className="text-[12px] font-semibold text-tangerine mb-3">{n.tag}</div><div className="font-semibold text-[16px] leading-snug mb-4">{n.title}</div><div className={cx("text-[12.5px]", i === 1 ? "text-white/50" : "text-silver")}>{n.src} ↗</div></a>))}
      </div>
    </Page>
  );
}

/* ---------- Idea view: how RABA 7 reached the answer ---------- */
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

function IdeaView({ id, user, s, set, back, prefs, setPrefs, go, me }) {
  const t = TOP[id], p = P(id); const st = s.status[id] || "Under Review";
  const chat = useChat([], null);
  const [hint, setHint] = useState("");
  const ask = (q) => chat.send(q, { models: prefs.models, extended: prefs.extended, search: prefs.search, ctx: id });
  const raw = IDEAS.find((i) => i.id === id);
  const author = t ? t.authors[0] : raw.by;
  const decide = (v) => { set((x) => ({ status: { ...x.status, [id]: v } })); audit(set, me, `${id} marked “${v}”`); setHint(v === "Approved" ? "Approved. The team can start planning." : v === "Needs Revision" ? "Sent back to the author with RABA 7’s suggestions." : v === "Parked" ? "Parked for later." : "Back under review."); };
  return (
    <Page>
      <button onClick={back} className="flex items-center gap-1 text-[14px] text-slate2 hover:text-ink mb-6"><Icon n="back" s={16} />All ideas</button>
      <div className="mb-10 rise">
        <div className="flex items-center gap-3 mb-3"><StatusPill s={st} />{t && <span className="text-[13px] text-silver">#{t.rank} of 8 · {t.confidence}/100</span>}</div>
        <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.05] mb-4">{p.title}</h1>
        <p className="text-slate2 text-[18px] max-w-[58ch] mb-5">{p.short}</p>
        <div className="flex items-center gap-3 text-[14px] text-slate2"><AvatarStack ids={t ? t.authors : [raw.by]} size={30} /><span>{(t ? t.authors : [raw.by]).map((a) => PEOPLE[a].name).join(", ")}</span></div>
      </div>

      <section className="grid sm:grid-cols-3 gap-8 mb-14 pb-12 border-b border-ink/8">
        {[["The problem", p.problem], ["The idea", p.fix], ["What you get", p.win]].map(([h, b]) => <div key={h}><Eyebrow>{h}</Eyebrow><p className="text-[15.5px] leading-relaxed">{b}</p></div>)}
      </section>

      {t && <section className="mb-14"><H2 sub="Tap a step to open it.">How RABA 7 reached this answer</H2><Chain id={id} /></section>}

      {id === "IDEA-008" && <section className="mb-14"><H2 sub="The first version was too vague to judge, so RABA 7 asked three questions.">From {RESCUE.from} to {RESCUE.to}</H2>
        <div className="space-y-4">{RESCUE.questions.map((q, i) => <div key={i}><div className="font-semibold text-[15px]">{q.q}</div><div className="text-[14.5px] text-slate2 mt-0.5">{q.a}</div></div>)}</div>
        <p className="mt-5 text-[15px]">New title: <b>{RESCUE.newTitle}</b></p></section>}
      {id === "IDEA-005" && <section className="mb-14"><H2>Why it is not in the top three</H2><p className="text-slate2 text-[15.5px] max-w-[60ch]">It is a good, low-effort idea with a clear saving, but it touches only Finance and PMO. The top three help more teams. RABA 7 suggests doing it next.</p></section>}
      {id === "IDEA-006" && <section className="mb-14"><H2>Why this is not in the ranking</H2><p className="text-slate2 text-[15.5px] max-w-[60ch]">It is a facilities request rather than a software idea, so RABA 7 passed it to the Admin team instead of scoring it.</p></section>}

      {t && <section className="mb-14"><H2 sub="A clickable mini-version you can try.">See it work</H2><Btn kind="orange" onClick={() => { set({ selected: id }); go(6); }}>Open the prototype →</Btn></section>}

      {t && <section className="mb-14"><H2 sub={`Changes that lift the score from ${t.confidence} to ${t.boosted}.`}>How to make it stronger</H2>
        <div className="border-t border-ink/8">{t.spec.map((s, i) => <div key={i} className="grid sm:grid-cols-2 gap-x-8 gap-y-1 py-4 border-b border-ink/8 text-[14.5px]"><div className="text-slate2 line-through decoration-ink/20">{s.base}</div><div className="font-medium">{s.up}</div></div>)}</div></section>}

      {t && <section className="mb-14"><H2>What could go wrong</H2>
        <div className="grid sm:grid-cols-3 gap-5">{t.risks.map((r, i) => <div key={i} className="rounded-[20px] tile p-5"><p className="text-[14.5px] font-medium mb-3">{r.risk}</p><p className="text-[13.5px] text-slate2"><span className="text-[#0B0B0C] font-semibold">Fix · </span>{r.fix}</p></div>)}</div></section>}

      {t && <section className="mb-14"><H2 sub="Existing company code makes this much faster.">How long it takes</H2>
        {[["From scratch", weeks(t, "scratch"), "#9CA3AF"], ["Reusing company code", weeks(t, "vault"), "#F26522"]].map(([l, w, c]) => <div key={l} className="flex items-center gap-4 mb-3"><div className="w-44 text-[14px] text-slate2 shrink-0">{l}</div><div className="flex-1 h-8 rounded-full bg-ink/[.05] overflow-hidden"><div className="h-8 rounded-full grid items-center px-4 text-white text-[13px] font-semibold" style={{ width: (w / weeks(t, "scratch")) * 100 + "%", background: c, transition: "width .8s" }}>{w} weeks</div></div></div>)}
        <div className="flex gap-6 mt-4 flex-wrap text-[13.5px] text-slate2">{t.phases.map((p) => <span key={p.name}><b className="text-ink font-semibold">{p.name}</b> {p.vault}w</span>)}</div></section>}

      {t && <section className="mb-14"><H2 sub="Matched by skills and free time.">Who could build it</H2>
        <div className="grid sm:grid-cols-2 gap-x-8">{POD.map((m) => <div key={m.who} className="flex items-center gap-3 py-3 border-b border-ink/8"><Avatar id={m.who} size={38} /><div className="flex-1 min-w-0"><div className="font-semibold text-[14.5px]">{PEOPLE[m.who].name}</div><div className="text-[12.5px] text-slate2 truncate">{m.role} · {m.bandwidth}</div></div><div className="text-[13px] font-semibold tabular-nums">{m.match}%</div></div>)}</div></section>}

      {t ? <section className="mb-14"><Committee s={s} set={set} idea={t} me={me} isAdmin={user.role === "admin"} /></section> : <section className="mb-14 rounded-[28px] tile p-6 sm:p-8">
        <H2 sub={user.role === "admin" ? "You decide. RABA 7 only recommends." : "Only the leader can decide."}>Decision</H2>
        {user.role === "admin" ? <div className="flex gap-2.5 flex-wrap"><Btn kind="orange" onClick={() => decide("Approved")} disabled={st === "Approved"}>Approve</Btn><Btn kind="ghost" onClick={() => decide("Needs Revision")}>Ask for changes</Btn><Btn kind="ghost" onClick={() => decide("Parked")}>Park it</Btn></div> : <div className="flex items-center gap-3"><StatusPill s={st} /></div>}
        {hint && <p className="mt-4 text-[14px] text-slate2 rise">{hint}</p>}</section>}

      <section className="mb-6">
        <H2 sub="Ask anything about this idea. Choose a model, or compare several.">Ask RABA 7 about this</H2>
        {chat.msgs.length > 0 && <div className="mb-6"><Thread msgs={chat.msgs} onChip={ask} /></div>}
        <Composer onSend={ask} busy={chat.busy} onStop={chat.stop} prefs={prefs} setPrefs={setPrefs} placeholder={`Ask about “${p.title}”…`} up compact />
        {!chat.msgs.length && <div className="flex flex-wrap gap-2 mt-3">{["Explain this in one minute", "What could go wrong with this?", "How long will this take?", "Who should build it?"].map((c) => <button key={c} onClick={() => ask(c)} className="text-[13px] px-3.5 py-1.5 rounded-full border border-ink/12 text-slate2 hover:border-tangerine/50 hover:bg-tangerine-tint/50">{c}</button>)}</div>}
      </section>
    </Page>
  );
}
Object.assign(window, { SignIn, Dashboard, IdeaView, StatusPill, Page, H2, Eyebrow, Btn, Ring, Person, nextStep });
