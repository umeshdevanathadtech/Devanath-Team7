/* ---------- Toasts: tiny confirmations after every action ---------- */
const toast = (text) => window.dispatchEvent(new CustomEvent("r7toast", { detail: text }));
function Toasts() {
  const [list, setList] = useState([]);
  useEffect(() => {
    const h = (e) => { const id = Math.random(); setList((l) => [...l.slice(-2), { id, t: e.detail }]); setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), 3200); };
    window.addEventListener("r7toast", h); return () => window.removeEventListener("r7toast", h);
  }, []);
  return <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[70] flex flex-col items-center gap-2 pointer-events-none" aria-live="polite">{list.map((x) => <div key={x.id} className="toast-in glass-dark rounded-full pl-3 pr-5 py-2.5 flex items-center gap-2.5 text-[13.5px] font-medium max-w-[92vw]"><span className="h-5 w-5 rounded-full bg-tangerine grid place-items-center shrink-0"><Icon n="check" s={11} c="#fff" /></span><span className="truncate">{x.t}</span></div>)}</div>;
}

/* ---------- Command palette (⌘K / Ctrl+K) ---------- */
function Palette({ open, onClose, cmds, ask }) {
  const [q, setQ] = useState(""); const [i, setI] = useState(0); const ref = useRef(null);
  useEffect(() => { if (open) { setQ(""); setI(0); setTimeout(() => ref.current && ref.current.focus(), 30); } }, [open]);
  const list = useMemo(() => { const k = q.trim().toLowerCase(); const m = cmds.filter((c) => !k || (c.label + " " + (c.hint || "")).toLowerCase().includes(k)); return k ? [...m, { label: `Ask RABA 7: “${q.trim()}”`, hint: "Chat", ic: "chat", run: () => ask(q.trim()) }] : m; }, [q, cmds]);
  useEffect(() => setI(0), [q]);
  if (!open) return null;
  const run = (c) => { onClose(); c.run(); };
  const key = (e) => { if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(list.length - 1, x + 1)); } else if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(0, x - 1)); } else if (e.key === "Enter" && list[i]) run(list[i]); else if (e.key === "Escape") onClose(); };
  return (
    <div className="fixed inset-0 z-[80] grid place-items-start justify-items-center pt-[14vh] px-4 bg-ink/40 backdrop-blur-sm" onMouseDown={onClose}>
      <div className="w-full max-w-[560px] glass-strong rounded-[28px] overflow-hidden pop" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-label="Command palette">
        <div className="flex items-center gap-3 px-6 h-16 border-b border-ink/8"><Icon n="search" s={18} c="#8E8E8A" /><input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} placeholder="Jump to a step, an idea, or ask anything…" className="flex-1 bg-transparent outline-none text-[16px] placeholder:text-silver" /><kbd className="text-[11px] text-silver border border-ink/15 rounded-md px-1.5 py-0.5">esc</kbd></div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {list.length === 0 && <div className="p-6 text-center text-slate2 text-[14px]">Nothing found.</div>}
          {list.map((c, n) => <button key={c.label} onMouseEnter={() => setI(n)} onClick={() => run(c)} className={cx("w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left text-[14.5px]", n === i ? "bg-ink text-white" : "hover:bg-ink/[.04]")}><Icon n={c.ic} s={17} c={n === i ? "#F26522" : "#55555A"} /><span className="flex-1 truncate">{c.label}</span><span className={cx("text-[12px]", n === i ? "text-white/50" : "text-silver")}>{c.hint}</span></button>)}
        </div>
        <div className="px-6 py-3 border-t border-ink/8 text-[12px] text-silver flex gap-4"><span>↑↓ move</span><span>↵ open</span><span>esc close</span></div>
      </div>
    </div>
  );
}

/* ---------- Guided tests: a checklist that ticks itself ---------- */
function Guide({ tasks, go }) {
  const [open, setOpen] = useState(false); const n = tasks.filter((t) => t.done).length;
  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      {open && <div className="glass-dark dots-dark rounded-[28px] w-[min(340px,calc(100vw-40px))] p-6 mb-3 pop">
        <div className="flex items-center justify-between mb-1"><div className="font-semibold text-[16px]">Try it yourself</div><button onClick={() => setOpen(false)} aria-label="Close" className="text-white/50 hover:text-white"><Icon n="x" s={16} /></button></div>
        <p className="text-[13px] text-white/55 mb-4">Do each task once. They tick off by themselves.</p>
        <ul className="space-y-1 max-h-[46vh] overflow-y-auto -mx-2">{tasks.map((t) => <li key={t.label}><button onClick={() => { t.go(); setOpen(false); }} className="w-full flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/10 text-left"><span className={cx("h-5 w-5 rounded-full grid place-items-center shrink-0 border", t.done ? "bg-tangerine border-tangerine" : "border-white/30")}>{t.done && <Icon n="check" s={11} c="#fff" />}</span><span className={cx("text-[13.5px]", t.done && "text-white/45 line-through")}>{t.label}</span></button></li>)}</ul>
      </div>}
      <button onClick={() => setOpen(!open)} className="ml-auto flex items-center gap-2.5 h-12 pl-4 pr-5 rounded-full glass-dark hover:scale-[1.03]" aria-expanded={open}>
        <span className="dot-font text-[20px] text-tangerine leading-none">{n}/{tasks.length}</span><span className="text-[13.5px] font-medium">Try it</span>
      </button>
    </div>
  );
}
Object.assign(window, { toast, Toasts, Palette, Guide });
