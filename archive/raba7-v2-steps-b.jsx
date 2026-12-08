// Steps 4–6: Risk & Vault, Pipeline & Pod, Sample Prototype.

function IdeaPicker({ s, set }) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar mb-5">
      {Object.values(TOP).map((t) => (
        <button key={t.id} onClick={() => set({ selected: t.id })}
          className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold border transition-all ${s.selected === t.id ? "bg-white border-transparent shadow-glow text-ink" : "glass-hi border-ink/10 text-slate2 hover:text-ink"}`}>
          <span className="text-tangerine font-extrabold">#{t.rank}</span>{t.title}
        </button>
      ))}
    </div>
  );
}

const STATUS_TONE = { Submitted: "slate", "Under Review": "blue", Approved: "green", "Needs Revision": "orange", Parked: "slate" };

// ---------------- Step 4: Risk & Vault ----------------
function Committee({ s, set, idea, me, isAdmin }) {
  const [text, setText] = useState("");
  const status = s.status[idea.id];
  const comments = s.comments[idea.id] || [];
  const post = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    set((st) => ({ comments: { ...st.comments, [idea.id]: [...(st.comments[idea.id] || []), { who: me, text: text.trim(), tag: isAdmin ? "Committee" : "Submitter note" }] } }));
    setText("");
  };
  const decide = (v) => set((st) => ({
    status: { ...st.status, [idea.id]: v },
    comments: { ...st.comments, [idea.id]: [...(st.comments[idea.id] || []), { who: me, text: `Status changed to ${v}.`, tag: "Decision" }] },
  }));
  const flow = ["Submitted", "Under Review", "Approved"];
  const idx = status === "Approved" ? flow.length : flow.indexOf(status);

  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div><Label>Permissioned committee</Label><div className="text-[18px] font-semibold">Review & decision</div></div>
        <Pill tone={STATUS_TONE[status]} className="!text-[12px] !px-3 !py-1">{status}</Pill>
      </div>

      <div className="flex items-center gap-2 mb-5">
        {flow.map((f, i) => (
          <React.Fragment key={f}>
            <div className={`flex items-center gap-2 text-[12.5px] font-semibold ${idx >= i ? "text-ink" : "text-silver"}`}>
              <span className={`w-6 h-6 rounded-full grid place-items-center text-[11px] ${idx > i ? "bg-ok text-white" : idx === i ? "bg-tangerine text-white shadow-glow" : "bg-ink/[.06]"}`}>{idx > i ? "✓" : i + 1}</span>{f}
            </div>
            {i < flow.length - 1 && <div className={`flex-1 h-[3px] rounded-full ${idx > i ? "bg-ok" : "bg-ink/[.07]"}`} />}
          </React.Fragment>
        ))}
        {(status === "Needs Revision" || status === "Parked") && <Pill tone={STATUS_TONE[status]}>{status}</Pill>}
      </div>

      {isAdmin ? (
        <div className="flex flex-wrap gap-2 mb-5">
          {["Under Review", "Approved", "Needs Revision", "Parked"].map((v) => (
            <Btn key={v} kind={v === "Approved" ? "primary" : "ghost"} className="!py-2" disabled={status === v} onClick={() => decide(v)}>{v}</Btn>
          ))}
        </div>
      ) : (
        <p className="text-[12.5px] text-slate2 mb-5">🔒 Status changes are reserved for the committee. You can add notes for reviewers.</p>
      )}

      <div className="space-y-2.5 mb-4 max-h-64 overflow-y-auto no-scrollbar">
        {comments.map((c, i) => (
          <div key={i} className="flex gap-3 rounded-sub glass-hi border border-ink/[.06] p-3 rise">
            <Avatar id={c.who} size={32} />
            <div className="min-w-0">
              <div className="flex items-center gap-2"><b className="text-[13px]">{PEOPLE[c.who].name}</b><Pill tone={c.tag === "Decision" ? "orange" : c.tag === "Committee" ? "ink" : "slate"}>{c.tag}</Pill></div>
              <p className="text-[13px] text-slate2 mt-0.5">{c.text}</p>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={post} className="flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={isAdmin ? "Add committee feedback…" : "Add a note for reviewers…"}
          className="flex-1 h-11 rounded-full glass-hi border border-ink/10 px-5 outline-none focus:shadow-glow transition" />
        <Btn type="submit" className="h-11">Post</Btn>
      </form>
    </Card>
  );
}

function VaultContent({ idea }) {
  const key = { "IDEA-FUSION-01": "OPS-884", "IDEA-007": "SEC-AUDIT-109", "IDEA-004": "JIRA-DB-412" };
  const all = Object.values(TOP).flatMap((t) => t.vault.tickets.filter((x) => Object.values(key).includes(x.id)).map((x) => ({ ...x, idea: t.id })));
  const extra = idea.vault.tickets.filter((x) => !Object.values(key).includes(x.id));
  const tickets = [...all.sort((a, b) => (a.idea === idea.id ? -1 : b.idea === idea.id ? 1 : 0)), ...extra.map((x) => ({ ...x, idea: idea.id }))];
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <div className="space-y-2.5">
        <Label>Matching ADTECH tickets</Label>
        {tickets.map((t) => (
          <div key={t.id} className={`rounded-sub glass-hi border p-3.5 ${t.idea === idea.id ? "border-tangerine/40" : "border-ink/[.06]"}`}>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-[11.5px] font-medium">{t.id}</span>
              <Pill tone={t.tag === "Incident" || t.tag === "Audit" ? "red" : "slate"}>{t.tag}</Pill>
              {t.idea === idea.id && key[idea.id] === t.id && <Pill tone="orange">Best match</Pill>}
              <span className="ml-auto text-[11px] text-silver">{t.status}</span>
            </div>
            <div className="text-[13px] mt-1">{t.title}</div>
          </div>
        ))}
      </div>
      <div className="space-y-2.5">
        <Label>Reusable internal code</Label>
        {idea.vault.code.map((c) => (
          <div key={c.path} className="rounded-sub overflow-hidden border border-ink/[.06] bg-white">
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
              <div className="min-w-0"><div className="font-mono text-[11.5px] truncate"><span className="text-slate2">{c.repo}/</span>{c.path}</div></div>
              <div className="flex gap-1.5"><Pill>{c.lang}</Pill><Pill tone="green">saves {c.weeks} wk{c.weeks > 1 ? "s" : ""}</Pill></div>
            </div>
            <pre className="bg-ink text-[#F9FAFB] font-mono text-[11.5px] leading-relaxed px-4 py-3 overflow-x-auto">{c.snippet}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}

function RiskVault({ s, set, me, isAdmin }) {
  const idea = TOP[s.selected];
  const unlocked = isAdmin || s.vaultApproved;
  return (
    <div className="rise">
      <StepHead eyebrow="Step 4 · Risk & Vault · Agent KAI" title="What could go wrong — and what we already have"
        sub="A six-month pre-mortem, then Agent KAI searches ADTECH's tickets and code. Vault access is permission-gated." />
      <IdeaPicker s={s} set={set} />

      <Card className="p-6 mb-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-sub bg-risk/10 text-risk grid place-items-center font-bold">!</div>
          <div><Label>6-month pre-mortem</Label><div className="text-[18px] font-semibold">Risks & mitigations</div></div>
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          {idea.risks.map((r, i) => (
            <div key={i} className="rounded-sub glass-hi border border-ink/[.06] p-4">
              <div className="text-[13px] font-semibold text-red-600">If: {r.risk}</div>
              <div className="h-px bg-ink/[.06] my-3" />
              <div className="text-[13px]"><span className="text-ok font-semibold">Safeguard: </span>{r.fix}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 mb-5 relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-ink text-white text-[10px] font-bold uppercase tracking-[.05em] px-2.5 py-1">Agent KAI</span>
            <div className="text-[18px] font-semibold">ADTECH Vault search</div>
          </div>
          {unlocked ? <Pill tone="green">🔓 {isAdmin ? "Admin access" : "Access granted by Vikramaditya Nair"}</Pill> : <Pill tone="slate">🔒 Restricted</Pill>}
        </div>

        <div className={`transition-all duration-500 ${unlocked ? "" : "blur-md select-none pointer-events-none opacity-70"}`} aria-hidden={!unlocked}>
          <VaultContent idea={idea} />
        </div>

        {!unlocked && (
          <div className="absolute inset-0 top-20 grid place-items-center p-6">
            <div className="glass rounded-squircle shadow-card p-7 max-w-md text-center pop">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-ink text-white grid place-items-center text-[22px] mb-3">🔒</div>
              <div className="text-[18px] font-semibold">Internal tickets & code are protected</div>
              <p className="text-slate2 text-[13px] mt-1">Agent KAI found matches, but General Users need committee approval to view internal tickets and source code.</p>
              {!s.vaultRequested ? (
                <Btn className="mt-5" onClick={() => set({ vaultRequested: true })}>Request Vault Access from Admin</Btn>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-center gap-2 text-[13px]"><Avatar id="vikram" size={26} /><span>Request sent to <b>Vikramaditya Nair</b></span></div>
                  <div className="flex justify-center"><Switch on={false} onChange={() => set({ vaultApproved: true })} label="Simulate Admin Approval" /></div>
                </div>
              )}
            </div>
          </div>
        )}
      </Card>

      {unlocked && <Committee s={s} set={set} idea={idea} me={me} isAdmin={isAdmin} />}
    </div>
  );
}

// ---------------- Step 5: Pipeline & Pod ----------------
function PipelinePod({ s, set, isAdmin }) {
  const idea = TOP[s.selected];
  const [view, setView] = useState("vault");
  const scratch = idea.phases.reduce((a, p) => a + p.scratch, 0);
  const vault = idea.phases.reduce((a, p) => a + p.vault, 0);
  const colors = ["bg-slate2", "bg-tangerine", "bg-tangerine-soft", "bg-silver"];

  return (
    <div className="rise">
      <StepHead eyebrow="Step 5 · Pipeline & Pod · Agent KAI" title="Plan the build and staff it"
        sub="Agent KAI compares a from-scratch plan with one that reuses ADTECH code, then assembles a domain-matched pod." />
      <IdeaPicker s={s} set={set} />

      <Card className="p-6 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div><Label>4-phase delivery roadmap</Label><div className="text-[18px] font-semibold">From scratch vs. vault-accelerated</div></div>
          <Segmented value={view} onChange={setView} options={[{ value: "scratch", label: `From scratch · ${scratch} wks` }, { value: "vault", label: `Vault-accelerated · ${vault} wks` }]} />
        </div>
        <div className="grid md:grid-cols-[1fr_200px] gap-6 items-center">
          <div className="space-y-4">
            {[["scratch", "From scratch"], ["vault", "Vault-accelerated"]].map(([k, label]) => (
              <div key={k} className={`transition-opacity duration-300 ${view === k ? "opacity-100" : "opacity-40"}`}>
                <div className="flex justify-between text-[12px] font-semibold mb-1.5"><span>{label}</span><span>{k === "scratch" ? scratch : vault} weeks</span></div>
                <div className="flex gap-1 h-10">
                  {idea.phases.map((p, i) => (
                    <div key={p.name} className={`${colors[i]} rounded-xl text-white text-[11px] font-semibold flex items-center px-2.5 overflow-hidden whitespace-nowrap transition-all duration-700`}
                      style={{ width: `${(p[k] / scratch) * 100}%` }} title={`${p.name}: ${p[k]} weeks`}>
                      {p.name} · {p[k]}w
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-squircle bg-consensus text-white p-5 text-center shadow-btn">
            <div className="text-[44px] font-extrabold leading-none tracking-tight">{scratch - vault}</div>
            <div className="font-semibold mt-1">weeks saved</div>
            <div className="text-[12px] text-white/80 mt-1">by reusing ADTECH code</div>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div><Label>Auto-assembled</Label><div className="text-[18px] font-semibold">Domain-matched pod</div></div>
          {s.podConfirmed ? <Pill tone="green" className="!text-[12px] !px-3 !py-1">✓ Pod confirmed · invites sent</Pill>
            : isAdmin ? <Btn onClick={() => set({ podConfirmed: true })}>Confirm pod & notify</Btn>
            : <Pill tone="slate">Awaiting admin confirmation</Pill>}
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {POD.map((m, i) => (
            <div key={m.who} className="rounded-squircle glass-hi border border-ink/[.06] p-5 flex flex-col gap-3 rise" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="flex items-center gap-3">
                <Avatar id={m.who} size={52} />
                <div className="min-w-0"><div className="font-semibold truncate">{PEOPLE[m.who].name}</div><div className="text-[12px] text-tangerine font-semibold">{m.role}</div><div className="text-[11.5px] text-silver">{PEOPLE[m.who].city}</div></div>
              </div>
              <div>
                <div className="flex justify-between text-[12px] mb-1"><span className="text-slate2">Domain match</span><b>{m.match}%</b></div>
                <Bar pct={m.match} />
              </div>
              <div className="flex flex-wrap gap-1.5">{m.tags.map((t) => <Pill key={t}>{t}</Pill>)}</div>
              <div className={`flex items-center gap-2 text-[12px] font-semibold ${m.bandwidth === "Available" ? "text-emerald-700" : "text-tangerine-hover"}`}>
                <span className={`w-2 h-2 rounded-full ${m.bandwidth === "Available" ? "bg-ok shadow-[0_0_0_3px_rgba(16,185,129,.18)]" : "bg-tangerine"}`} />{m.bandwidth}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ---------------- Step 6: Sample prototypes ----------------
const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

function StagingSim({ me, isAdmin }) {
  const init = [
    { name: "Staging-01", lock: null, tests: false, asleep: false },
    { name: "Staging-02", lock: null, tests: false, asleep: false },
    { name: "Staging-03", lock: "meera", tests: false, asleep: false },
  ];
  const [envs, setEnvs] = useState(init);
  const [feed, setFeed] = useState([{ bot: true, text: "LockBot is online. Staging-03 is booked by Meera Krishnan until 18:00.", t: now() }]);
  const [deploy, setDeploy] = useState(null); // null | blocked | ok | overridden
  const [progress, setProgress] = useState(0);
  const s2 = envs[1];
  const log = (text, bot = true, who) => setFeed((f) => [...f, { bot, text, who, t: now() }]);
  const upd = (name, patch) => setEnvs((e) => e.map((x) => (x.name === name ? { ...x, ...patch } : x)));

  useEffect(() => {
    if (!s2.tests) return;
    const iv = setInterval(() => setProgress((p) => (p >= 92 ? 92 : p + 4)), 400);
    return () => clearInterval(iv);
  }, [s2.tests]);

  const lock = () => { upd("Staging-02", { lock: me, asleep: false }); log("/book staging-02 2h", false, me); log(`🔒 Staging-02 locked by ${PEOPLE[me].name} for 2 hours (lease renews while tests run).`); };
  const startTests = () => { upd("Staging-02", { tests: true }); setProgress(8); log("▶ Regression suite started on Staging-02 — 412 tests."); };
  const tryDeploy = () => {
    log("git push → CI pipeline: deploy feature/billing-v2 to Staging-02", false, "karthik");
    if (s2.tests) { setDeploy("blocked"); log("⛔ Deploy BLOCKED: active tests on Staging-02 (owner: " + PEOPLE[me].name + "). Queued until the run finishes."); }
    else { setDeploy("ok"); log("✅ Deploy to Staging-02 succeeded — no active tests."); }
  };
  const breakGlass = () => {
    if (!isAdmin) { log("🛡 Break-Glass requested by " + PEOPLE[me].name + " — waiting for an on-call lead (Admin).", false, me); setDeploy("requested"); return; }
    upd("Staging-02", { tests: false }); setProgress(0); setDeploy("overridden");
    log("🛡 BREAK-GLASS by Vikramaditya Nair: tests paused, hotfix deployed. Audit entry AUD-2291 created; QA lead notified.");
  };
  const release = () => { setEnvs(init); setDeploy(null); setProgress(0); log("🔓 All demo locks released."); };
  const teardown = () => {
    setEnvs((e) => e.map((x) => (x.lock ? x : { ...x, asleep: true })));
    const n = envs.filter((x) => !x.lock).length;
    log(`🌙 Nightly teardown: ${n} idle environment${n !== 1 ? "s" : ""} put to sleep — est. ₹${(n * 1150).toLocaleString("en-IN")} saved tonight.`);
  };

  return (
    <div className="grid lg:grid-cols-[1fr_380px] gap-5">
      <div className="space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">
          {envs.map((e) => (
            <div key={e.name} className={`rounded-sub border p-4 transition-all ${e.tests ? "border-tangerine/50 bg-tangerine-tint" : e.asleep ? "bg-ink/[.03] border-ink/[.06]" : "bg-white border-ink/[.06]"}`}>
              <div className="flex items-center justify-between"><b>{e.name}</b>
                <span className={`text-[11px] font-semibold ${e.asleep ? "text-silver" : e.lock ? "text-tangerine-hover" : "text-emerald-700"}`}>{e.asleep ? "🌙 Asleep" : e.lock ? "🔒 Locked" : "● Free"}</span>
              </div>
              <div className="mt-3 h-8">{e.lock ? <Person id={e.lock} size={26} sub={e.tests ? "Tests running" : "Booked · 2h lease"} /> : <span className="text-[12px] text-silver">{e.asleep ? "Wakes on next booking" : "Available to book"}</span>}</div>
              {e.tests && <div className="mt-3"><Bar pct={progress} /><div className="text-[11px] text-slate2 mt-1">{Math.round(progress * 4.12)} / 412 tests</div></div>}
            </div>
          ))}
        </div>

        <div className={`rounded-sub p-4 border transition-all ${deploy === "blocked" ? "bg-risk/[.06] border-risk/30" : deploy === "overridden" ? "bg-fusion/[.06] border-fusion/30" : deploy === "ok" ? "bg-ok/[.06] border-ok/30" : "bg-white border-ink/[.06]"}`}>
          <div className="flex items-center gap-3 flex-wrap">
            <Label>CI/CD guard</Label>
            <span className="font-mono text-[12px]">feature/billing-v2 → Staging-02</span>
            <span className="ml-auto text-[12px] font-semibold">
              {deploy === "blocked" && <span className="text-red-600">⛔ Blocked — active tests</span>}
              {deploy === "ok" && <span className="text-emerald-700">✅ Deployed</span>}
              {deploy === "overridden" && <span className="text-fusion">🛡 Deployed via Break-Glass (audited)</span>}
              {deploy === "requested" && <span className="text-tangerine-hover">🛡 Override requested — needs Admin</span>}
              {!deploy && <span className="text-silver">Waiting for a deploy</span>}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Btn onClick={lock} disabled={!!s2.lock}>1 · Lock Staging-02</Btn>
          <Btn kind="ghost" onClick={startTests} disabled={s2.lock !== me || s2.tests}>2 · Start regression tests</Btn>
          <Btn kind="ghost" onClick={tryDeploy}>3 · Karthik deploys a branch</Btn>
          <Btn kind="dark" onClick={breakGlass} disabled={deploy !== "blocked"}>🛡 Break-Glass Override</Btn>
          <Btn kind="ghost" onClick={teardown}>🌙 Nightly teardown</Btn>
          <Btn kind="ghost" onClick={release}>Reset</Btn>
        </div>
        {!isAdmin && <p className="text-[12px] text-slate2">Tip: switch to <b>Vikramaditya Nair (Admin)</b> in the header to perform the Break-Glass Override yourself.</p>}
      </div>

      <div className="rounded-sub bg-ink text-white p-4 flex flex-col h-[420px]">
        <div className="flex items-center gap-2 pb-3 border-b border-white/10"><span className="w-2 h-2 rounded-full bg-ok" /><b className="text-[13px]">#staging-ops</b><span className="text-[11px] text-white/50 ml-auto">Slack · Teams</span></div>
        <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 pt-3 flex flex-col-reverse">
          <div className="space-y-3">
            {feed.map((m, i) => (
              <div key={i} className="flex gap-2.5 rise">
                {m.bot ? <div className="w-7 h-7 shrink-0 rounded-lg bg-consensus grid place-items-center text-[9px] font-extrabold">BOT</div> : <Avatar id={m.who} size={28} />}
                <div className="min-w-0"><div className="text-[11px] text-white/50">{m.bot ? "LockBot" : PEOPLE[m.who].name} · {m.t}</div><div className="text-[12.5px] leading-snug">{m.text}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MaskingSim() {
  const rows = [
    { name: "Aarav Malhotra", email: "aarav.m@example.in", phone: "98450 12345", pan: "ABCPM1234K", aadhaar: "4521 8890 1234" },
    { name: "Ishita Bose", email: "ishita.bose@example.in", phone: "90040 55621", pan: "BXZPB7781Q", aadhaar: "7712 3345 9081" },
    { name: "Farhan Qureshi", email: "farhan.q@example.in", phone: "88970 33410", pan: "CQRPQ4410L", aadhaar: "6634 1209 5567" },
  ];
  const [masked, setMasked] = useState(false);
  const [newCol, setNewCol] = useState(false);
  const [classified, setClassified] = useState(false);
  const blocked = newCol && !classified;
  const m = {
    email: (v) => v.replace(/^(.).*(@.*)$/, "$1••••$2"),
    phone: (v) => "••••• ••" + v.slice(-3),
    pan: (v) => "•••••••••" + v.slice(-1),
    aadhaar: (v) => "•••• •••• " + v.slice(-4),
  };
  const show = (k, v) => (masked && !blocked ? m[k](v) : v);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => setMasked(true)} disabled={masked && !blocked}>Clone prod snapshot → QA</Btn>
        <Btn kind="ghost" onClick={() => { setNewCol(true); setClassified(false); }} disabled={newCol}>Developer adds column “alt_phone”</Btn>
        {blocked && <Btn kind="dark" onClick={() => setClassified(true)}>Classify “alt_phone” as PII</Btn>}
        <Btn kind="ghost" onClick={() => { setMasked(false); setNewCol(false); setClassified(false); }}>Reset</Btn>
      </div>
      <div className={`rounded-sub p-3.5 text-[13px] font-semibold border ${blocked ? "bg-risk/[.06] border-risk/30 text-red-600" : masked ? "bg-ok/[.06] border-ok/30 text-emerald-700" : "bg-white border-ink/[.06] text-slate2"}`}>
        {blocked ? "⛔ Clone blocked: unclassified column orders.alt_phone. DBA alerted in #dba." : masked ? "✅ QA-3 refreshed — 5 PII fields masked per row, format preserved. Audit log updated." : "Production data shown below (fictional). Clone it to see masking."}
      </div>
      <div className="overflow-x-auto rounded-sub border border-ink/[.06] bg-white">
        <table className="w-full text-[12.5px] min-w-[640px]">
          <thead><tr className="text-left text-[11px] uppercase tracking-[.04em] text-silver">{["Customer", "Email", "Phone", "PAN", "Aadhaar", ...(newCol ? ["alt_phone"] : [])].map((h) => <th key={h} className="px-4 py-2.5">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.pan} className="border-t border-ink/[.06] font-mono">
              <td className="px-4 py-2.5 font-sans">{masked && !blocked ? "Customer " + r.pan.slice(-2) : r.name}</td>
              <td className="px-4 py-2.5">{show("email", r.email)}</td><td className="px-4 py-2.5">{show("phone", r.phone)}</td>
              <td className="px-4 py-2.5">{show("pan", r.pan)}</td><td className="px-4 py-2.5">{show("aadhaar", r.aadhaar)}</td>
              {newCol && <td className={`px-4 py-2.5 ${blocked ? "text-red-600" : ""}`}>{masked && classified ? m.phone(r.phone) : r.phone}</td>}
            </tr>))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MigrationSim() {
  const samples = {
    risky: { label: "V412__add_status_to_orders.sql", sql: "ALTER TABLE orders\n  ADD COLUMN fulfilment_status VARCHAR(20) NOT NULL DEFAULT 'pending';\n\nSELECT * FROM campaign_events WHERE advertiser_id = ?;",
      flags: [
        { sev: "Blocker", text: "ALTER on orders (42M rows) takes a table lock — checkout would freeze.", fix: "Use an online migration (add nullable column, backfill in batches, then add default)." },
        { sev: "Warning", text: "campaign_events has no index on advertiser_id.", fix: "CREATE INDEX CONCURRENTLY idx_ce_advertiser ON campaign_events(advertiser_id);" },
        { sev: "Warning", text: "No rollback block found.", fix: "ALTER TABLE orders DROP COLUMN fulfilment_status;" },
      ] },
    safe: { label: "V413__add_index_campaigns.sql", sql: "CREATE INDEX CONCURRENTLY idx_campaigns_start\n  ON campaigns(start_date);\n\n-- rollback\nDROP INDEX CONCURRENTLY idx_campaigns_start;", flags: [] },
  };
  const [pick, setPick] = useState("risky");
  const [state, setState] = useState("idle");
  const run = () => { setState("running"); setTimeout(() => setState("done"), 900); };
  const sm = samples[pick];
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <div className="space-y-3">
        <Segmented size="sm" value={pick} onChange={(v) => { setPick(v); setState("idle"); }} options={[{ value: "risky", label: "Risky migration" }, { value: "safe", label: "Safe migration" }]} />
        <div className="rounded-sub overflow-hidden border border-ink/[.06]">
          <div className="bg-white px-4 py-2 font-mono text-[11.5px] text-slate2">{sm.label}</div>
          <pre className="bg-ink text-[#F9FAFB] font-mono text-[12px] px-4 py-3 overflow-x-auto">{sm.sql}</pre>
        </div>
        <Btn onClick={run} disabled={state === "running"}>{state === "running" ? "Reviewing…" : "Run PR review"}</Btn>
      </div>
      <div className="space-y-2.5">
        <Label>Reviewer output</Label>
        {state === "idle" && <div className="rounded-sub border border-dashed border-ink/15 p-6 text-center text-slate2 text-[13px]">Run the review to see flagged risks.</div>}
        {state === "running" && [0, 1, 2].map((i) => <div key={i} className="h-16 rounded-sub shimmer" />)}
        {state === "done" && (sm.flags.length ? sm.flags.map((f, i) => (
          <div key={i} className="rounded-sub glass-hi border border-ink/[.06] p-3.5 rise" style={{ animationDelay: `${i * 90}ms` }}>
            <Pill tone={f.sev === "Blocker" ? "red" : "orange"}>{f.sev}</Pill>
            <div className="text-[13px] font-semibold mt-1.5">{f.text}</div>
            <div className="font-mono text-[11.5px] text-slate2 mt-1">{f.fix}</div>
          </div>
        )) : <div className="rounded-sub bg-ok/[.08] border border-ok/30 p-4 text-emerald-700 font-semibold rise">✅ No blocking risks. Concurrent index + rollback present — ready for DBA approval.</div>)}
        {state === "done" && sm.flags.length > 0 && <div className="text-[12px] text-red-600 font-semibold">PR check failed · 1 blocker must be fixed before DBA review.</div>}
      </div>
    </div>
  );
}

function SamplePrototype({ s, set, me, isAdmin }) {
  const idea = TOP[s.selected];
  const built = s.built[idea.id];
  const [phase, setPhase] = useState(-1);
  const steps = ["Reading refined spec", "Generating screens", "Wiring sample data", "Prototype ready"];
  useEffect(() => setPhase(-1), [idea.id]);
  const build = () => {
    steps.forEach((_, i) => setTimeout(() => setPhase(i), 450 * i));
    setTimeout(() => set((st) => ({ built: { ...st.built, [idea.id]: true } })), 450 * steps.length + 150);
  };
  const sim = { "IDEA-FUSION-01": ["ChatOps Staging Lock & CI/CD Guard Simulator", <StagingSim me={me} isAdmin={isAdmin} />],
    "IDEA-007": ["PII Masking Clone Simulator", <MaskingSim />],
    "IDEA-004": ["SQL Migration PR Reviewer", <MigrationSim />] }[idea.id];

  return (
    <div className="rise">
      <StepHead eyebrow="Step 6 · Sample Prototype" title="See the idea working, in one click"
        sub="RABA 7 generates a clickable mini-prototype of the derived product, so the committee can try it before funding it." />
      <IdeaPicker s={s} set={set} />

      {!built ? (
        <Card className="p-10 text-center">
          <div className="font-mono text-[11px] text-slate2">{idea.id}</div>
          <div className="text-[22px] font-bold tracking-tight mt-1">{idea.title}</div>
          <p className="text-slate2 mt-1">{sim[0]}</p>
          {phase < 0 ? (
            <Btn className="mt-7 !px-8 !py-4 !text-[15px]" onClick={build}>✦ Build Sample Prototype</Btn>
          ) : (
            <div className="max-w-sm mx-auto mt-7 space-y-2.5 text-left">
              {steps.map((x, i) => (
                <div key={x} className={`flex items-center gap-3 transition-opacity duration-300 ${i <= phase ? "opacity-100" : "opacity-30"}`}>
                  <span className={`w-6 h-6 rounded-full grid place-items-center text-[11px] font-bold ${i < phase || (i === phase && i === steps.length - 1) ? "bg-ok text-white" : i === phase ? "bg-tangerine text-white" : "bg-ink/[.06]"}`}>{i < phase || i === steps.length - 1 && i === phase ? "✓" : i + 1}</span>
                  <span className="font-semibold">{x}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      ) : (
        <Card className="p-6 pop">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full bg-risk/70" /><span className="w-3 h-3 rounded-full bg-claude/70" /><span className="w-3 h-3 rounded-full bg-ok/70" /></div>
              <div><Label>Generated prototype · {idea.id}</Label><div className="text-[18px] font-semibold">{sim[0]}</div></div>
            </div>
            <Btn kind="ghost" className="!py-2" onClick={() => set((st) => ({ built: { ...st.built, [idea.id]: false } }))}>Rebuild</Btn>
          </div>
          {sim[1]}
        </Card>
      )}
    </div>
  );
}

Object.assign(window, { RiskVault, PipelinePod, SamplePrototype });
