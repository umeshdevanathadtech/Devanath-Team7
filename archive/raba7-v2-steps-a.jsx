// Steps 0–3: Login, Intake Hub, Breakdown & Fuse, Refine & Score.

// ---------------- Login ----------------
function Login({ onLogin }) {
  const roles = [
    { role: "user", who: "ananya", title: "Enter as General User", desc: "Submit ideas, follow their progress, request vault access." },
    { role: "admin", who: "vikram", title: "Enter as Admin", desc: "Committee decisions, full vault access, delivery pods." },
  ];
  return (
    <div className="min-h-screen grid place-items-center px-5 py-12">
      <div className="w-full max-w-3xl rise">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="flex items-center gap-3 mb-6">
            <img src="assets/adtech-logo.svg" alt="ADTECH" className="h-10" />
            <span className="rounded-full bg-consensus text-white text-[12px] font-extrabold tracking-[.12em] px-3.5 py-1 pill-glow">RABA 7</span>
          </div>
          <h1 className="text-[34px] font-bold tracking-[-0.02em] leading-tight">From raw idea to running pilot.</h1>
          <p className="text-slate2 mt-2 max-w-lg">ADTECH's AI-native innovation and execution platform. RABA 7 evaluates ideas; Agent KAI finds the code and people to build them.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {roles.map((r, i) => (
            <button key={r.role} onClick={() => onLogin(r.role)}
              className="glass rounded-squircle shadow-card p-6 text-left transition-all duration-300 hover:shadow-glow hover:-translate-y-1 group rise" style={{ animationDelay: `${120 + i * 90}ms` }}>
              <Avatar id={r.who} size={56} />
              <div className="mt-4"><Pill tone={r.role === "admin" ? "ink" : "orange"}>{r.role === "admin" ? "Admin" : "General User"}</Pill></div>
              <div className="text-[18px] font-semibold mt-3">{r.title}</div>
              <div className="font-semibold text-slate2 mt-0.5">{PEOPLE[r.who].name}</div>
              <div className="text-[12.5px] text-silver">{PEOPLE[r.who].role} · {PEOPLE[r.who].city}</div>
              <p className="text-[13px] text-slate2 mt-3">{r.desc}</p>
              <div className="mt-5 text-tangerine font-semibold text-[13px] group-hover:translate-x-1 transition-transform">One-click demo login →</div>
            </button>
          ))}
        </div>
        <p className="text-center text-[12px] text-silver mt-8">Demo environment · all people, tickets and code are fictional sample data.</p>
      </div>
    </div>
  );
}

// ---------------- Step 1: Intake Hub ----------------
function RabaBubble({ children }) {
  return (
    <div className="flex gap-3 rise">
      <div className="w-9 h-9 shrink-0 rounded-[12px] bg-consensus grid place-items-center text-white text-[10px] font-extrabold shadow-btn">R7</div>
      <div className="glass-hi border border-ink/[.06] rounded-sub rounded-tl-md px-4 py-3 max-w-[92%] min-w-0">{children}</div>
    </div>
  );
}
function UserBubble({ who, children }) {
  return (
    <div className="flex gap-3 justify-end rise">
      <div className="bg-tangerine-tint rounded-sub rounded-tr-md px-4 py-3 max-w-[80%]">{children}</div>
      <Avatar id={who} size={36} />
    </div>
  );
}

function IdeaMini({ idea, delay = 0 }) {
  return (
    <div className="rounded-sub bg-white border border-ink/[.06] p-3 flex flex-col gap-2 rise" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] text-slate2">{idea.id}</span>
        <Pill>{idea.dept}</Pill>
      </div>
      <div className="font-semibold text-[13px] leading-snug">{idea.title}</div>
      <Person id={idea.by} size={24} sub={PEOPLE[idea.by].city} />
    </div>
  );
}

function IntakeHub({ s, set, me }) {
  const [text, setText] = useState("");
  const [drag, setDrag] = useState(false);
  const fileRef = useRef(null);
  const endRef = useRef(null);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [s.hub.length, s.meetingLines]);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const push = (...msgs) => set((st) => ({ hub: [...st.hub, ...msgs] }));

  const loadBatch = (source = "button") => {
    if (s.batch) return push({ from: "raba", kind: "text", text: "The InnovateX batch is already loaded — all 8 ideas are in the queue." });
    if (source === "button") push({ from: "user", kind: "text", text: "Load the InnovateX 8-idea batch." });
    later(() => { set({ batch: true }); push({ from: "raba", kind: "batch" }); }, 650);
  };

  const submit = (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setText("");
    push({ from: "user", kind: "text", text: t });
    const words = t.replace(/[^\w\s-]/g, "").split(/\s+/).slice(0, 7).join(" ");
    later(() => push({ from: "raba", kind: "captured", title: words.charAt(0).toUpperCase() + words.slice(1), raw: t }), 700);
  };

  const onFiles = (files) => {
    if (!files || !files.length) return;
    const f = files[0];
    push({ from: "user", kind: "file", name: f.name, size: Math.max(1, Math.round(f.size / 1024)) });
    later(() => {
      push({ from: "raba", kind: "text", text: `Read “${f.name}”. I found 8 idea submissions in the InnovateX format.` });
      loadBatch("file");
    }, 700);
  };

  const invite = () => {
    set({ meeting: "joining" });
    later(() => set({ meeting: "live", meetingLines: 0 }), 1200);
  };
  const simulate = () => {
    set({ meeting: "transcribing", meetingLines: 0 });
    MEETING.lines.forEach((_, i) => later(() => set({ meetingLines: i + 1 }), 900 * (i + 1)));
    later(() => set({ meeting: "done" }), 900 * (MEETING.lines.length + 1));
  };
  const addMeetingIdeas = () => {
    set({ meeting: "added" });
    push({ from: "raba", kind: "meeting" });
  };

  return (
    <div className="rise">
      <StepHead eyebrow="Step 1 · Login & Intake" title={`Hi ${PEOPLE[me].name.split(" ")[0]}, what should we improve?`}
        sub="Type an idea, drop a file, load the InnovateX batch, or let RABA 7 listen in on a meeting." />

      <div className="grid lg:grid-cols-[1fr_360px] gap-5">
        {/* Chat */}
        <Card className={`flex flex-col min-h-[520px] relative transition-shadow ${drag ? "shadow-glow" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); onFiles(e.dataTransfer.files); }}>
          <div className="flex-1 p-5 space-y-4 overflow-y-auto max-h-[560px] no-scrollbar">
            <RabaBubble>
              <p>Hello {PEOPLE[me].name.split(" ")[0]} — I'm <b>RABA 7</b>. I turn ideas into scored, de-duplicated, buildable proposals.</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <Btn kind="metal" className="!py-2" onClick={() => loadBatch()}>Load InnovateX 8-Idea Batch</Btn>
                <Btn kind="ghost" className="!py-2" onClick={() => fileRef.current?.click()}>Upload a file</Btn>
              </div>
            </RabaBubble>

            {s.hub.map((m, i) => {
              if (m.from === "user" && m.kind === "file") return (
                <UserBubble key={i} who={me}><span className="font-semibold">📎 {m.name}</span><span className="text-slate2 text-[12px] ml-2">{m.size} KB</span></UserBubble>
              );
              if (m.from === "user") return <UserBubble key={i} who={me}>{m.text}</UserBubble>;
              if (m.kind === "batch") return (
                <RabaBubble key={i}>
                  <p className="mb-3"><b>8 ideas loaded</b> from 8 people across QA, Dev, DevOps, DBA, PMO and Admin. Next I'll break them down and look for overlap.</p>
                  <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
                    {IDEAS.map((idea, j) => <IdeaMini key={idea.id} idea={idea} delay={j * 70} />)}
                  </div>
                </RabaBubble>
              );
              if (m.kind === "captured") return (
                <RabaBubble key={i}>
                  <p className="mb-2">Captured as a structured idea:</p>
                  <div className="rounded-sub bg-white border border-ink/[.06] p-3.5 space-y-1.5">
                    <div className="flex items-center gap-2"><span className="font-mono text-[10.5px] text-slate2">IDEA-NEW-01</span><Pill tone="orange">Submitted</Pill></div>
                    <div className="font-semibold">{m.title}</div>
                    <div className="text-[12.5px] text-slate2">“{m.raw}”</div>
                    <div className="text-[12px] text-silver">Submitter: {PEOPLE[me].name} · Duplicate check runs in Step 2</div>
                  </div>
                </RabaBubble>
              );
              if (m.kind === "meeting") return (
                <RabaBubble key={i}>
                  <p className="mb-2">From <b>{MEETING.title}</b> I extracted 3 pain points and linked them to existing ideas:</p>
                  <div className="space-y-2">{MEETING.extracted.map((x) => (
                    <div key={x.title} className="flex items-center justify-between gap-3 rounded-sub bg-white border border-ink/[.06] px-3.5 py-2.5">
                      <span className="font-semibold text-[13px]">{x.title}</span><Pill tone={x.tone}>{x.maps}</Pill>
                    </div>))}
                  </div>
                </RabaBubble>
              );
              return <RabaBubble key={i}>{m.text}</RabaBubble>;
            })}
            <div ref={endRef} />
          </div>

          {drag && <div className="absolute inset-3 rounded-[20px] border-2 border-dashed border-tangerine bg-tangerine-tint/80 grid place-items-center text-tangerine font-semibold pointer-events-none">Drop to let RABA 7 read it</div>}

          <form onSubmit={submit} className="p-4 border-t border-ink/[.06] flex items-center gap-2">
            <input ref={fileRef} type="file" className="hidden" onChange={(e) => onFiles(e.target.files)} />
            <button type="button" onClick={() => fileRef.current?.click()} title="Attach a file"
              className="w-11 h-11 shrink-0 rounded-full glass-hi border border-ink/10 text-slate2 hover:text-tangerine hover:border-tangerine transition">＋</button>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe a problem or idea… or drop a file here"
              className="flex-1 h-11 rounded-full glass-hi border border-ink/10 px-5 outline-none focus:shadow-glow transition" />
            <Btn type="submit" className="h-11">Send</Btn>
          </form>
        </Card>

        {/* Meeting */}
        <Card className="p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Meeting capture</Label>
              <div className="font-semibold text-[16px]">RABA 7 in your calls</div>
            </div>
            {["live", "transcribing", "done"].includes(s.meeting) && <Pill tone="red"><span className="w-1.5 h-1.5 rounded-full bg-risk live-dot" />LIVE</Pill>}
          </div>

          {s.meeting === "idle" && (
            <>
              <p className="text-slate2 text-[13px]">RABA 7 joins a Teams or Meet call, listens for pain points, and turns them into structured idea cards.</p>
              <Btn kind="metal" onClick={invite}>Invite RABA 7 to Meeting</Btn>
            </>
          )}

          {s.meeting !== "idle" && (
            <div className="rounded-sub bg-ink text-white p-4 space-y-3 pop">
              <div className="text-[12px] text-white/60">{MEETING.title}</div>
              <div className="grid grid-cols-5 gap-2">
                {MEETING.people.map((id) => (
                  <div key={id} className="flex flex-col items-center gap-1">
                    <Avatar id={id} size={38} /><span className="text-[10px] text-white/70 truncate w-full text-center">{PEOPLE[id].name.split(" ")[0]}</span>
                  </div>
                ))}
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-[38px] h-[38px] rounded-[30%] bg-consensus grid place-items-center text-[10px] font-extrabold ${s.meeting === "joining" ? "opacity-40" : "pill-glow"}`}>R7</div>
                  <span className="text-[10px] text-tangerine-soft">{s.meeting === "joining" ? "Joining…" : "RABA 7"}</span>
                </div>
              </div>
            </div>
          )}

          {s.meeting === "live" && <Btn onClick={simulate}>Simulate Live Teams/Meet Transcript</Btn>}

          {["transcribing", "done", "added"].includes(s.meeting) && (
            <div className="space-y-2.5">
              <Label>Live transcript</Label>
              {MEETING.lines.slice(0, s.meeting === "transcribing" ? s.meetingLines : MEETING.lines.length).map((l, i) => (
                <div key={i} className="flex gap-2 rise">
                  <Avatar id={l.who} size={24} />
                  <div className="text-[12.5px]"><b>{PEOPLE[l.who].name.split(" ")[0]}:</b> <span className="text-slate2">{l.text}</span></div>
                </div>
              ))}
              {s.meeting === "transcribing" && <div className="h-3 w-24 rounded-full shimmer" />}
            </div>
          )}

          {s.meeting === "done" && (
            <div className="space-y-2 pop">
              <Label>Extracted pain points</Label>
              {MEETING.extracted.map((x) => <div key={x.title} className="rounded-sub bg-tangerine-tint px-3 py-2 text-[12.5px] font-semibold">{x.title}</div>)}
              <Btn className="w-full" onClick={addMeetingIdeas}>Add to intake as idea cards</Btn>
            </div>
          )}
          {s.meeting === "added" && <Pill tone="green" className="self-start">✓ Added to intake</Pill>}
        </Card>
      </div>
    </div>
  );
}

// ---------------- Step 2: Breakdown & Fuse ----------------
function Breakdown({ s, set }) {
  const [fusing, setFusing] = useState(false);
  const fuse = () => { setFusing(true); setTimeout(() => { set({ fused: true }); setFusing(false); }, 900); };
  const route = {
    "IDEA-004": <Pill tone="orange">Top 3 · Rank #3</Pill>,
    "IDEA-005": <Pill tone="green">Quick-Win Pod</Pill>,
    "IDEA-006": <Pill tone="slate">Admin & Facilities Fast-Track</Pill>,
    "IDEA-007": <Pill tone="orange">Top 3 · Rank #2</Pill>,
    "IDEA-008": <Pill tone="orange">Rescue Clinic · 34%</Pill>,
  };
  const rows = s.fused ? IDEAS.filter((i) => !DUP_IDS.includes(i.id)) : IDEAS;

  return (
    <div className="rise">
      <StepHead eyebrow="Step 2 · Breakdown & Fuse" title="Every idea, broken down side by side"
        sub="RABA 7 reads each submission for its core problem, mechanism, effort and impact — then spots ideas that are really the same idea." />

      {!s.fused ? (
        <Card className="p-5 mb-5 flex flex-wrap items-center gap-5 border-l-4 !border-l-fusion">
          <div className="w-12 h-12 rounded-sub bg-fusion/10 grid place-items-center text-fusion text-[20px]">⧉</div>
          <div className="flex-1 min-w-[240px]">
            <div className="flex items-center gap-2"><b>Duplicate detected</b><Pill tone="purple">84% semantic overlap</Pill></div>
            <p className="text-slate2 text-[13px] mt-0.5">IDEA-001 (QA), IDEA-002 (Dev) and IDEA-003 (DevOps) all describe staging-environment collisions — booking, visibility and enforcement of the same lock.</p>
          </div>
          <AvatarStack ids={["rohan", "meera", "karthik"]} />
          <Btn kind="metal" onClick={fuse} disabled={fusing}>{fusing ? "Fusing…" : "Fuse Overlapping Ideas"}</Btn>
        </Card>
      ) : (
        <Card className="p-5 mb-5 pop bg-gradient-to-br from-fusion/[.06] to-white">
          <div className="flex flex-wrap items-center gap-5">
            <span className="rounded-full bg-consensus text-white font-extrabold text-[13px] px-3 py-1">#1</span>
            <div className="flex-1 min-w-[240px]">
              <div className="font-mono text-[11px] text-slate2">IDEA-FUSION-01 · fused from IDEA-001 + IDEA-002 + IDEA-003</div>
              <div className="text-[18px] font-semibold">Unified ChatOps & CI/CD Staging Orchestrator</div>
            </div>
            <div className="flex items-center gap-3">
              <AvatarStack ids={["rohan", "meera", "karthik"]} size={34} />
              <div className="text-[12px] leading-tight"><b>Co-authors</b><br /><span className="text-slate2">Rohan · Meera · Karthik</span></div>
            </div>
          </div>
        </Card>
      )}

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] min-w-[960px]">
            <thead>
              <tr className="text-[11px] uppercase tracking-[.04em] text-silver">
                {["Idea & submitter", "Core problem", "Mechanism", "Effort", "Expected impact", s.fused ? "Route" : ""].map((h) => <th key={h} className="px-5 py-3.5 font-semibold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {s.fused && (
                <tr className="bg-fusion/[.05] border-t border-ink/[.06] pop">
                  <td className="px-5 py-4 align-top">
                    <div className="font-mono text-[10.5px] text-fusion">IDEA-FUSION-01</div>
                    <div className="font-semibold mb-2">Unified ChatOps & CI/CD Staging Orchestrator</div>
                    <AvatarStack ids={["rohan", "meera", "karthik"]} size={24} />
                  </td>
                  <td className="px-5 py-4 align-top text-slate2">Shared staging gets overwritten, clashes, and idles expensively.</td>
                  <td className="px-5 py-4 align-top text-slate2">One lock API: QA books in Slack, Dev sees in Teams, CI/CD enforces, idle envs torn down.</td>
                  <td className="px-5 py-4 align-top"><Pill>Medium</Pill></td>
                  <td className="px-5 py-4 align-top text-slate2">−25% staging cost · −5 hrs/wk blocked QA · 0 collisions.</td>
                  <td className="px-5 py-4 align-top"><Pill tone="orange">Top 3 · Rank #1</Pill></td>
                </tr>
              )}
              {rows.map((i) => {
                const dup = !s.fused && DUP_IDS.includes(i.id);
                return (
                  <tr key={i.id} className={`border-t border-ink/[.06] transition-all duration-500 ${dup ? "bg-fusion/[.06]" : ""} ${fusing && dup ? "opacity-30 scale-[.99]" : ""}`}>
                    <td className="px-5 py-4 align-top">
                      <div className="flex items-center gap-2"><span className="font-mono text-[10.5px] text-slate2">{i.id}</span>{dup && <Pill tone="purple">84% overlap</Pill>}</div>
                      <div className="font-semibold mb-2">{i.title}</div>
                      <Person id={i.by} size={24} sub={PEOPLE[i.by].role} />
                    </td>
                    <td className="px-5 py-4 align-top text-slate2">{i.problem}</td>
                    <td className="px-5 py-4 align-top text-slate2">{i.mechanism}</td>
                    <td className="px-5 py-4 align-top"><Pill>{i.effort}</Pill></td>
                    <td className="px-5 py-4 align-top text-slate2">{i.impact}</td>
                    <td className="px-5 py-4 align-top">{s.fused && route[i.id]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ---------------- Step 3: Refine & Score ----------------
function Switch({ on, onChange, label }) {
  return (
    <button onClick={() => onChange(!on)} className="flex items-center gap-3 group">
      <span className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${on ? "bg-metallic" : "bg-ink/15"}`}>
        <span className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${on ? "translate-x-5" : ""}`} />
      </span>
      <span className="font-semibold">{label}</span>
    </button>
  );
}

function Rescue({ s, set }) {
  const [shown, setShown] = useState(s.rescued ? 3 : 0);
  const run = () => {
    RESCUE.questions.forEach((_, i) => setTimeout(() => setShown(i + 1), 650 * (i + 1)));
    setTimeout(() => set({ rescued: true }), 650 * 3 + 300);
  };
  return (
    <Card className="p-6 rise">
      <div className="flex flex-wrap items-center gap-6">
        <Ring value={s.rescued ? RESCUE.to : RESCUE.from} size={110} />
        <div className="flex-1 min-w-[240px]">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-[11px] text-slate2">IDEA-008</span>
            {s.rescued ? <Pill tone="green">Promoted to review queue</Pill> : <Pill tone="orange">Rescue Clinic</Pill>}
          </div>
          <div className="text-[20px] font-semibold tracking-tight">{s.rescued ? RESCUE.newTitle : "“App Idea”"}</div>
          <p className="text-slate2 text-[13px] mt-1">{s.rescued
            ? "Now specific, measurable and owned — confidence jumped from 34% to 86%."
            : "Too vague to rank, but not rejected. RABA 7 asks the submitter three questions instead."}</p>
          <div className="mt-3"><Person id={RESCUE.by} size={30} /></div>
        </div>
        {!s.rescued && <Btn kind="metal" onClick={run} disabled={shown > 0}>{shown > 0 ? "Collecting answers…" : "Simulate Submitter Answers"}</Btn>}
      </div>
      <div className="grid md:grid-cols-3 gap-3 mt-6">
        {RESCUE.questions.map((x, i) => (
          <div key={i} className="rounded-sub glass-hi border border-ink/[.06] p-4">
            <div className="flex gap-2.5">
              <span className="w-6 h-6 shrink-0 rounded-full bg-tangerine text-white grid place-items-center text-[11px] font-bold">{i + 1}</span>
              <span className="font-semibold text-[13px]">{x.q}</span>
            </div>
            {i < shown && <div className="mt-3 flex gap-2 rise"><Avatar id="nikhil" size={22} /><span className="text-[12.5px] text-slate2">{x.a}</span></div>}
          </div>
        ))}
      </div>
    </Card>
  );
}

function Refine({ s, set }) {
  const tabs = [...Object.values(TOP).map((t) => ({ value: t.id, label: `#${t.rank} ${t.title.split(" ").slice(0, 3).join(" ")}…` })), { value: "IDEA-008", label: "Rescue Clinic · IDEA-008" }];
  const [tab, setTab] = useState(s.selected);
  const [runs, setRuns] = useState(200);
  const choose = (v) => { setTab(v); if (TOP[v]) set({ selected: v }); };

  const idea = TOP[tab];
  const improved = idea && !!s.improved[idea.id];
  const base = idea && (s.mode === "manual" ? idea.brains[s.brain].score : idea.confidence);
  const conf = idea && Math.min(99, base + (improved ? idea.boosted - idea.confidence : 0));
  const cost = idea && Math.round(idea.compute.baseCost * (runs / 200) * (improved ? 1.15 : 1));

  return (
    <div className="rise">
      <StepHead eyebrow="Step 3 · Refine & Score" title="Sharpen the idea, then score it"
        sub="Three AI brains score each Top-3 idea. Apply RABA 7's improvisations to strengthen the spec."
        right={
          <div className="flex flex-col items-start sm:items-end gap-2 max-w-full">
            <Segmented value={s.mode} onChange={(v) => set({ mode: v })} options={[{ value: "auto", label: "Automated Smart Router" }, { value: "manual", label: "Manual AI Brain Override" }]} />
            {s.mode === "manual" && (
              <div className="flex gap-1.5 pop">
                {Object.entries(BRAINS).map(([k, b]) => (
                  <button key={k} onClick={() => set({ brain: k })}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition ${s.brain === k ? "bg-white shadow-card" : "text-slate2"}`}
                    style={s.brain === k ? { color: b.color, boxShadow: `0 0 0 1.5px ${b.color}` } : {}}>
                    <span className="w-2 h-2 rounded-full" style={{ background: b.color }} />{b.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        } />

      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-5">
        {tabs.map((t) => (
          <button key={t.value} onClick={() => choose(t.value)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold border transition-all ${tab === t.value ? "bg-white border-transparent shadow-glow text-ink" : "glass-hi border-ink/10 text-slate2 hover:text-ink"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "IDEA-008" ? <Rescue s={s} set={set} /> : (
        <div key={idea.id} className="space-y-5 rise">
          {/* Executive brief */}
          <Card className="p-6 bg-gradient-to-br from-tangerine-tint/90 to-white/80">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="rounded-full bg-consensus text-white font-extrabold text-[12px] px-2.5 py-0.5">#{idea.rank}</span>
              <span className="font-mono text-[11px] text-slate2">{idea.id}</span>
              <AvatarStack ids={idea.authors} size={24} />
              <span className={`ml-auto rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[.04em] transition-all ${improved ? "bg-consensus text-white shadow-btn" : "bg-ink/[.06] text-slate2"}`}>{improved ? "Spec v2 · Hardened" : "Spec v1"}</span>
            </div>
            <h2 className="text-[22px] font-bold tracking-tight mb-4">{idea.title}</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[["What it is", idea.brief.what], ["Why it wins", idea.brief.why], ["Exact KPI impact", idea.brief.kpi]].map(([k, v]) => (
                <div key={k}><Label className="!text-tangerine">{k}</Label><p className="mt-1 font-medium">{v}</p></div>
              ))}
            </div>
          </Card>

          {/* Scores */}
          <div className="grid md:grid-cols-3 gap-5">
            <Card className="p-6 flex items-center gap-5">
              <Ring value={conf} size={104} />
              <div>
                <Label>Confidence score</Label>
                <div className="text-[13px] text-slate2 mt-1">{s.mode === "manual" ? `${BRAINS[s.brain].name} override` : "Weighted by Smart Router"}</div>
                {improved && <Pill tone="orange" className="mt-2">+{idea.boosted - idea.confidence}% from improvisations</Pill>}
              </div>
            </Card>
            <Card className="p-6">
              <Label>3-year future-proof score</Label>
              <div className="flex items-baseline gap-1 mt-2"><span className="text-[40px] font-extrabold tracking-tight leading-none">{idea.futureProof}</span><span className="text-silver font-semibold">/10</span></div>
              <div className="flex gap-1 mt-3">{Array.from({ length: 10 }, (_, i) => <span key={i} className={`h-2 flex-1 rounded-full ${i < idea.futureProof ? "bg-metallic" : "bg-ink/[.07]"}`} />)}</div>
            </Card>
            <Card className="p-6">
              <Label>Required AI agents & compute</Label>
              <div className="font-semibold mt-2">{idea.compute.agents.length} Specialized Agent{idea.compute.agents.length > 1 ? "s" : ""} · Est. <span className="text-tangerine">${cost}/mo</span> LLM runtime</div>
              <div className="flex flex-wrap gap-1.5 mt-2">{idea.compute.agents.map((a) => <Pill key={a} tone="ink">{a}</Pill>)}</div>
              <div className="mt-4 flex items-center gap-3 text-[12px] text-slate2">
                <span className="whitespace-nowrap">{runs} runs/day</span>
                <input type="range" min="50" max="1000" step="50" value={runs} onChange={(e) => setRuns(+e.target.value)} className="flex-1 accent-[#F26522]" />
              </div>
            </Card>
          </div>

          {/* Brains */}
          <div className="grid md:grid-cols-3 gap-5">
            {Object.entries(BRAINS).map(([k, b]) => {
              const active = s.mode === "auto" || s.brain === k;
              return (
                <Card key={k} className={`p-5 border-t-[3px] transition-all duration-300 ${active ? "" : "opacity-40 grayscale"}`} style={{ borderTopColor: b.color }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{ background: b.color }} /><b>{b.name}</b><span className="text-[11px] text-slate2">{b.lens}</span></div>
                    <span className="text-[20px] font-extrabold" style={{ color: b.color }}>{idea.brains[k].score}</span>
                  </div>
                  <p className="text-[13px] text-slate2 mt-2">{idea.brains[k].note}</p>
                </Card>
              );
            })}
          </div>

          {/* Improvisations */}
          <Card className={`p-6 transition-shadow duration-300 ${improved ? "shadow-glow" : ""}`}>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div><Label>Interactive refinements</Label><div className="text-[18px] font-semibold">AI improvisations to the spec</div></div>
              <Switch on={improved} onChange={(v) => set((st) => ({ improved: { ...st.improved, [idea.id]: v } }))} label="Apply AI Improvisations" />
            </div>
            <div className="space-y-2.5">
              {idea.spec.map((x, i) => (
                <div key={i} className="grid md:grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-sub glass-hi border border-ink/[.06] px-4 py-3">
                  <span className={`text-[13px] transition-all ${improved ? "text-silver line-through" : "font-medium"}`}>{x.base}</span>
                  <span className={`text-tangerine transition-opacity ${improved ? "opacity-100" : "opacity-20"}`}>→</span>
                  <span className={`text-[13px] font-semibold transition-all duration-500 ${improved ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}>{x.up}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Login, IntakeHub, Breakdown, Refine, Switch });
