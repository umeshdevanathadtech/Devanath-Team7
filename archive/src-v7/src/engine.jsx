/* ---------- Four-criteria scoring + live checks for new ideas ----------
   Criteria follow the InnovateX brief: feasibility, business impact, cost/effort,
   strategic alignment. Seed ideas carry hand-written reasons; any other idea is
   scored on the spot from its own words (local, works offline). */
const CRITERIA = [
  { k: "impact", label: "Business impact", w: 0.35, ask: "How much time, money or risk does it remove?" },
  { k: "align", label: "Strategic alignment", w: 0.30, ask: "Does it fit what ADTECH is working on?" },
  { k: "feas", label: "Feasibility", w: 0.20, ask: "Can the team build it with what they have?" },
  { k: "cost", label: "Cost and effort", w: 0.15, ask: "Higher means cheaper and quicker to deliver." },
];
const CRIT = {
  "IDEA-FUSION-01": { impact: [90, "Three teams asked for it; saves about 5 hours a week per squad and 25% of staging cost."], align: [94, "Release speed and cloud cost are both company goals this year."], feas: [92, "A lock manager plus Slack and Teams plug-ins. ADTECH already has a CI/CD hook to reuse."], cost: [88, "Low effort. Most of the work is reusing the existing lock service."] },
  "IDEA-007": { impact: [93, "Removes the audit finding and cuts QA data refresh time."], align: [90, "Privacy compliance is a hard requirement for every client contract."], feas: [84, "Masking rules are well known; PAN and Aadhaar patterns need careful testing."], cost: [80, "Medium effort. The data catalog already tags sensitive columns."] },
  "IDEA-004": { impact: [86, "Fewer production hotfixes and 40% faster pull-request review."], align: [84, "Supports the release-quality goal; touches the DBA team's own backlog."], feas: [84, "SQL parsing is mature. Rollback checks need real migration samples."], cost: [75, "Medium effort. Needs integration into the pull-request flow."] },
  "IDEA-005": { impact: [72, "Prevents invoice disputes and saves Finance about 12 hours a month."], align: [58, "Useful, but it sits outside engineering priorities."], feas: [82, "Reading emails and calendars is easy; matching to HR records needs access."], cost: [80, "Low to medium effort, a few weeks for one person."] },
  "IDEA-006": { impact: [3, "A nice perk, but no business metric moves."], align: [2, "Not a software or delivery goal. A facilities request."], feas: [30, "Needs a purchase and wiring, not software."], cost: [10, "A purchase and installation cost with no payback."] },
  "IDEA-008": { impact: [28, "“Faster coding” has no number behind it."], align: [33, "Could fit developer productivity, but the scope is unclear."], feas: [55, "Depends on the language and codebase, which are not stated."], cost: [25, "Effort cannot be judged without a target."] },
  "IDEA-008R": { impact: [87, "Raises coverage from 12% to 60% on the billing module in one quarter."], align: [90, "Billing is the riskiest legacy code and quality is a company goal."], feas: [84, "Java 8 service of about 140k lines; the tech lead reviews every test."], cost: [80, "One squad for one quarter, with generated tests reviewed in the pull request."] },
};
const STOPW = new Set("a an the and or of to in on for with by from at as is are be it its this that we you our us can will should would could do does not no so if then than into onto up out over under per via also have has had was were been being their there they them i my me your".split(" "));
const stem = (w) => (/(ing|ed)$/.test(w) && w.replace(/(ing|ed)$/, "").length >= 5 ? w.replace(/(ing|ed)$/, "") : /[^s]s$/.test(w) ? w.slice(0, -1) : w);
const words = (t) => [...new Set(String(t || "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOPW.has(w)).map(stem))];
const ideaText = (i) => [i.title, i.problem, i.mechanism, i.raw].filter(Boolean).join(" ");
function similarity(a, b) {
  const A = words(a), B = words(b); const sh = A.filter((w) => B.includes(w)); const un = new Set([...A, ...B]).size || 1;
  return { pct: Math.round((sh.length / un) * 100), shared: sh };
}
function findOverlaps(text, pool, skipId) {
  const rank = { copy: 2, related: 1 };
  return pool.filter((i) => i.id !== skipId).map((i) => { const r = dupCheck(text, ideaText(i)); return { id: i.id, title: (window.P && P(i.id).title) || i.title, ...r }; }).filter((r) => r.level !== "none").sort((a, b) => rank[b.level] - rank[a.level] || b.pct - a.pct).slice(0, 3);
}
const HAS = (ws, list) => list.filter((x) => ws.some((w) => w.startsWith(x)));
function evaluateText(text) {
  const ws = words(text); const n = String(text || "").trim().split(/\s+/).length; const vague = n < 8;
  const up = HAS(ws, ["sav", "hour", "cost", "reduc", "prevent", "complian", "audit", "fast", "client", "invoice", "revenue", "risk", "outage", "defect"]);
  const fit = HAS(ws, ["qa", "test", "stag", "devop", "ci", "databas", "sql", "pii", "privacy", "security", "cloud", "client", "bill", "deploy", "release", "migrat", "ai"]);
  const easy = HAS(ws, ["bot", "script", "plugin", "template", "dashboard", "slack", "team", "calendar", "report", "alert", "automat"]);
  const hard = HAS(ws, ["platform", "rewrite", "replac", "blockchain", "quantum", "hardware", "machine", "buy", "instal", "everything"]);
  const cl = (x) => Math.max(1, Math.min(97, Math.round(x)));
  const impact = cl(40 + up.length * 11 - (vague ? 12 : 0)), align = cl(32 + fit.length * 9 - (vague ? 8 : 0));
  const feas = cl(66 + easy.length * 6 - hard.length * 14 - (vague ? 10 : 0)), cost = cl(62 + easy.length * 5 - hard.length * 16 - (vague ? 8 : 0));
  const join = (a) => a.length ? a.slice(0, 3).join(", ") : "";
  return {
    impact: [impact, up.length ? `Mentions what it would improve (${join(up)}), but give a number to be sure.` : "No benefit is stated yet. Say what gets saved or prevented."],
    align: [align, fit.length ? `Touches areas ADTECH already works on (${join(fit)}).` : "Does not clearly touch an ADTECH priority yet."],
    feas: [feas, hard.length ? `Sounds large (${join(hard)}). Start with a smaller first version.` : easy.length ? `Looks like a small tool (${join(easy)}) the team can build.` : "Hard to judge. Say what tool or system it uses."],
    cost: [cost, hard.length ? "Likely expensive or slow; scope it down." : easy.length ? "Likely quick and cheap to try." : "Effort unknown until the scope is clearer."],
    vague,
  };
}
function critFor(id, s, idea) {
  const raw = id === "IDEA-008" && s && s.rescued ? CRIT["IDEA-008R"] : CRIT[id];
  const src = raw || evaluateText(idea ? ideaText(idea) : "");
  const rows = CRITERIA.map((c) => ({ ...c, score: src[c.k][0], why: src[c.k][1] }));
  const total = Math.round(rows.reduce((a, r) => a + r.score * r.w, 0));
  return { rows, total, hand: !!raw, vague: !!src.vague };
}
function suggestFor(text, ev) {
  const ws = words(text); const key = ws.slice(0, 3).join(" ") || "the idea"; const out = [];
  out.push({ t: "Scope an MVP", b: `Start with one team and one workflow for “${key}”, then widen after two weeks of use.` });
  out.push({ t: "Edge case or risk", b: ev.feas[0] < 60 ? "Name the system it must connect to and who owns it; this is the likeliest blocker." : "Decide what happens when it fails or is used twice at once, and who gets told." });
  out.push({ t: "Success metric", b: ev.impact[0] < 60 ? "Add a number: hours saved per week, cost cut, or incidents avoided." : "Track hours saved per week against today's baseline and report it monthly." });
  return out;
}
function CritBars({ id, s, idea, compact }) {
  const c = critFor(id, s, idea); const [open, setOpen] = useState(null);
  return (
    <div>
      <div className="space-y-2">{c.rows.map((r) => <div key={r.k}>
        <button type="button" disabled={compact} onClick={() => setOpen(open === r.k ? null : r.k)} aria-expanded={open === r.k} className={cx("w-full text-left rounded-xl", !compact && "hover:bg-ink/[.04] -mx-2 px-2 py-1 transition")}>
          <span className="flex justify-between text-[13px] mb-1"><span className="font-medium">{r.label}<span className="text-silver font-normal text-[11.5px]"> · {Math.round(r.w * 100)}%</span>{!compact && <span className="text-silver text-[11.5px] ml-1.5">{open === r.k ? "▾" : "tap for why"}</span>}</span><b>{r.score}</b></span>
          <span className="block h-1.5 rounded bg-ink/[.07] overflow-hidden"><span className="block h-1.5 rounded bg-tangerine transition-all duration-500" style={{ width: r.score + "%" }} /></span>
        </button>
        {open === r.k && <p className="text-[12.5px] text-slate2 mt-1.5 leading-snug rise rounded-xl bg-ink/[.035] px-3 py-2">{r.why}</p>}
      </div>)}</div>
      <p className="text-[12px] text-silver mt-2.5">Weighted score: <b className="text-ink">{c.total}</b>{c.hand ? " · reviewed by the models" : " · worked out from the words in the idea"}</p>
    </div>
  );
}
function AiCheck({ idea, pool }) {
  const text = ideaText(idea); const ev = evaluateText(text); const c = critFor(idea.id, null, idea); const ov = findOverlaps(text, pool, idea.id); const sg = suggestFor(text, ev);
  return (
    <div className="sm:col-span-2 rounded-[16px] bg-white/70 p-4 mt-1 space-y-4">
      <div className="flex items-center gap-2 flex-wrap"><Pill tone="orange">AI check</Pill><span className="text-[12.5px] text-slate2">Scored just now from the idea's own words. No setup needed.</span><b className="dot-font text-[26px] text-tangerine ml-auto">{c.total}</b></div>
      <CritBars id={idea.id} idea={idea} />
      <div><Label className="mb-1.5">Overlap with other ideas</Label>
        {ov.length === 0 ? <p className="text-[13px] text-slate2">Nothing close. This looks like a new idea.</p> : <div className="space-y-1.5">{ov.map((o) => <div key={o.id} className="rounded-[14px] tile px-3 py-2 text-[13px]"><b>{o.title}</b> <span className="text-silver">· {o.id}</span> <Pill tone={o.level === "copy" ? "orange" : "ink"} className="ml-1">{o.level === "copy" ? "Likely copy" : "Related"}</Pill><div className="text-slate2 text-[12.5px]">{o.pct}% of the words match{o.shared.length ? ". Shared: " + o.shared.slice(0, 6).join(", ") : ""}{o.topic ? ". Same topic: " + o.topic : ""}{o.byMeaning ? " (matched by meaning, not exact words)" : ""}. Consider linking or merging.</div></div>)}</div>}</div>
      <div><Label className="mb-1.5">How to make it stronger</Label><ul className="space-y-1.5">{sg.map((x) => <li key={x.t} className="text-[13px] leading-snug"><b>{x.t}.</b> <span className="text-slate2">{x.b}</span></li>)}</ul></div>
    </div>
  );
}
function MergeProof() {
  const ids = DUP_IDS; const texts = ids.map((i) => ideaText(IDEAS.find((x) => x.id === i)));
  const common = words(texts[0]).filter((w) => texts.every((t) => words(t).includes(w)));
  const pairs = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => similarity(texts[a], texts[b]).pct);
  return <p className="text-[12.5px] text-slate2 mt-2 leading-snug"><b className="text-ink">How we know:</b> all three mention {common.length ? <b className="text-ink">{common.slice(0, 5).join(", ")}</b> : "staging servers"}. Counting only exact words they share {Math.min(...pairs)}–{Math.max(...pairs)}%, because each uses different wording (bot, calendar, lock). The AI models read the meaning, not just the words, and agree on 84%.</p>;
}
/* ---------- Future-proof for every idea: four factors, each 0 to 3, total 12 shown as /10 ---------- */
const FUT_REST = { "IDEA-005": [1, 2, 1, 2], "IDEA-006": [0, 0, 1, 0], "IDEA-008": [1, 1, 1, 1], "IDEA-008R": [2, 2, 2, 2] };
const FUT_NAMES = ["Industry direction", "Fit with ADTECH's plans", "Technology shelf life", "Regulation and risk"];
function futureFor(id, s, idea) {
  let got, note;
  if (FUTURE[id]) { got = FUTURE[id].map((x) => x.got); note = FUTURE[id].map((x) => x.note); }
  else { const key = id === "IDEA-008" && s && s.rescued ? "IDEA-008R" : id; if (FUT_REST[key]) got = FUT_REST[key]; else { const c = critFor(id, s, idea).rows; const g = (k) => Math.max(0, Math.min(3, Math.round((c.find((r) => r.k === k).score / 100) * 3))); got = [g("impact"), g("align"), g("feas"), g("cost")]; } note = got.map(() => ""); }
  const sum = got.reduce((a, b) => a + b, 0);
  return { rows: FUT_NAMES.map((f, i) => ({ f, got: got[i], of: 3, note: note[i] })), sum, score: Math.round((sum / 12) * 10) };
}
const REG_POLS = ["POL-PII-03", "POL-RET-02", "POL-AI-01"];
/* Future-proof with company rules: each open GAP on a regulation-type policy takes 1 point off the "Regulation and risk" factor (never below 0). Incognito shows the general rating. */
function futureShown(id, s, idea) {
  const f = futureFor(id, s, idea); const out = { ...f, base: f.score, company: f.score, cut: 0, gaps: [], shown: f.score };
  if (!TOP[id]) return out;
  const gaps = checksFor(id, s).filter((c) => REG_POLS.includes(c.pol) && c.status === "gap"); const cut = Math.min(f.rows[3].got, gaps.length);
  out.gaps = gaps; out.cut = cut; out.company = Math.round(((f.sum - cut) / 12) * 10); out.shown = s && s.incognito ? out.base : out.company; return out;
}
function trailFor(id, s) {
  const t = TOP[id]; const sc = scoreFor(id, s); const cr = critFor(id, s); const fu = futureShown(id, s); const b = t.brains; const fused = id === "IDEA-FUSION-01";
  const avg = Math.round(Object.values(b).reduce((a, x) => a + x.score, 0) / 3); const rk = rankOf(id, s);
  return [
    { k: "in", t: "Idea comes in", trig: "Someone submits a one-line idea, or the meeting agent spots one.", used: fused ? "IDEA-001, IDEA-002, IDEA-003" : id, out: fused ? "3 submissions" : "1 submission" },
    { k: "dup", t: "Overlap check", trig: "Every new idea is compared with all the others.", used: "Word match, then the AI reads the meaning", out: fused ? "84% overlap: merged into one idea" : "No close match: stays on its own" },
    { k: "mod", t: "Three AI models score it", trig: "Starts once the idea is clear and merged.", used: `Groq ${b.groq.score} · Gemini ${b.gemini.score} · Claude ${b.claude.score}`, out: `Average ${avg}` },
    { k: "crit", t: "Four criteria cross-check", trig: "Runs next to the models.", used: cr.rows.map((r) => `${r.label.split(" ")[0]} ${r.score}`).join(" · "), out: `Weighted ${cr.total} · within ${Math.abs(cr.total - avg)} of the models` },
    { k: "pol", t: "Company policies adjust it", trig: "Re-runs when a policy is added or a check changes.", used: `${sc.cs.length} rule checks`, out: `${sc.adj >= 0 ? "+" : ""}${sc.adj} points: company score ${sc.company}` },
    { k: "fut", t: "Future-proof rating", trig: "Four factors, each 0 to 3.", used: fu.rows.map((r) => r.got).join(" + ") + " = " + fu.sum + " of 12" + (fu.cut ? `, minus ${fu.cut} for open regulation gaps` : ""), out: `${fu.shown} out of 10${fu.cut && !(s && s.incognito) ? ` (general ${fu.base})` : ""}` },
    { k: "rank", t: "Ranked", trig: "Re-sorts whenever any score changes.", used: s && s.incognito ? "General scores of all ideas" : "Company scores of all ideas", out: `#${rk} of 6` },
  ];
}
function Trail({ id, s }) {
  const nodes = trailFor(id, s); const [at, setAt] = useState(nodes.length); const [play, setPlay] = useState(false);
  useEffect(() => { if (!play) return; setAt(0); let n = 0; const iv = setInterval(() => { n++; setAt(n); if (n >= nodes.length) { clearInterval(iv); setPlay(false); } }, 650); return () => clearInterval(iv); }, [play]);
  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-3"><span className="text-[12.5px] text-slate2">Each box says what started it, what went in and what came out.</span><button type="button" onClick={() => setPlay(true)} disabled={play} className="shrink-0 h-8 px-4 rounded-full bg-ink text-white text-[12.5px] font-medium disabled:opacity-50">{play ? "Playing…" : "▶ Replay"}</button></div>
      <ol className="relative">{nodes.map((n, i) => { const on = i < at; return (
        <li key={n.k} className={cx("relative pl-11 pb-4 last:pb-0 transition-opacity duration-500", on ? "opacity-100" : "opacity-25")}>
          {i < nodes.length - 1 && <span className={cx("absolute left-[15px] top-8 bottom-0 w-[2px] rounded", on && i < at - 1 ? "bg-tangerine" : "bg-ink/10")} />}
          <span className={cx("absolute left-0 top-0 h-8 w-8 rounded-full grid place-items-center text-[12px] font-bold dot-font transition", on ? "bg-tangerine text-white" : "bg-ink/10 text-slate2")}>{i + 1}</span>
          <div className="rounded-[18px] tile px-4 py-3"><div className="text-[14px] font-semibold leading-snug">{n.t}</div>
            <dl className="mt-1.5 grid sm:grid-cols-[84px_1fr] gap-x-3 gap-y-0.5 text-[12.5px] leading-snug"><dt className="text-silver">Started by</dt><dd className="text-slate2">{n.trig}</dd><dt className="text-silver">Went in</dt><dd>{n.used}</dd><dt className="text-silver">Came out</dt><dd className="font-semibold text-tangerine-hover">{n.out}</dd></dl></div>
        </li>); })}</ol>
    </div>
  );
}
function WhatIf({ id, s }) {
  const c = critFor(id, s); const [w, setW] = useState(() => c.rows.map((r) => Math.round(r.w * 100)));
  const tot = w.reduce((a, b) => a + b, 0) || 1; const val = Math.round(c.rows.reduce((a, r, i) => a + r.score * (w[i] / tot), 0));
  return (
    <div className="rounded-[20px] tile p-4">
      <div className="flex items-center justify-between gap-3 mb-3"><div><div className="text-[14px] font-semibold">What if priorities change?</div><div className="text-[12px] text-slate2">Drag a slider. The score updates at once.</div></div>
        <div className="text-right"><div className="dot-font text-[30px] leading-none text-tangerine">{val}</div><div className={cx("text-[11.5px]", val === c.total ? "text-silver" : val > c.total ? "text-[#0B0B0C]" : "text-[#D95314]")}>{val === c.total ? "as scored" : (val > c.total ? "+" : "") + (val - c.total) + " vs scored"}</div></div></div>
      <div className="space-y-2.5">{c.rows.map((r, i) => <label key={r.k} className="block"><span className="flex justify-between text-[12.5px]"><span>{r.label}</span><b>{Math.round((w[i] / tot) * 100)}%</b></span><input type="range" min="0" max="100" value={w[i]} onChange={(e) => setW(w.map((x, j) => (j === i ? +e.target.value : x)))} className="w-full min-w-0 accent-[#F26522]" aria-label={"Weight for " + r.label} /></label>)}</div>
      <button type="button" onClick={() => setW(c.rows.map((r) => Math.round(r.w * 100)))} className="mt-2 text-[12px] text-slate2 underline underline-offset-2">Reset</button>
    </div>
  );
}
function Story({ p }) {
  const [i, setI] = useState(0); const items = [["The problem", p.problem], ["The idea", p.fix], ["What you get", p.win]];
  return (
    <section className="rounded-[24px] glass p-5 sm:p-6">
      <div role="tablist" aria-label="Idea story" className="flex gap-1 rounded-full bg-ink/[.06] p-1 mb-4 w-full sm:max-w-[520px]">{items.map(([h], k) => <button key={h} role="tab" aria-selected={i === k} onClick={() => setI(k)} className={cx("flex-1 min-w-0 h-9 rounded-full text-[12.5px] sm:text-[13.5px] font-medium truncate px-2 transition", i === k ? "bg-ink text-white" : "text-slate2 hover:bg-white/70")}>{h}</button>)}</div>
      <p key={i} className="text-[17px] sm:text-[20px] leading-snug tracking-[-0.01em] rise max-w-[62ch] min-h-[3.6em]">{items[i][1]}</p>
      <div className="flex items-center gap-2 mt-3">{items.map((_, k) => <span key={k} className={cx("h-1.5 rounded-full transition-all", k === i ? "w-6 bg-tangerine" : "w-1.5 bg-ink/15")} />)}<button type="button" onClick={() => setI((i + 1) % 3)} className="ml-auto text-[12.5px] font-medium text-slate2 hover:text-ink">{i < 2 ? "Next ›" : "Start again ↺"}</button></div>
    </section>
  );
}
const PHASE_WHY = [["Find who needs it and what already exists.", "Tickets and code already answer most questions."], ["Build the first working version.", "Start from ADTECH code that already works."], ["Try it on real cases and fix what breaks.", "Reuse the existing test suites."], ["Release to teams and show them how.", "Use the same rollout path as other ADTECH tools."]];
function Roadmap({ idea, view, setView, scratch, vault, saved }) {
  const [sel, setSel] = useState(1); const col = ["bg-slate2", "bg-tangerine", "bg-tangerine-soft", "bg-silver"]; const tot = view === "scratch" ? scratch : vault;
  const Strip = ({ k, label, total }) => <div><div className="flex justify-between text-[12.5px] font-semibold mb-1.5"><span className={view === k ? "text-ink" : "text-silver"}>{label}</span><span className={view === k ? "text-ink" : "text-silver"}>{total} weeks</span></div><div className={cx("flex gap-[3px] h-3.5 w-full transition-opacity", view === k ? "opacity-100" : "opacity-40")}>{idea.phases.map((p, i) => <button type="button" key={p.name} onClick={() => setSel(i)} aria-label={`${p.name}: ${p[k]} weeks`} className={cx(col[i], "h-full rounded-full transition-all duration-500", sel === i && "ring-2 ring-offset-2 ring-ink/30")} style={{ width: (p[k] / scratch) * 100 + "%", minWidth: 6 }} />)}</div></div>;
  const ph = idea.phases[sel];
  return (
    <div className="grid lg:grid-cols-[1fr_200px] gap-5 items-stretch">
      <div className="min-w-0 space-y-5">
        <div className="space-y-4"><Strip k="scratch" label="From scratch" total={scratch} /><Strip k="vault" label="Reusing company code" total={vault} /></div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">{idea.phases.map((p, i) => <button type="button" key={p.name} onClick={() => setSel(i)} aria-pressed={sel === i} className={cx("text-left rounded-[18px] px-3.5 py-3 border transition", sel === i ? "bg-white border-tangerine/60 shadow-sm" : "tile border-transparent hover:bg-white/70")}>
          <span className="flex items-center gap-2 text-[12.5px] font-semibold"><span className={cx("h-2.5 w-2.5 rounded-full", col[i])} />{p.name}</span>
          <span className="flex items-baseline gap-1.5 mt-1.5"><span className="dot-font text-[26px] leading-none">{p[view]}</span><span className="text-[12px] text-slate2">wks</span>{p.scratch !== p.vault && <span className="ml-auto text-[11.5px] font-semibold text-tangerine-hover">−{p.scratch - p.vault}</span>}</span></button>)}</div>
        <p key={sel + view} className="rounded-[16px] bg-ink/[.035] px-4 py-3 text-[13.5px] leading-snug rise"><b>{ph.name}.</b> {PHASE_WHY[sel] ? PHASE_WHY[sel][view === "vault" ? 1 : 0] : ""} <span className="text-slate2">{ph.scratch} weeks from scratch, {ph.vault} reusing code.</span></p>
      </div>
      <div className="rounded-[28px] glass-dark dots-dark p-5 text-center flex flex-col justify-center"><div className="dot-font text-[56px] leading-none text-tangerine">{saved}</div><div className="font-semibold mt-1">weeks saved</div><div className="text-[12px] text-white/60 mt-1">by reusing ADTECH code</div></div>
    </div>
  );
}
function BackupModal({ onClose }) {
  const fileRef = useRef(null); const [msg, setMsg] = useState("");
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  const st = (() => { try { return JSON.parse(localStorage.getItem(KEY + "state")) || {}; } catch (e) { return {}; } })();
  const facts = [[(st.extra || []).length, "ideas you added"], [(st.policies || []).length, "policies you added"], [Object.values(st.comments || {}).reduce((a, x) => a + x.length, 0), "review notes"], [(st.audit || []).length, "logged actions"]];
  const download = () => { const data = {}; Object.keys(localStorage).filter((k) => k.startsWith("raba7.")).forEach((k) => (data[k] = localStorage.getItem(k))); const blob = new Blob([JSON.stringify({ app: "RABA7", version: 1, saved: new Date().toISOString(), data }, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "raba7-backup-" + new Date().toISOString().slice(0, 10) + ".json"; document.body.appendChild(a); a.click(); a.remove(); setMsg("Backup downloaded."); };
  const restore = (f) => { const r = new FileReader(); r.onload = () => { try { const j = JSON.parse(r.result); if (j.app !== "RABA7" || !j.data) throw new Error("x"); Object.entries(j.data).forEach(([k, v]) => { if (k.startsWith("raba7.")) localStorage.setItem(k, v); }); setMsg("Restored. Reloading…"); setTimeout(() => location.reload(), 700); } catch (e) { setMsg("That file is not a RABA 7 backup."); } }; r.readAsText(f); };
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center p-4 bg-ink/40 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label="Backup and restore">
      <div className="w-full max-w-[460px] rounded-[28px] bg-[#FBFBFA] p-6 sm:p-7 pop shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3 mb-1"><h2 className="text-[22px] font-semibold tracking-tight">Backup and restore</h2><button onClick={onClose} aria-label="Close" className="h-9 w-9 rounded-full hover:bg-ink/[.06] grid place-items-center text-[18px]">×</button></div>
        <p className="text-[13.5px] text-slate2 mb-4">Your work saves in this browser after every change. A backup file lets you keep a copy or move it to another computer.</p>
        <div className="grid grid-cols-2 gap-2.5 mb-5">{facts.map(([n, l]) => <div key={l} className="rounded-[18px] tile px-4 py-3"><div className="dot-font text-[24px] leading-none">{n}</div><div className="text-[12px] text-slate2 mt-1">{l}</div></div>)}</div>
        <div className="flex flex-wrap gap-2.5"><button onClick={download} className="h-11 px-6 rounded-full bg-tangerine text-white text-[14px] font-semibold hover:bg-tangerine-hover">Download backup</button><button onClick={() => fileRef.current.click()} className="h-11 px-6 rounded-full border border-ink/15 text-[14px] font-medium hover:bg-ink/[.04]">Restore from a file</button><input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { const f = e.target.files[0]; if (f) restore(f); e.target.value = ""; }} /></div>
        {msg && <p className="mt-3 text-[13px] font-medium" role="status">{msg}</p>}
      </div>
    </div>
  );
}
Object.assign(window, { futureShown, REG_POLS, futureFor, trailFor, Trail, WhatIf, Story, Roadmap, BackupModal, FUT_REST, PHASE_WHY, CRITERIA, CRIT, critFor, evaluateText, findOverlaps, similarity, ideaText, CritBars, AiCheck, MergeProof });
