/* ---------- Meeting: join or create a call, preset RABA 7, see it in action ---------- */
const CAPS = [
  { k: "transcript", t: "Live transcript", d: "Writes down who said what, as it happens." },
  { k: "ideas", t: "Spot ideas & problems", d: "Picks out pain points and links them to your ideas." },
  { k: "notes", t: "Notes & action items", d: "Summarises the call when it ends." },
  { k: "answer", t: "Answer questions", d: "Anyone can ask RABA 7 something during the call." },
  { k: "simplify", t: "Say ideas in simple words", d: "Turns a technical point into a plain sentence anyone can follow." },
  { k: "research", t: "Find articles & videos", d: "Pulls related news and explainers for each idea it hears." },
  { k: "prototype", t: "Build a prototype in the call", d: "Makes a clickable mini version of an idea, right then." },
  { k: "muted", t: "Join muted", d: "Listens quietly and replies in the side panel, not out loud." },
];
function Wave({ on }) { return <div className="flex items-end gap-[3px] h-5">{[0, 1, 2, 3, 4].map((i) => <span key={i} className="w-[3px] rounded bg-tangerine" style={{ height: 4, animation: on ? `wave 0.9s ease-in-out ${i * 0.12}s infinite` : "none" }} />)}</div>; }
const rid = () => Math.random().toString(36).slice(2, 5) + "-" + Math.random().toString(36).slice(2, 6);


const PSTEPS = ["Reading what was said", "Choosing the screen", "Adding sample data", "Ready to click"];
function MiniProto({ kind }) {
  const [a, setA] = useState({}); const flip = (k) => setA((x) => ({ ...x, [k]: !x[k] }));
  if (kind === "booking") return <div className="space-y-2">{[["Staging-01", "Free"], ["Staging-02", "Ananya · 2h left"], ["Staging-03", "Free"]].map(([n, w]) => { const mine = a[n]; return <div key={n} className="flex items-center gap-3 rounded-xl bg-white/[.07] px-3.5 py-2.5 text-[13px]"><b className="flex-1">{n}</b><span className="text-white/60">{mine ? "You · 2h" : w}</span><button disabled={!mine && w !== "Free"} onClick={() => flip(n)} className="h-8 px-3.5 rounded-full text-[12px] font-semibold bg-tangerine disabled:opacity-30 disabled:bg-white/20">{mine ? "Release" : w === "Free" ? "Book" : "Queue"}</button></div>; })}<p className="text-[12px] text-white/50">Deploys to a booked server are blocked for everyone else.</p></div>;
  if (kind === "idle") return <div className="space-y-3 text-[13px]"><div className="flex items-end gap-1.5 h-16">{[40, 42, 38, 36, 70, 88, 90, 85, 40, 38, 36, 40].map((h, i) => <div key={i} className="flex-1 rounded-t bg-white/20" style={{ height: (a.off && (i < 3 || i > 8) ? h * 0.12 : h) + "%", background: a.off && (i < 3 || i > 8) ? "#F26522" : undefined, transition: "height .5s" }} />)}</div><div className="flex items-center justify-between"><span className="text-white/70">Switch off after 8 pm when idle</span><Switch on={!!a.off} onChange={() => flip("off")} label="" /></div><div className="rounded-xl bg-white/[.07] px-3.5 py-2.5">{a.off ? <b className="text-tangerine">Saves about ₹1.0 lakh a quarter (sample figure)</b> : <span className="text-white/60">Turn it on to see the saving.</span>}</div></div>;
  return <div className="space-y-2.5 text-[12.5px]"><pre className="rounded-xl bg-black/50 px-3.5 py-3 font-mono overflow-x-auto">{"ALTER TABLE orders\n  ADD COLUMN region text;"}</pre><button onClick={() => flip("run")} className="h-9 px-4 rounded-full bg-tangerine text-[12.5px] font-semibold">Run the check</button>{a.run && <div className="rounded-xl bg-tangerine/15 px-3.5 py-3 rise"><b className="text-tangerine">Blocked · locks a 40-million-row table</b><div className="text-white/70 mt-1">Safer way: add the column without a default, fill it in small batches. Undo script drafted for a person to read.</div></div>}</div>;
}
function AgentFeed({ found, ms, acts, upd, later, ask }) {
  if (!ms.ideas) return null;
  const build = (i) => { upd(i, { proto: 0 }); PSTEPS.forEach((_, k) => later(() => upd(i, { proto: k + 1 }), 700 * (k + 1))); };
  return (
    <div className="rounded-[28px] glass p-5 sm:p-7 rise">
      <div className="flex items-center gap-3 mb-1"><div className="h-9 w-9 rounded-[30%] bg-tangerine grid place-items-center dot-font text-white text-[16px]">7</div><div><div className="text-[17px] font-semibold tracking-tight">RABA 7 in the call</div><div className="text-[12.5px] text-slate2">{ms.muted ? "Muted: it writes here instead of speaking." : "It speaks up only when it can help."}</div></div></div>
      {found === 0 ? <p className="text-[13.5px] text-slate2 mt-4">Listening. Play the sample conversation and the problems and ideas will appear here, each with actions.</p> :
      <div className="mt-4 space-y-3">{MEETING.extracted.slice(0, found).map((x, i) => { const g = MTG_AGENT[i]; const a = acts[i] || {}; const arts = related(g.idea).news.slice(0, 2);
        return (
          <div key={x.title} className="rounded-[22px] tile p-4 rise">
            <div className="flex items-start gap-2"><Pill tone={i === 1 ? "orange" : "ink"}>{i === 2 ? "Risk" : i === 1 ? "Cost" : "Problem"}</Pill><div className="flex-1 min-w-0"><b className="text-[14.5px]">{x.title}</b><div className="text-[12.5px] text-slate2 mt-0.5">{g.say}</div></div></div>
            <div className="flex flex-wrap gap-2 mt-3">
              {ms.simplify && <button onClick={() => upd(i, { simple: !a.simple })} className={cx("h-8 px-3.5 rounded-full text-[12.5px] font-medium", a.simple ? "bg-ink text-white" : "glass hover:bg-white")}>In simple words</button>}
              {ms.research && <button onClick={() => upd(i, { news: !a.news })} className={cx("h-8 px-3.5 rounded-full text-[12.5px] font-medium", a.news ? "bg-ink text-white" : "glass hover:bg-white")}>Articles & videos</button>}
              {ms.prototype && <button onClick={() => (a.proto === undefined ? build(i) : upd(i, { proto: undefined }))} className={cx("h-8 px-3.5 rounded-full text-[12.5px] font-semibold", a.proto !== undefined ? "bg-ink text-white" : "bg-tangerine text-white")}>{a.proto === undefined ? "Build a prototype" : "Close prototype"}</button>}
              {ms.answer && <button onClick={() => ask(`Do we already have something for: ${x.title}?`)} className="h-8 px-3.5 rounded-full glass text-[12.5px] font-medium hover:bg-white">What do we already have?</button>}
            </div>
            {a.simple && <div className="mt-3 rounded-xl bg-tangerine/10 px-3.5 py-2.5 text-[13.5px] rise"><b className="text-[#D95314]">In simple words: </b>{g.plain}</div>}
            {a.news && <div className="mt-3 grid sm:grid-cols-2 gap-2 rise">{arts.map((n) => <a key={n.url} href={n.url} target="_blank" rel="noreferrer" className="rounded-xl tile px-3 py-2 text-[12.5px] hover:bg-white/80"><span className="text-[10.5px] font-semibold uppercase text-tangerine-hover">Article</span><b className="block font-medium">{n.title}</b><span className="text-silver text-[11.5px]">{n.src} ↗</span></a>)}<a href={yt(related(g.idea).vid ? related(g.idea).vid.q : x.title)} target="_blank" rel="noreferrer" className="rounded-xl tile px-3 py-2 text-[12.5px] hover:bg-white/80"><span className="text-[10.5px] font-semibold uppercase text-tangerine-hover">Video</span><b className="block font-medium">Explainer videos</b><span className="text-silver text-[11.5px]">YouTube ↗</span></a></div>}
            {a.proto !== undefined && <div className="mt-3 rounded-[20px] glass-dark dots-dark p-4 text-white rise">
              {a.proto < PSTEPS.length ? <div><div className="text-[13px] font-semibold mb-2">RABA 7 is building it…</div>{PSTEPS.map((p, k) => <div key={p} className={cx("flex items-center gap-2 text-[12.5px] py-0.5", k < a.proto ? "text-white" : "text-white/35")}><span>{k < a.proto ? "✓" : "○"}</span>{p}</div>)}</div>
                : <div><div className="flex items-center justify-between mb-3"><b className="text-[13.5px]">Prototype · try it</b><span className="text-[11px] text-white/50">Built in the call · sample data</span></div><MiniProto kind={g.proto} /></div>}</div>}
          </div>); })}
      </div>}
      {found > 0 && ms.answer && <div className="mt-4"><Label className="mb-2">Ask it something</Label><div className="flex flex-wrap gap-2">{MTG_QS.map((q) => <button key={q} onClick={() => ask(q)} className="text-[12.5px] px-3.5 py-1.5 rounded-full glass hover:bg-white">{q}</button>)}</div></div>}
    </div>
  );
}

function MeetingPage({ s, set, me, prefs, setPrefs, go }) {
  const tm = useRef([]); useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (f, ms) => tm.current.push(setTimeout(f, ms));
  const [link, setLink] = useState(s.mlink || ""); const [prov, setProv] = useState("Teams"); const [copied, setCopied] = useState(false);
  const ms = s.mset; const tog = (k) => set((st) => ({ mset: { ...st.mset, [k]: !st.mset[k] } }));
  const [mic, setMic] = useState(true); const [cam, setCam] = useState(true);
  const chat = useChat([], null); const [acts, setActs] = useState({}); const upd = (i, p) => setActs((x) => ({ ...x, [i]: { ...(x[i] || {}), ...p } }));
  const phase = s.meeting === "joining" || s.meeting === "live" || s.meeting === "ended" ? s.meeting : "idle";
  const create = () => { const l = `https://meet.raba7.app/${rid()}`; setLink(l); set({ mlink: l }); toast("New meeting created"); };
  const join = () => { if (!link.trim()) { create(); return; } set({ meeting: "joining", meetingLines: 0, mlink: link }); later(() => set({ meeting: "live" }), 1300); };
  const play = () => { set({ meetingLines: 0 }); MEETING.lines.forEach((_, i) => later(() => set({ meetingLines: i + 1 }), 1100 * (i + 1))); };
  const leave = () => { set({ meeting: "ended" }); };
  const addIdeas = () => { set((st) => ({ meeting: "idle", extra: [...st.extra, ...MEETING.extracted.map((x, i) => ({ id: "IDEA-MTG-" + (st.extra.length + i + 1), title: x.title, raw: "Heard in “" + MEETING.title + "”", by: MEETING.people[i] }))] })); audit(set, me, "Added 3 ideas from the meeting to the dashboard"); go("dashboard"); };
  const n = s.meetingLines; const speaking = n > 0 && n <= MEETING.lines.length ? MEETING.lines[n - 1].who : null;
  const found = n >= 4 ? 3 : n >= 3 ? 2 : n >= 2 ? 1 : 0;
  const ask = (q) => chat.send(q, { models: prefs.models, extended: prefs.extended, search: prefs.search, ctx: "IDEA-FUSION-01" });
  const Toggle = ({ c }) => <div className="flex items-start gap-4 py-4 border-b border-ink/8 last:border-0"><div className="flex-1"><div className="font-semibold text-[14.5px]">{c.t}</div><div className="text-[13px] text-slate2 mt-0.5">{c.d}</div></div><Switch on={!!ms[c.k]} onChange={() => tog(c.k)} label="" /></div>;
  return (
    <Page wide>
      <header className="mb-12 rise">
        <h1 className="text-[36px] sm:text-[52px] font-semibold tracking-[-0.035em] leading-[1.12] mb-4">Meeting</h1>
        <p className="text-slate2 text-[17px] max-w-[54ch]">Join a call, or create one. RABA 7 joins as a team member: it listens, explains ideas in simple words, builds a quick prototype, finds articles and answers questions. Choose what it does first.</p>
      </header>

      <div className="grid lg:grid-cols-[1fr_380px] gap-8">
        <div className="space-y-8">
          {phase === "idle" && <>
            <div className="rounded-[28px] glass p-6 sm:p-8">
              <Label className="mb-4">1 · Join or create</Label>
              <div className="mb-4"><Seg value={prov} onChange={setProv} options={["Teams", "Meet", "Zoom"].map((v) => ({ value: v, label: v }))} /></div>
              <div className="flex flex-col sm:flex-row gap-3"><input value={link} onChange={(e) => { setLink(e.target.value); set({ mlink: e.target.value }); }} placeholder={`Paste a ${prov} link…`} aria-label="Meeting link" className="flex-1 min-w-0 h-12 rounded-full tile px-5 outline-none focus:border-tangerine/60" />
                <Btn kind="orange" className="!h-12" onClick={join}>{link.trim() ? "Join with RABA 7" : "Create & join"}</Btn></div>
              <div className="flex flex-wrap items-center gap-3 mt-4 text-[13.5px] text-slate2"><button onClick={create} className="underline underline-offset-2 hover:text-ink">Create a new meeting link</button>
                {link && <button onClick={() => { navigator.clipboard && navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1400); }} className="underline underline-offset-2 hover:text-ink">{copied ? "Copied ✓" : "Copy link"}</button>}</div>
            </div>
            <div className="rounded-[28px] glass-dark dots-dark p-6 sm:p-8"><Label className="mb-3">2 · What you chose</Label>
              <div className="flex flex-wrap gap-2">{CAPS.filter((c) => ms[c.k]).map((c) => <span key={c.k} className="rounded-full bg-white/10 px-3.5 py-1.5 text-[13px]">{c.t}</span>)}{!CAPS.some((c) => ms[c.k]) && <span className="text-white/60 text-[14px]">Nothing selected — RABA 7 will just sit in the call.</span>}</div>
              <p className="text-white/55 text-[13.5px] mt-4">Change these on the right. They are saved, and used when you join.</p></div>
          </>}

          {phase === "joining" && <div className="rounded-[28px] glass p-12 text-center"><div className="mx-auto h-16 w-16 rounded-full bg-tangerine grid place-items-center dot-font text-[28px] text-white live-dot mb-5">7</div><div className="text-[22px] font-semibold">Joining the call…</div><div className="text-slate2 text-[14px] mt-1 font-mono break-all">{link}</div></div>}

          {phase === "live" && (
            <div className="rounded-[28px] glass-dark dots-dark p-5 sm:p-7 rise">
              <div className="flex items-center justify-between mb-5"><div className="text-[14px] text-white/70">{MEETING.title}</div><span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-tangerine"><span className="h-1.5 w-1.5 rounded-full bg-tangerine live-dot" />LIVE</span></div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {MEETING.people.map((id) => <div key={id} className={cx("rounded-2xl p-4 bg-white/[.06] flex flex-col items-center gap-2 transition", speaking === id && "ring-2 ring-tangerine bg-white/10")}>{cam ? <Avatar id={id} size={52} /> : null}<span className="text-[12px] text-white/80">{PEOPLE[id].name.split(" ")[0]}</span></div>)}
                <div className="rounded-2xl p-4 bg-white/[.06] ring-1 ring-tangerine/60 flex flex-col items-center gap-2"><div className="h-[52px] w-[52px] rounded-[30%] bg-tangerine grid place-items-center dot-font text-[24px]">7</div><span className="text-[12px] text-tangerine">{ms.muted ? "RABA 7 · muted" : "RABA 7"}</span><Wave on={n > 0 && n <= MEETING.lines.length && ms.transcript} /></div>
                <div className="rounded-2xl p-4 bg-white/[.06] flex flex-col items-center gap-2"><Avatar id={me} size={52} /><span className="text-[12px] text-white/80">You</span></div>
              </div>
              {ms.transcript && <div className="mt-4 rounded-2xl bg-black/40 px-5 py-3.5 min-h-[64px] text-[14px]">{n > 0 ? <><b>{PEOPLE[MEETING.lines[Math.min(n, 4) - 1].who].name.split(" ")[0]}:</b> <span className="text-white/80">{MEETING.lines[Math.min(n, 4) - 1].text}</span></> : <span className="text-white/45">Captions appear here when someone speaks.</span>}</div>}
              <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
                <div className="flex gap-2"><button onClick={() => setMic(!mic)} className={cx("h-10 px-5 rounded-full text-[13px] font-medium", mic ? "bg-white/10" : "bg-tangerine")}>{mic ? "Mic on" : "Muted"}</button><button onClick={() => setCam(!cam)} className={cx("h-10 px-5 rounded-full text-[13px] font-medium", cam ? "bg-white/10" : "bg-tangerine")}>{cam ? "Camera on" : "Camera off"}</button></div>
                <div className="flex gap-2">{n === 0 && <Btn kind="orange" className="!h-10" onClick={play}>▶ Play a sample conversation</Btn>}<button onClick={leave} className="h-10 px-5 rounded-full bg-white text-ink text-[13px] font-semibold">Leave</button></div></div>
            </div>
          )}

          {phase === "live" && <AgentFeed found={found} ms={ms} acts={acts} upd={upd} later={later} ask={ask} />}

          {phase === "ended" && (
            <div className="rounded-[28px] glass p-6 sm:p-8 rise space-y-7">
              <div><div className="text-[24px] font-semibold tracking-tight">Meeting ended</div><p className="text-slate2 text-[14.5px] mt-1">Here is what RABA 7 got from the call.</p></div>
              {ms.ideas && <div><Label className="mb-3">Ideas it spotted</Label><div className="space-y-2.5">{MEETING.extracted.map((x) => <div key={x.title} className="rounded-[20px] tile px-4 py-3.5"><div className="font-medium text-[14.5px]">{x.title}</div><div className="text-[12.5px] text-slate2 mt-0.5">Links to {x.maps}</div></div>)}</div></div>}
              {ms.notes && <div className="grid sm:grid-cols-2 gap-6"><div><Label className="mb-2">Summary</Label><p className="text-[14.5px] text-slate2">Test servers keep getting overwritten and left running overnight, and one database change froze checkout for eleven minutes.</p></div>
                <div><Label className="mb-2">Action items</Label><ul className="space-y-2 text-[14px]">{[["Ananya", "Share the Staging-02 timeline"], ["Karthik", "Estimate overnight idle cost"], ["Siddharth", "Open a ticket for the orders change"]].map(([w, t]) => <li key={w} className="flex gap-2"><span className="mt-[9px] h-1 w-1 rounded-full bg-tangerine shrink-0" /><span><b>{w}</b> — {t}</span></li>)}</ul></div></div>}
              {Object.values(acts).some((a) => a.proto !== undefined || a.simple) && <div><Label className="mb-2">What RABA 7 did in the call</Label><ul className="space-y-1.5 text-[14px]">{MEETING.extracted.map((x, i) => acts[i] && (acts[i].proto !== undefined || acts[i].simple) ? <li key={x.title} className="flex gap-2"><span className="mt-[9px] h-1 w-1 rounded-full bg-tangerine shrink-0" /><span><b>{x.title}</b>: {[acts[i].simple && "put in simple words", acts[i].proto !== undefined && "built a prototype"].filter(Boolean).join(", ")}</span></li> : null)}</ul></div>}
              <div className="flex flex-wrap gap-3">{ms.ideas && <Btn kind="orange" onClick={addIdeas}>Add the ideas to the dashboard</Btn>}<Btn kind="ghost" onClick={() => set({ meeting: "idle", meetingLines: 0 })}>Back to set-up</Btn></div>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-[28px] glass p-6 sm:p-7">
            <div className="flex items-center justify-between mb-1"><div className="text-[18px] font-semibold tracking-tight">What RABA 7 can do</div><Pill tone={phase === "idle" ? "slate" : "orange"}>{phase === "idle" ? "Preset" : "In use"}</Pill></div>
            <p className="text-[13px] text-slate2 mb-2">Switch each on or off. Set it before you join.</p>
            {CAPS.map((c) => <Toggle key={c.k} c={c} />)}
          </div>
          {phase === "live" && <>
            {ms.ideas && <div className="rounded-[28px] glass p-6 sm:p-7"><Label className="mb-3">Ideas spotted</Label>{found === 0 ? <p className="text-[13.5px] text-slate2">Nothing yet. Play the sample conversation.</p> : <div className="space-y-2">{MEETING.extracted.slice(0, found).map((x) => <div key={x.title} className="rounded-[20px] bg-tangerine-tint/70 px-4 py-3 text-[13.5px] font-medium rise">{x.title}</div>)}</div>}</div>}
            {ms.answer && <div className="rounded-[28px] glass p-6 sm:p-7"><Label className="mb-3">Ask RABA 7</Label>{chat.msgs.length > 0 && <div className="mb-4 max-h-[320px] overflow-y-auto"><Thread msgs={chat.msgs} onChip={ask} /></div>}<Composer onSend={ask} busy={chat.busy} onStop={chat.stop} prefs={prefs} setPrefs={setPrefs} placeholder="Ask something in the call…" compact up />{!chat.msgs.length && <button onClick={() => ask("Which existing idea fits the staging problem?")} className="mt-3 text-[13px] px-4 py-2 rounded-full glass hover:bg-white">Which idea fits the staging problem?</button>}</div>}
          </>}
        </aside>
      </div>
    </Page>
  );
}
Object.assign(window, { MeetingPage });
