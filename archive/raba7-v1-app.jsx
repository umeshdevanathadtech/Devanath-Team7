// RABA 7 × Agent KAI — interactive concept prototype (React, no build step).
const { useState, useEffect, useRef } = React;
const { TOP3, TRIAGE, RAW_IDEAS, STAGES } = window;

const VIEWS = [
  { key: "desk", label: "Top-3 Desk", hint: "RABA 7 read all 8 ideas, merged duplicates and ranked the best 3." },
  { key: "lab", label: "Multi-Brain Lab", hint: "Three AI brains review the idea from different angles, then suggest upgrades." },
  { key: "vault", label: "Vault & Pod", hint: "Agent KAI finds reusable code and the right people to build it faster." },
  { key: "impact", label: "Impact & Governance", hint: "Move the idea through approval, then track planned vs. real results." },
];

const BRAINS = {
  groq: { name: "Groq", lens: "Memory & Overlap", color: "#059669", icon: "◈" },
  gemini: { name: "Gemini", lens: "Market & Future-Proofing", color: "#2563EB", icon: "✦" },
  claude: { name: "Claude", lens: "Architecture & Improvisations", color: "#D97706", icon: "✺" },
};

// ---------- small helpers ----------
function useCountUp(target, ms = 700) {
  const [val, setVal] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(a + (target - a) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return val;
}

function Ring({ value, size = 64, stroke = 7, color = "url(#ringGrad)", label }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF7A2F" />
            <stop offset="1" stopColor="#F26522" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(17,24,39,.08)" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dashoffset .7s ease" }} />
      </svg>
      <span className="ring-val">{value}{label}</span>
    </div>
  );
}

const Pill = ({ tone = "slate", children, onClick, title }) => (
  <span className={`pill tone-${tone}${onClick ? " clickable" : ""}`} onClick={onClick} title={title}>{children}</span>
);

const ideaTitle = (id) => (RAW_IDEAS.find((i) => i.id === id) || TOP3.find((i) => i.id === id) || {}).title;

// ---------- Top bar ----------
function TopBar({ view, setView, mode, setMode, brain, setBrain }) {
  return (
    <header className="topbar glass">
      <div className="brand">
        <img src="assets/adtech-logo.svg" alt="ADTECH" />
        <span className="raba-pill">RABA 7</span>
        <span className="kai-pill">× Agent KAI</span>
      </div>

      <nav className="segmented" role="tablist">
        {VIEWS.map((v, i) => (
          <button key={v.key} role="tab" aria-selected={view === i}
            className={view === i ? "active" : ""} onClick={() => setView(i)}>
            <span className="num">{i + 1}</span>{v.label}
          </button>
        ))}
      </nav>

      <div className="mode">
        <div className="mode-toggle">
          <button className={mode === "auto" ? "on" : ""} onClick={() => setMode("auto")}>Auto Smart-Router</button>
          <button className={mode === "manual" ? "on" : ""} onClick={() => setMode("manual")}>Manual</button>
        </div>
        {mode === "manual" && (
          <div className="brain-pick">
            {Object.entries(BRAINS).map(([k, b]) => (
              <button key={k} className={brain === k ? "on" : ""} style={{ "--c": b.color }} onClick={() => setBrain(k)}>
                <i />{b.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

// ---------- Screen 1: Top-3 Desk ----------
function Desk({ improved, selectIdea, stages }) {
  const [rescue, setRescue] = useState(null);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setRescue(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div className="view">
      <section className="funnel glass">
        <Step n="8" label="Ideas submitted" />
        <Arrow />
        <Step n="3 → 1" label="Duplicates fused" tone="purple" />
        <Arrow />
        <Step n="3" label="Top winners ranked" tone="orange" />
        <Arrow />
        <Step n="3" label="Smart-triaged" tone="slate" />
      </section>

      <h2 className="section-title">Top 3 winners <small>Click a card to deep-dive</small></h2>
      <div className="top3">
        {TOP3.map((idea) => {
          const conf = improved[idea.id] ? idea.boosted : idea.confidence;
          return (
            <article key={idea.id} className={`idea-card glass rank-${idea.rank}`} onClick={() => selectIdea(idea.id, 1)}>
              <div className="card-head">
                <span className="rank">#{idea.rank}</span>
                <span className="mono">{idea.id}</span>
                <span className="stage-chip">{STAGES[stages[idea.id]]}</span>
              </div>
              <h3>{idea.title}</h3>
              <p className="muted">{idea.summary}</p>

              {idea.fusedFrom && (
                <div className="credits">
                  <span className="credits-label">Fused · co-credit</span>
                  {idea.fusedFrom.map((f) => <Pill key={f.id} tone="purple" title={ideaTitle(f.id)}>{f.dept} · {f.id}</Pill>)}
                </div>
              )}
              {idea.linkedTo && (
                <div className="credits">
                  <span className="credits-label">{idea.dept} · cross-linked</span>
                  <Pill tone="purple" title={ideaTitle(idea.linkedTo)}>🔗 {idea.linkedTo}</Pill>
                  {idea.id === "IDEA-007" && <Pill tone="green">100% Audit Compliance</Pill>}
                </div>
              )}

              <div className="metrics">
                <div className="metric"><Ring value={conf} size={52} stroke={6} label="%" /><span>Confidence</span></div>
                <div className="metric"><b>{idea.futureProof}<small>/10</small></b><span>Future-proof</span></div>
                <div className="metric"><b className={idea.consensus === 3 ? "ok" : "warn"}>{idea.consensus}/3</b><span>Brain consensus</span></div>
                <div className="metric"><b>{idea.vaultMatch}<small>%</small></b><span>Vault code match</span></div>
              </div>
              <div className="card-cta">Open in Multi-Brain Lab →</div>
            </article>
          );
        })}
      </div>

      <h2 className="section-title">Smart triage queue <small>Everything else, routed — nothing ignored</small></h2>
      <div className="triage glass">
        {TRIAGE.map((t) => (
          <div key={t.id} className="triage-row">
            <span className="mono">{t.id}</span>
            <div className="triage-main">
              <strong>{t.title}</strong>
              <span className="muted">{t.note}</span>
            </div>
            <span className="lane">{t.lane}</span>
            <Pill tone={t.tone} onClick={t.questions ? () => setRescue(t) : undefined}>
              {t.badge}{t.questions ? " · view questions" : ""}
            </Pill>
          </div>
        ))}
      </div>

      {rescue && (
        <div className="modal-bg" onClick={() => setRescue(null)}>
          <div className="modal glass" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <span className="raba-pill">RABA 7</span>
              <h3>Rescue Clinic · {rescue.id}</h3>
              <button className="x" onClick={() => setRescue(null)} aria-label="Close">✕</button>
            </div>
            <p className="muted">“{rescue.title}” scored <b className="amber">34% confidence</b> — too vague to rank. Instead of rejecting it, RABA 7 asks the submitter:</p>
            <ol className="questions">
              {rescue.questions.map((q, i) => <li key={i}><span>{i + 1}</span>{q}</li>)}
            </ol>
            <div className="modal-foot">
              <span className="muted">Answers are re-scored automatically.</span>
              <button className="btn primary" onClick={() => setRescue(null)}>Send to submitter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
const Step = ({ n, label, tone = "ink" }) => (
  <div className={`funnel-step tone-${tone}`}><b>{n}</b><span>{label}</span></div>
);
const Arrow = () => <span className="funnel-arrow">→</span>;

// ---------- Idea switcher (used on screens 2–4) ----------
function IdeaTabs({ selected, setSelected, improved }) {
  return (
    <div className="idea-tabs">
      {TOP3.map((i) => (
        <button key={i.id} className={selected === i.id ? "on" : ""} onClick={() => setSelected(i.id)}>
          <span className="rank">#{i.rank}</span>
          <span className="t">{i.title}</span>
          {improved[i.id] && <span className="spark">✦</span>}
        </button>
      ))}
    </div>
  );
}

// ---------- Screen 2: Multi-Brain Lab ----------
function Lab({ idea, improved, setImproved, mode, brain }) {
  const done = !!improved[idea.id];
  const conf = useCountUp(done ? idea.boosted : idea.confidence);
  const isActive = (k) => mode === "auto" || brain === k;

  return (
    <div className="view">
      <section className="lab-hero glass">
        <div className="lab-score">
          <Ring value={conf} size={110} stroke={10} label="%" />
          <span className="muted">Confidence</span>
          <span className={`mvp ${done ? "up" : ""}`}>{done ? "MVP+ · Hardened" : "MVP v1"}</span>
        </div>
        <div className="lab-info">
          <div className="card-head"><span className="mono">{idea.id}</span><span className="muted">{idea.dept}</span></div>
          <h2>{idea.title}</h2>
          <p className="muted">{idea.summary}</p>
          <div className="criteria">
            {idea.criteria.map((c) => (
              <div key={c.name} className="crit">
                <div className="crit-top"><span>{c.name}</span><b>{c.score}/10</b></div>
                <div className="bar"><i style={{ width: `${c.score * 10}%` }} /></div>
                <small className="muted">{c.why}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <h2 className="section-title">The council <small>{mode === "auto" ? "Auto Smart-Router consulted all three brains" : `Manual mode · ${BRAINS[brain].name} selected`}</small></h2>
      <div className="brains">
        {Object.entries(BRAINS).map(([k, b]) => {
          const d = idea.brains[k];
          return (
            <article key={k} className={`brain glass ${isActive(k) ? "" : "dim"}`} style={{ "--c": b.color }}>
              <header>
                <span className="brain-icon">{b.icon}</span>
                <div><strong>{b.name}</strong><small>{b.lens}</small></div>
              </header>
              <h4>{d.headline}</h4>
              <ul>{d.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
              {d.stat && <div className="brain-stat"><span>{d.stat.label}</span><b>{d.stat.value}</b></div>}
              {d.premortem && (
                <div className="premortem">
                  <span className="pm-label">6-month pre-mortem safeguard</span>
                  <p>{d.premortem}</p>
                </div>
              )}
              {!isActive(k) && <div className="dim-note">Not consulted in manual mode</div>}
            </article>
          );
        })}
      </div>

      <section className={`improv glass ${done ? "applied" : ""}`}>
        <div>
          <h3>AI improvisations</h3>
          <ul>
            {idea.improvisations.map((s, i) => (
              <li key={i}><span className="tick">{done ? "✓" : "+"}</span>{s}</li>
            ))}
          </ul>
        </div>
        <button className={`btn apply ${done ? "done" : ""}`} onClick={() => setImproved({ ...improved, [idea.id]: !done })}>
          {done ? `Applied · +${idea.boosted - idea.confidence}% confidence (undo)` : "✦ Apply AI Improvisations"}
        </button>
      </section>
    </div>
  );
}

// ---------- Screen 3: Vault & Pod ----------
function VaultPod({ idea }) {
  const [plan, setPlan] = useState("vault");
  const total = (k) => idea.phases.reduce((s, p) => s + p[k], 0);
  const scratch = total("scratch"), vault = total("vault");
  const max = scratch;

  return (
    <div className="view">
      <div className="split">
        <section className="panel glass">
          <div className="panel-head">
            <span className="kai-badge">Agent KAI</span>
            <h3>AdTech Code & Project Vault</h3>
          </div>
          <p className="muted">Reusable work found for <b>{idea.id}</b>:</p>
          <div className="vault-list">
            {idea.vault.map((v) => (
              <div key={v.name} className="vault-item">
                <div className="vault-top">
                  <div><strong>{v.name}</strong><small className="muted">{v.type}</small></div>
                  <span className="match">{v.match}% match</span>
                </div>
                <div className="stack">{v.stack.map((s) => <Pill key={s}>{s}</Pill>)}</div>
                <div className="saved">⏱ saves ~{v.weeks} weeks</div>
              </div>
            ))}
          </div>
          <div className="vault-total">
            <span>Total time saved</span>
            <b>{scratch - vault} weeks</b>
          </div>
        </section>

        <section className="panel glass">
          <div className="panel-head">
            <span className="kai-badge">Agent KAI</span>
            <h3>Delivery pipeline & pod</h3>
          </div>

          <div className="plan-toggle">
            <button className={plan === "scratch" ? "on" : ""} onClick={() => setPlan("scratch")}>Scratch build · {scratch} wks</button>
            <button className={plan === "vault" ? "on" : ""} onClick={() => setPlan("vault")}>Vault-accelerated · {vault} wks</button>
          </div>
          <div className="timeline">
            {["scratch", "vault"].map((k) => (
              <div key={k} className={`tl-row ${plan === k ? "on" : ""}`}>
                <span className="tl-label">{k === "scratch" ? "Scratch" : "Vault"}</span>
                <div className="tl-track">
                  {idea.phases.map((p, i) => (
                    <div key={p.name} className={`tl-seg s${i}`} style={{ width: `${(p[k] / max) * 100}%` }} title={`${p.name}: ${p[k]} wks`}>
                      <span>{p.name} · {p[k]}w</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <h4 className="sub">Recommended team</h4>
          <div className="team">
            {idea.team.map((m) => (
              <div key={m.role + m.name} className="member">
                <div className="avatar">{m.name.split(" ").map((x) => x[0]).join("")}</div>
                <div className="member-info">
                  <div className="member-top"><strong>{m.name}</strong><span className="role">{m.role}</span></div>
                  <small className="muted">{m.projects.join(" · ")}</small>
                  <div className="member-foot">
                    <span className="dm">{m.match}% domain match</span>
                    <span className={`bw ${m.bandwidth === "Available" ? "free" : "busy"}`}><i />{m.bandwidth}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// ---------- Screen 4: Impact & Governance ----------
function Impact({ idea, stages, setStages, notes, setNotes }) {
  const stage = stages[idea.id];
  const [status, setStatus] = useState(null);
  const [text, setText] = useState("");
  const comments = [...idea.feedback, ...(notes[idea.id] || [])];

  const advance = () => { setStatus(null); setStages({ ...stages, [idea.id]: Math.min(stage + 1, STAGES.length - 1) }); };
  const addNote = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setNotes({ ...notes, [idea.id]: [...(notes[idea.id] || []), { who: "You", verdict: "Comment", text: text.trim() }] });
    setText("");
  };

  return (
    <div className="view">
      <section className="pipeline glass">
        {STAGES.map((s, i) => (
          <React.Fragment key={s}>
            <div className={`pipe-step ${i < stage ? "past" : ""} ${i === stage ? "now" : ""}`}>
              <span className="dot">{i < stage ? "✓" : i + 1}</span>
              <span>{s}</span>
            </div>
            {i < STAGES.length - 1 && <div className={`pipe-line ${i < stage ? "past" : ""}`} />}
          </React.Fragment>
        ))}
        <div className="pipe-actions">
          {status && <Pill tone={status === "Parked" ? "slate" : "amber"}>{status}</Pill>}
          <button className="btn ghost" onClick={() => setStatus("Needs Revision")}>Needs revision</button>
          <button className="btn ghost" onClick={() => setStatus("Parked")}>Park</button>
          <button className="btn primary" disabled={stage === STAGES.length - 1} onClick={advance}>
            {stage === STAGES.length - 1 ? "In execution" : `Move to ${STAGES[stage + 1]} →`}
          </button>
        </div>
      </section>

      <div className="split">
        <section className="panel glass">
          <h3>Committee feedback</h3>
          <div className="comments">
            {comments.map((c, i) => (
              <div key={i} className="comment">
                <div className="comment-top">
                  <strong>{c.who}</strong>
                  <Pill tone={c.verdict === "Approved" ? "green" : c.verdict === "Needs Revision" ? "amber" : "slate"}>{c.verdict}</Pill>
                </div>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <form className="comment-form" onSubmit={addNote}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a review comment…" />
            <button className="btn primary" type="submit">Post</button>
          </form>
        </section>

        <section className="panel glass">
          <h3>Execution tracker</h3>
          <p className="muted">Owner: <b>{idea.owner}</b></p>
          <ul className="milestones">
            {idea.milestones.map((m) => (
              <li key={m.name} className={m.done ? "done" : ""}>
                <span className="check">{m.done ? "✓" : ""}</span>
                <span className="m-name">{m.name}</span>
                <small className="muted">{m.owner}</small>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <h2 className="section-title">Planned vs. realized impact</h2>
      <div className="kpis">
        {idea.kpis.map((k) => (
          <div key={k.name} className="kpi glass">
            <span className="kpi-name">{k.name}</span>
            <div className="kpi-vals">
              <div><small>Planned</small><b>{k.planned}</b></div>
              <div><small>Realized</small><b className={k.pct ? "real" : "muted"}>{k.realized}</b></div>
            </div>
            <div className="bar"><i style={{ width: `${k.pct}%` }} /></div>
            <small className="muted">{k.pct ? `${k.pct}% of target reached` : "Starts once in execution"}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- App ----------
function App() {
  const [view, setView] = useState(0);
  const [mode, setMode] = useState("auto");
  const [brain, setBrain] = useState("claude");
  const [selected, setSelected] = useState(TOP3[0].id);
  const [improved, setImproved] = useState({});
  const [stages, setStages] = useState(Object.fromEntries(TOP3.map((i) => [i.id, i.stage])));
  const [notes, setNotes] = useState({});

  const idea = TOP3.find((i) => i.id === selected);
  const selectIdea = (id, v) => { setSelected(id); setView(v); };
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [view]);

  return (
    <>
      <TopBar view={view} setView={setView} mode={mode} setMode={setMode} brain={brain} setBrain={setBrain} />

      <div className="intro">
        <span className="step-badge">Step {view + 1} of 4</span>
        <p>{VIEWS[view].hint}</p>
        {view > 0 && <IdeaTabs selected={selected} setSelected={setSelected} improved={improved} />}
      </div>

      <main key={view} className="stage-anim">
        {view === 0 && <Desk improved={improved} selectIdea={selectIdea} stages={stages} />}
        {view === 1 && <Lab idea={idea} improved={improved} setImproved={setImproved} mode={mode} brain={brain} />}
        {view === 2 && <VaultPod key={idea.id} idea={idea} />}
        {view === 3 && <Impact key={idea.id} idea={idea} stages={stages} setStages={setStages} notes={notes} setNotes={setNotes} />}
      </main>

      <footer className="next">
        {view > 0 && <button className="btn ghost" onClick={() => setView(view - 1)}>← {VIEWS[view - 1].label}</button>}
        <span />
        {view < 3 && <button className="btn primary" onClick={() => setView(view + 1)}>Next: {VIEWS[view + 1].label} →</button>}
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
