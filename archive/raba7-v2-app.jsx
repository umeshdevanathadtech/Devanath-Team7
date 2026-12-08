// RABA 7 × Agent KAI — app shell: header, 6-step bar, role switcher, state.

const INITIAL = {
  role: null, step: 1,
  hub: [], batch: false, meeting: "idle", meetingLines: 0,
  fused: false,
  selected: "IDEA-FUSION-01",
  mode: "auto", brain: "claude",
  improved: {}, rescued: false,
  vaultRequested: false, vaultApproved: false,
  status: { "IDEA-FUSION-01": "Under Review", "IDEA-007": "Under Review", "IDEA-004": "Submitted" },
  comments: {
    "IDEA-FUSION-01": [{ who: "vikram", text: "Strong fusion. Please make sure all three submitters get co-credit.", tag: "Committee" }],
    "IDEA-007": [{ who: "divya", text: "SEC-AUDIT-109 is still open — this would close it for good.", tag: "Submitter note" }],
    "IDEA-004": [],
  },
  podConfirmed: false,
  built: {},
};

function RoleSwitch({ role, onSwitch, onLogout }) {
  const [open, setOpen] = useState(false);
  const me = role === "admin" ? "vikram" : "ananya";
  const other = role === "admin" ? "user" : "admin";
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2.5 rounded-full glass-hi border border-ink/10 pl-1.5 pr-3.5 py-1.5 hover:shadow-glow transition">
        <Avatar id={me} size={30} />
        <div className="text-left leading-tight hidden sm:block">
          <div className="text-[12.5px] font-semibold">{PEOPLE[me].name}</div>
          <div className="text-[10.5px] text-slate2">{role === "admin" ? "Admin" : "General User"}</div>
        </div>
        <span className="text-silver text-[10px]">▼</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-72 glass rounded-[20px] shadow-card p-2 z-50 pop" onMouseLeave={() => setOpen(false)}>
          <button onClick={() => { onSwitch(other); setOpen(false); }} className="w-full flex items-center gap-3 rounded-sub p-2.5 hover:bg-tangerine-tint text-left">
            <Avatar id={other === "admin" ? "vikram" : "ananya"} size={36} />
            <div className="leading-tight"><div className="text-[11px] text-tangerine font-semibold">Switch to {other === "admin" ? "Admin" : "General User"}</div>
              <div className="font-semibold text-[13px]">{PEOPLE[other === "admin" ? "vikram" : "ananya"].name}</div></div>
          </button>
          <button onClick={() => { onLogout(); setOpen(false); }} className="w-full rounded-sub p-2.5 text-left text-[13px] text-slate2 hover:bg-ink/[.04]">Log out & restart demo</button>
        </div>
      )}
    </div>
  );
}

function StepBar({ step, setStep }) {
  return (
    <div className="flex gap-1 overflow-x-auto no-scrollbar rounded-full bg-ink/[.05] p-1 shadow-[inset_0_1px_2px_rgba(17,24,39,.06)]">
      {STEPS.map((label, i) => {
        const n = i + 1, active = step === n, done = step > n;
        return (
          <button key={label} onClick={() => setStep(n)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all duration-300 ${active ? "bg-white text-ink shadow-[0_4px_14px_-4px_rgba(17,24,39,.2)]" : "text-slate2 hover:text-ink"}`}>
            <span className={`w-5 h-5 rounded-full grid place-items-center text-[10px] ${active ? "bg-tangerine text-white" : done ? "bg-ok text-white" : "bg-ink/[.08]"}`}>{done ? "✓" : n}</span>
            {label}
          </button>
        );
      })}
    </div>
  );
}

function App() {
  const [s, setS] = useState(INITIAL);
  const set = (patch) => setS((st) => ({ ...st, ...(typeof patch === "function" ? patch(st) : patch) }));
  const isAdmin = s.role === "admin";
  const me = isAdmin ? "vikram" : "ananya";
  const go = (n) => {
    // Later steps need the batch loaded and fused; do it silently so any step can be opened directly.
    set((st) => ({ step: n, ...(n >= 2 ? { batch: true } : {}), ...(n >= 3 ? { fused: true } : {}) }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const [toast, setToast] = useState(null);
  const switchRole = (r) => { set({ role: r }); setToast(`Now viewing as ${PEOPLE[r === "admin" ? "vikram" : "ananya"].name} (${r === "admin" ? "Admin" : "General User"})`); setTimeout(() => setToast(null), 2200); };

  if (!s.role) return <Login onLogin={(r) => set({ role: r })} />;

  const nextOk = s.step === 1 ? s.batch : s.step === 2 ? s.fused : true;
  const nextHint = s.step === 1 ? "Load the 8-idea batch to continue" : s.step === 2 ? "Fuse the overlapping ideas to continue" : "";

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pb-16">
      <header className="sticky top-3 z-40 mt-3 glass rounded-[22px] shadow-card px-4 py-3 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-3">
          <img src="assets/adtech-logo.svg" alt="ADTECH" className="h-8" />
          <span className="rounded-full bg-consensus text-white text-[11px] font-extrabold tracking-[.12em] px-3 py-1 pill-glow">RABA 7</span>
          <span className="text-[12px] font-bold text-ink hidden md:inline">× Agent KAI</span>
        </div>
        <div className="order-3 2xl:order-2 w-full 2xl:w-auto 2xl:flex-1 flex justify-center min-w-0">
          <StepBar step={s.step} setStep={go} />
        </div>
        <div className="order-2 2xl:order-3 ml-auto">
          <RoleSwitch role={s.role} onSwitch={switchRole} onLogout={() => setS(INITIAL)} />
        </div>
      </header>

      <main key={s.step} className="mt-8">
        {s.step === 1 && <IntakeHub s={s} set={set} me={me} />}
        {s.step === 2 && <Breakdown s={s} set={set} />}
        {s.step === 3 && <Refine s={s} set={set} />}
        {s.step === 4 && <RiskVault s={s} set={set} me={me} isAdmin={isAdmin} />}
        {s.step === 5 && <PipelinePod s={s} set={set} isAdmin={isAdmin} />}
        {s.step === 6 && <SamplePrototype s={s} set={set} me={me} isAdmin={isAdmin} />}
      </main>

      <footer className="flex items-center justify-between gap-3 mt-8">
        {s.step > 1 ? <Btn kind="ghost" onClick={() => go(s.step - 1)}>← {STEPS[s.step - 2]}</Btn> : <span />}
        {s.step < 6 && (
          <div className="flex items-center gap-3">
            {!nextOk && <span className="text-[12px] text-slate2 hidden sm:inline">{nextHint}</span>}
            <Btn onClick={() => go(s.step + 1)} disabled={!nextOk}>Next: {STEPS[s.step]} →</Btn>
          </div>
        )}
      </footer>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-ink text-white text-[13px] font-semibold px-5 py-2.5 shadow-card pop">{toast}</div>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
