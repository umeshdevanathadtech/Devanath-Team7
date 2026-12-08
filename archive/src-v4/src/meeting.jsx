/* ---------- Meeting: invite RABA 7 to a call ---------- */
function Wave({ on }) { return <div className="flex items-end gap-[3px] h-5">{[0, 1, 2, 3, 4].map((i) => <span key={i} className="w-[3px] rounded bg-tangerine" style={{ height: on ? undefined : 4, animation: on ? `wave 0.9s ease-in-out ${i * 0.12}s infinite` : "none", minHeight: 4 }} />)}</div>; }
function MeetingPage({ s, set, me, prefs, setPrefs, openStage, user }) {
  const tm = useRef([]); useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (f, ms) => tm.current.push(setTimeout(f, ms));
  const [link, setLink] = useState("https://teams.microsoft.com/l/meetup-join/release-4-13-retro");
  const [mic, setMic] = useState(true); const [tab, setTab] = useState("transcript");
  const chat = useChat([], null); const askRef = useRef(null);
  const invite = () => { set({ meeting: "joining" }); later(() => set({ meeting: "live", meetingLines: 0 }), 1400); };
  const simulate = () => { set({ meeting: "transcribing", meetingLines: 0 }); MEETING.lines.forEach((_, i) => later(() => set({ meetingLines: i + 1 }), 1000 * (i + 1))); later(() => set({ meeting: "done" }), 1000 * (MEETING.lines.length + 1)); };
  const add = () => { set((st) => ({ meeting: "added", hub: [...st.hub, { from: "raba", kind: "meeting" }], extra: [...st.extra, ...MEETING.extracted.map((x, i) => ({ id: "IDEA-MTG-" + (i + 1), title: x.title, raw: "From the " + MEETING.title, by: MEETING.people[i] }))] })); audit(set, me, "Added 3 pain points from the meeting to Intake"); };
  const reset = () => set({ meeting: "idle", meetingLines: 0 });
  const live = ["live", "transcribing", "done", "added"].includes(s.meeting);
  const lines = MEETING.lines.slice(0, s.meeting === "transcribing" ? s.meetingLines : MEETING.lines.length);
  const speaking = s.meeting === "transcribing" ? MEETING.lines[Math.max(0, s.meetingLines - 1)].who : null;
  const ask = (q) => chat.send(q, { models: prefs.models, extended: prefs.extended, search: prefs.search, ctx: "IDEA-FUSION-01" });
  return (
    <Page wide>
      <div className="mb-8 rise">
        <div className="text-[12px] font-semibold uppercase tracking-[.08em] text-tangerine-hover mb-2">Meeting</div>
        <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.05] mb-3">Invite RABA 7 to your meeting</h1>
        <p className="text-slate2 text-[17px] max-w-[60ch]">RABA 7 joins a Teams or Meet call, listens for problems people mention, and turns them into ideas — linked to what you already have.</p>
      </div>
      <div className="grid lg:grid-cols-[1fr_380px] gap-6">
        <div className="space-y-5">
          <Card className="p-5 sm:p-6">
            <Label className="mb-3">1 · Invite</Label>
            <div className="flex flex-col sm:flex-row gap-2.5"><input value={link} onChange={(e) => setLink(e.target.value)} aria-label="Meeting link" className="flex-1 h-11 rounded-full border border-ink/12 px-5 text-[14px] outline-none focus:border-tangerine/60 min-w-0" />
              {s.meeting === "idle" ? <Btn kind="orange" className="!h-11" onClick={invite}>Invite RABA 7</Btn> : s.meeting === "joining" ? <Btn kind="ghost" className="!h-11" disabled>Joining…</Btn> : <Btn kind="ghost" className="!h-11" onClick={reset}>Remove RABA 7</Btn>}</div>
            <div className="flex gap-2 mt-3 text-[12.5px] text-slate2"><Pill>Microsoft Teams</Pill><Pill>Google Meet</Pill><Pill>Zoom</Pill></div>
          </Card>
          <div className="rounded-[28px] glass-dark dots-dark p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4"><div className="text-[13px] text-white/60">{MEETING.title}</div>{live && <span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-risk"><span className="h-1.5 w-1.5 rounded-full bg-risk live-dot" />LIVE</span>}</div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {MEETING.people.map((id) => <div key={id} className={cx("flex flex-col items-center gap-1.5 rounded-2xl p-3 bg-white/[.06] transition", speaking === id && "ring-2 ring-tangerine bg-white/10")}><Avatar id={id} size={46} /><span className="text-[11.5px] text-white/80 truncate w-full text-center">{PEOPLE[id].name.split(" ")[0]}</span></div>)}
              <div className={cx("flex flex-col items-center gap-1.5 rounded-2xl p-3 bg-white/[.06] transition", s.meeting === "joining" && "opacity-50", live && "ring-1 ring-tangerine/60")}><div className="h-[46px] w-[46px] rounded-[30%] bg-tangerine grid place-items-center font-bold text-[18px]">7</div><span className="text-[11.5px] text-tangerine-soft">{s.meeting === "joining" ? "Joining…" : s.meeting === "idle" ? "Not invited" : "RABA 7"}</span></div>
              <div className="flex flex-col items-center gap-1.5 rounded-2xl p-3 bg-white/[.06]"><Avatar id={me} size={46} /><span className="text-[11.5px] text-white/80">You</span></div>
            </div>
            <div className="flex items-center justify-between mt-5"><div className="flex items-center gap-3 text-[12.5px] text-white/60">{live ? <><Wave on={s.meeting === "transcribing"} />{s.meeting === "transcribing" ? "Listening and transcribing…" : s.meeting === "live" ? "Connected — ready to listen" : "Meeting ended — notes ready"}</> : "RABA 7 hasn’t joined yet"}</div>
              <button onClick={() => setMic(!mic)} aria-pressed={mic} className={cx("h-9 px-4 rounded-full text-[12.5px] font-medium", mic ? "bg-white/10 hover:bg-white/15" : "bg-risk/80")}>{mic ? "Mic on" : "Muted"}</button></div>
          </div>
          {s.meeting === "live" && <div className="rise"><Btn kind="orange" onClick={simulate}>2 · Play the live conversation</Btn><span className="text-[13px] text-slate2 ml-3">A short, realistic retro discussion.</span></div>}
          {live && s.meeting !== "live" && (
            <Card className="p-5 sm:p-6 rise">
              <div className="mb-4"><Seg value={tab} onChange={setTab} options={[{ value: "transcript", label: "Live transcript" }, { value: "notes", label: "Notes & actions", }, { value: "ask", label: "Ask RABA 7" }]} /></div>
              {tab === "transcript" && <div className="space-y-3">{lines.map((l, i) => <div key={i} className="flex gap-3 rise"><Avatar id={l.who} size={30} /><div className="text-[14px]"><b>{PEOPLE[l.who].name.split(" ")[0]}</b> <span className="text-silver text-[12px]">00:{String(10 + i * 14).padStart(2, "0")}</span><div className="text-slate2">{l.text}</div></div></div>)}{s.meeting === "transcribing" && <div className="h-3 w-24 rounded-full bg-ink/[.07] live-dot" />}</div>}
              {tab === "notes" && (s.meeting === "transcribing" ? <p className="text-slate2 text-[14px]">Notes appear when the meeting finishes.</p> : <div className="grid sm:grid-cols-2 gap-6 rise">
                <div><Label className="mb-2">Summary</Label><p className="text-[14.5px] text-slate2">The retro surfaced two themes: test servers being overwritten and left running overnight, and a database change that froze checkout for eleven minutes.</p></div>
                <div><Label className="mb-2">Action items</Label><ul className="space-y-2 text-[14px]">{[["Ananya", "Share the Staging-02 incident timeline"], ["Karthik", "Estimate overnight idle cost"], ["Siddharth", "Open a ticket for the orders ALTER"]].map(([w, t]) => <li key={w} className="flex gap-2"><span className="mt-[9px] h-1 w-1 rounded-full bg-tangerine shrink-0" /><span><b>{w}</b> — {t}</span></li>)}</ul></div></div>)}
              {tab === "ask" && <div>{chat.msgs.length > 0 && <div className="mb-5"><Thread msgs={chat.msgs} onChip={ask} onIdea={(i) => openStage("idea", i)} /></div>}<Composer onSend={ask} busy={chat.busy} onStop={chat.stop} prefs={prefs} setPrefs={setPrefs} placeholder="Ask RABA 7 about this meeting…" compact up />{!chat.msgs.length && <div className="flex flex-wrap gap-2 mt-3">{["Summarise the meeting in one minute", "Which existing idea fits the staging problem?", "What should we do first?"].map((c) => <button key={c} onClick={() => ask(c)} className="text-[13px] px-3.5 py-1.5 rounded-full border border-ink/12 text-slate2 hover:border-tangerine/50 hover:bg-tangerine-tint/50">{c}</button>)}</div>}</div>}
            </Card>
          )}
        </div>
        <div className="space-y-5">
          <Card className="p-5 sm:p-6">
            <Label className="mb-3">3 · Pain points RABA 7 found</Label>
            {s.meeting === "done" || s.meeting === "added" ? <div className="space-y-2.5">{MEETING.extracted.map((x) => <div key={x.title} className="rounded-2xl bg-tangerine-tint/60 px-3.5 py-3 rise"><div className="font-medium text-[14px] mb-1.5">{x.title}</div><Pill tone={x.tone}>Links to {x.maps}</Pill></div>)}
              {s.meeting === "done" ? <Btn kind="orange" className="w-full mt-2" onClick={add}>Add to Intake as idea cards</Btn> : <div className="space-y-3 mt-2"><Pill tone="green">✓ Added to Intake</Pill><Btn kind="dark" className="w-full" onClick={() => openStage("stage", 1)}>Open Intake →</Btn></div>}</div>
              : <p className="text-[14px] text-slate2">{s.meeting === "idle" ? "Invite RABA 7 to start." : s.meeting === "joining" ? "Connecting to the call…" : s.meeting === "live" ? "Play the conversation to see what RABA 7 picks up." : "Listening for problems people mention…"}</p>}
          </Card>
          <Card className="p-5 sm:p-6"><Label className="mb-3">What RABA 7 does in a call</Label><ul className="space-y-3 text-[14px]">{["Writes a live transcript with who said what", "Picks out problems, not small talk", "Links each one to an idea you already have", "Answers questions when someone asks it"].map((t) => <li key={t} className="flex gap-2.5"><span className="mt-[9px] h-1 w-1 rounded-full bg-tangerine shrink-0" /><span>{t}</span></li>)}</ul></Card>
        </div>
      </div>
    </Page>
  );
}
Object.assign(window, { MeetingPage });
