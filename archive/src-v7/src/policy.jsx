/* ---------- Company policies, score basis, incognito mode ---------- */
const POLICIES = [
  { id: "POL-PII-03", name: "Data Privacy & PII Handling", owner: "Security & Privacy", ver: "v3.2", updated: "Aug 2026", pages: 14, ideas: ["IDEA-007", "IDEA-004", "IDEA-FUSION-01"], summary: "How customer personal data is stored, copied, masked and shared.",
    rules: ["Customer PII (email, phone, PAN, Aadhaar) must not exist unmasked outside production.", "Masking must be irreversible in test copies.", "Free-text fields must be reviewed by the data owner before a masking rule goes live."] },
  { id: "POL-ENV-02", name: "Test Environment Access & Usage", owner: "Platform Engineering", ver: "v2.1", updated: "Jun 2026", pages: 8, ideas: ["IDEA-FUSION-01"], summary: "Who may use, book and deploy to shared test servers.",
    rules: ["Every shared test environment must have a named owner at all times.", "Only the owner may deploy to a booked environment.", "Emergency access must be approved by an on-call lead and logged."] },
  { id: "POL-CHG-05", name: "Change Management & Database Changes", owner: "Database Engineering", ver: "v5.0", updated: "Jul 2026", pages: 11, ideas: ["IDEA-004"], summary: "How production changes are reviewed, approved and rolled back.",
    rules: ["Every production database change must have a tested rollback.", "High-risk changes (locking a large table) need DBA approval before merge."] },
  { id: "POL-FIN-01", name: "Cloud Cost Governance", owner: "Finance & DevOps", ver: "v1.4", updated: "May 2026", pages: 6, ideas: ["IDEA-FUSION-01"], summary: "Limits on idle non-production cloud spend.",
    rules: ["Idle non-production resources must shut down within 12 hours."] },
  { id: "POL-SEC-07", name: "Secure Development & Code Review", owner: "Security Engineering", ver: "v4.3", updated: "Jul 2026", pages: 18, ideas: ["IDEA-FUSION-01", "IDEA-007", "IDEA-004"], summary: "Code review, secrets and service-account rules.",
    rules: ["All code needs peer review before it is merged.", "Bots that use chat or CI tokens must run on least-privilege service accounts."] },
  { id: "POL-AI-01", name: "Responsible Use of AI", owner: "AI Governance", ver: "v1.1", updated: "Sep 2026", pages: 9, ideas: ["IDEA-FUSION-01", "IDEA-007", "IDEA-004"], summary: "Where AI may act alone and where a person must decide.",
    rules: ["AI may not make an access or approval decision without human review.", "AI-written code or scripts must be read by an engineer before use."] },
  { id: "POL-VEN-02", name: "Third-party Tool & Vendor Onboarding", owner: "Procurement & Security", ver: "v2.0", updated: "Apr 2026", pages: 7, ideas: ["IDEA-007", "IDEA-FUSION-01", "IDEA-004"], summary: "Security review needed before a vendor tool touches ADTECH data.",
    rules: ["Any tool that reads ADTECH schemas or data needs a vendor security review."] },
  { id: "POL-RET-02", name: "Data Retention & Deletion", owner: "Legal & Data", ver: "v2.2", updated: "Mar 2026", pages: 5, ideas: ["IDEA-007"], summary: "How long copies of data may be kept.",
    rules: ["Masked or unmasked copies of production data in test must be deleted within 30 days."] },
];
/* checks: how each idea measures up to a rule. status: meets | partial | gap */
const CHECKS = {
  "IDEA-FUSION-01": [
    { pol: "POL-ENV-02", rule: "Every shared test environment must have a named owner at all times.", status: "meets", why: "Every booking records who has the server.", fix: "" },
    { pol: "POL-ENV-02", rule: "Only the owner may deploy to a booked environment.", status: "meets", why: "The deploy lock blocks everyone else.", fix: "" },
    { pol: "POL-ENV-02", rule: "Emergency access must be approved by an on-call lead and logged.", status: "meets", why: "The override is limited to on-call leads and goes into the activity log.", fix: "" },
    { pol: "POL-FIN-01", rule: "Idle non-production resources must shut down within 12 hours.", status: "partial", why: "Bookings expire after 2 hours, but servers nobody booked can still run all night.", fix: "Add auto-shutdown for unbooked servers using the in-house idle-server-detector model.", who: "DevOps" },
    { pol: "POL-AI-01", rule: "AI may not make an access or approval decision without human review.", status: "gap", why: "The bot releases someone’s booking on its own when a test goes quiet.", fix: "Let the owner confirm or extend before release, and have a lead review the weekly list.", who: "Platform lead" },
    { pol: "POL-SEC-07", rule: "Bots that use chat or CI tokens must run on least-privilege service accounts.", status: "partial", why: "The existing booking command uses a shared token.", fix: "Move the bot to its own service account with booking-only rights.", who: "Security Engineering" },
  ],
  "IDEA-007": [
    { pol: "POL-PII-03", rule: "Customer PII (email, phone, PAN, Aadhaar) must not exist unmasked outside production.", status: "meets", why: "The copy stops if any column is unchecked.", fix: "" },
    { pol: "POL-PII-03", rule: "Masking must be irreversible in test copies.", status: "meets", why: "Fake values cannot be turned back into real ones.", fix: "" },
    { pol: "POL-PII-03", rule: "Free-text fields must be reviewed by the data owner before a masking rule goes live.", status: "gap", why: "The pattern cleaner for free-text notes goes live without a named data owner signing off.", fix: "Add an approval step: the data owner approves the free-text list before it is switched on.", who: "Data owner" },
    { pol: "POL-RET-02", rule: "Masked or unmasked copies of production data in test must be deleted within 30 days.", status: "gap", why: "The plan does not delete old masked copies.", fix: "Add a 30-day expiry to the restore step.", who: "Data team" },
    { pol: "POL-AI-01", rule: "AI may not make an access or approval decision without human review.", status: "meets", why: "A person confirms the private-column list.", fix: "" },
    { pol: "POL-VEN-02", rule: "Any tool that reads ADTECH schemas or data needs a vendor security review.", status: "meets", why: "Built on ADTECH’s own scanner, so no new vendor.", fix: "" },
  ],
  "IDEA-004": [
    { pol: "POL-CHG-05", rule: "Every production database change must have a tested rollback.", status: "partial", why: "AI drafts the undo script, but nothing tests it before the change.", fix: "Run the undo script on a copy in the review check, and show the result.", who: "Database Engineering" },
    { pol: "POL-CHG-05", rule: "High-risk changes (locking a large table) need DBA approval before merge.", status: "gap", why: "The bot blocks a risky change but does not ask a DBA to approve it.", fix: "When blocked, request DBA approval in the pull request.", who: "DBA team" },
    { pol: "POL-SEC-07", rule: "All code needs peer review before it is merged.", status: "meets", why: "It adds a check to the existing review.", fix: "" },
    { pol: "POL-AI-01", rule: "AI-written code or scripts must be read by an engineer before use.", status: "partial", why: "The undo script is drafted by AI and can be merged without a named reader.", fix: "Require a named engineer to approve the undo script.", who: "Database Engineering" },
  ],
};
const FUTURE = {
  "IDEA-FUSION-01": [
    { f: "Industry direction", got: 3, of: 3, note: "Teams are moving to short-lived or booked test environments (see the Plane, Upsun and New Stack articles)." },
    { f: "Fit with ADTECH’s plans", got: 3, of: 3, note: "Release 4.13 hardening and the 2027 cost-down both need it." },
    { f: "Technology shelf life", got: 2, of: 3, note: "Booking on shared servers is a bridge. Fresh copies per change may replace it in a few years." },
    { f: "Regulation and risk", got: 3, of: 3, note: "No new rules affect it. Audit logging already fits." },
  ],
  "IDEA-007": [
    { f: "Industry direction", got: 3, of: 3, note: "Masking test data is now standard practice." },
    { f: "Fit with ADTECH’s plans", got: 3, of: 3, note: "It closes SEC-AUDIT-109 and helps Q4 audit readiness." },
    { f: "Technology shelf life", got: 2, of: 3, note: "Masking tools are getting cheaper, so ADTECH’s own version needs to stay small." },
    { f: "Regulation and risk", got: 3, of: 3, note: "India’s data protection rules get stricter and give companies until May 2027." },
  ],
  "IDEA-004": [
    { f: "Industry direction", got: 2, of: 3, note: "Gemini notes database change checking is becoming common. Keep it lean." },
    { f: "Fit with ADTECH’s plans", got: 3, of: 3, note: "The campaign reporting rebuild changes many big tables." },
    { f: "Technology shelf life", got: 2, of: 3, note: "Rule checks age well. The AI undo-script writer will need updates as models change." },
    { f: "Regulation and risk", got: 1, of: 3, note: "No direct rule, but production incidents carry audit questions." },
  ],
};
const EFFECT = { meets: 1, partial: -2, gap: -4, verify: -1 };
const STATUS_LABEL = { meets: "Meets", partial: "Partly", gap: "Gap", verify: "To verify" };
const allPolicies = (s) => [...POLICIES, ...(s.policies || [])];
const polName = (s, id) => (allPolicies(s).find((p) => p.id === id) || {}).name || id;
function checksFor(id, s) {
  const fix = s.polFix || {};
  const base = (CHECKS[id] || []).map((c) => { const key = id + "|" + c.pol + "|" + c.rule; return { ...c, key, src: "sample", auto: c.status, status: fix[key] || c.status }; });
  const up = (s.policies || []).filter((p) => p.ideas.includes(id)).flatMap((p) => p.rules.map((r) => { const key = id + "|" + p.id + "|" + r; return { pol: p.id, rule: r, key, src: "uploaded", auto: "verify", status: fix[key] || "verify", why: "This is a rule from a policy you added. RABA 7 cannot tell yet whether the idea meets it.", fix: "A person marks it Meets, Partly or Gap after reading the idea.", who: "Admin" }; }));
  return [...base, ...up];
}
function scoreFor(id, s) {
  const t = TOP[id]; const cs = checksFor(id, s); const adj = cs.reduce((a, c) => a + EFFECT[c.status], 0);
  const general = t.confidence; const company = Math.max(1, Math.min(99, general + adj));
  const n = (k) => cs.filter((c) => c.status === k).length;
  return { general, company, adj, cs, shown: s.incognito ? general : company, counts: { meets: n("meets"), partial: n("partial"), gap: n("gap"), verify: n("verify") } };
}
const REST_SCORES = { "IDEA-005": 71, "IDEA-006": 9 };
const rankedTop = (s) => [...topIds].sort((a, b) => scoreFor(b, s).shown - scoreFor(a, s).shown || TOP[a].rank - TOP[b].rank);
const rankOf = (id, s) => rankedTop(s).indexOf(id) + 1;
function fullRanking(s) {
  const top = rankedTop(s).map((id, i) => ({ id, rank: i + 1, score: scoreFor(id, s).shown, title: P(id).title, kind: "top", tag: "Top 3" }));
  const rest = [{ id: "IDEA-008", rank: 4, score: critFor("IDEA-008", s).total, title: s.rescued ? RESCUE.newTitle : "App Idea (too vague)", kind: "rescue", tag: s.rescued ? "Rescued" : "Rescue clinic" },
    { id: "IDEA-005", rank: 5, score: critFor("IDEA-005", s).total, title: P("IDEA-005").title, kind: "rest", tag: "Quick win" }, { id: "IDEA-006", rank: 6, score: critFor("IDEA-006", s).total, title: P("IDEA-006").title, kind: "rest", tag: "Not software" }];
  return [...top, ...rest];
}
const SIcon = ({ k }) => <span className={cx("inline-grid place-items-center h-5 w-5 rounded-full text-[11px] font-bold shrink-0", k === "meets" ? "bg-ink text-white" : k === "gap" ? "bg-tangerine text-white" : "bg-ink/10 text-ink")}>{k === "meets" ? "✓" : k === "gap" ? "✕" : k === "verify" ? "?" : "◐"}</span>;

/* ---------- The "why this number" popup ---------- */
function BasisModal({ basis, s, set, me, isAdmin, onClose, goPolicies }) {
  const { k, id } = basis; const t = TOP[id]; const sc = scoreFor(id, s); const inc = !!s.incognito;
  useEffect(() => { const h = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", h); const o = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { window.removeEventListener("keydown", h); document.body.style.overflow = o; }; }, []);
  const mism = sc.cs.filter((c) => c.status !== "meets");
  const setStatus = (c, v) => { set((st) => ({ polFix: { ...st.polFix, [c.key]: v } })); audit(set, me, `Policy check set to ${STATUS_LABEL[v]}: ${polName(s, c.pol)}`); };
  const used = [...new Set(sc.cs.map((c) => c.pol))];
  const fut = FUTURE[id]; const futSum = fut.reduce((a, x) => a + x.got, 0); const futScore = Math.round((futSum / 12) * 10); const fs = futureShown(id, s);
  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-label={k === "score" ? "How the score is made" : "How the future-proof rating is made"}>
      <div className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full sm:max-w-[920px] max-h-[92vh] sm:max-h-[88vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[#FBFBFA] shadow-[0_30px_90px_-20px_rgba(17,24,39,.55)] pop">
        <div className="sticky top-0 z-10 bg-[#FBFBFA]/95 backdrop-blur px-5 sm:px-8 pt-5 pb-4 border-b border-ink/10 flex items-start gap-4">
          <div className="flex-1 min-w-0"><div className="text-[11.5px] font-semibold uppercase tracking-[.1em] text-tangerine-hover">{k === "score" ? (inc ? "Incognito · general view" : "Company view") : "Future-proof rating"}</div><h2 className="text-[20px] sm:text-[24px] font-semibold tracking-tight leading-snug">{P(id).title}</h2></div>
          <button onClick={onClose} aria-label="Close" className="h-9 w-9 shrink-0 rounded-full grid place-items-center hover:bg-ink/[.06]"><Icon n="x" s={18} /></button>
        </div>
        <div className="px-5 sm:px-8 py-6 space-y-6">
        {k === "score" ? <>
          <div className="grid sm:grid-cols-[auto_1fr] gap-5 items-center">
            <div className={cx("rounded-[24px] px-7 py-5 text-center", inc ? "glass-dark dots-dark text-white" : "tile")}><div className="dot-font text-[64px] leading-none text-tangerine">{sc.shown}</div><div className={cx("text-[12px] mt-1", inc ? "text-white/60" : "text-slate2")}>{inc ? "general score" : "company score"}</div></div>
            <div><div className="flex items-center gap-3 flex-wrap"><Switch on={inc} onChange={(v) => { set({ incognito: v }); toast(v ? "Incognito on: general view" : "Incognito off: company view"); }} label="Incognito mode" /><span className="text-[13px] text-slate2">{inc ? "You see the general score, as an outsider would. Policy gaps are listed below." : "Turn on to see the general score and where this idea does not match company policy."}</span></div>
              <p className="text-[14px] mt-3"><b>{sc.general}</b> general score {sc.adj >= 0 ? "+" : "−"} <b>{Math.abs(sc.adj)}</b> from {sc.cs.length} company policy checks = <b className="text-tangerine-hover">{sc.company}</b> company score.</p></div>
          </div>
          <section><Label className="mb-3">1 · The general score: three AI models</Label>
            <div className="space-y-3">{Object.entries(t.brains).map(([m, b]) => <div key={m}><div className="flex justify-between text-[13.5px] mb-1"><span className="flex items-center gap-2 font-medium"><span className="h-2.5 w-2.5 rounded-full" style={{ background: MODELS[m].color }} />{BRAINS[m].name}<span className="text-silver font-normal text-[12px]">{BRAINS[m].lens}</span></span><b>{b.score}</b></div><div className="h-1.5 rounded bg-ink/[.07]"><div className="h-1.5 rounded" style={{ width: b.score + "%", background: MODELS[m].color }} /></div><p className="text-[13px] text-slate2 mt-1 leading-relaxed">{b.note}</p></div>)}</div>
            <p className="text-[13px] text-slate2 mt-3 leading-relaxed">RABA 7 compares the three, looks at where they agree, and settles on <b className="text-ink">{sc.general}</b>. It does not know ADTECH’s rules at this point.</p></section>
          {CRIT[id] && <section><Label className="mb-3">Checked on four criteria</Label><CritBars id={id} s={s} /><div className="mt-4"><WhatIf id={id} s={s} /></div></section>}
          {TOP[id] && <section><Label className="mb-3">How this answer was made</Label><Trail id={id} s={s} /></section>}
          {!inc && <section><Label className="mb-3">2 · The company score: your policies</Label>
            <div className="grid grid-cols-4 gap-2 mb-4">{[["meets", "Meets", "+1 each"], ["partial", "Partly", "−2 each"], ["gap", "Gap", "−4 each"], ["verify", "To verify", "−1 each"]].map(([x, l, e]) => <div key={x} className="rounded-[18px] tile px-3 py-3"><div className="flex items-center gap-1.5"><SIcon k={x} /><span className="dot-font text-[22px] leading-none">{sc.counts[x]}</span></div><div className="text-[12px] mt-1.5 font-medium">{l}</div><div className="text-[11px] text-silver">{e}</div></div>)}</div>
            <div className="rounded-[20px] tile divide-y divide-ink/8">{sc.cs.map((c) => <div key={c.key} className="flex items-start gap-3 px-4 py-3"><SIcon k={c.status} /><div className="min-w-0 flex-1"><div className="text-[13.5px] leading-snug">{c.rule}</div><div className="text-[12px] text-silver mt-0.5">{polName(s, c.pol)}{c.src === "uploaded" ? " · added by you" : ""}</div></div>
              {isAdmin ? <select value={c.status} onChange={(e) => setStatus(c, e.target.value)} aria-label="Change this check" className="h-8 rounded-full border border-ink/12 bg-white px-2.5 text-[12px]">{["meets", "partial", "gap", "verify"].map((v) => <option key={v} value={v}>{STATUS_LABEL[v]}</option>)}</select> : <span className="text-[12px] text-slate2 shrink-0">{STATUS_LABEL[c.status]}</span>}</div>)}</div>
            <p className="text-[12.5px] text-slate2 mt-3">{isAdmin ? "A person has the last word: change any check and the company score updates." : "Only the admin changes a check."} Want to see what does not match and how to fix it? Turn on <b className="text-ink">Incognito</b>.</p></section>}
          {inc && <section><Label className="mb-1">2 · Where this idea does not match company policy</Label>
            <p className="text-[13px] text-slate2 mb-3">{mism.length ? `${mism.length} of ${sc.cs.length} checks need attention. Fixing them raises the company score from ${sc.company} to ${Math.min(99, sc.general + sc.cs.length)}.` : "Every check passes."}</p>
            <div className="space-y-3">{mism.map((c) => <div key={c.key} className="rounded-[20px] tile p-4"><div className="flex items-start gap-3"><SIcon k={c.status} /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><b className="text-[13.5px]">{polName(s, c.pol)}</b><Pill tone={c.status === "gap" ? "orange" : "slate"}>{STATUS_LABEL[c.status]} · {EFFECT[c.status]} pts</Pill></div>
              <div className="text-[13px] text-slate2 mt-1 leading-relaxed">“{c.rule}”</div>
              <div className="text-[13px] mt-2 leading-relaxed"><b>Why it does not match: </b>{c.why}</div>
              <div className="mt-2 rounded-xl bg-tangerine/10 px-3.5 py-2.5 text-[13px] leading-relaxed"><b className="text-[#D95314]">What can be done: </b>{c.fix}{c.who && <span className="text-slate2"> · Owner: {c.who}</span>}</div>
              <div className="mt-3">{isAdmin ? <Btn kind="dark" className="!h-8 !px-4 !text-[12.5px]" onClick={() => setStatus(c, "meets")}>Mark as fixed</Btn> : <span className="text-[12.5px] text-slate2">The admin marks it fixed once the change is made.</span>}</div></div></div></div>)}
              {!mism.length && <div className="rounded-[20px] tile p-5 text-[14px]">✓ This idea matches every policy RABA 7 has. Add more policies to check it against.</div>}</div></section>}
          <section className="rounded-[22px] glass p-4 sm:p-5 flex flex-wrap items-center gap-3"><div className="flex-1 min-w-[220px]"><Label className="mb-1">Policies used</Label><div className="flex flex-wrap gap-1.5">{used.map((u) => <Pill key={u}>{polName(s, u)}</Pill>)}</div></div>
            <Btn kind="ghost" className="!h-9 !text-[13px]" onClick={() => { onClose(); goPolicies(); }}>{isAdmin ? "See and add policies" : "See all policies"}</Btn></section>
        </> : <>
          <div className="grid sm:grid-cols-[auto_1fr] gap-5 items-center"><div className="rounded-[24px] tile px-7 py-5 text-center"><div className="dot-font text-[64px] leading-none text-tangerine">{fs.shown}<span className="text-[28px] text-silver">/10</span></div><div className="text-[12px] text-slate2 mt-1">{inc ? "general rating" : "company rating"} · useful in 3 years</div></div>
            <p className="text-[14px] leading-relaxed text-slate2">Gemini looks at the market and how long the idea will stay useful. RABA 7 splits that into four questions and adds them up. The market view is Gemini’s: <i>“{t.brains.gemini.note}”</i></p></div>
          <section><Label className="mb-3">How {futSum} of 12 points become {futScore} out of 10</Label><div className="space-y-3">{fut.map((x) => <div key={x.f} className="rounded-[20px] tile p-4"><div className="flex justify-between text-[14px] font-semibold mb-1.5"><span>{x.f}</span><span>{x.got} / {x.of}</span></div><div className="flex gap-1 mb-2">{Array.from({ length: x.of }, (_, i) => <span key={i} className={cx("h-2 flex-1 rounded-full", i < x.got ? "bg-tangerine" : "bg-ink/[.08]")} />)}</div><p className="text-[13px] text-slate2 leading-relaxed">{x.note}</p></div>)}</div></section>
          <section><Label className="mb-3">With ADTECH policies</Label><div className="rounded-[20px] tile p-4 text-[13.5px] leading-relaxed">{fs.cut > 0 ? <><p><b>{fs.base}</b> general rating − <b>{fs.cut}</b> point{fs.cut > 1 ? "s" : ""} on “Regulation and risk” = <b className="text-tangerine-hover">{fs.company}</b> company rating.</p><ul className="mt-2 space-y-1.5">{fs.gaps.map((g) => <li key={g.key} className="text-slate2"><b className="text-ink">{polName(s, g.pol)}:</b> {g.rule} <i>To fix: {g.fix}</i></li>)}</ul>{inc && <p className="mt-2 text-[12.5px] text-slate2">Incognito shows the general rating. Turn it off to see the company rating.</p>}</> : <p>No open gaps on regulation-type policies (privacy, retention, AI use), so the company rating equals the general rating: <b>{fs.base}</b>.</p>}<p className="text-[12px] text-silver mt-2">Rule: each open gap on a privacy, retention or AI-use policy takes 1 point off the “Regulation and risk” factor (minimum 0). Fix the gap and the point comes back.</p></div></section>
          <section><Label className="mb-3">Evidence to read</Label><Reading id={id} /></section>
        </>}
        </div>
      </div>
    </div>
  );
}

/* ---------- Policies page: all documents, and a place to add more ---------- */
const KEYWORDS = { "IDEA-007": /pii|privacy|mask|personal|aadhaar|pan\b|retention|customer data/i, "IDEA-FUSION-01": /staging|test env|environment|booking|deploy|idle|cost/i, "IDEA-004": /database|migration|schema|sql|rollback|dba/i };
function PoliciesPage({ s, set, me, isAdmin }) {
  const [q, setQ] = useState(""); const [view, setView] = useState(null); const [form, setForm] = useState({ name: "", owner: "", ideas: [], rules: "", file: "" });
  const ups = s.policies || []; const list = allPolicies(s).filter((p) => !q || (p.name + p.owner + p.summary).toLowerCase().includes(q.toLowerCase()));
  const onFile = (f) => { if (!f) return; const r = new FileReader(); const base = f.name.replace(/\.[^.]+$/, "");
    const apply = (text) => { const rules = (text || "").split(/\n|(?<=\.)\s+/).map((x) => x.trim().replace(/^([-*\u2022]\s+|\d+[.)]\s+)/, "")).filter((x) => x.length > 25 && /\b(must|shall|required|should|not allowed|may not)\b/i.test(x)).slice(0, 8);
      const ideas = Object.keys(KEYWORDS).filter((k) => KEYWORDS[k].test(base + " " + (text || ""))); setForm((x) => ({ ...x, name: x.name || base, file: f.name, rules: rules.length ? rules.join("\n") : x.rules, ideas: ideas.length ? ideas : x.ideas })); toast(rules.length ? `Read ${rules.length} rule${rules.length > 1 ? "s" : ""} from ${f.name}` : "File added. Type the rules below, one per line."); };
    if (/\.(txt|md|csv|json)$/i.test(f.name) || f.type.startsWith("text/")) { r.onload = () => apply(String(r.result)); r.readAsText(f); } else apply(""); };
  const add = () => { const rules = form.rules.split("\n").map((x) => x.trim()).filter(Boolean); if (!form.name.trim() || !rules.length || !form.ideas.length) { toast("Add a name, at least one rule, and pick the ideas it applies to"); return; }
    const p = { id: "POL-UP-" + (ups.length + 1), name: form.name.trim(), owner: form.owner.trim() || "Added in RABA 7", ver: "uploaded", updated: new Date().toLocaleDateString([], { month: "short", year: "numeric" }), pages: 0, ideas: form.ideas, rules, summary: form.file ? "From file " + form.file : "Added by hand", uploaded: true, by: me };
    set((st) => ({ policies: [...(st.policies || []), p] })); audit(set, me, `Added policy “${p.name}” (${rules.length} rules). Company scores updated`); setForm({ name: "", owner: "", ideas: [], rules: "", file: "" }); };
  const del = (p) => { set((st) => ({ policies: (st.policies || []).filter((x) => x.id !== p.id) })); audit(set, me, `Removed policy “${p.name}”`); };
  return (
    <Page wide>
      <Eyebrow>Company policies</Eyebrow>
      <h1 className="text-[36px] sm:text-[52px] font-semibold tracking-[-0.035em] leading-[1.12] mb-3">What the idea must follow.</h1>
      <p className="text-slate2 text-[16px] max-w-[62ch] mb-8">RABA 7 checks every idea against these documents. Each rule an idea meets or misses moves its company score. Add your own policies here and the scores update straight away.</p>
      <div className="grid xl:grid-cols-[1fr_420px] gap-6 items-start">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4"><Label>{allPolicies(s).length} documents · {POLICIES.length} sample, {ups.length} added</Label><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search policies…" aria-label="Search policies" className="h-10 w-full sm:w-64 rounded-full border border-ink/12 bg-white/70 px-5 text-[14px] outline-none focus:border-tangerine/60" /></div>
          <div className="grid sm:grid-cols-2 gap-4">{list.map((p) => <div key={p.id} className="rounded-[24px] tile p-5 flex flex-col">
            <div className="flex items-center gap-2 flex-wrap"><span className="font-mono text-[11px] text-silver">{p.id}</span><Pill tone={p.uploaded ? "orange" : "slate"}>{p.uploaded ? "Added" : "Sample"}</Pill><span className="ml-auto text-[11.5px] text-silver">{p.ver}</span></div>
            <h3 className="text-[16px] font-semibold tracking-tight leading-snug mt-2">{p.name}</h3><p className="text-[13px] text-slate2 leading-relaxed mt-1 flex-1">{p.summary}</p>
            <div className="text-[12px] text-slate2 mt-3">{p.owner} · {p.rules.length} rule{p.rules.length > 1 ? "s" : ""} · updated {p.updated}</div>
            <div className="flex flex-wrap gap-1.5 mt-3">{p.ideas.map((i) => <Pill key={i}>{SHORT[i] || i}</Pill>)}</div>
            <div className="flex gap-2 mt-4"><button onClick={() => setView(p)} className="h-8 px-4 rounded-full glass text-[12.5px] font-medium hover:bg-white">Read rules</button>{p.uploaded && isAdmin && <button onClick={() => del(p)} className="h-8 px-4 rounded-full text-[12.5px] font-medium text-slate2 hover:bg-ink/[.06]">Remove</button>}</div></div>)}
            {!list.length && <p className="text-[14px] text-slate2">No policies match.</p>}</div>
        </div>
        <aside className="rounded-[28px] glass p-5 sm:p-6 xl:sticky xl:top-6">
          <Label className="mb-1">Add a policy</Label><div className="text-[18px] font-semibold tracking-tight mb-1">Teach RABA 7 a new rule</div>
          {!isAdmin ? <div className="mt-3"><p className="text-[13.5px] text-slate2 leading-relaxed">Only the admin adds company policies, so scores stay trusted.</p><Btn kind="dark" className="mt-4" onClick={() => audit(set, me, "Asked the admin to add a policy")}>Ask the admin to add one</Btn></div> : <div className="space-y-3 mt-3">
            <label className="block rounded-[18px] border border-dashed border-ink/25 px-4 py-4 text-center text-[13.5px] text-slate2 hover:border-tangerine/60 cursor-pointer"><input type="file" accept=".txt,.md,.csv,.json,.pdf,.doc,.docx" className="sr-only" onChange={(e) => onFile(e.target.files[0])} />{form.file ? <b className="text-ink">{form.file}</b> : <>Choose a file <span className="text-silver">(.txt, .md read automatically; others by name)</span></>}</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Policy name" aria-label="Policy name" className="w-full h-10 rounded-full border border-ink/12 bg-white/80 px-4 text-[14px] outline-none focus:border-tangerine/60" />
            <input value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} placeholder="Owner (optional)" aria-label="Owner" className="w-full h-10 rounded-full border border-ink/12 bg-white/80 px-4 text-[14px] outline-none focus:border-tangerine/60" />
            <div><div className="text-[12.5px] text-slate2 mb-1.5">Applies to</div><div className="flex flex-wrap gap-1.5">{topIds.map((i) => { const on = form.ideas.includes(i); return <button key={i} onClick={() => setForm({ ...form, ideas: on ? form.ideas.filter((x) => x !== i) : [...form.ideas, i] })} aria-pressed={on} className={cx("h-8 px-3.5 rounded-full text-[12.5px] font-medium transition", on ? "bg-ink text-white" : "bg-ink/[.06] text-slate2 hover:bg-ink/10")}>{SHORT[i]}</button>; })}</div></div>
            <textarea value={form.rules} onChange={(e) => setForm({ ...form, rules: e.target.value })} rows={5} placeholder={"One rule per line, for example:\nAll test data must be deleted within 14 days."} aria-label="Rules" className="w-full rounded-[18px] border border-ink/12 bg-white/80 px-4 py-3 text-[13.5px] leading-relaxed outline-none focus:border-tangerine/60 resize-y" />
            <Btn kind="orange" className="w-full" onClick={add}>Add and re-score</Btn>
            <p className="text-[12px] text-silver leading-relaxed">Each new rule starts as “To verify” (−1). Open the score on any idea to mark it Meets, Partly or Gap.</p></div>}
        </aside>
      </div>
      {view && <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-6" role="dialog" aria-modal="true"><div className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={() => setView(null)} /><div className="relative w-full sm:max-w-[640px] max-h-[88vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[#FBFBFA] p-6 sm:p-8 pop">
        <div className="flex items-start gap-3"><div className="flex-1"><div className="font-mono text-[11px] text-silver">{view.id} · {view.ver}</div><h2 className="text-[22px] font-semibold tracking-tight leading-snug">{view.name}</h2><div className="text-[13px] text-slate2 mt-1">{view.owner} · updated {view.updated}{view.pages ? ` · ${view.pages} pages` : ""}</div></div><button onClick={() => setView(null)} aria-label="Close" className="h-9 w-9 rounded-full grid place-items-center hover:bg-ink/[.06]"><Icon n="x" s={18} /></button></div>
        <Label className="mt-6 mb-2">Rules RABA 7 checks</Label><ol className="space-y-2.5">{view.rules.map((r, i) => <li key={i} className="flex gap-3 text-[14px] leading-relaxed"><span className="h-6 w-6 shrink-0 rounded-full bg-tangerine text-white grid place-items-center text-[11px] font-bold mt-0.5">{i + 1}</span>{r}</li>)}</ol>
        <Label className="mt-6 mb-2">Affects</Label><div className="flex flex-wrap gap-1.5">{view.ideas.map((i) => <Pill key={i}>{P(i).title}</Pill>)}</div>
        <p className="text-[12px] text-silver mt-6">{view.uploaded ? "Added in this session." : "Sample document for the demo. Replace it with ADTECH’s real policy file by adding it here."}</p></div></div>}
    </Page>
  );
}
Object.assign(window, { rankedTop, rankOf, fullRanking, POLICIES, CHECKS, FUTURE, scoreFor, checksFor, BasisModal, PoliciesPage, polName, STATUS_LABEL });
