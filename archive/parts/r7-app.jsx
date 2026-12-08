/* ---------- Search + Insights ---------- */
const tokens = (q) => q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
function searchAll(q) {
  const tk = tokens(q); if (!tk.length) return { ideas: [], news: [], vids: [] };
  const sc = (txt) => tk.reduce((a, w) => a + (txt.toLowerCase().includes(w) ? 1 : 0), 0);
  const ideas = Object.keys(PLAIN).filter((i) => !MERGED.includes(i)).map((i) => ({ i, s: sc(`${P(i).title} ${P(i).short} ${P(i).problem} ${P(i).fix}`) + (findIdeas(q).includes(i) ? 2 : 0) })).filter((x) => x.s).sort((a, b) => b.s - a.s).map((x) => x.i);
  const news = NEWS.filter((n) => sc(`${n.title} ${n.why} ${n.tag}`) || findIdeas(q).includes(n.idea));
  const vids = VIDEOS.filter((v) => sc(v.title + " " + v.q) || findIdeas(q).includes(v.idea));
  return { ideas, news, vids };
}
function SearchPage({ prefs, setPrefs, openIdea, toChat }) {
  const [q, setQ] = useState(""); const [ext, setExt] = useState(false); const [state, setState] = useState(null);
  const run = async (query = q) => {
    if (!query.trim()) return; setQ(query);
    const res = searchAll(query); const a = answer(query, { models: ["auto"], extended: ext });
    if (!ext) { setState({ q: query, res, a, steps: [], done: true, ext: false }); return; }
    const steps = [`Searching all 8 ideas for “${query}”`, `Found ${res.ideas.length} matching idea${res.ideas.length === 1 ? "" : "s"}`, `Searching ${NEWS.length} saved articles and ${VIDEOS.length} videos`, `Found ${res.news.length} article${res.news.length === 1 ? "" : "s"} and ${res.vids.length} video${res.vids.length === 1 ? "" : "s"}`, "Cross-checking against each idea’s scores and risks", "Writing a short summary"];
    setState({ q: query, res, a, steps: [], done: false, ext: true });
    const shown = [];
    for (const s of steps) { await sleep(650); shown.push(s); setState((p) => p && p.q === query ? { ...p, steps: [...shown] } : p); }
    await sleep(500); setState((p) => p && p.q === query ? { ...p, done: true } : p);
  };
  return (
    <Page>
      <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.05] mb-3">Search</h1>
      <p className="text-slate2 text-[17px] mb-7">Look across every idea, article and video. Turn on Extended search to watch RABA 7 dig deeper.</p>
      <div className="rounded-full border border-ink/12 bg-white flex items-center pl-5 pr-2 h-14 shadow-[0_8px_30px_-14px_rgba(17,24,39,.2)] focus-within:border-tangerine/50">
        <Icon n="search" s={18} c="#9CA3AF" />
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && run()} aria-label="Search" placeholder="Try “customer data”, “test server” or “database”" className="flex-1 bg-transparent outline-none px-3 text-[16px] placeholder:text-silver" />
        <button onClick={() => setExt(!ext)} aria-pressed={ext} className={cx("h-9 px-4 rounded-full text-[13px] font-medium mr-2 flex items-center gap-1.5 border", ext ? "bg-tangerine-tint text-tangerine-hover border-tangerine/30" : "text-slate2 border-transparent hover:bg-ink/[.05]")}><Icon n="spark" s={14} />Extended</button>
        <button onClick={() => run()} className="h-10 px-5 rounded-full bg-ink text-white text-[14px] font-medium">Search</button>
      </div>
      {!state && <div className="flex flex-wrap gap-2 mt-4">{["customer data", "test server", "database change", "unit tests", "privacy law"].map((s) => <button key={s} onClick={() => run(s)} className="text-[13px] px-3.5 py-1.5 rounded-full border border-ink/12 text-slate2 hover:border-tangerine/50 hover:bg-tangerine-tint/50">{s}</button>)}</div>}
      {state && (
        <div className="mt-10 rise">
          {state.ext && <div className="mb-8"><Eyebrow>Extended search</Eyebrow><ol className="space-y-2 border-l border-ink/10 ml-1 pl-4">{state.steps.map((s, i) => <li key={i} className="text-[14px] text-slate2 rise flex items-center gap-2">{i === state.steps.length - 1 && !state.done && <span className="live-dot h-1.5 w-1.5 rounded-full bg-tangerine" />}{s}</li>)}</ol></div>}
          {state.done && <>
            <div className="rounded-[24px] bg-canvas p-6 sm:p-7 mb-10">
              <Eyebrow>{state.ext ? "Summary from extended search" : "Quick answer"}</Eyebrow>
              <Md text={state.a.body} />
              <div className="mt-5"><Btn kind="orange" onClick={() => toChat(state.q)}>Continue in chat →</Btn></div>
            </div>
            {state.res.ideas.length > 0 && <><Eyebrow>Ideas</Eyebrow><div className="border-t border-ink/8 mb-10">{state.res.ideas.map((i) => <button key={i} onClick={() => openIdea(i)} className="w-full text-left py-4 border-b border-ink/8 flex items-center gap-3 group"><div className="flex-1"><div className="font-semibold">{P(i).title}</div><div className="text-[13.5px] text-slate2">{P(i).short}</div></div><span className="text-silver group-hover:text-tangerine"><Icon n="chev" s={16} /></span></button>)}</div></>}
            {state.res.news.length > 0 && <><Eyebrow>Articles</Eyebrow><div className="border-t border-ink/8 mb-10">{state.res.news.map((n) => <a key={n.url} href={n.url} target="_blank" rel="noreferrer" className="block py-4 border-b border-ink/8 hover:bg-canvas/60"><div className="font-semibold text-[15px]">{n.title}</div><div className="text-[13px] text-slate2">{n.src} · {n.why}</div></a>)}</div></>}
            {state.res.vids.length > 0 && <><Eyebrow>Videos</Eyebrow><div className="border-t border-ink/8">{state.res.vids.map((v) => <a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 py-4 border-b border-ink/8"><span className="h-8 w-8 rounded-full bg-ink text-white grid place-items-center"><Icon n="play" s={12} c="#fff" /></span><span className="font-medium">{v.title}</span><span className="text-[12.5px] text-silver">YouTube search ↗</span></a>)}</div></>}
            {!state.res.ideas.length && !state.res.news.length && !state.res.vids.length && <p className="text-slate2">No direct matches. The summary above is RABA 7’s best answer.</p>}
          </>}
        </div>)}
    </Page>
  );
}
function Insights({ openIdea }) {
  const tags = ["All", ...Array.from(new Set(NEWS.map((n) => n.tag)))]; const [t, setT] = useState("All");
  const list = NEWS.filter((n) => t === "All" || n.tag === t);
  return (
    <Page wide>
      <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.05] mb-3">Insights</h1>
      <p className="text-slate2 text-[17px] mb-8 max-w-[56ch]">Current articles and videos that connect to the ideas, so you can see what the rest of the industry is doing.</p>
      <div className="flex gap-2 mb-8 flex-wrap">{tags.map((x) => <button key={x} onClick={() => setT(x)} className={cx("px-4 h-9 rounded-full text-[13.5px] font-medium border", t === x ? "bg-ink text-white border-ink" : "border-ink/12 text-slate2 hover:bg-ink/[.04]")}>{x}</button>)}</div>
      <Eyebrow>Articles</Eyebrow>
      <div className="grid md:grid-cols-2 gap-5 mb-14">{list.map((n) => (
        <a key={n.url} href={n.url} target="_blank" rel="noreferrer" className="rounded-[22px] border border-ink/10 p-6 hover:border-tangerine/40 hover:shadow-[0_18px_40px_-22px_rgba(17,24,39,.3)] transition flex flex-col">
          <div className="text-[12px] font-semibold text-tangerine-hover mb-2">{n.tag} · {n.src}</div>
          <div className="font-semibold text-[18px] tracking-[-0.01em] leading-snug mb-2">{n.title}</div>
          <p className="text-[14px] text-slate2 flex-1 mb-4">{n.why}</p>
          <div className="flex items-center justify-between text-[13px]"><span className="text-silver">Relates to: <span className="text-slate2">{titleOf(n.idea)}</span></span><span className="text-tangerine-hover font-medium">Read ↗</span></div>
        </a>))}</div>
      <Eyebrow>Videos</Eyebrow>
      <div className="grid sm:grid-cols-2 gap-5">{VIDEOS.map((v) => (
        <a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="rounded-[22px] bg-ink text-white p-6 flex items-center gap-4 hover:bg-black transition">
          <span className="h-12 w-12 rounded-full bg-tangerine grid place-items-center shrink-0"><Icon n="play" s={18} c="#fff" /></span>
          <span><span className="block font-semibold text-[16px] leading-snug">{v.title}</span><span className="text-[12.5px] text-silver">Opens YouTube search results ↗</span></span></a>))}</div>
    </Page>
  );
}

/* ---------- Journey bar (top) ---------- */
function Journey({ stage, label }) {
  return (
    <div className="flex-1 min-w-0 flex flex-col items-center">
      <div className="flex items-center w-full max-w-[640px]">
        {JOURNEY.map((j, i) => {
          const done = i < stage, cur = i === stage;
          return <React.Fragment key={j.id}>
            <div className="flex items-center gap-1.5 shrink-0" title={j.help}>
              <span className={cx("h-[18px] w-[18px] rounded-full grid place-items-center text-[10px] font-bold transition", done ? "bg-tangerine text-white" : cur ? "bg-white border-2 border-tangerine text-tangerine" : "bg-ink/[.07] text-silver")}>{done ? <Icon n="check" s={10} c="#fff" /> : i + 1}</span>
              <span className={cx("text-[12px] font-medium hidden md:inline", cur ? "text-ink" : done ? "text-slate2" : "text-silver")}>{j.label}</span>
              {cur && <span className="text-[12px] font-medium md:hidden">{j.label}</span>}
            </div>
            {i < JOURNEY.length - 1 && <span className={cx("h-px flex-1 mx-2 min-w-[8px]", i < stage ? "bg-tangerine" : "bg-ink/10")} />}
          </React.Fragment>;
        })}
      </div>
      <div className="text-[11px] text-silver mt-1 truncate max-w-full hidden sm:block">{label} · {JOURNEY[stage].help}</div>
    </div>
  );
}

/* ---------- App shell ---------- */
const LS = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const INIT_STATUS = Object.fromEntries(["IDEA-FUSION-01", "IDEA-007", "IDEA-004", "IDEA-005", "IDEA-006", "IDEA-008"].map((k) => [k, "Under review"]));

function ChatPane({ thread, prefs, setPrefs, user, save, pending, clearPending }) {
  const chat = useChat(thread.msgs, (m) => save(thread.id, m));
  const ran = useRef(false);
  useEffect(() => { if (pending && !ran.current) { ran.current = true; clearPending(); chat.send(pending, { models: prefs.models, extended: prefs.extended }); } }, []);
  return <ChatView chat={chat} prefs={prefs} setPrefs={setPrefs} user={user} />;
}

function App() {
  const [user, setUser] = useState(() => LS.get("raba7.v3.user", null));
  const [view, setView] = useState("home"); const [ideaId, setIdeaId] = useState(null);
  const [statuses, setStatuses] = useState(() => LS.get("raba7.v3.status", INIT_STATUS));
  const [threads, setThreads] = useState(() => LS.get("raba7.v3.threads", []));
  const [tid, setTid] = useState(null); const [pending, setPending] = useState(null);
  const [prefs, setPrefs] = useState({ models: ["auto"], extended: false });
  const [nav, setNav] = useState(false); const main = useRef(null);
  useEffect(() => LS.set("raba7.v3.status", statuses), [statuses]);
  useEffect(() => LS.set("raba7.v3.threads", threads.slice(0, 30)), [threads]);
  useEffect(() => { if (main.current) main.current.scrollTop = 0; }, [view, ideaId]);
  if (!user) return <SignIn onLogin={(u) => { const x = { ...u, first: PEOPLE[u.id].name.split(" ")[0] }; LS.set("raba7.v3.user", x); setUser(x); }} />;

  const go = (v) => { setView(v); setNav(false); };
  const openIdea = (id) => { setIdeaId(id); setView("idea"); setNav(false); };
  const newChat = (q) => { const id = "t" + Date.now(); setThreads((t) => [{ id, title: q ? q.slice(0, 40) : "New chat", msgs: [] }, ...t]); setTid(id); setPending(q || null); setView("chat"); setNav(false); };
  const save = (id, msgs) => setThreads((ts) => ts.map((t) => t.id === id ? { ...t, msgs: msgs.map((m) => ({ ...m, thinking: false })), title: (msgs.find((m) => m.role === "user") || {}).text ? msgs.find((m) => m.role === "user").text.slice(0, 40) : t.title } : t));
  const thread = threads.find((t) => t.id === tid);
  const ctxId = view === "idea" ? ideaId : topIds[0];
  const st = statuses[ctxId] || "Under review";
  const stage = st === "Approved" ? 5 : st === "Under review" ? 3 : 4;
  const Item = ({ ic, label, v, on }) => <button onClick={on || (() => go(v))} className={cx("w-full flex items-center gap-3 h-9 px-3 rounded-lg text-[14px] text-left transition", view === v && !on ? "bg-ink/[.07] font-medium" : "text-slate2 hover:bg-ink/[.05] hover:text-ink")}><Icon n={ic} s={17} />{label}</button>;
  const side = (
    <div className="h-full flex flex-col bg-[#F5F5F3] border-r border-ink/8 w-[272px]">
      <div className="flex items-center gap-2.5 px-5 h-14 shrink-0"><Logo h={22} /><span className="text-[15px] font-semibold tracking-tight">RABA 7</span></div>
      <div className="px-3 space-y-0.5">
        <button onClick={() => newChat()} className="w-full flex items-center gap-3 h-10 px-3 rounded-xl bg-white border border-ink/10 shadow-sm text-[14px] font-medium text-tangerine-hover hover:border-tangerine/40 mb-2"><Icon n="plus" s={17} />New chat</button>
        <Item ic="home" label="Dashboard" v="home" /><Item ic="chat" label="Chat" v="chat" on={() => { setTid(threads[0] ? tid || threads[0].id : null); if (!threads.length) newChat(); else go("chat"); }} />
        <Item ic="search" label="Search" v="search" /><Item ic="news" label="Insights" v="insights" />
      </div>
      <div className="px-5 pt-5 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-silver">Top ideas</div>
      <div className="px-3 space-y-0.5">{topIds.map((i) => <button key={i} onClick={() => openIdea(i)} className={cx("w-full text-left px-3 py-1.5 rounded-lg text-[13.5px] truncate hover:bg-ink/[.05]", view === "idea" && ideaId === i ? "bg-ink/[.07] font-medium" : "text-slate2")}>{titleOf(i)}</button>)}</div>
      <div className="px-5 pt-5 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-silver">Recent chats</div>
      <div className="px-3 flex-1 overflow-y-auto space-y-0.5">
        {threads.length === 0 && <div className="px-3 text-[13px] text-silver">No chats yet</div>}
        {threads.map((t) => <button key={t.id} onClick={() => { setTid(t.id); setPending(null); go("chat"); }} className={cx("w-full text-left px-3 py-1.5 rounded-lg text-[13.5px] truncate hover:bg-ink/[.05]", view === "chat" && tid === t.id ? "bg-ink/[.07] font-medium" : "text-slate2")}>{t.title}</button>)}
      </div>
      <div className="p-3 border-t border-ink/8 flex items-center gap-3">
        <Avatar id={user.id} size={34} />
        <div className="flex-1 min-w-0 leading-tight"><div className="text-[13.5px] font-semibold truncate">{PEOPLE[user.id].name}</div><div className="text-[12px] text-slate2">{user.role === "admin" ? "Leader" : "Team member"}</div></div>
        <button onClick={() => { LS.set("raba7.v3.user", null); setUser(null); }} className="text-[12px] text-silver hover:text-ink" title="Switch person">Switch</button>
      </div>
    </div>
  );
  return (
    <div className="h-screen flex bg-white overflow-hidden">
      <aside className="hidden lg:block shrink-0">{side}</aside>
      {nav && <div className="lg:hidden fixed inset-0 z-40 flex"><div className="shadow-2xl">{side}</div><div className="flex-1 bg-ink/30" onClick={() => setNav(false)} /></div>}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 shrink-0 flex items-center gap-3 px-4 border-b border-ink/8 bg-white/90 backdrop-blur">
          <button className="lg:hidden h-9 w-9 grid place-items-center rounded-lg hover:bg-ink/[.05]" onClick={() => setNav(true)} aria-label="Open menu"><Icon n="menu" s={20} /></button>
          <Journey stage={stage} label={titleOf(ctxId)} />
          <span className="hidden sm:block w-[60px]" />
        </header>
        <main ref={main} className="flex-1 min-h-0 overflow-y-auto">
          {view === "home" && <Dashboard user={user} statuses={statuses} go={go} openIdea={openIdea} />}
          {view === "idea" && <IdeaView key={ideaId} id={ideaId} user={user} statuses={statuses} setStatus={(i, s) => setStatuses((p) => ({ ...p, [i]: s }))} back={() => go("home")} prefs={prefs} setPrefs={setPrefs} />}
          {view === "chat" && thread && <div className="h-full"><ChatPane key={thread.id} thread={thread} prefs={prefs} setPrefs={setPrefs} user={user} save={save} pending={pending} clearPending={() => setPending(null)} /></div>}
          {view === "search" && <SearchPage prefs={prefs} setPrefs={setPrefs} openIdea={openIdea} toChat={newChat} />}
          {view === "insights" && <Insights openIdea={openIdea} />}
        </main>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
