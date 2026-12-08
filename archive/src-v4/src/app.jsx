/* ---------- On-this-page outline (sidebar to browse what is on screen) ---------- */
function useOutline(rootRef, dep) {
  const [items, setItems] = useState([]); const [active, setActive] = useState(0);
  useEffect(() => {
    const root = rootRef.current; if (!root) return; let raf;
    const scan = () => { const els = [...root.querySelectorAll("h1, h2, [data-sec]")].filter((e) => e.textContent.trim() && !e.closest("[data-no-outline]")); setItems(els.map((e) => ({ el: e, text: (e.hasAttribute("data-sec-chat") ? "“" + e.textContent.trim().slice(0, 40) + "”" : e.textContent.trim().replace(/\s+/g, " ").slice(0, 46)), lvl: e.tagName === "H1" ? 0 : 1 }))); };
    const sched = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); };
    scan(); const mo = new MutationObserver(sched); mo.observe(root, { childList: true, subtree: true });
    return () => { mo.disconnect(); cancelAnimationFrame(raf); };
  }, [dep]);
  useEffect(() => {
    const root = rootRef.current; if (!root) return;
    const on = () => { const top = root.getBoundingClientRect().top + 140; let a = 0; items.forEach((it, i) => { if (it.el.getBoundingClientRect().top <= top) a = i; }); setActive(a); };
    on(); root.addEventListener("scroll", on, { passive: true }); return () => root.removeEventListener("scroll", on);
  }, [items]);
  const jump = (i) => items[i] && items[i].el.scrollIntoView({ behavior: "smooth", block: "start" });
  return { items, active, jump };
}
function OutlineRail({ o }) {
  if (o.items.length < 2) return null;
  return (
    <nav aria-label="On this page" className="hidden xl:block w-[220px] shrink-0 border-l border-ink/8">
      <div className="sticky top-0 p-5 pt-8 max-h-screen overflow-y-auto">
        <div className="text-[11px] font-semibold uppercase tracking-[.08em] text-silver mb-3">On this page</div>
        <ul className="space-y-0.5">{o.items.map((it, i) => <li key={i}><button onClick={() => o.jump(i)} className={cx("w-full text-left text-[13px] leading-snug py-1.5 pl-3 border-l-2 -ml-px transition", it.lvl === 0 && "font-semibold", i === o.active ? "border-tangerine text-ink" : "border-transparent text-slate2 hover:text-ink")}>{it.text}</button></li>)}</ul>
      </div>
    </nav>
  );
}
function OutlineMenu({ o }) {
  const [open, setOpen] = useState(false); const ref = useRef(null);
  useEffect(() => { const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }; document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h); }, []);
  if (o.items.length < 2) return <span className="xl:hidden w-9" />;
  return (
    <div className="relative xl:hidden" ref={ref}>
      <button onClick={() => setOpen(!open)} aria-label="Jump to a section" className="h-9 px-3 rounded-lg hover:bg-ink/[.05] flex items-center gap-1.5 text-[12.5px] text-slate2"><Icon n="menu" s={16} />Jump</button>
      {open && <div className="absolute right-0 top-10 z-30 w-[260px] max-h-[60vh] overflow-y-auto rounded-3xl glass-strong p-2 pop">{o.items.map((it, i) => <button key={i} onClick={() => { o.jump(i); setOpen(false); }} className={cx("w-full text-left px-3 py-2 rounded-xl text-[13px] hover:bg-canvas", i === o.active && "bg-tangerine-tint/60 font-medium")}>{it.text}</button>)}</div>}
    </div>
  );
}

/* ---------- Journey bar (top): the 7 steps, always visible & clickable ---------- */
function Journey({ done, cur, go }) {
  return (
    <div className="flex-1 min-w-0 overflow-x-auto no-scrollbar">
      <div className="flex items-center min-w-max mx-auto w-fit">
        {STAGES7.map((j, i) => {
          const d = done[i], c = cur === i + 1;
          return <React.Fragment key={j.id}>
            <button onClick={() => go(i + 1)} title={j.help} className={cx("flex items-center gap-1.5 h-9 px-2 rounded-full transition hover:bg-ink/[.05]", c && "bg-tangerine-tint")}>
              <span className={cx("h-[18px] w-[18px] rounded-full grid place-items-center text-[10px] font-bold", d ? "bg-tangerine text-white" : c ? "bg-white border-2 border-tangerine text-tangerine" : "bg-ink/[.07] text-silver")}>{d ? <Icon n="check" s={10} c="#fff" /> : i + 1}</span>
              <span className={cx("text-[12px] font-medium", c ? "text-ink" : d ? "text-slate2" : "text-silver", !c && "hidden lg:inline")}>{j.short}</span>
            </button>
            {i < STAGES7.length - 1 && <span className={cx("h-px w-3 lg:w-5 shrink-0", d ? "bg-tangerine" : "bg-ink/10")} />}
          </React.Fragment>;
        })}
      </div>
    </div>
  );
}

/* ---------- App ---------- */
const LS = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const INITIAL = {
  step: 0, hub: [], extra: [], batch: true, meeting: "idle", meetingLines: 0, fused: false, selected: "IDEA-FUSION-01", mode: "auto", brain: "claude",
  improved: {}, rescued: false, vaultRequested: false, vaultApproved: false, vaultSeen: false, usedPalette: false, podConfirmed: false, built: {}, exec: {}, ms: {}, audit: [],
  status: { "IDEA-FUSION-01": "Under Review", "IDEA-007": "Under Review", "IDEA-004": "Submitted", "IDEA-005": "Under Review", "IDEA-006": "Under Review", "IDEA-008": "Under Review" },
  comments: {
    "IDEA-FUSION-01": [{ who: "vikram", text: "Strong join. Please make sure all three authors get co-credit.", tag: "Committee" }],
    "IDEA-007": [{ who: "divya", text: "SEC-AUDIT-109 is still open — this would close it for good.", tag: "Submitter note" }], "IDEA-004": [],
  },
};

function ChatPane({ thread, prefs, setPrefs, user, save, pending, clearPending, onIdea, onNav, onBatch }) {
  const chat = useChat(thread.msgs, (m) => save(thread.id, m)); const ran = useRef(false);
  useEffect(() => { if (pending && !ran.current) { ran.current = true; clearPending(); chat.send(pending, { models: prefs.models, extended: prefs.extended, search: prefs.search }); } }, []);
  const onFile = (f) => { const t = Date.now(); chat.setMsgs((m) => [...m, { id: "u" + t, role: "user", text: "📎 " + f.name }]); setTimeout(() => { onBatch(); chat.setMsgs((m) => [...m, { id: "a" + t, role: "assistant", done: true, steps: [`Opened “${f.name}”`, "Found 8 idea submissions in the InnovateX format", "Added them to Intake"], secs: 1, text: `I read **${f.name}** and found **8 ideas** in the InnovateX format. They are in Intake now — open the Dashboard to continue.`, chips: ["Which idea should we do first, and why?"], src: "built-in" }]); }, 700); };
  return <ChatView chat={chat} prefs={prefs} setPrefs={setPrefs} user={user} onIdea={onIdea} onNav={onNav} onFile={onFile} />;
}

function App() {
  const [user, setUser] = useState(() => LS.get("raba7.v4.user", null));
  const [s, setS] = useState(() => ({ ...INITIAL, ...LS.get("raba7.v4.state", {}) }));
  const set = (p) => setS((st) => ({ ...st, ...(typeof p === "function" ? p(st) : p) }));
  const [view, setView] = useState("dashboard"); const [ideaId, setIdeaId] = useState(null);
  const [threads, setThreads] = useState(() => LS.get("raba7.v4.threads", [])); const [tid, setTid] = useState(null); const [pending, setPending] = useState(null);
  const [prefs, setPrefs] = useState({ models: ["auto"], extended: false, search: false });
  const [nav, setNav] = useState(false); const [menu, setMenu] = useState(false); const main = useRef(null);
  useEffect(() => LS.set("raba7.v4.state", { ...s, meeting: s.meeting === "joining" || s.meeting === "transcribing" ? "idle" : s.meeting }), [s]);
  useEffect(() => LS.set("raba7.v4.threads", threads.slice(0, 30)), [threads]);
  useEffect(() => { if (main.current) main.current.scrollTop = 0; }, [view, ideaId, s.step, tid]);
  const [pal, setPal] = useState(false);
  useEffect(() => { const h = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPal((p) => !p); } }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, []);
  useEffect(() => { if (pal) setS((st) => st.usedPalette ? st : { ...st, usedPalette: true }); }, [pal]);
  const outline = useOutline(main, view + ideaId + s.step + tid + !!user);
  if (!user) return <SignIn onLogin={(u) => { const x = { ...u, first: PEOPLE[u.id].name.split(" ")[0] }; LS.set("raba7.v4.user", x); setUser(x); setView("dashboard"); }} />;

  const me = user.id; const isAdmin = user.role === "admin";
  const go = (n) => { set({ step: n, ...(n >= 3 ? { batch: true } : {}) }); setView("dashboard"); setNav(false); };
  const openIdea = (id) => { setIdeaId(id); setView("idea"); setNav(false); };
  const openStage = (k, v) => { if (k === "idea") openIdea(v); else go(v); };
  const newChat = (q) => { const id = "t" + Date.now(); setThreads((t) => [{ id, title: q ? q.slice(0, 40) : "New chat", msgs: [] }, ...t]); setTid(id); setPending(q || null); setView("chat"); setNav(false); };
  const save = (id, msgs) => setThreads((ts) => ts.map((t) => { const u = msgs.find((m) => m.role === "user"); return t.id === id ? { ...t, msgs: msgs.map((m) => ({ ...m, thinking: false })), title: u && u.text ? u.text.slice(0, 40) : t.title } : t; }));
  const navTo = (v) => { if (v === "chat") { threads.length ? (setTid(tid || threads[0].id), setView("chat")) : newChat(); } else { if (v === "dashboard") set({ step: 0 }); setView(v); } setNav(false); };
  const thread = threads.find((t) => t.id === tid);
  const cmds = [
    { label: "Open Chat", hint: "Go", ic: "chat", run: () => navTo("chat") }, { label: "Open Dashboard", hint: "Go", ic: "home", run: () => navTo("dashboard") }, { label: "Invite RABA 7 to a meeting", hint: "Go", ic: "users", run: () => navTo("meeting") }, { label: "New chat", hint: "Chat", ic: "plus", run: () => newChat() },
    ...STAGES7.map((x, i) => ({ label: `Step ${i + 1} · ${x.title}`, hint: "Dashboard", ic: "spark", run: () => go(i + 1) })),
    ...Object.keys(PLAIN).filter((i) => !MERGED.includes(i)).map((i) => ({ label: P(i).title, hint: "Idea", ic: "bulb", run: () => openIdea(i) })),
    ...PERSONAS.filter((p) => p.id !== me).map((p) => ({ label: `Switch to ${PEOPLE[p.id].name}`, hint: p.label, ic: "users", run: () => { const x = { id: p.id, role: p.role, first: PEOPLE[p.id].name.split(" ")[0] }; LS.set("raba7.v4.user", x); setUser(x); } })),
    { label: "Restart the demo", hint: "Reset", ic: "x", run: () => restart() },
  ];
  const anyMsg = (k) => threads.some((t) => t.msgs.some((m) => m[k]));
  const tasks = [
    { label: "Merge the 3 copy ideas", done: s.fused, go: () => go(2) }, { label: "Make an idea stronger", done: Object.values(s.improved).some(Boolean), go: () => go(3) },
    { label: "Rescue the vague idea", done: s.rescued, go: () => go(3) }, { label: "Open the company library", done: s.vaultSeen, go: () => go(4) },
    { label: "Confirm the team", done: s.podConfirmed, go: () => go(5) }, { label: "Build and try a demo", done: Object.values(s.built).some(Boolean), go: () => go(6) },
    { label: "Approve an idea", done: Object.values(s.status).includes("Approved"), go: () => openIdea(topIds[0]) }, { label: "Invite RABA 7 to a meeting", done: s.meeting !== "idle", go: () => navTo("meeting") },
    { label: "Compare two AI models in chat", done: anyMsg("cols"), go: () => navTo("chat") }, { label: "Search inside a chat", done: anyMsg("sources"), go: () => navTo("chat") },
    { label: "Press Ctrl/⌘ + K", done: s.usedPalette, go: () => setPal(true) },
  ];
  const done = [s.batch, s.fused, Object.values(s.improved).some(Boolean) || s.rescued, s.vaultSeen, s.podConfirmed, Object.values(s.built).some(Boolean), s.status["IDEA-FUSION-01"] === "Approved"];
  function restart() { setS({ ...INITIAL }); setThreads([]); setTid(null); setView("dashboard"); setMenu(false); }
  const Item = ({ ic, label, v, on, active }) => <button onClick={on || (() => navTo(v))} className={cx("w-full flex items-center gap-3 h-9 px-3 rounded-lg text-[14px] text-left transition", active ? "bg-ink/[.07] font-medium" : "text-slate2 hover:bg-ink/[.05] hover:text-ink")}><Icon n={ic} s={17} />{label}</button>;
  const side = (
    <div className="h-full flex flex-col glass border-r border-white/60 w-[272px]">
      <div className="flex items-center gap-2.5 px-6 h-16 shrink-0"><Logo h={22} /><span className="dot-font text-[22px] leading-none">RABA 7</span></div>
      <div className="px-3 space-y-0.5">
        <button onClick={() => newChat()} className="w-full flex items-center gap-3 h-10 px-3 rounded-xl bg-white border border-ink/10 shadow-sm text-[14px] font-medium text-tangerine-hover hover:border-tangerine/40 mb-2"><Icon n="plus" s={17} />New chat</button>
        <Item ic="chat" label="Chat" v="chat" active={view === "chat"} /><Item ic="home" label="Dashboard" v="dashboard" active={view === "dashboard" || view === "idea"} /><Item ic="users" label="Meeting" v="meeting" active={view === "meeting"} />
      </div>
      <div className="px-5 pt-5 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-silver">Top ideas</div>
      <div className="px-3 space-y-0.5">{topIds.map((i) => <button key={i} onClick={() => openIdea(i)} className={cx("w-full text-left px-3 py-1.5 rounded-lg text-[13.5px] truncate hover:bg-ink/[.05]", view === "idea" && ideaId === i ? "bg-ink/[.07] font-medium" : "text-slate2")}>{titleOf(i)}</button>)}</div>
      <div className="px-5 pt-5 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-silver">Recent chats</div>
      <div className="px-3 flex-1 overflow-y-auto space-y-0.5">
        {threads.length === 0 && <div className="px-3 text-[13px] text-silver">No chats yet</div>}
        {threads.map((t) => <button key={t.id} onClick={() => { setTid(t.id); setPending(null); setView("chat"); setNav(false); }} className={cx("w-full text-left px-3 py-1.5 rounded-lg text-[13.5px] truncate hover:bg-ink/[.05]", view === "chat" && tid === t.id ? "bg-ink/[.07] font-medium" : "text-slate2")}>{t.title}</button>)}
      </div>
      <div className="p-3 border-t border-ink/8 relative">
        {menu && <div className="absolute bottom-[68px] left-3 right-3 rounded-3xl glass-strong p-1.5 pop z-10">
          <div className="px-3 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-silver">Switch person</div>
          {PERSONAS.filter((p) => p.id !== me).map((p) => <button key={p.id} onClick={() => { const x = { id: p.id, role: p.role, first: PEOPLE[p.id].name.split(" ")[0] }; LS.set("raba7.v4.user", x); setUser(x); setMenu(false); }} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-canvas text-left"><Avatar id={p.id} size={26} /><span className="text-[13px]"><b className="font-medium">{PEOPLE[p.id].name}</b><span className="text-silver"> · {p.label}</span></span></button>)}
          <div className="h-px bg-ink/8 my-1" />
          <button onClick={restart} className="w-full text-left px-3 py-2 rounded-xl hover:bg-canvas text-[13px]">Restart the demo</button>
          <button onClick={() => { LS.set("raba7.v4.user", null); setUser(null); setMenu(false); }} className="w-full text-left px-3 py-2 rounded-xl hover:bg-canvas text-[13px] text-slate2">Sign out</button></div>}
        <button onClick={() => setMenu(!menu)} className="w-full flex items-center gap-3 rounded-xl p-1.5 hover:bg-ink/[.05] text-left"><Avatar id={me} size={34} /><div className="flex-1 min-w-0 leading-tight"><div className="text-[13.5px] font-semibold truncate">{PEOPLE[me].name}</div><div className="text-[12px] text-slate2">{isAdmin ? "Leader" : "Team member"}</div></div><Icon n="down" s={14} c="#9CA3AF" /></button>
      </div>
    </div>
  );
  const stageProps = { s, set, me, isAdmin, go, onFile: null, openMeeting: () => setView("meeting") };
  const stageView = view === "dashboard" && s.step > 0 && ({ 1: <Intake {...stageProps} />, 2: <Breakdown {...stageProps} />, 3: <Refine {...stageProps} />, 4: <RiskVault {...stageProps} />, 5: <Pipeline {...stageProps} />, 6: <Proto {...stageProps} />, 7: <Impact {...stageProps} /> }[s.step]);
  return (
    <div className="h-screen flex overflow-hidden">
      <aside className="hidden lg:block shrink-0">{side}</aside>
      <Toasts /><Palette open={pal} onClose={() => setPal(false)} cmds={cmds} ask={(q) => newChat(q)} /><Guide tasks={tasks} />
      {nav && <div className="lg:hidden fixed inset-0 z-40 flex"><div className="shadow-2xl">{side}</div><div className="flex-1 bg-ink/30" onClick={() => setNav(false)} /></div>}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 shrink-0 flex items-center gap-3 px-4 border-b border-white/60 glass">
          <button className="lg:hidden h-9 w-9 grid place-items-center rounded-lg hover:bg-ink/[.05]" onClick={() => setNav(true)} aria-label="Open menu"><Icon n="menu" s={20} /></button>
          <Journey done={done} cur={view === "dashboard" ? s.step : 0} go={go} />
          <button onClick={() => setPal(true)} className="hidden sm:flex items-center gap-2 h-9 px-3 rounded-full glass text-[12.5px] text-slate2 hover:text-ink" aria-label="Open command palette"><Icon n="search" s={14} />Search<kbd className="text-[10.5px] text-silver border border-ink/15 rounded px-1">⌘K</kbd></button>
          <OutlineMenu o={outline} />
        </header>
        <div className="flex-1 min-h-0 flex">
          <main ref={main} className="flex-1 min-w-0 overflow-y-auto scroll-smooth">
            {view === "dashboard" && s.step === 0 && <Dashboard user={user} s={s} go={go} openIdea={openIdea} />}
            {view === "dashboard" && s.step > 0 && <Page wide>{stageView}</Page>}
            {view === "idea" && <IdeaView key={ideaId} id={ideaId} user={user} s={s} set={set} me={me} back={() => navTo("dashboard")} prefs={prefs} setPrefs={setPrefs} go={go} />}
            {view === "chat" && thread && <div className="h-full"><ChatPane key={thread.id} thread={thread} prefs={prefs} setPrefs={setPrefs} user={user} save={save} pending={pending} clearPending={() => setPending(null)} onIdea={openIdea} onNav={navTo} onBatch={() => set({ batch: true })} /></div>}
            {view === "meeting" && <MeetingPage s={s} set={set} me={me} user={user} prefs={prefs} setPrefs={setPrefs} openStage={openStage} />}
          </main>
          <OutlineRail o={outline} />
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
