/* ---------- shared bits ---------- */
const Ring = ({ v, size = 56, sw = 5 }) => {
  const r = (size - sw) / 2, c = 2 * Math.PI * r;
  return <div className="relative shrink-0" style={{ width: size, height: size }}>
    <svg width={size} height={size} className="-rotate-90"><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E5E7EB" strokeWidth={sw} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F26522" strokeWidth={sw} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} style={{ transition: "stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)" }} /></svg>
    <div className="absolute inset-0 grid place-items-center text-[15px] font-semibold tabular-nums">{v}</div></div>;
};
const StatusPill = ({ s }) => {
  const m = { "Under review": "bg-ink/[.06] text-slate2", Approved: "bg-ok/12 text-[#047857]", "Needs changes": "bg-tangerine-tint text-tangerine-hover", Parked: "bg-ink/[.06] text-silver" }[s] || "bg-ink/[.06] text-slate2";
  return <span className={cx("inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-medium", m)}>{s}</span>;
};
const Eyebrow = ({ children }) => <div className="text-[12px] font-semibold uppercase tracking-[.08em] text-silver mb-3">{children}</div>;
const H2 = ({ children, sub }) => <div className="mb-5"><h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-tight">{children}</h2>{sub && <p className="text-slate2 text-[15px] mt-1.5 max-w-[60ch]">{sub}</p>}</div>;
const Page = ({ children, wide }) => <div className={cx("mx-auto w-full px-5 sm:px-8 py-8 sm:py-12", wide ? "max-w-[1040px]" : "max-w-[900px]")}>{children}</div>;
const Btn = ({ kind = "dark", className = "", ...p }) => <button {...p} className={cx("h-10 px-5 rounded-full text-[14px] font-medium transition disabled:opacity-40", kind === "dark" && "bg-ink text-white hover:bg-black", kind === "orange" && "bg-tangerine text-white hover:bg-tangerine-hover", kind === "ghost" && "border border-ink/15 text-ink hover:bg-ink/[.04]", className)} />;

/* ---------- Sign in ---------- */
function SignIn({ onLogin }) {
  return (
    <div className="min-h-screen grid place-items-center px-5 bg-white">
      <div className="w-full max-w-[420px] text-center rise">
        <div className="flex justify-center mb-8"><Logo h={30} /></div>
        <h1 className="text-[34px] font-semibold tracking-[-0.03em] mb-2">Welcome to RABA 7</h1>
        <p className="text-slate2 text-[16px] mb-9">Every idea from your team, understood in plain words.</p>
        <div className="space-y-3 text-left">
          {[["vikram", "admin", "Leader", "Reviews ideas and makes the final decision"], ["ananya", "member", "Team member", "Explores ideas, asks questions, follows progress"]].map(([id, role, label, d]) => (
            <button key={id} onClick={() => onLogin({ id, role })} className="w-full flex items-center gap-4 p-4 rounded-2xl border border-ink/10 hover:border-tangerine/50 hover:shadow-[0_10px_30px_-14px_rgba(242,101,34,.5)] transition text-left">
              <Avatar id={id} size={46} />
              <div className="flex-1 min-w-0"><div className="font-semibold">{PEOPLE[id].name}</div><div className="text-[13px] text-slate2">{label} · {d}</div></div>
              <Icon n="chev" s={18} c="#9CA3AF" />
            </button>))}
        </div>
        <p className="text-[12px] text-silver mt-8">Demo sign-in for ADTECH. No password needed.</p>
      </div>
    </div>
  );
}

/* ---------- Dashboard ---------- */
function IdeaCard({ id, onOpen, status }) {
  const t = TOP[id], p = P(id);
  return (
    <button onClick={() => onOpen(id)} className="group text-left rounded-[24px] border border-ink/10 bg-white p-6 hover:border-tangerine/40 hover:shadow-[0_18px_40px_-20px_rgba(17,24,39,.3)] transition flex flex-col">
      <div className="flex items-start justify-between mb-5"><div className="text-[12px] font-semibold text-silver">#{t.rank} pick</div><Ring v={t.confidence} /></div>
      <h3 className="text-[19px] font-semibold tracking-[-0.015em] leading-snug mb-2">{p.title}</h3>
      <p className="text-[14px] text-slate2 mb-5 flex-1">{p.short}</p>
      <div className="flex items-center justify-between"><AvatarStack ids={t.authors} size={26} /><StatusPill s={status} /></div>
      <div className="mt-4 text-[13px] font-medium text-tangerine-hover flex items-center gap-1 opacity-70 group-hover:opacity-100">See how RABA 7 decided<Icon n="chev" s={14} /></div>
    </button>
  );
}
function Dashboard({ user, statuses, go, openIdea }) {
  const pending = Object.keys(statuses).filter((k) => statuses[k] === "Under review").length;
  const others = ["IDEA-005", "IDEA-008", "IDEA-006"];
  return (
    <Page wide>
      <div className="mb-10 rise">
        <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.05] mb-3">Eight ideas came in.<br className="hidden sm:block" /> Here’s what to look at.</h1>
        <p className="text-slate2 text-[17px] max-w-[56ch]">RABA 7 read every idea, joined the ones that matched, scored them, and picked three worth your time. Tap one to see exactly how it decided.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 mb-12 pb-8 border-b border-ink/8">
        {[["8", "ideas submitted"], ["3 → 1", "similar ideas joined"], ["3", "recommended"], [user.role === "admin" ? String(pending) : "—", user.role === "admin" ? "waiting for your decision" : "decided by the leader"]].map(([n, l]) => (
          <div key={l}><div className="text-[30px] font-semibold tracking-[-0.03em] tabular-nums">{n}</div><div className="text-[13px] text-slate2">{l}</div></div>))}
      </div>
      <Eyebrow>Recommended</Eyebrow>
      <div className="grid md:grid-cols-3 gap-5 mb-14">{topIds.map((id) => <IdeaCard key={id} id={id} status={statuses[id]} onOpen={openIdea} />)}</div>
      <Eyebrow>Also submitted</Eyebrow>
      <div className="mb-14 border-t border-ink/8">
        {others.map((id) => (
          <button key={id} onClick={() => openIdea(id)} className="w-full flex items-center gap-4 py-4 border-b border-ink/8 text-left group">
            <Avatar id={id === "IDEA-005" ? "priya" : id === "IDEA-006" ? "arjun" : "nikhil"} size={36} />
            <div className="flex-1 min-w-0"><div className="font-semibold text-[15px]">{P(id).title}</div><div className="text-[13.5px] text-slate2 truncate">{P(id).short}</div></div>
            <StatusPill s={statuses[id] || "Under review"} /><span className="text-silver group-hover:text-tangerine"><Icon n="chev" s={16} /></span>
          </button>))}
      </div>
      <div className="flex items-end justify-between mb-4"><Eyebrow>Worth reading this week</Eyebrow><button onClick={() => go("insights")} className="text-[13px] font-medium text-tangerine-hover mb-3">See all →</button></div>
      <div className="grid md:grid-cols-3 gap-5">
        {[NEWS[0], NEWS[2], NEWS[5]].map((n) => (
          <a key={n.url} href={n.url} target="_blank" rel="noreferrer" className="rounded-2xl border border-ink/10 p-5 hover:bg-canvas transition block">
            <div className="text-[12px] font-semibold text-tangerine-hover mb-2">{n.tag}</div><div className="font-semibold text-[15px] leading-snug mb-2">{n.title}</div><div className="text-[12.5px] text-silver">{n.src} ↗</div></a>))}
      </div>
    </Page>
  );
}

/* ---------- Try-it demos (small, self-contained) ---------- */
function Try({ id }) {
  const [s, set] = useState({}); const up = (o) => set((p) => ({ ...p, ...o }));
  const box = "rounded-2xl bg-canvas border border-ink/8 p-5";
  if (id === "IDEA-FUSION-01") {
    const booked = s.booked, msg = s.msg;
    return <div className={box}>
      <div className="flex items-center justify-between mb-4"><div className="font-semibold">Test server “Staging-02”</div>
        <span className={cx("text-[12px] font-medium rounded-full px-2.5 py-0.5", booked ? "bg-tangerine-tint text-tangerine-hover" : "bg-ok/12 text-[#047857]")}>{booked ? "Booked by Ananya · tests running" : "Free"}</span></div>
      <div className="flex flex-wrap gap-2.5 mb-4">
        <Btn kind="orange" disabled={booked} onClick={() => up({ booked: true, msg: "Booked for 2 hours. Tests are running." })}>1 · Tester books it</Btn>
        <Btn kind="ghost" onClick={() => up({ msg: booked ? "Blocked. Staging-02 is booked by Ananya. Karthik’s deploy was stopped before it could ruin the tests." : "Deploy went through — nobody was using the server." })}>2 · Developer tries to deploy</Btn>
        <Btn kind="ghost" disabled={!booked} onClick={() => up({ booked: false, msg: "Released. The next person can deploy." })}>3 · Tests finish</Btn>
      </div>
      <p className={cx("text-[14px] min-h-[24px]", msg && msg.startsWith("Blocked") ? "text-risk font-medium" : "text-slate2")}>{msg || "Press the steps in order to see how the booking protects a test run."}</p>
    </div>;
  }
  if (id === "IDEA-007") {
    const rows = [["Asha Rao", "asha.rao@mail.com", "98450 12345", "ABCDE1234F"], ["Ravi Nair", "ravi.n@mail.com", "98860 55501", "PQRSX9876K"], ["Mina Shah", "mina.s@mail.com", "90030 77712", "LMNOP4521Z"]];
    const mk = (r) => [`Test User ${r[0].charCodeAt(0) % 9 + 1}`, "user" + (r[0].length) + "@example.test", "•••••" + r[2].slice(-4), "•••••••••" + r[3].slice(-1)];
    return <div className={box}>
      <div className="flex flex-wrap items-center gap-3 mb-4"><Btn kind={s.masked ? "ghost" : "orange"} onClick={() => up({ masked: !s.masked })}>{s.masked ? "Show original data" : "Hide personal data"}</Btn>
        <Btn kind="ghost" onClick={() => up({ newcol: true, masked: true })}>Add a new unknown column</Btn></div>
      <div className="overflow-x-auto"><table className="w-full text-[13px] font-mono min-w-[480px]"><thead><tr className="text-left text-silver">{["Name", "Email", "Phone", "PAN"].concat(s.newcol ? ["alt_phone"] : []).map((h) => <th key={h} className="pb-2 pr-3 font-medium">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{(s.masked ? mk(r) : r).map((c, j) => <td key={j} className={cx("py-1 pr-3", s.masked && "text-ok")}>{c}</td>)}{s.newcol && <td className="py-1 pr-3 text-risk">{["98450 99999", "98860 11111", "90030 22222"][i]}</td>}</tr>)}</tbody></table></div>
      {s.newcol && <p className="mt-4 text-[14px] text-risk font-medium">Copy stopped: “alt_phone” is a new column nobody has marked as private. The data team is notified and must classify it first.</p>}
      {!s.newcol && <p className="mt-4 text-[14px] text-slate2">{s.masked ? "Looks real to testers, but nothing is a real person." : "This is what a raw copy of the live database looks like."}</p>}
    </div>;
  }
  if (id === "IDEA-004") {
    const opts = { risky: "ALTER TABLE orders ADD COLUMN note TEXT NOT NULL DEFAULT '';", safe: "ALTER TABLE orders ADD COLUMN note TEXT;  -- then fill it in small batches" };
    return <div className={box}>
      <div className="flex gap-2.5 mb-4 flex-wrap">{Object.keys(opts).map((k) => <Btn key={k} kind={s.pick === k ? "orange" : "ghost"} onClick={() => up({ pick: k, run: false })}>{k === "risky" ? "A developer’s change" : "A safer version"}</Btn>)}</div>
      {s.pick && <pre className="font-mono text-[12.5px] bg-white rounded-xl border border-ink/8 p-3.5 overflow-x-auto mb-4 whitespace-pre-wrap">{opts[s.pick]}</pre>}
      {s.pick && <Btn kind="dark" onClick={() => up({ run: true })}>Run the check</Btn>}
      {s.run && (s.pick === "risky"
        ? <p className="mt-4 text-[14px] text-risk font-medium">Blocked. On a table with 40 million rows this can freeze checkout for minutes. Suggested: add the column empty, then fill it in small batches. A rollback script has been drafted.</p>
        : <p className="mt-4 text-[14px] text-[#047857] font-medium">Passed. This change is quick and safe, and a rollback script is attached.</p>)}
      {!s.pick && <p className="text-[14px] text-slate2">Pick a change and run the check to see what the reviewer says.</p>}
    </div>;
  }
  return null;
}

/* ---------- Idea view: how RABA 7 reached the answer ---------- */
function Chain({ id }) {
  const t = TOP[id]; const [open, setOpen] = useState(0); const merged = id === "IDEA-FUSION-01";
  const steps = [
    { h: "RABA 7 read the idea", b: <p>{P(id).problem} It translated the idea into one clear sentence: <i>{t.brief.what}</i></p> },
    { h: merged ? "It noticed three ideas were really one" : "It checked nobody else had the same idea", b: merged
      ? <div><p className="mb-3">Three people on three teams suggested almost the same thing. They overlap by 84%, so reviewing them separately would waste everyone’s time.</p>
        <div className="grid sm:grid-cols-3 gap-2.5">{MERGED.map((m) => <div key={m} className="rounded-xl bg-canvas p-3 text-[13px]"><div className="font-semibold mb-1">{P(m).title}</div><div className="text-slate2">by {PEOPLE[IDEAS.find((i) => i.id === m).by].name}</div></div>)}</div></div>
      : <p>No other idea overlaps with this one, so it stands alone. It shares a scanner with “Catch risky database changes”, so the two teams can build it together.</p> },
    { h: "It asked three AI models and compared", b: <div><p className="mb-3">Each model scores the idea on its own, then RABA 7 looks at where they agree.</p>
      <div className="space-y-3">{Object.entries(t.brains).map(([m, b]) => <div key={m}><div className="flex justify-between text-[13.5px] mb-1"><span className="flex items-center gap-2 font-medium"><span className={cx("h-2.5 w-2.5 rounded-full", MODELS[m].dot)} />{MODELS[m].name} <span className="text-silver font-normal">· {MODELS[m].note}</span></span><span className="tabular-nums font-semibold">{b.score}</span></div>
        <div className="h-1.5 rounded bg-ink/[.07]"><div className="h-1.5 rounded" style={{ width: b.score + "%", background: MODELS[m].color }} /></div><p className="text-[13px] text-slate2 mt-1">{b.note}</p></div>)}</div></div> },
    { h: "It looked at what the company already has", b: <div><p className="mb-3">Past problems and existing code that make this easier:</p>
      <ul className="space-y-1.5 mb-3">{t.vault.tickets.map((k) => <li key={k.id} className="text-[14px]"><span className="font-mono text-[12px] bg-ink/[.06] rounded px-1.5 py-0.5 mr-2">{k.id}</span>{k.title}</li>)}</ul>
      <p className="text-slate2">Reusing code in {t.vault.code.map((c) => c.repo).join(" and ")} turns about {weeks(t, "scratch")} weeks of work into about {weeks(t, "vault")}.</p></div> },
    { h: `It gave a final score: ${t.confidence}`, b: <p>The three models average to <b>{t.confidence}/100</b>. If the team makes the changes listed under “How to make it stronger”, RABA 7 expects <b>{t.boosted}/100</b>. Ranked <b>#{t.rank}</b> of 8.</p> },
  ];
  return (
    <ol className="relative">
      {steps.map((s, i) => (
        <li key={i} className="relative pl-10 pb-5 last:pb-0">
          {i < steps.length - 1 && <span className="absolute left-[13px] top-7 bottom-0 w-px bg-ink/10" />}
          <button onClick={() => setOpen(open === i ? -1 : i)} className="absolute left-0 top-0 h-[27px] w-[27px] rounded-full grid place-items-center text-[12px] font-semibold bg-ink text-white" aria-label={`Step ${i + 1}`}>{i + 1}</button>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex items-center gap-2 text-left font-semibold text-[16px] tracking-[-0.01em]">{s.h}<span className={cx("text-silver transition", open === i && "rotate-180")}><Icon n="down" s={15} /></span></button>
          {open === i && <div className="mt-2.5 text-[14.5px] text-slate2 rise">{s.b}</div>}
        </li>))}
    </ol>
  );
}

function IdeaView({ id, user, statuses, setStatus, back, prefs, setPrefs, openChat }) {
  const t = TOP[id], p = P(id); const st = statuses[id] || "Under review";
  const chat = useChat([], null);
  const [hint, setHint] = useState("");
  const ask = (q) => chat.send(q, { models: prefs.models, extended: prefs.extended, ctx: id });
  const raw = IDEAS.find((i) => i.id === id);
  const author = t ? t.authors[0] : raw.by;
  const decide = (s) => { setStatus(id, s); setHint(s === "Approved" ? "Approved. The team can start planning." : s === "Needs changes" ? "Sent back to the author with RABA 7’s suggestions." : "Parked for later."); };
  return (
    <Page>
      <button onClick={back} className="flex items-center gap-1 text-[14px] text-slate2 hover:text-ink mb-6"><Icon n="back" s={16} />All ideas</button>
      <div className="mb-10 rise">
        <div className="flex items-center gap-3 mb-3"><StatusPill s={st} />{t && <span className="text-[13px] text-silver">#{t.rank} of 8 · {t.confidence}/100</span>}</div>
        <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.05] mb-4">{p.title}</h1>
        <p className="text-slate2 text-[18px] max-w-[58ch] mb-5">{p.short}</p>
        <div className="flex items-center gap-3 text-[14px] text-slate2"><AvatarStack ids={t ? t.authors : [raw.by]} size={30} /><span>{(t ? t.authors : [raw.by]).map((a) => PEOPLE[a].name).join(", ")}</span></div>
      </div>

      <section className="grid sm:grid-cols-3 gap-8 mb-14 pb-12 border-b border-ink/8">
        {[["The problem", p.problem], ["The idea", p.fix], ["What you get", p.win]].map(([h, b]) => <div key={h}><Eyebrow>{h}</Eyebrow><p className="text-[15.5px] leading-relaxed">{b}</p></div>)}
      </section>

      {t && <section className="mb-14"><H2 sub="Tap a step to open it.">How RABA 7 reached this answer</H2><Chain id={id} /></section>}

      {id === "IDEA-008" && <section className="mb-14"><H2 sub="The first version was too vague to judge, so RABA 7 asked three questions.">From {RESCUE.from} to {RESCUE.to}</H2>
        <div className="space-y-4">{RESCUE.questions.map((q, i) => <div key={i}><div className="font-semibold text-[15px]">{q.q}</div><div className="text-[14.5px] text-slate2 mt-0.5">{q.a}</div></div>)}</div>
        <p className="mt-5 text-[15px]">New title: <b>{RESCUE.newTitle}</b></p></section>}
      {id === "IDEA-005" && <section className="mb-14"><H2>Why it is not in the top three</H2><p className="text-slate2 text-[15.5px] max-w-[60ch]">It is a good, low-effort idea with a clear saving, but it touches only Finance and PMO. The top three help more teams. RABA 7 suggests doing it next.</p></section>}
      {id === "IDEA-006" && <section className="mb-14"><H2>Why this is not in the ranking</H2><p className="text-slate2 text-[15.5px] max-w-[60ch]">It is a facilities request rather than a software idea, so RABA 7 passed it to the Admin team instead of scoring it.</p></section>}

      {t && <section className="mb-14"><H2 sub="Try the idea yourself.">See it work</H2><Try id={id} /></section>}

      {t && <section className="mb-14"><H2 sub={`Changes that lift the score from ${t.confidence} to ${t.boosted}.`}>How to make it stronger</H2>
        <div className="border-t border-ink/8">{t.spec.map((s, i) => <div key={i} className="grid sm:grid-cols-2 gap-x-8 gap-y-1 py-4 border-b border-ink/8 text-[14.5px]"><div className="text-slate2 line-through decoration-ink/20">{s.base}</div><div className="font-medium">{s.up}</div></div>)}</div></section>}

      {t && <section className="mb-14"><H2>What could go wrong</H2>
        <div className="grid sm:grid-cols-3 gap-5">{t.risks.map((r, i) => <div key={i} className="rounded-2xl border border-ink/10 p-5"><p className="text-[14.5px] font-medium mb-3">{r.risk}</p><p className="text-[13.5px] text-slate2"><span className="text-[#047857] font-semibold">Fix · </span>{r.fix}</p></div>)}</div></section>}

      {t && <section className="mb-14"><H2 sub="Existing company code makes this much faster.">How long it takes</H2>
        {[["From scratch", weeks(t, "scratch"), "#9CA3AF"], ["Reusing company code", weeks(t, "vault"), "#F26522"]].map(([l, w, c]) => <div key={l} className="flex items-center gap-4 mb-3"><div className="w-44 text-[14px] text-slate2 shrink-0">{l}</div><div className="flex-1 h-8 rounded-full bg-ink/[.05] overflow-hidden"><div className="h-8 rounded-full grid items-center px-4 text-white text-[13px] font-semibold" style={{ width: (w / weeks(t, "scratch")) * 100 + "%", background: c, transition: "width .8s" }}>{w} weeks</div></div></div>)}
        <div className="flex gap-6 mt-4 flex-wrap text-[13.5px] text-slate2">{t.phases.map((p) => <span key={p.name}><b className="text-ink font-semibold">{p.name}</b> {p.vault}w</span>)}</div></section>}

      {t && <section className="mb-14"><H2 sub="Matched by skills and free time.">Who could build it</H2>
        <div className="grid sm:grid-cols-2 gap-x-8">{POD.map((m) => <div key={m.who} className="flex items-center gap-3 py-3 border-b border-ink/8"><Avatar id={m.who} size={38} /><div className="flex-1 min-w-0"><div className="font-semibold text-[14.5px]">{PEOPLE[m.who].name}</div><div className="text-[12.5px] text-slate2 truncate">{m.role} · {m.bandwidth}</div></div><div className="text-[13px] font-semibold tabular-nums">{m.match}%</div></div>)}</div></section>}

      <section className="mb-14 rounded-[24px] bg-canvas p-6 sm:p-8">
        <H2 sub={user.role === "admin" ? "You decide. RABA 7 only recommends." : "Only the leader can decide. You’ll see the result here."}>Decision</H2>
        {user.role === "admin" ? <div className="flex gap-2.5 flex-wrap"><Btn kind="orange" onClick={() => decide("Approved")} disabled={st === "Approved"}>Approve</Btn><Btn kind="ghost" onClick={() => decide("Needs changes")}>Ask for changes</Btn><Btn kind="ghost" onClick={() => decide("Parked")}>Park it</Btn></div>
          : <div className="flex items-center gap-3"><StatusPill s={st} /><span className="text-[14px] text-slate2">{st === "Under review" ? "Waiting for Vikramaditya." : "Decision recorded."}</span></div>}
        {hint && <p className="mt-4 text-[14px] text-slate2 rise">{hint}</p>}
      </section>

      <section className="mb-6">
        <H2 sub="Ask anything about this idea. Choose a model, or compare several.">Ask RABA 7 about this</H2>
        {chat.msgs.length > 0 && <div className="mb-6"><Thread msgs={chat.msgs} onChip={ask} /></div>}
        <Composer onSend={ask} busy={chat.busy} onStop={chat.stop} prefs={prefs} setPrefs={setPrefs} placeholder={`Ask about “${p.title}”…`} up compact />
        {!chat.msgs.length && <div className="flex flex-wrap gap-2 mt-3">{["Explain this in one minute", "What could go wrong with this?", "How long will this take?", "Who should build it?"].map((c) => <button key={c} onClick={() => ask(c)} className="text-[13px] px-3.5 py-1.5 rounded-full border border-ink/12 text-slate2 hover:border-tangerine/50 hover:bg-tangerine-tint/50">{c}</button>)}</div>}
      </section>
    </Page>
  );
}
Object.assign(window, { SignIn, Dashboard, IdeaView, StatusPill, Page, H2, Eyebrow, Btn, Ring });
