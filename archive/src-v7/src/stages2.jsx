/* ---------- 6 · Prototype + simulators ---------- */
function StagingSim({ me, isAdmin, set }) {
  const init = [{ name: "Staging-01", lock: null, tests: false, asleep: false }, { name: "Staging-02", lock: null, tests: false, asleep: false }, { name: "Staging-03", lock: "meera", tests: false, asleep: false }];
  const [envs, setEnvs] = useState(init);
  const [feed, setFeed] = useState([{ bot: true, text: "LockBot is online. Staging-03 is booked by Meera Krishnan until 18:00.", t: nowT() }]);
  const [deploy, setDeploy] = useState(null); const [progress, setProgress] = useState(0); const s2 = envs[1];
  const log = (text, bot = true, who) => setFeed((f) => [...f, { bot, text, who, t: nowT() }]);
  const upd = (name, p) => setEnvs((e) => e.map((x) => (x.name === name ? { ...x, ...p } : x)));
  useEffect(() => { if (!s2.tests) return; const iv = setInterval(() => setProgress((p) => (p >= 92 ? 92 : p + 4)), 400); return () => clearInterval(iv); }, [s2.tests]);
  const feedEnd = useRef(null); useEffect(() => { feedEnd.current && feedEnd.current.scrollIntoView({ block: "nearest" }); }, [feed.length]);
  const lock = () => { upd("Staging-02", { lock: me, asleep: false }); log("/book staging-02 2h", false, me); log(`🔒 Staging-02 locked by ${PEOPLE[me].name} for 2 hours (lease renews every 10 min).`); };
  const startTests = () => { upd("Staging-02", { tests: true }); setProgress(8); log("▶ Test run started on Staging-02 — 412 tests."); };
  const tryDeploy = () => { log("git push → CI: deploy feature/billing-v2 to Staging-02", false, "karthik"); if (s2.tests) { setDeploy("blocked"); log(`⛔ Deploy BLOCKED: active tests on Staging-02 (owner: ${PEOPLE[me].name}). Queued until the run finishes.`); } else { setDeploy("ok"); log("✅ Deploy to Staging-02 succeeded — no active tests."); } };
  const breakGlass = () => { if (!isAdmin) { log("🛡 Emergency override requested by " + PEOPLE[me].name + " — waiting for the leader.", false, me); setDeploy("requested"); return; } upd("Staging-02", { tests: false }); setProgress(0); setDeploy("overridden"); log("🛡 EMERGENCY OVERRIDE by Rajesh Narayanan: tests paused, hotfix deployed. Audit entry AUD-2291 created; QA lead notified."); audit(set, "vikram", "Emergency override override on Staging-02 (hotfix deployed, tests paused)"); };
  const teardown = () => { setEnvs((e) => e.map((x) => (x.lock ? x : { ...x, asleep: true }))); const n = envs.filter((x) => !x.lock).length; log(`🌙 Night switch-off: ${n} idle environment${n !== 1 ? "s" : ""} asleep — about ₹${(n * 1150).toLocaleString("en-IN")} saved tonight.`); };
  const reset = () => { setEnvs(init); setDeploy(null); setProgress(0); log("🔓 Demo reset."); };
  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-6">
      <div className="space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">{envs.map((e) => <div key={e.name} className={cx("rounded-2xl border p-4 transition", e.tests ? "border-tangerine/50 bg-tangerine-tint" : e.asleep ? "bg-ink/[.03] border-ink/8" : "bg-white border-ink/10")}>
          <div className="flex items-center justify-between"><b>{e.name}</b><span className={cx("text-[11.5px] font-medium", e.asleep ? "text-silver" : e.lock ? "text-tangerine-hover" : "text-[#0B0B0C]")}>{e.asleep ? "🌙 Asleep" : e.lock ? "🔒 Locked" : "● Free"}</span></div>
          <div className="mt-3 min-h-[32px]">{e.lock ? <Person id={e.lock} size={26} sub={e.tests ? "Tests running" : "Booked · 2h lease"} /> : <span className="text-[12.5px] text-silver">{e.asleep ? "Saving cost overnight" : "Available to book"}</span>}</div>
          {e.tests && <div className="mt-3"><Bar pct={progress} /><div className="text-[11.5px] text-slate2 mt-1">{Math.round(progress * 4.12)} / 412 tests</div></div>}</div>)}</div>
        <div className={cx("rounded-2xl p-4 border transition", deploy === "blocked" ? "bg-risk/[.06] border-risk/30" : deploy === "overridden" ? "bg-fusion/[.06] border-fusion/30" : deploy === "ok" ? "bg-ok/[.06] border-ok/30" : "bg-canvas border-ink/8")}>
          <div className="flex items-center gap-3 flex-wrap"><Label>Release check</Label><span className="font-mono text-[12px]">feature/billing-v2 → Staging-02</span><span className="ml-auto text-[13px] font-medium">{deploy === "blocked" && <span className="text-[#D95314]">⛔ Blocked — active tests</span>}{deploy === "ok" && <span className="text-[#0B0B0C]">✅ Deployed</span>}{deploy === "overridden" && <span className="text-fusion">🛡 Deployed via Emergency override (audited)</span>}{deploy === "requested" && <span className="text-tangerine-hover">🛡 Override requested — needs the leader</span>}{!deploy && <span className="text-silver">Waiting for a deploy</span>}</span></div></div>
        <div className="flex flex-wrap gap-2"><Btn kind="orange" onClick={lock} disabled={!!s2.lock}>1 · Book Staging-02</Btn><Btn kind="ghost" onClick={startTests} disabled={s2.lock !== me || s2.tests}>2 · Start tests</Btn><Btn kind="ghost" onClick={tryDeploy}>3 · Karthik deploys</Btn><Btn kind="dark" onClick={breakGlass} disabled={deploy !== "blocked"}>🛡 Emergency override</Btn><Btn kind="ghost" onClick={teardown}>🌙 Night switch-off</Btn><Btn kind="ghost" onClick={reset}>Reset</Btn></div>
        {!isAdmin && <p className="text-[13px] text-slate2">Tip: switch to the Leader (bottom of the sidebar) to perform the Emergency override override yourself.</p>}
      </div>
      <div className="rounded-[20px] glass-dark p-4 flex flex-col h-[420px]"><div className="flex items-center gap-2 pb-3 border-b border-white/10"><span className="h-2 w-2 rounded-full bg-ok" /><b className="text-[13px]">#staging-ops</b><span className="text-[11px] text-white/40 ml-auto">LockBot</span></div>
        <div className="flex-1 overflow-y-auto pt-3 space-y-3">{feed.map((m, i) => <div key={i} className="flex gap-2.5 rise">{m.bot ? <div className="h-7 w-7 shrink-0 rounded-lg bg-tangerine grid place-items-center text-[9px] font-extrabold">BOT</div> : <Avatar id={m.who} size={28} />}<div className="min-w-0"><div className="text-[11px] text-white/50">{m.bot ? "LockBot" : PEOPLE[m.who].name} · {m.t}</div><div className="text-[13px] leading-snug">{m.text}</div></div></div>)}<div ref={feedEnd} /></div></div>
    </div>
  );
}
function MaskingSim() {
  const rows = [{ name: "Aarav Malhotra", email: "aarav.m@example.in", phone: "98450 12345", pan: "ABCPM1234K", aadhaar: "4521 8890 1234" }, { name: "Ishita Bose", email: "ishita.bose@example.in", phone: "90040 55621", pan: "BXZPB7781Q", aadhaar: "7712 3345 9081" }, { name: "Farhan Qureshi", email: "farhan.q@example.in", phone: "88970 33410", pan: "CQRPQ4410L", aadhaar: "6634 1209 5567" }];
  const [masked, setMasked] = useState(false), [newCol, setNewCol] = useState(false), [cls, setCls] = useState(false); const blocked = newCol && !cls;
  const m = { email: (v) => v.replace(/^(.).*(@.*)$/, "$1••••$2"), phone: (v) => "••••• ••" + v.slice(-3), pan: (v) => "•••••••••" + v.slice(-1), aadhaar: (v) => "•••• •••• " + v.slice(-4) };
  const show = (k, v) => (masked && !blocked ? m[k](v) : v);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2"><Btn kind="orange" onClick={() => setMasked(true)} disabled={masked && !blocked}>Copy live data → test</Btn><Btn kind="ghost" onClick={() => { setNewCol(true); setCls(false); }} disabled={newCol}>Developer adds “alt_phone”</Btn>{blocked && <Btn kind="dark" onClick={() => setCls(true)}>Mark “alt_phone” as private</Btn>}<Btn kind="ghost" onClick={() => { setMasked(false); setNewCol(false); setCls(false); }}>Reset</Btn></div>
      <div className={cx("rounded-2xl p-3.5 text-[14px] font-medium border", blocked ? "bg-risk/[.06] border-risk/30 text-[#D95314]" : masked ? "bg-ok/[.06] border-ok/30 text-[#0B0B0C]" : "bg-canvas border-ink/8 text-slate2")}>{blocked ? "⛔ Copy stopped: unclassified column orders.alt_phone. The data team was alerted in #dba." : masked ? "✅ Test copy refreshed — 5 private fields hidden per row, formats kept so tests still pass." : "Raw copy of the live database — real customer details are visible."}</div>
      <div className="overflow-x-auto rounded-[20px] tile bg-white"><table className="w-full text-[12.5px] min-w-[640px]"><thead><tr className="text-left text-[11px] uppercase tracking-[.05em] text-silver">{["Customer", "Email", "Phone", "PAN", "Aadhaar", ...(newCol ? ["alt_phone"] : [])].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.pan} className="border-t border-ink/8 font-mono"><td className="px-4 py-2.5 font-sans">{masked && !blocked ? "Customer " + r.pan.slice(-2) : r.name}</td><td className="px-4 py-2.5">{show("email", r.email)}</td><td className="px-4 py-2.5">{show("phone", r.phone)}</td><td className="px-4 py-2.5">{show("pan", r.pan)}</td><td className="px-4 py-2.5">{show("aadhaar", r.aadhaar)}</td>{newCol && <td className={cx("px-4 py-2.5", blocked && "text-risk")}>{masked && cls ? m.phone(r.phone) : r.phone}</td>}</tr>)}</tbody></table></div>
    </div>
  );
}
function MigrationSim() {
  const samples = {
    risky: { label: "V412__add_status_to_orders.sql", sql: "ALTER TABLE orders\n  ADD COLUMN fulfilment_status VARCHAR(20) NOT NULL DEFAULT 'pending';\n\nSELECT * FROM campaign_events WHERE advertiser_id = 42;", flags: [
      { sev: "Blocker", text: "ALTER on orders (42M rows) locks the table — checkout would freeze.", fix: "Add the column empty (nullable), then fill it in small batches." },
      { sev: "Warning", text: "campaign_events has no index on advertiser_id.", fix: "CREATE INDEX CONCURRENTLY idx_ce_advertiser ON campaign_events(advertiser_id);" },
      { sev: "Warning", text: "No rollback block found.", fix: "ALTER TABLE orders DROP COLUMN fulfilment_status;" }] },
    safe: { label: "V413__add_index_campaigns.sql", sql: "CREATE INDEX CONCURRENTLY idx_campaigns_start\n  ON campaigns(start_date);\n\n-- rollback\nDROP INDEX CONCURRENTLY idx_campaigns_start;", flags: [] } };
  const [pick, setPick] = useState("risky"), [st, setSt] = useState("idle"); const sm = samples[pick];
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="space-y-3"><Seg value={pick} onChange={(v) => { setPick(v); setSt("idle"); }} options={[{ value: "risky", label: "Risky change" }, { value: "safe", label: "Safe change" }]} />
        <div className="rounded-2xl overflow-hidden border border-ink/10"><div className="bg-white px-4 py-2 font-mono text-[11.5px] text-slate2">{sm.label}</div><pre className="bg-ink text-[#F9FAFB] font-mono text-[12px] px-4 py-3 overflow-x-auto">{sm.sql}</pre></div>
        <Btn kind="orange" onClick={() => { setSt("running"); setTimeout(() => setSt("done"), 900); }} disabled={st === "running"}>{st === "running" ? "Reviewing…" : "Run the review"}</Btn></div>
      <div className="space-y-2.5"><Label>Reviewer output</Label>
        {st === "idle" && <div className="rounded-[20px] tile border-dashed p-6 text-center text-slate2 text-[13.5px]">Run the review to see flagged risks.</div>}
        {st === "running" && [0, 1, 2].map((i) => <div key={i} className="h-16 rounded-2xl bg-ink/[.05] live-dot" />)}
        {st === "done" && (sm.flags.length ? sm.flags.map((f, i) => <div key={i} className="rounded-[20px] tile p-3.5 rise" style={{ animationDelay: i * 90 + "ms" }}><Pill tone={f.sev === "Blocker" ? "red" : "orange"}>{f.sev}</Pill><div className="text-[13.5px] font-semibold mt-1.5">{f.text}</div><div className="font-mono text-[11.5px] text-slate2 mt-1">{f.fix}</div></div>) : <div className="rounded-2xl bg-ok/[.08] border border-ok/30 p-4 text-[#0B0B0C] font-semibold rise">✅ No blocking risks. The index is built without locking, and a rollback is included.</div>)}
        {st === "done" && sm.flags.length > 0 && <div className="text-[13px] text-[#D95314] font-medium">Review failed · 1 blocker must be fixed before the DBA looks at it.</div>}</div>
    </div>
  );
}
function Proto({ s, set, me, isAdmin, go }) {
  const idea = TOP[s.selected]; const built = s.built[idea.id]; const [phase, setPhase] = useState(-1); const steps = ["Reading the improved spec", "Generating screens", "Wiring sample data", "Prototype ready"];
  useEffect(() => setPhase(-1), [idea.id]);
  const build = () => { steps.forEach((_, i) => setTimeout(() => setPhase(i), 450 * i)); setTimeout(() => { set((st) => ({ built: { ...st.built, [idea.id]: true } })); audit(set, me, `Built a sample prototype for ${idea.id}`); }, 450 * steps.length + 150); };
  const sim = { "IDEA-FUSION-01": ["Test-server booking & deploy guard", <StagingSim me={me} isAdmin={isAdmin} set={set} />], "IDEA-007": ["Customer-data masking", <MaskingSim />], "IDEA-004": ["Database change reviewer", <MigrationSim />] }[idea.id];
  return (
    <div>
      <StepHead n={5} title="See the idea working, in one click" sub="RABA 7 builds a clickable mini-version of each idea so the committee can try it before funding it." />
      
      {!built ? <Card className="p-10 text-center"><div className="font-mono text-[11px] text-silver">{idea.id}</div><div className="text-[24px] font-semibold tracking-tight mt-1">{P(idea.id).title}</div><p className="text-slate2 mt-1">{sim[0]}</p>
        {phase < 0 ? <Btn kind="orange" className="mt-7 !h-12 !px-8 !text-[15px]" onClick={build}>✦ Build the prototype</Btn> : <div className="max-w-sm mx-auto mt-7 space-y-2.5 text-left">{steps.map((x, i) => <div key={x} className={cx("flex items-center gap-3 transition-opacity", i <= phase ? "opacity-100" : "opacity-30")}><span className={cx("h-6 w-6 rounded-full grid place-items-center text-[11px] font-bold", i < phase || (i === phase && i === steps.length - 1) ? "bg-ok text-white" : i === phase ? "bg-tangerine text-white live-dot" : "bg-ink/10")}>{i < phase || (i === phase && i === steps.length - 1) ? "✓" : i + 1}</span><span className="font-medium">{x}</span></div>)}</div>}</Card>
        : <Card className="p-6 sm:p-8 pop"><div className="flex flex-wrap items-center justify-between gap-3 mb-5"><div className="flex items-center gap-3"><div className="flex gap-1.5"><span className="h-3 w-3 rounded-full bg-risk/70" /><span className="h-3 w-3 rounded-full bg-claude/70" /><span className="h-3 w-3 rounded-full bg-ok/70" /></div><div><Label>Prototype · {idea.id}</Label><div data-sec className="text-[18px] font-semibold">{sim[0]}</div></div></div><Btn kind="ghost" className="!h-9" onClick={() => set((st) => ({ built: { ...st.built, [idea.id]: false } }))}>Rebuild</Btn></div>{sim[1]}</Card>}
      <StageNav n={5} go={go} />
    </div>
  );
}

/* ---------- 7 · Impact & governance ---------- */
function Impact({ s, set, me, isAdmin, go }) {
  const idea = TOP[s.selected]; const im = IMPACT[idea.id]; const status = s.status[idea.id] || "Under Review";
  const stage = Math.max(s.exec[idea.id] ?? 1, status === "Approved" ? 2 : 0); const [teams, setTeams] = useState(4); const [hrs, setHrs] = useState(5); const [rate, setRate] = useState(1200);
  const yr = teams * hrs * 48 * rate; const lakh = useCount(Math.round(yr / 100000));
  const advance = () => { set((st) => ({ exec: { ...st.exec, [idea.id]: Math.min(3, stage + 1) }, status: stage + 1 >= 2 ? { ...st.status, [idea.id]: "Approved" } : st.status })); audit(set, me, `${idea.id} moved to ${EXEC_STAGES[Math.min(3, stage + 1)]}`); };
  const toggleMs = (name) => set((st) => ({ ms: { ...st.ms, [idea.id + name]: !(st.ms[idea.id + name] ?? im.milestones.find((m) => m.name === name).done) } }));
  const doneMs = (m) => s.ms[idea.id + m.name] ?? m.done;
  const [tab, setTab] = useState("kpi");
  return (
    <div>
      <StepHead n={6} title="Decide, then track the results" sub="The leader approves, the idea moves into delivery, and you follow milestones, real results and savings." />
      
      <div className="mb-8"><Committee s={s} set={set} idea={idea} me={me} isAdmin={isAdmin} /></div>
      <Card className="p-6 sm:p-8 mb-6"><ol className="grid grid-cols-4 gap-1 mb-5">{EXEC_STAGES.map((e, i) => <li key={e} className="relative flex flex-col items-center text-center px-0.5">{i < 3 && <span className={cx("absolute top-3 left-1/2 w-full h-[3px] rounded-full", i < stage ? "bg-ok" : "bg-ink/[.08]")} aria-hidden />}<span className={cx("relative z-10 h-7 w-7 rounded-full grid place-items-center text-[12px] font-semibold", i < stage ? "bg-ok text-white" : i === stage ? "bg-tangerine text-white" : "bg-ink/[.07] text-slate2")}>{i < stage ? "✓" : i + 1}</span><span className={cx("mt-1.5 text-[11.5px] sm:text-[13px] font-medium leading-tight", i <= stage ? "text-ink" : "text-silver")}>{e}</span></li>)}</ol>
        <div className="flex flex-wrap items-center gap-3"><StatusPill s={status} />{isAdmin ? <Btn kind="orange" disabled={stage >= 3} onClick={advance}>{stage >= 3 ? "In execution" : `Move to ${EXEC_STAGES[stage + 1]} →`}</Btn> : <span className="text-[13.5px] text-slate2">Only the leader moves ideas forward.</span>}<span className="text-[13px] text-slate2 ml-auto">Owner: <b>{im.owner}</b></span></div></Card>
      <div className="mb-5"><Seg value={tab} onChange={setTab} options={[{ value: "kpi", label: "Planned vs real" }, { value: "ms", label: "Milestones" }, { value: "calc", label: "Savings calculator" }, { value: "audit", label: `Activity log · ${s.audit.length}` }]} /></div>
      {tab === "kpi" && <div className="grid md:grid-cols-3 gap-6">{im.kpis.map((k) => { const started = stage >= 3 ? k.pct : 0; return <Card key={k.name} className="p-5 rise"><Label>{k.name}</Label><div className="flex justify-between mt-3"><div><div className="text-[11.5px] text-silver">Planned</div><b className="text-[18px]">{k.planned}</b></div><div className="text-right"><div className="text-[11.5px] text-silver">Real</div><b className={cx("text-[18px]", started ? "text-[#0B0B0C]" : "text-silver")}>{stage >= 3 ? k.realized : "After launch"}</b></div></div><div className="mt-4"><Bar pct={started} color="#0B0B0C" /></div><div className="text-[12px] text-slate2 mt-2">{started ? `${started}% of target reached` : "Starts once the idea is in execution"}</div></Card>; })}</div>}
      {tab === "ms" && <Card className="p-6 sm:p-8"><Label className="mb-3">Delivery milestones</Label>{im.milestones.map((m) => <button key={m.name} onClick={() => isAdmin ? toggleMs(m.name) : null} className="w-full flex items-center gap-3 py-3 border-b border-ink/8 last:border-0 text-left"><span className={cx("h-6 w-6 rounded-full grid place-items-center text-[12px]", doneMs(m) ? "bg-ok text-white" : "border-2 border-ink/15")}>{doneMs(m) ? "✓" : ""}</span><span className={cx("flex-1 font-medium", doneMs(m) && "text-slate2")}>{m.name}</span><span className="text-[12.5px] text-silver">{m.owner}</span></button>)}<div className="mt-4"><Bar pct={Math.round((im.milestones.filter(doneMs).length / im.milestones.length) * 100)} /></div><p className="text-[12.5px] text-slate2 mt-2">{isAdmin ? "Tap a milestone to mark it done." : "Only the leader can tick milestones."}</p></Card>}
      {tab === "calc" && <Card className="p-6 sm:p-8"><div className="grid md:grid-cols-[1fr_220px] gap-8 items-center"><div className="space-y-5">{[["Teams affected", teams, setTeams, 1, 12, 1, ""], ["Hours lost per team per week", hrs, setHrs, 1, 20, 1, " hrs"], ["Cost of an hour (₹)", rate, setRate, 400, 3000, 100, ""]].map(([l, v, f, a, b, st, u]) => <div key={l}><div className="flex justify-between text-[13.5px] mb-1.5"><span>{l}</span><b className="tabular-nums">{v}{u}</b></div><input type="range" min={a} max={b} step={st} value={v} onChange={(e) => f(+e.target.value)} className="w-full accent-[#F26522]" aria-label={l} /></div>)}</div>
        <div className="rounded-[28px] glass-dark dots-dark p-6 text-center"><div className="text-[12px] text-white/60 mb-1">Estimated saving per year</div><div className="dot-font text-[56px] leading-none text-tangerine">₹{lakh}L</div><div className="text-[12px] text-white/60 mt-2">{teams} teams × {hrs} hrs × 48 weeks</div></div></div></Card>}
      {tab === "audit" && <Card className="p-6 sm:p-8"><Label className="mb-3">Activity log — every decision and override</Label>{s.audit.length === 0 ? <p className="text-slate2 text-[14px]">Nothing yet. Load ideas, join them, approve or run the Emergency override demo to see entries appear.</p> : <div className="space-y-0">{[...s.audit].reverse().map((a) => <div key={a.id} className="flex items-center gap-3 py-3 border-b border-ink/8 last:border-0 rise"><span className="font-mono text-[11.5px] text-silver w-[76px] shrink-0">{a.id}</span><Avatar id={a.who} size={26} /><span className="flex-1 text-[14px]">{a.text}</span><span className="text-[12px] text-silver">{a.t}</span></div>)}</div>}</Card>}
      <div className="mt-8 rounded-[28px] glass-dark dots-dark p-6 sm:p-8 text-white flex flex-wrap items-center gap-5"><div className="flex-1 min-w-[240px]"><div className="text-[12px] font-semibold uppercase tracking-[.1em] text-white/50 mb-1">All six steps done</div><div className="text-[22px] font-semibold tracking-tight leading-snug">Get the reasoning document</div><p className="text-white/65 text-[14px] mt-1 leading-relaxed max-w-[58ch]">The reason behind every step, and what happened to this idea. Download it, print it, or share it with the committee.</p></div><Btn kind="orange" onClick={() => window.__goReport && window.__goReport()}>Open the document</Btn></div>
      <StageNav n={6} go={go} />
    </div>
  );
}
Object.assign(window, { StagingSim, MaskingSim, MigrationSim, Proto, Impact });
