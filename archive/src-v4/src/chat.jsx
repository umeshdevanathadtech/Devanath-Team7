/* ---------- Composer: used on every page that has chat ---------- */
function ModelPicker({ prefs, setPrefs, up = false }) {
  const [open, setOpen] = useState(false); const ref = useRef(null);
  useEffect(() => { const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }; document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h); }, []);
  const sel = prefs.models;
  const toggle = (m) => setPrefs((p) => {
    if (m === "auto") return { ...p, models: ["auto"] };
    let n = p.models.filter((x) => x !== "auto"); n = n.includes(m) ? n.filter((x) => x !== m) : [...n, m];
    return { ...p, models: n.length ? n : ["auto"] };
  });
  const label = sel[0] === "auto" ? "Auto" : sel.length > 1 ? `Compare · ${sel.length}` : MODELS[sel[0]].name;
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1.5 h-8 pl-3 pr-2 rounded-full text-[13px] font-medium text-slate2 hover:bg-ink/[.05]" aria-haspopup="listbox" aria-expanded={open}>
        {label}<Icon n="down" s={14} />
      </button>
      {open && (
        <div className={cx("absolute right-0 z-30 w-[300px] rounded-3xl glass-strong p-2 pop", up ? "bottom-10" : "top-10")}>
          <button onClick={() => toggle("auto")} className={cx("w-full text-left px-3 py-2.5 rounded-xl hover:bg-canvas flex items-start gap-3", sel[0] === "auto" && "bg-tangerine-tint/60")}>
            <div className="flex-1"><div className="font-semibold text-[13.5px]">Auto</div><div className="text-[12px] text-slate2">RABA 7 picks the best model for each question and tells you why.</div></div>
            {sel[0] === "auto" && <Icon n="check" s={16} c="#F26522" />}
          </button>
          <div className="px-3 pt-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-silver">Or choose — pick two or more to compare</div>
          {Object.entries(MODELS).map(([k, m]) => (
            <button key={k} onClick={() => toggle(k)} className="w-full text-left px-3 py-2 rounded-xl hover:bg-canvas flex items-center gap-3">
              <span className={cx("h-2.5 w-2.5 rounded-full", m.dot)} />
              <div className="flex-1"><span className="font-medium text-[13.5px]">{m.name}</span> <span className="text-[12px] text-slate2">· {m.note}</span></div>
              <span className={cx("h-4 w-4 rounded border grid place-items-center", sel.includes(k) ? "bg-tangerine border-tangerine" : "border-silver/60")}>{sel.includes(k) && <Icon n="check" s={11} c="#fff" />}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PlusMenu({ onFile, actions = [], up }) {
  const [open, setOpen] = useState(false); const ref = useRef(null); const fr = useRef(null);
  useEffect(() => { const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }; document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h); }, []);
  return (
    <div className="relative" ref={ref}>
      <input ref={fr} type="file" className="hidden" onChange={(e) => { if (e.target.files[0] && onFile) onFile(e.target.files[0]); e.target.value = ""; setOpen(false); }} />
      <button onClick={() => setOpen(!open)} aria-label="Add" className="h-8 w-8 rounded-full grid place-items-center text-slate2 hover:bg-ink/[.06] border border-ink/10"><Icon n="plus" s={16} /></button>
      {open && <div className={cx("absolute left-0 z-30 w-[260px] rounded-3xl glass-strong p-1.5 pop", up ? "bottom-10" : "top-10")}>
        {onFile && <button onClick={() => fr.current.click()} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-canvas text-[13.5px] flex items-center gap-3"><Icon n="ext" s={16} />Upload a file or idea sheet</button>}
        {actions.map((a) => <button key={a.label} onClick={() => { a.run(); setOpen(false); }} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-canvas text-[13.5px] flex items-center gap-3"><Icon n={a.ic} s={16} />{a.label}</button>)}
      </div>}
    </div>
  );
}

function Composer({ onSend, busy, onStop, prefs, setPrefs, placeholder = "Ask RABA 7 anything about the ideas…", up = false, autoFocus = false, compact = false, onFile, actions }) {
  const [v, setV] = useState(""); const ta = useRef(null);
  useEffect(() => { if (autoFocus && ta.current) ta.current.focus(); }, [autoFocus]);
  const grow = () => { const t = ta.current; if (t) { t.style.height = "auto"; t.style.height = Math.min(t.scrollHeight, 200) + "px"; } };
  const submit = () => { if (!v.trim() || busy) return; onSend(v.trim()); setV(""); requestAnimationFrame(grow); };
  return (
    <div className="rounded-[28px] glass-strong focus-within:[box-shadow:var(--r7-shadow-glow)] transition">
      <textarea ref={ta} rows={1} value={v} onChange={(e) => { setV(e.target.value); grow(); }} aria-label="Message RABA 7"
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
        placeholder={placeholder} className={cx("w-full resize-none bg-transparent outline-none px-5 pt-4 pb-1 text-[15px] placeholder:text-silver", compact && "pt-3")} />
      <div className="flex items-center gap-1 px-3 pb-3 pt-1">
        <PlusMenu onFile={onFile} actions={actions || []} up={up} />
        <button onClick={() => setPrefs((p) => ({ ...p, search: !p.search }))} aria-pressed={!!prefs.search}
          className={cx("flex items-center gap-1.5 h-8 px-3 rounded-full text-[13px] font-medium border transition ml-1", prefs.search ? "bg-tangerine-tint text-tangerine-hover border-tangerine/30" : "text-slate2 border-transparent hover:bg-ink/[.05]")}
          title="Search: also look through ideas, articles and videos"><Icon n="search" s={14} />Search</button>
        <button onClick={() => setPrefs((p) => ({ ...p, extended: !p.extended }))} aria-pressed={prefs.extended}
          className={cx("flex items-center gap-1.5 h-8 px-3 rounded-full text-[13px] font-medium border transition", prefs.extended ? "bg-tangerine-tint text-tangerine-hover border-tangerine/30" : "text-slate2 border-transparent hover:bg-ink/[.05]")}
          title="Extended: RABA 7 takes longer, checks more, and shows every step">
          <Icon n="spark" s={14} />Extended
        </button>
        <div className="flex-1" />
        <ModelPicker prefs={prefs} setPrefs={setPrefs} up={up} />
        {busy
          ? <button onClick={onStop} aria-label="Stop" className="h-9 w-9 rounded-full bg-ink text-white grid place-items-center"><span className="h-3 w-3 rounded-[3px] bg-white" /></button>
          : <button onClick={submit} disabled={!v.trim()} aria-label="Send" className="h-9 w-9 rounded-full bg-tangerine text-white grid place-items-center disabled:bg-ink/10 disabled:text-silver hover:bg-tangerine-hover transition"><Icon n="send" s={18} /></button>}
      </div>
    </div>
  );
}

function LiveNote() {
  const [, f] = useState(0); useEffect(() => { const h = () => f((x) => x + 1); window.addEventListener("r7live", h); return () => window.removeEventListener("r7live", h); }, []);
  return <p className="text-center text-[11.5px] text-silver mt-2.5 px-4">
    {live.ok ? "Connected to live Claude — answers are generated fresh." : "Answers come from RABA 7’s built-in knowledge of the 8 ideas. To ask anything about advertising technology, start the server with an Anthropic key."}
  </p>;
}

/* ---------- Thinking block (Claude-style disclosure) ---------- */
function Thinking({ m }) {
  const [open, setOpen] = useState(false); const show = open || m.thinking;
  if (!m.steps || !m.steps.length) return m.thinking ? <div className="text-[13.5px] text-silver flex items-center gap-2"><span className="live-dot h-2 w-2 rounded-full bg-tangerine" />Thinking…</div> : null;
  return (
    <div className="mb-3">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1.5 text-[13.5px] text-slate2 hover:text-ink">
        {m.thinking ? <span className="live-dot h-2 w-2 rounded-full bg-tangerine" /> : null}
        <span>{m.thinking ? "Thinking…" : `Thought for ${m.secs || 1}s`}</span>
        <span className={cx("transition", show && "rotate-180")}><Icon n="down" s={14} /></span>
      </button>
      {show && <ol className="mt-2 ml-1 pl-4 border-l border-ink/10 space-y-1.5 text-[13.5px] text-slate2">
        {m.steps.map((s, i) => <li key={i} className="rise">{s}</li>)}
      </ol>}
    </div>
  );
}

function CompareCols({ cols }) {
  return <div className="grid sm:grid-cols-3 gap-3 my-4" style={{ gridTemplateColumns: cols.length === 2 ? "repeat(2,minmax(0,1fr))" : undefined }}>
    {cols.map((c) => (
      <div key={c.m} className="rounded-[20px] tile bg-white p-4 pop">
        <div className="flex items-center justify-between mb-2"><span className="flex items-center gap-2 font-semibold text-[13.5px]"><span className={cx("h-2.5 w-2.5 rounded-full", MODELS[c.m].dot)} />{MODELS[c.m].name}</span>
          <span className="text-[13px] font-semibold tabular-nums">{c.score}<span className="text-silver font-normal">/100</span></span></div>
        <div className="h-1 rounded bg-ink/[.07] mb-3"><div className="h-1 rounded" style={{ width: c.score + "%", background: MODELS[c.m].color }} /></div>
        <p className="text-[13.5px] text-slate2 leading-relaxed">{c.text}</p>
      </div>))}
  </div>;
}
function MsgTable({ t }) {
  return <div className="overflow-x-auto my-4 rounded-[20px] tile bg-white"><table className="w-full text-[13.5px] min-w-[560px]">
    <thead><tr>{t.head.map((h, i) => <th key={i} className="text-left font-semibold px-4 py-3 align-top border-b border-ink/10">{h}</th>)}</tr></thead>
    <tbody>{t.rows.map((r, i) => <tr key={i} className="border-b border-ink/5 last:border-0">{r.map((c, j) => <td key={j} className={cx("px-4 py-3 align-top", j === 0 ? "font-medium text-slate2 w-28" : "")}>{c}</td>)}</tr>)}</tbody></table></div>;
}

function Sources({ s, onIdea }) {
  return (
    <div className="mt-4 rounded-[20px] tile bg-white p-4 pop">
      <div className="text-[11.5px] font-semibold uppercase tracking-wide text-silver mb-2">Search results</div>
      {s.ideas.map((i) => <button key={i} onClick={() => onIdea && onIdea(i)} className="w-full text-left py-2 border-b border-ink/6 last:border-0 flex items-center gap-2 group"><span className="text-[11px] rounded-full bg-tangerine-tint text-tangerine-hover px-2 py-0.5 font-medium">Idea</span><span className="flex-1 text-[14px] font-medium">{P(i).title}</span><span className="text-silver group-hover:text-tangerine"><Icon n="chev" s={14} /></span></button>)}
      {s.news.map((n) => <a key={n.url} href={n.url} target="_blank" rel="noreferrer" className="block py-2 border-b border-ink/6 last:border-0"><div className="flex items-center gap-2"><span className="text-[11px] rounded-full bg-ink/[.06] text-slate2 px-2 py-0.5 font-medium">Article</span><span className="text-[14px] font-medium flex-1">{n.title}</span></div><div className="text-[12.5px] text-silver mt-0.5 ml-[58px]">{n.src} ↗</div></a>)}
      {s.vids.map((v) => <a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 py-2 border-b border-ink/6 last:border-0"><span className="text-[11px] rounded-full bg-ink text-white px-2 py-0.5 font-medium">Video</span><span className="text-[14px] font-medium flex-1">{v.title}</span><Icon n="play" s={12} /></a>)}
    </div>
  );
}

function Message({ m, onChip, last, onIdea }) {
  const [copied, setCopied] = useState(false);
  if (m.role === "user") return <div className="flex justify-end rise"><div data-sec data-sec-chat className="max-w-[85%] rounded-[20px] bg-ink/[.055] px-4 py-2.5 text-[15px] whitespace-pre-wrap">{m.text}</div></div>;
  return (
    <div className="flex gap-3.5 rise">
      <div className="shrink-0 mt-0.5"><Spark s={16} /></div>
      <div className="min-w-0 flex-1 text-[15px] leading-[1.7]">
        <Thinking m={m} />
        {m.auto && m.done && <p className="text-[12.5px] text-slate2 mb-2.5">Auto chose <b className="font-semibold" style={{ color: MODELS[m.auto.model].color }}>{MODELS[m.auto.model].name}</b> — {m.auto.why}.</p>}
        {m.models && m.done && m.models[0] !== "auto" && m.models.length === 1 && <p className="text-[12.5px] text-slate2 mb-2.5">Answered from <b className="font-semibold" style={{ color: MODELS[m.models[0]].color }}>{MODELS[m.models[0]].name}</b>’s point of view.</p>}
        {m.text && <Md text={m.text} />}
        {m.cols && m.done && <CompareCols cols={m.cols} />}
        {m.table && m.done && <MsgTable t={m.table} />}
        {m.sources && m.done && <Sources s={m.sources} onIdea={onIdea} />}
        {m.done && (
          <>
            {m.note && <p className="mt-3 text-[12.5px] text-slate2">Live Claude was not available ({m.note.length > 90 ? m.note.slice(0, 90) + "…" : m.note}), so this answer is from RABA 7’s built-in knowledge.</p>}
            <div className="flex items-center gap-3 mt-3 text-[12px] text-silver">
              <button onClick={() => { navigator.clipboard && navigator.clipboard.writeText(m.text); setCopied(true); setTimeout(() => setCopied(false), 1400); }} className="flex items-center gap-1 hover:text-ink"><Icon n={copied ? "check" : "copy"} s={13} />{copied ? "Copied" : "Copy"}</button>
              <span>{m.src === "live" ? "Live Claude" : "Built-in knowledge"}</span>
            </div>
            {last && m.chips && m.chips.length > 0 && <div className="flex flex-wrap gap-2 mt-4">{m.chips.map((c) => <button key={c} onClick={() => onChip(c)} className="text-[13px] px-3.5 py-1.5 rounded-full border border-ink/12 text-slate2 hover:border-tangerine/50 hover:text-ink hover:bg-tangerine-tint/50 transition">{c}</button>)}</div>}
          </>
        )}
      </div>
    </div>
  );
}

function Thread({ msgs, onChip, onIdea }) {
  const end = useRef(null);
  useEffect(() => { if (end.current) end.current.scrollIntoView({ block: "end" }); }, [msgs]);
  return <div className="space-y-8">{msgs.map((m, i) => <Message key={m.id} m={m} onChip={onChip} onIdea={onIdea} last={i === msgs.length - 1} />)}<div ref={end} /></div>;
}

function ChatView({ chat, prefs, setPrefs, user, onIdea, onNav, onFile }) {
  const empty = chat.msgs.length === 0; const [tab, setTab] = useState("news");
  const opts = () => ({ models: prefs.models, extended: prefs.extended, search: prefs.search });
  const send = (q) => chat.send(q, opts());
  const actions = [{ ic: "users", label: "Invite RABA 7 to a meeting", run: () => onNav("meeting") }, { ic: "home", label: "Open the dashboard", run: () => onNav("dashboard") }];
  const hr = new Date().getHours(); const greet = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  const cp = { chat, prefs, setPrefs, onFile, actions };
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto">
        {empty ? (
          <div className="min-h-full flex flex-col items-center px-5 pb-16 pt-10 sm:pt-[9vh]">
            <div className="w-full max-w-[720px]">
              <div className="flex items-center gap-3 mb-2"><Spark s={22} /><h1 className="text-[34px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-tight">{greet}, {user.first}</h1></div>
              <p className="text-slate2 text-[17px] mb-7 ml-[52px] hidden sm:block">Ask, search, compare models — or open the dashboard.</p>
              <Composer onSend={send} busy={chat.busy} onStop={chat.stop} prefs={prefs} setPrefs={setPrefs} autoFocus onFile={onFile} actions={actions} />
              <LiveNote />
              <div className="flex flex-wrap gap-2 mt-6">
                {[["dashboard", "Dashboard", "home"], ["meeting", "Invite RABA 7 to a meeting", "users"]].map(([v, l, ic]) => <button key={v} onClick={() => onNav(v)} className="flex items-center gap-2 h-9 px-4 rounded-full border border-ink/12 text-[13.5px] text-slate2 hover:border-tangerine/50 hover:text-ink hover:bg-tangerine-tint/50"><Icon n={ic} s={15} />{l}</button>)}
              </div>
              <div className="mt-8 border-t border-ink/8">
                {STARTERS.map((s) => <button key={s.t} onClick={() => send(s.t)} className="w-full flex items-center gap-4 py-3.5 border-b border-ink/8 text-left text-[15px] text-slate2 hover:text-ink group">
                  <span className="w-5 text-center text-silver group-hover:text-tangerine">{s.ic}</span><span className="flex-1">{s.t}</span><span className="opacity-0 group-hover:opacity-100 text-tangerine"><Icon n="chev" s={16} /></span></button>)}
              </div>
              <div className="mt-10">
                <div className="flex items-center gap-2 mb-4">{[["news", "Articles"], ["vid", "Videos"]].map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={cx("px-4 h-8 rounded-full text-[13px] font-medium border", tab === k ? "bg-ink text-white border-ink" : "border-ink/12 text-slate2 hover:bg-ink/[.04]")}>{l}</button>)}<span className="text-[12px] text-silver ml-1">Insights, updated for your topics</span></div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {tab === "news" ? NEWS.slice(0, 4).map((n) => <a key={n.url} href={n.url} target="_blank" rel="noreferrer" className="rounded-[20px] tile p-4 hover:bg-canvas transition"><div className="text-[11.5px] font-semibold text-tangerine-hover mb-1">{n.tag} · {n.src}</div><div className="text-[14px] font-medium leading-snug">{n.title}</div></a>)
                    : VIDEOS.map((v) => <a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="rounded-[20px] glass-dark p-4 flex items-center gap-3 hover:bg-black"><span className="h-9 w-9 rounded-full bg-tangerine grid place-items-center shrink-0"><Icon n="play" s={13} c="#fff" /></span><span className="text-[14px] font-medium leading-snug">{v.title}</span></a>)}
                </div>
                <button onClick={() => send("Show me the latest news and videos")} className="mt-3 text-[13px] font-medium text-tangerine-hover">Ask RABA 7 about these →</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-[720px] px-5 pt-8 pb-6"><Thread msgs={chat.msgs} onChip={send} onIdea={onIdea} /></div>
        )}
      </div>
      {!empty && <div className="px-4 pb-4 pt-1"><div className="mx-auto max-w-[720px]"><Composer onSend={send} busy={chat.busy} onStop={chat.stop} prefs={prefs} setPrefs={setPrefs} up placeholder="Reply to RABA 7…" onFile={onFile} actions={actions} /><LiveNote /></div></div>}
    </div>
  );
}
Object.assign(window, { Composer, ModelPicker, Thread, Message, ChatView, LiveNote, Thinking });
