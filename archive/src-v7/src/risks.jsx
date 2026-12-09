/* ---------- Shared accordion ---------- */
function Acc({ title, meta, open: o0 = false, children, dark, onHide }) {
  const [open, setOpen] = useState(o0);
  return (
    <div className={cx("rounded-[24px] overflow-hidden", dark ? "glass-dark dots-dark text-white" : "glass")}>
      <div className="flex items-center gap-1 pr-3 sm:pr-4">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex-1 min-w-0 flex items-center gap-3 sm:gap-4 pl-5 sm:pl-6 py-4 text-left">
          <span data-sec className="shrink-0 text-[16px] font-semibold tracking-tight">{title}</span>
          {meta && <span className={cx("flex-1 min-w-0 text-[12.5px] truncate", dark ? "text-white/60" : "text-slate2")}>{meta}</span>}
          <span className={cx("transition-transform shrink-0", open && "rotate-180")}><Icon n="down" s={16} /></span>
        </button>
        {onHide && <button onClick={onHide} title="Hide this section" aria-label={"Hide " + title} className={cx("h-8 w-8 shrink-0 rounded-full grid place-items-center text-[14px]", dark ? "hover:bg-white/10" : "hover:bg-ink/[.06] text-slate2")}>✕</button>}
      </div>
      {open && <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-1 rise">{children}</div>}
    </div>
  );
}

/* ---------- Risks: who handles each one ---------- */
function RiskHandling({ s, set, me, isAdmin, idea }) {
  const hs = HANDLING[idea.id]; const done = s.riskOk || {};
  const count = (k) => hs.filter((h) => h.by === k).length;
  const act = (i, h) => { const key = idea.id + i; set((st) => ({ riskOk: { ...st.riskOk, [key]: !st.riskOk?.[key] } })); audit(set, me, (h.by === "admin" ? "Decided: " : "Assigned: ") + h.ask); };
  return (
    <Card className="p-6 sm:p-8 mb-6">
      <div className="flex flex-wrap items-center gap-2 mb-1"><Label>Looking six months ahead</Label></div>
      <div data-sec className="text-[22px] font-semibold tracking-tight mb-1">What could go wrong, and who handles it</div>
      <p className="text-[14px] text-slate2 mb-5 max-w-[62ch]">RABA 7 handles the routine risks itself. It hands the rest to a person, and says so.</p>
      <div className="grid grid-cols-3 gap-3 mb-6">{["ai", "human", "admin"].map((k) => <div key={k} className={cx("rounded-[20px] p-4", k === "admin" ? "glass-dark dots-dark text-white" : "tile")}><div className="dot-font text-[30px] leading-none text-tangerine">{count(k)}</div><div className="text-[12.5px] mt-1.5 font-medium">{BY[k][0]}</div></div>)}</div>
      <div className="space-y-3">{idea.risks.map((r, i) => { const h = hs[i]; const ok = done[idea.id + i];
        return (
          <div key={i} className="rounded-[20px] tile p-4 sm:p-5">
            <div className="flex items-start gap-3"><span className={cx("mt-0.5 shrink-0 h-8 w-8 rounded-full grid place-items-center text-[14px] font-bold", h.by === "ai" ? "bg-ink text-white" : h.by === "human" ? "bg-ink/10 text-ink" : "bg-tangerine text-white")}>{h.by === "ai" ? "AI" : h.by === "human" ? "Person" : "Admin"}</span>
              <div className="min-w-0 flex-1"><div className="text-[14.5px] font-semibold text-[#D95314]">If: {r.risk}</div>
                <div className="text-[13.5px] mt-1.5"><b>Safeguard: </b>{r.fix}</div>
                <div className="mt-3 rounded-xl bg-ink/[.04] px-3.5 py-2.5 text-[13px]"><div className="flex items-center gap-2 mb-0.5"><Pill tone={h.by === "ai" ? "ink" : h.by === "admin" ? "orange" : "slate"}>{BY[h.by][0]}</Pill><span className="text-silver text-[12px]">{BY[h.by][1]}</span></div>{h.how}</div>
                {h.ask && <div className="mt-3 flex flex-wrap items-center gap-3">
                  {h.by === "admin" && !isAdmin ? <span className="text-[13px] text-slate2">{ok ? "✓ Decided by the admin" : "Waiting for the admin"}</span>
                    : <Btn kind={ok ? "ghost" : h.by === "admin" ? "orange" : "dark"} className="!h-9 !px-4 !text-[13px]" onClick={() => act(i, h)}>{ok ? "✓ " + (h.by === "admin" ? "Decided" : "Assigned") : h.ask}</Btn>}
                </div>}
              </div></div>
          </div>); })}</div>
    </Card>
  );
}

/* ---------- Risks: what is already on the market ---------- */
const MARK = { yes: ["●", "text-tangerine"], part: ["◐", "text-slate2"], no: ["○", "text-silver"] };
function Competitors({ idea }) {
  const m = MARKET[idea.id]; const [sel, setSel] = useState(null); const title = P(idea.id).title;
  const cols = [{ name: "This idea", vals: m.us, us: true }, ...m.products];
  return (
    <Card className="p-6 sm:p-8 mb-6">
      <Label>Already on the market</Label>
      <div data-sec className="text-[22px] font-semibold tracking-tight mb-1">Who else sells this, and how we compare</div>
      <p className="text-[14px] text-slate2 mb-5 max-w-[62ch]">RABA 7’s summary of each vendor’s public pages. Check the vendor before you rely on it.</p>
      <div className="overflow-x-auto no-scrollbar -mx-1 px-1"><table className="w-full min-w-[620px] text-[13px]">
        <thead><tr><th className="text-left font-medium text-slate2 pb-3 pr-3">Feature</th>{cols.map((c) => <th key={c.name} className={cx("pb-3 px-2 text-center font-semibold", c.us && "text-tangerine")}>{c.name}</th>)}</tr></thead>
        <tbody>{m.rows.map((r, i) => <tr key={r} className="border-t border-ink/8"><td className="py-2.5 pr-3">{r}</td>{cols.map((c) => <td key={c.name} className={cx("text-center text-[16px]", MARK[c.vals[i]][1], c.us && "bg-tangerine/[.07]")} title={{ yes: "Yes", part: "Partly", no: "No" }[c.vals[i]]}>{MARK[c.vals[i]][0]}</td>)}</tr>)}</tbody></table></div>
      <div className="flex gap-4 text-[11.5px] text-slate2 mt-3"><span>● Yes</span><span>◐ Partly</span><span>○ No</span></div>
      <div className="grid sm:grid-cols-2 gap-3 mt-6">{m.products.map((p) => { const open = sel === p.name; return (
        <div key={p.name} className="rounded-[20px] tile p-4">
          <button className="w-full text-left" onClick={() => setSel(open ? null : p.name)} aria-expanded={open}><div className="flex items-center gap-2"><b className="text-[14.5px]">{p.name}</b><span className="text-[12px] text-silver">{p.vendor}</span><span className={cx("ml-auto transition-transform", open && "rotate-180")}><Icon n="down" s={14} /></span></div><p className="text-[13px] text-slate2 mt-1">{p.what}</p></button>
          {open && <div className="mt-3 text-[13px] rise"><div className="rounded-xl bg-tangerine/10 px-3 py-2"><b className="text-[#D95314]">Where it falls short: </b>{p.gap}</div>
            <div className="flex flex-wrap gap-2 mt-3"><a className="px-3 h-8 inline-flex items-center rounded-full glass text-[12.5px] hover:bg-white" href={p.url} target="_blank" rel="noreferrer">Website ↗</a><a className="px-3 h-8 inline-flex items-center rounded-full glass text-[12.5px] hover:bg-white" href={gnews(p.name + " " + p.vendor)} target="_blank" rel="noreferrer">Latest news ↗</a><a className="px-3 h-8 inline-flex items-center rounded-full glass text-[12.5px] hover:bg-white" href={yt(p.name + " demo")} target="_blank" rel="noreferrer">Videos ↗</a></div></div>}
        </div>); })}</div>
      <div className="mt-6 grid sm:grid-cols-[1fr_1.4fr] gap-4">
        <div className="rounded-[24px] glass-dark dots-dark p-5 text-white"><Label className="!text-white/50 mb-2">What makes ours different</Label><p className="text-[14.5px]">{m.edge}</p></div>
        <div className="rounded-[24px] tile p-5 border-tangerine/40"><Label className="mb-2">RABA 7’s suggestion · build, buy or mix</Label><div className="text-[18px] font-semibold">{m.verdict.call}</div><p className="text-[13.5px] text-slate2 mt-1.5">{m.verdict.why}</p><p className="text-[12px] text-silver mt-3">This is a suggestion. The admin makes the final call on Decide.</p></div>
      </div>
      <div className="mt-6"><Label className="mb-3">News, articles and videos</Label>
        <div className="grid sm:grid-cols-2 gap-3">{m.news.map(([t, src, u]) => <a key={u} href={u} target="_blank" rel="noreferrer" className="flex items-start gap-2.5 rounded-2xl tile px-3.5 py-2.5 hover:bg-white/80 transition"><span className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-tangerine-hover shrink-0">Article</span><span className="text-[13px]"><b className="font-medium">{t}</b><span className="block text-[11.5px] text-silver">{src} ↗</span></span></a>)}
          <a href={yt(title + " how it works")} target="_blank" rel="noreferrer" className="flex items-start gap-2.5 rounded-2xl tile px-3.5 py-2.5 hover:bg-white/80 transition"><span className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-tangerine-hover shrink-0">Video</span><span className="text-[13px]"><b className="font-medium">{related(idea.id).vid ? related(idea.id).vid.title : "How this works"}</b><span className="block text-[11.5px] text-silver">YouTube ↗</span></span></a>
          <a href={gnews(title + " market")} target="_blank" rel="noreferrer" className="flex items-start gap-2.5 rounded-2xl tile px-3.5 py-2.5 hover:bg-white/80 transition"><span className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-tangerine-hover shrink-0">News</span><span className="text-[13px]"><b className="font-medium">Latest news on this market</b><span className="block text-[11.5px] text-silver">Google News ↗</span></span></a></div></div>
    </Card>
  );
}

/* ---------- Plan: what ADTECH already has / what this idea helps (two-way) ---------- */
const copyText = (t, msg) => { try { navigator.clipboard && navigator.clipboard.writeText(t); } catch (e) {} toast(msg || "Copied"); };
function ReusePanel({ s, set, me, isAdmin, idea }) {
  const unlocked = isAdmin || s.vaultApproved; const [shown, setShown] = useState(false); const [dir, setDir] = useState("in");
  useEffect(() => { if (unlocked && shown && !s.vaultSeen) set({ vaultSeen: true }); }, [unlocked, shown]);
  const add = s.reuseAdd || {}; const flip = (k, label) => { set((st) => ({ reuseAdd: { ...st.reuseAdd, [k]: !st.reuseAdd?.[k] } })); audit(set, me, (add[k] ? "Removed from plan: " : "Added to plan: ") + label); };
  const feats = FEATURES.filter((f) => f.reuse === idea.id), models = INHOUSE.filter((m) => m.idea === idea.id), projs = PROJECTS.filter((p) => p.idea === idea.id);
  const tickets = idea.vault.tickets; const code = idea.vault.code;
  const picked = Object.keys(add).filter((k) => add[k] && k.startsWith(idea.id)).length;
  const checklist = () => copyText(`Reuse plan · ${P(idea.id).title}\n` + [...feats.map((f) => `- Reuse ${f.repo}: ${f.reuseHow}`), ...models.map((m) => `- Use model ${m.name}: ${m.reuse}`), ...code.map((c) => `- Start from ${c.repo}/${c.path}`), ...tickets.map((t) => `- Test case from ${t.id}: ${t.title}`)].join("\n"), "Reuse checklist copied");
  const Row = ({ k, label, children, extra }) => <div className="rounded-[20px] tile p-4"><div className="flex items-start gap-3"><div className="min-w-0 flex-1">{children}</div><button onClick={() => flip(idea.id + k, label)} className={cx("shrink-0 h-8 px-3.5 rounded-full text-[12.5px] font-semibold transition", add[idea.id + k] ? "bg-ink text-white" : "bg-tangerine/12 text-[#D95314] hover:bg-tangerine/20")} aria-pressed={!!add[idea.id + k]}>{add[idea.id + k] ? "✓ In plan" : "+ Add to plan"}</button></div>{extra}</div>;
  return (
    <Card className="p-6 sm:p-8 mb-6 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><Label>ADTECH library</Label><div data-sec className="text-[22px] font-semibold tracking-tight">Do we already have part of this?</div><p className="text-[14px] text-slate2 mt-1 max-w-[60ch]">Existing features, models, code and tickets from ADTECH’s own systems, and the ongoing projects this idea would help.</p></div>
        {unlocked ? <Pill tone="green">{isAdmin ? "Leader access" : "Access granted"}</Pill> : <Pill>Restricted</Pill>}</div>
      {!shown ? <div className="mt-6 rounded-[24px] tile p-6 flex flex-wrap items-center gap-4"><div className="flex-1 min-w-[220px]"><div className="font-semibold">{feats.length + models.length + code.length} matches found · {projs.length} projects it could help</div><div className="text-[13px] text-slate2 mt-0.5">Open only when you want to see them.</div></div><Btn kind="orange" onClick={() => setShown(true)}>Show what we already have</Btn></div> : (
        <div className="mt-6 relative">
          <div className={cx("transition-all duration-500", !unlocked && "blur-md select-none pointer-events-none opacity-70")} aria-hidden={!unlocked}>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-3 rounded-full bg-ink/[.06] p-1.5 pr-4"><Switch on={dir === "out"} onChange={(v) => setDir(v ? "out" : "in")} label="" /><span className="text-[13.5px] font-medium">{dir === "in" ? "ADTECH → this idea" : "This idea → ADTECH projects"}</span></div>
              <div className="flex items-center gap-2"><span className="text-[12.5px] text-slate2">{picked} in plan</span><Btn kind="ghost" className="!h-9 !px-4 !text-[13px]" onClick={checklist}>Copy checklist</Btn></div>
            </div>
            <p className="text-[13px] text-slate2 mb-4">{dir === "in" ? "What the company already built that this idea can start from." : "Ongoing ADTECH work this idea would make easier."}</p>
            {dir === "in" ? <div className="grid lg:grid-cols-2 gap-4">
              <div className="space-y-3"><Label>Features already in production</Label>{feats.map((f) => <Row key={f.repo} k={"f" + f.repo} label={f.name}><div className="flex items-center gap-2 flex-wrap"><b className="text-[14px]">{f.name}</b><SourceTag id={f.src} /></div><div className="font-mono text-[11.5px] text-slate2 mt-0.5">{f.repo} · {f.owner}</div><p className="text-[13px] mt-1.5">{f.does}</p><p className="text-[13px] mt-1.5 text-[#D95314]"><b>Reuse: </b>{f.reuseHow}</p></Row>)}
                <Label className="pt-1">Models ADTECH trained</Label>{models.map((m) => <Row key={m.name} k={"m" + m.name} label={m.name}><div className="flex items-center gap-2 flex-wrap"><b className="text-[14px] font-mono">{m.name}</b><Pill tone="ink">{m.kind}</Pill></div><p className="text-[13px] mt-1.5">{m.what}</p><p className="text-[13px] mt-1.5 text-[#D95314]"><b>Reuse: </b>{m.reuse}</p></Row>)}</div>
              <div className="space-y-3"><Label>Code to start from</Label>{code.map((c) => <div key={c.path} className="rounded-[20px] overflow-hidden border border-ink/10"><div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white"><div className="font-mono text-[11.5px] truncate"><span className="text-slate2">{c.repo}/</span>{c.path}</div><div className="flex gap-1.5 shrink-0"><SourceTag id="github" /><Pill tone="green">saves {c.weeks} wk</Pill></div></div><pre className="bg-ink text-[#F9FAFB] font-mono text-[11.5px] leading-relaxed px-4 py-3 overflow-x-auto">{c.snippet}</pre><div className="flex gap-2 p-2.5 bg-white"><button onClick={() => copyText(c.snippet, "Code copied")} className="h-8 px-3.5 rounded-full glass text-[12.5px] font-medium hover:bg-white">Copy code</button><button onClick={() => flip(idea.id + "c" + c.path, c.path)} className={cx("h-8 px-3.5 rounded-full text-[12.5px] font-semibold", add[idea.id + "c" + c.path] ? "bg-ink text-white" : "bg-tangerine/12 text-[#D95314]")}>{add[idea.id + "c" + c.path] ? "✓ In plan" : "+ Add to plan"}</button></div></div>)}
                <Label className="pt-1">Tickets that match</Label>{tickets.map((t) => <Row key={t.id} k={"t" + t.id} label={t.id}><div className="flex items-center gap-2 flex-wrap"><span className="font-mono text-[12px] font-medium">{t.id}</span><Pill tone={t.tag === "Incident" || t.tag === "Audit" ? "red" : "slate"}>{t.tag}</Pill><SourceTag id="jira" /></div><p className="text-[13px] mt-1.5">{t.title}</p><p className="text-[12px] text-silver mt-0.5">{t.status} · use as a first test case</p></Row>)}</div>
            </div> : <div className="grid sm:grid-cols-2 gap-3">{projs.map((p) => <Row key={p.name} k={"p" + p.name} label={p.name} extra={<div className="mt-3 flex gap-2"><button onClick={() => copyText(p.copy, "Project note copied")} className="h-8 px-3.5 rounded-full glass text-[12.5px] font-medium hover:bg-white">Copy project note</button></div>}><div className="flex items-center gap-2 flex-wrap"><b className="text-[14px]">{p.name}</b><Pill>{p.owner}</Pill></div><p className="text-[13px] mt-1.5">{p.helps}</p><p className="text-[12.5px] text-slate2 mt-1.5 italic">“{p.copy}”</p></Row>)}</div>}
          </div>
          {!unlocked && <div className="absolute inset-0 grid place-items-center p-4"><div className="rounded-[24px] bg-white border border-ink/10 shadow-[0_20px_50px_-15px_rgba(17,24,39,.35)] p-7 max-w-md text-center pop">
            <div className="h-14 w-14 mx-auto rounded-[20px] glass-dark grid place-items-center mb-3"><Icon n="lock" s={22} c="#fff" /></div><div data-sec className="text-[18px] font-semibold">Tickets and code are protected</div><p className="text-slate2 text-[14px] mt-1">Members need the leader’s approval to see internal tickets and source code.</p>
            {!s.vaultRequested ? <Btn kind="dark" className="mt-5" onClick={() => { set({ vaultRequested: true }); audit(set, me, "Requested library access"); }}>Request library access</Btn>
              : <div className="mt-5 space-y-4"><div className="flex items-center justify-center gap-2 text-[13.5px]"><Avatar id="vikram" size={26} /><span>Request sent to <b>Vikramaditya Nair</b></span></div><div className="flex justify-center"><Switch on={false} onChange={() => { set({ vaultApproved: true }); audit(set, "vikram", `Granted library access to ${PEOPLE[me].name}`); }} label="Demo: approve as the leader" /></div></div>}</div></div>}
        </div>)}
      <p className="text-[12px] text-silver mt-5">Every item names its source. <button className="underline" onClick={() => window.__goLib && window.__goLib()}>See all sources in the Library</button></p>
    </Card>
  );
}
Object.assign(window, { Acc, RiskHandling, Competitors, ReusePanel, copyText });
