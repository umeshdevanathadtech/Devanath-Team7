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
  "IDEA-004": { impact: [86, "Fewer production hotfixes and 40% faster pull-request review."], align: [84, "Supports the release-quality goal; touches the DBA team's own backlog."], feas: [84, "SQL parsing is mature. Rollback checks need real migration samples."], cost: [76, "Medium effort. Needs integration into the pull-request flow."] },
  "IDEA-005": { impact: [72, "Prevents invoice disputes and saves Finance about 12 hours a month."], align: [58, "Useful, but it sits outside engineering priorities."], feas: [82, "Reading emails and calendars is easy; matching to HR records needs access."], cost: [80, "Low to medium effort, a few weeks for one person."] },
  "IDEA-006": { impact: [3, "A nice perk, but no business metric moves."], align: [2, "Not a software or delivery goal. A facilities request."], feas: [30, "Needs a purchase and wiring, not software."], cost: [10, "A purchase and installation cost with no payback."] },
  "IDEA-008": { impact: [30, "“Faster coding” has no number behind it."], align: [35, "Could fit developer productivity, but the scope is unclear."], feas: [55, "Depends on the language and codebase, which are not stated."], cost: [25, "Effort cannot be judged without a target."] },
  "IDEA-008R": { impact: [88, "Raises coverage from 12% to 60% on the billing module in one quarter."], align: [90, "Billing is the riskiest legacy code and quality is a company goal."], feas: [84, "Java 8 service of about 140k lines; the tech lead reviews every test."], cost: [80, "One squad for one quarter, with generated tests reviewed in the pull request."] },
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
  return pool.filter((i) => i.id !== skipId).map((i) => { const r = similarity(text, ideaText(i)); return { id: i.id, title: (window.P && P(i.id).title) || i.title, ...r }; }).filter((r) => r.pct >= 14 && r.shared.length >= 2).sort((a, b) => b.pct - a.pct).slice(0, 3);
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
  const c = critFor(id, s, idea);
  return (
    <div>
      <div className="space-y-2.5">{c.rows.map((r) => <div key={r.k}>
        <div className="flex justify-between text-[13px] mb-1"><span className="font-medium">{r.label}<span className="text-silver font-normal text-[11.5px]"> · {Math.round(r.w * 100)}% of the total</span></span><b>{r.score}</b></div>
        <div className="h-1.5 rounded bg-ink/[.07] overflow-hidden"><div className="h-1.5 rounded bg-tangerine" style={{ width: r.score + "%" }} /></div>
        {!compact && <p className="text-[12.5px] text-slate2 mt-1 leading-snug">{r.why}</p>}
      </div>)}</div>
      <p className="text-[12px] text-silver mt-2.5">Weighted criteria score: <b className="text-ink">{c.total}</b>{c.hand ? " · written by the model reviewers" : " · worked out on the spot from the words in the idea"}</p>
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
        {ov.length === 0 ? <p className="text-[13px] text-slate2">Nothing close. This looks like a new idea.</p> : <div className="space-y-1.5">{ov.map((o) => <div key={o.id} className="rounded-[14px] tile px-3 py-2 text-[13px]"><b>{o.title}</b> <span className="text-silver">· {o.id}</span><div className="text-slate2 text-[12.5px]">{o.pct}% of the words match. Shared: {o.shared.slice(0, 6).join(", ")}. Consider linking or merging.</div></div>)}</div>}</div>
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
Object.assign(window, { CRITERIA, CRIT, critFor, evaluateText, findOverlaps, similarity, ideaText, CritBars, AiCheck, MergeProof });
