/* ---------- ADTECH library: sources, existing features, how RABA 7 uses them ---------- */
const srcOf = (id) => SOURCES.find((x) => x.id === id);
function SourceTag({ id, className }) { const x = srcOf(id); return <span className={cx("inline-flex items-center gap-1 rounded-full bg-ink/[.06] px-2 h-[22px] text-[11px] font-medium text-slate2", className)}><span>{x.icon}</span>from {x.name}</span>; }
function LibraryPage({ s, set, me, isAdmin, openIdea }) {
  const unlocked = isAdmin || s.vaultApproved; const [open, setOpen] = useState("github"); const [q, setQ] = useState("");
  const sel = srcOf(open); const match = (t) => !q || t.toLowerCase().includes(q.toLowerCase());
  const tickets = Object.values(TOP).flatMap((t) => t.vault.tickets.map((k) => ({ ...k, idea: t.id }))).filter((k) => match(k.id + k.title));
  const feats = FEATURES.filter((f) => match(f.name + f.repo + f.does)); const docs = DOCS.filter((d) => match(d.title + d.note));
  return (
    <Page wide>
      <Eyebrow>ADTECH library</Eyebrow>
      <h1 className="text-[44px] sm:text-[56px] leading-[1.02] font-semibold tracking-tight">Where RABA 7 gets its facts.</h1>
      <p className="text-[17px] text-slate2 mt-3 max-w-2xl">Nothing is guessed. Every ticket, code file and runbook below comes from a connected ADTECH system. RABA 7 reads it, links it to an idea, and tells you where it came from.</p>
      <div className="mt-8 rounded-[28px] glass-dark dots-dark p-6 sm:p-8 text-white grid sm:grid-cols-4 gap-6">{[[SOURCES.length, "connected sources"], ["1,284", "tickets searched"], [FEATURES.length, "existing features found"], ["Read-only", "RABA 7 never writes back"]].map(([a, b]) => <div key={b}><div className="dot-font text-[34px] leading-none text-tangerine">{a}</div><div className="text-[13px] text-white/70 mt-2">{b}</div></div>)}</div>

      <div className="mt-10"><Eyebrow>1 · Connected sources</Eyebrow><h2 data-sec className="text-[26px] font-semibold tracking-tight">The systems behind the answers</h2></div>
      <div className="mt-4 grid lg:grid-cols-[320px_1fr] gap-5">
        <div className="space-y-2">{SOURCES.map((x) => <button key={x.id} onClick={() => setOpen(x.id)} className={cx("w-full text-left rounded-[20px] p-4 flex items-center gap-3 transition", open === x.id ? "glass-dark text-white" : "tile hover:-translate-y-px")}><span className="text-[22px]">{x.icon}</span><span className="min-w-0 flex-1"><b className="block text-[14.5px]">{x.name}</b><span className={cx("text-[12px]", open === x.id ? "text-white/60" : "text-slate2")}>{x.kind} · {x.count}</span></span><span className="live-dot" /></button>)}</div>
        <div className="rounded-[28px] tile p-6 sm:p-8 rise" key={sel.id}>
          <div className="flex items-center gap-3"><span className="text-[30px]">{sel.icon}</span><div><div className="text-[22px] font-semibold">{sel.name} <span className="text-slate2 font-normal text-[15px]">· {sel.kind}</span></div><div className="text-[13px] text-slate2">{sel.what}</div></div></div>
          <dl className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-4 text-[13.5px]">{[["What is read", sel.scope], ["Size", sel.count], ["Last synced", sel.sync], ["How it connects", sel.how], ["Used for", sel.usedIn], ["Feeds ideas", sel.feeds.map((i) => TOP[i] ? TOP[i].title : i).join(" · ")]].map(([a, b]) => <div key={a}><dt className="text-[11px] uppercase tracking-[.08em] text-silver font-semibold">{a}</dt><dd className="mt-0.5 font-medium">{b}</dd></div>)}</dl>
          <div className="mt-6 flex flex-wrap gap-2">{sel.feeds.map((i) => <Btn key={i} kind="ghost" className="!h-9" onClick={() => { openIdea(i); }}>Open {TOP[i].title.split(" ").slice(0, 3).join(" ")}…</Btn>)}</div>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-3"><div><Eyebrow>2 · What ADTECH already has</Eyebrow><h2 data-sec className="text-[26px] font-semibold tracking-tight">Existing features, code and tickets</h2></div>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the library…" className="h-10 w-full sm:w-72 rounded-full border border-ink/12 bg-white/70 px-5 text-[14px] outline-none focus:border-tangerine/60" aria-label="Search the library" /></div>
      <div className="mt-4 relative">
        <div className={cx("grid lg:grid-cols-2 gap-5 transition-all duration-500", !unlocked && "blur-md select-none pointer-events-none opacity-70")} aria-hidden={!unlocked}>
          <div className="space-y-3"><Label>Features already in production · from code</Label>{feats.map((f) => <div key={f.repo} className="rounded-[20px] tile p-4"><div className="flex items-center gap-2 flex-wrap"><b className="text-[14.5px]">{f.name}</b><Pill tone="green">{f.state}</Pill><SourceTag id={f.src} className="ml-auto" /></div><div className="font-mono text-[11.5px] text-slate2 mt-1">{f.repo} · owner {f.owner}</div><p className="text-[13.5px] mt-2">{f.does}</p><div className="mt-3 rounded-xl bg-tangerine/10 px-3 py-2 text-[13px]"><b className="text-[#D95314]">Reuse in {TOP[f.reuse].title.split(" ").slice(0, 3).join(" ")}…: </b>{f.reuseHow}</div></div>)}{!feats.length && <p className="text-[13.5px] text-slate2">No features match.</p>}</div>
          <div className="space-y-3"><Label>Tickets · from Jira</Label>{tickets.map((k) => <div key={k.id} className="rounded-[20px] tile p-4"><div className="flex items-center gap-2 flex-wrap"><span className="font-mono text-[12px] font-medium">{k.id}</span><Pill tone={k.tag === "Incident" || k.tag === "Audit" ? "red" : "slate"}>{k.tag}</Pill><SourceTag id="jira" className="ml-auto" /></div><div className="text-[13.5px] mt-1.5">{k.title}</div><div className="text-[12px] text-slate2 mt-1">{k.status} · linked to {TOP[k.idea].title.split(" ").slice(0, 3).join(" ")}…</div></div>)}
            <Label className="pt-2">Docs & reports · from Confluence and Finance</Label>{docs.map((d) => <div key={d.title} className="rounded-[20px] tile p-4"><div className="flex items-center gap-2 flex-wrap"><b className="text-[14px]">{d.title}</b><SourceTag id={d.src} className="ml-auto" /></div><div className="text-[12px] text-slate2 mt-1">{d.where}</div><p className="text-[13px] mt-1.5">{d.note}</p></div>)}</div>
        </div>
        {!unlocked && <div className="absolute inset-0 grid place-items-start justify-center p-6 pt-10"><div className="rounded-[24px] bg-white border border-ink/10 shadow-[0_20px_50px_-15px_rgba(17,24,39,.35)] p-7 max-w-md text-center pop"><div className="h-14 w-14 mx-auto rounded-[20px] glass-dark grid place-items-center text-[22px] mb-3">🔒</div><div className="text-[18px] font-semibold">The library is protected</div><p className="text-slate2 text-[14px] mt-1">Tickets and source code need the leader’s approval.</p>
          {!s.vaultRequested ? <Btn kind="dark" className="mt-5" onClick={() => { set({ vaultRequested: true }); audit(set, me, "Requested library access"); }}>Request library access</Btn> : <div className="mt-5 space-y-4"><div className="flex items-center justify-center gap-2 text-[13.5px]"><Avatar id="vikram" size={26} /><span>Request sent to <b>Vikramaditya Nair</b></span></div><div className="flex justify-center"><Switch on={false} onChange={() => { set({ vaultApproved: true }); audit(set, "vikram", `Granted library access to ${PEOPLE[me].name}`); }} label="Demo: approve as the leader" /></div></div>}</div></div>}
      </div>

      <div className="mt-12"><Eyebrow>3 · How RABA 7 uses it</Eyebrow><h2 data-sec className="text-[26px] font-semibold tracking-tight">From source to answer, in four steps</h2></div>
      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[["Read", "Connected systems are read on a schedule. Read-only; nothing is changed."], ["Match", "Each ticket and file is compared with the idea’s words and problem."], ["Show the source", "Every result carries its system, path and sync time, so you can check it."], ["Reuse", "Matched code becomes the “weeks saved” number in the plan."]].map(([a, b], i) => <div key={a} className="rounded-[24px] tile p-5"><div className="dot-font text-[28px] text-tangerine">{i + 1}</div><b className="block mt-1 text-[15px]">{a}</b><p className="text-[13px] text-slate2 mt-1">{b}</p></div>)}</div>
      <p className="text-[12px] text-silver mt-6">Demo workspace: the connected systems are sample data that shows how the real connections will look.</p>
    </Page>
  );
}
Object.assign(window, { SourceTag, LibraryPage, srcOf });
