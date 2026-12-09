/* RABA 7 — topics, duplicate criteria, Microsoft market watch, sensitive-data routing. */

/* ---------- Topics (AI grouping by concept) ---------- */
const CONCEPTS = [
  { k: "env", name: "Environments and releases", w: ["staging", "environment", "server", "booking", "book", "reserve", "reservation", "slot", "lock", "teardown", "deploy", "release", "regression", "schedule", "scheduler", "sandbox", "env", "overwrite", "overwritten"] },
  { k: "data", name: "Data and databases", w: ["database", "databases", "sql", "schema", "migration", "migrations", "migrate", "table", "column", "index", "postgres", "query", "rollback"] },
  { k: "priv", name: "Privacy and security", w: ["pii", "privacy", "mask", "masking", "security", "secure", "compliance", "audit", "confidential", "gdpr", "dpdp", "sensitive", "anonymise", "anonymize", "encrypt"] },
  { k: "plan", name: "People and planning", w: ["holiday", "holidays", "leave", "calendar", "client", "clients", "pmo", "roster", "vacation", "capacity", "timesheet", "invoice", "billing"] },
  { k: "work", name: "Workplace", w: ["coffee", "floor", "office", "canteen", "pantry", "desk", "cafeteria", "facilities"] },
  { k: "auto", name: "AI and automation", w: ["ai", "bot", "automate", "automated", "automatic", "assistant", "copilot", "agent", "generate", "generated", "predict"] },
  { k: "qual", name: "Testing and quality", w: ["qa", "test", "tests", "testing", "defect", "defects", "bug", "bugs", "quality", "coverage", "unit"] },
];
const toks = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(Boolean);
const w8 = (c) => c.n - (c.k === "auto" ? 1.5 : c.k === "qual" ? 0.5 : 0);
function conceptHits(text) {
  const tk = new Set(toks(text)); const raw = [...tk];
  return CONCEPTS.map((c) => ({ k: c.k, name: c.name, n: c.w.filter((x) => tk.has(x) || (x.length >= 6 && raw.some((r) => r.length >= 6 && (r.startsWith(x.slice(0, 5)) && x.startsWith(r.slice(0, 5)))))).length })).filter((c) => c.n > 0).sort((a, b) => w8(b) - w8(a));
}
const conceptsOf = (text) => conceptHits(text).slice(0, 3);
function textOfId(id, s) {
  if (id === "IDEA-FUSION-01") return DUP_IDS.map((d) => ideaText(IDEAS.find((x) => x.id === d))).join(" ");
  const i = IDEAS.find((x) => x.id === id); if (i) return ideaText(i);
  const e = ((s && s.extra) || []).find((x) => x.id === id); return e ? e.title + " " + (e.raw || "") : "";
}
const conceptsFor = (id, s) => conceptsOf(textOfId(id, s));
const topicOf = (id, s) => (conceptsFor(id, s)[0] || { k: "other", name: "Other" });

function TopicTags({ tags, max = 2 }) {
  if (!tags.length) return null;
  return <span className="inline-flex flex-wrap gap-1">{tags.slice(0, max).map((c) => <span key={c.k} className="inline-flex items-center rounded-full bg-ink/[.06] text-slate2 px-2 h-[20px] text-[11px] font-medium whitespace-nowrap">{c.name}</span>)}</span>;
}
function TopicFilter({ value, onChange, counts }) {
  const list = CONCEPTS.filter((c) => counts[c.k]);
  return (
    <div className="flex flex-wrap items-center gap-1.5 mb-3" role="group" aria-label="Filter by topic">
      <span className="text-[11.5px] font-semibold uppercase tracking-[.08em] text-silver mr-1">Topic</span>
      {[{ k: "all", name: "All" }, ...list].map((c) => <button key={c.k} onClick={() => onChange(c.k)} aria-pressed={value === c.k} className={cx("h-8 px-3.5 rounded-full text-[12.5px] font-medium transition", value === c.k ? "bg-ink text-white" : "bg-ink/[.05] text-slate2 hover:bg-ink/[.09]")}>{c.name}{c.k !== "all" && <span className="ml-1.5 opacity-60">{counts[c.k]}</span>}</button>)}
    </div>
  );
}

/* ---------- Duplicate criteria ---------- */
const DUP_RULES = [
  { lvl: "copy", name: "Likely copy", tone: "orange", rule: "Word overlap is 50% or more; or the same main topic with 25% overlap; or the same main topic, 3 or more topic words in each idea and 10% overlap." },
  { lvl: "related", name: "Related", tone: "ink", rule: "Word overlap is 14% or more with at least 2 shared words, or the same main topic and 2 or more topic words in each idea." },
  { lvl: "none", name: "Different", tone: "slate", rule: "Anything lower. No flag is shown." },
];
function dupCheck(a, b) {
  const base = similarity(a, b); const ha = conceptHits(a), hb = conceptHits(b);
  const ta = ha[0], tb = hb[0]; const sameTopic = !!(ta && tb && ta.k === tb.k && ta.k !== "auto");
  const topicStrong = sameTopic && ta.n >= 2 && tb.n >= 2; const topicStrong3 = sameTopic && ta.n >= 3 && tb.n >= 3;
  let level = "none";
  if (base.pct >= 50 || (sameTopic && base.pct >= 25) || (topicStrong3 && base.pct >= 10)) level = "copy";
  else if ((base.pct >= 14 && base.shared.length >= 2) || topicStrong) level = "related";
  return { ...base, level, topic: sameTopic ? ta.name : null, byMeaning: level !== "none" && !(base.pct >= 14 && base.shared.length >= 2) };
}
function DupCriteria({ className }) {
  return (
    <details className={cx("group rounded-[18px] tile px-4 py-3 text-[13px]", className)}>
      <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-semibold text-[13.5px]"><span>How duplicates are found</span><span className="text-silver group-open:rotate-180 transition"><Icon n="down" s={16} /></span></summary>
      <ol className="mt-3 space-y-2 text-slate2 leading-snug list-decimal pl-5">
        <li><b className="text-ink">Clean the words.</b> Lower case, drop filler words and words under 3 letters, reduce each word to its stem (booking and books match).</li>
        <li><b className="text-ink">Word overlap.</b> Shared words divided by all different words in both ideas, shown as a percentage with the shared words listed.</li>
        <li><b className="text-ink">Topic check.</b> Every idea is tagged with up to three of seven topics. Two ideas on the same main topic count as related even when they use different words (book and reserve).</li>
        <li><b className="text-ink">Verdict.</b> The three tiers below. The three closest matches are shown.</li>
        <li><b className="text-ink">A person decides.</b> Nothing is merged on its own. The AI models read meaning on top of this check.</li>
      </ol>
      <div className="mt-3 space-y-1.5">{DUP_RULES.map((r) => <div key={r.lvl} className="flex items-start gap-2.5"><span className="w-[88px] shrink-0"><Pill tone={r.tone}>{r.name}</Pill></span><span className="text-slate2 text-[12.5px] leading-snug">{r.rule}</span></div>)}</div>
      <p className="mt-3 text-[12px] text-silver leading-snug">Limits: a short idea has few words to match, and ideas that share common ADTECH terms can look closer than they are. Treat the result as a first look.</p>
    </details>
  );
}

/* ---------- Microsoft market watch ---------- */
const MS_ASOF = "Dec 2026";
const MSL = {
  ade: "https://learn.microsoft.com/azure/deployment-environments/overview-what-is-azure-deployment-environments",
  purview: "https://learn.microsoft.com/purview/ai-microsoft-purview",
  labels: "https://learn.microsoft.com/purview/sensitivity-labels",
  ddm: "https://learn.microsoft.com/azure/azure-sql/database/dynamic-data-masking-overview",
  sdm: "https://azure.microsoft.com/blog/static-data-masking-preview/",
  mig: "https://techcommunity.microsoft.com/blog/microsoftdatamigration/sql-server-migration-reimagined-with-ai-powered-skills/4560829",
};
const COV_TONE = { "Mostly covered": "orange", "Partly covered": "ink", "Not covered": "green", "Not a software idea": "slate", "Unclear until defined": "slate" };
const MSMARKET = {
  "IDEA-FUSION-01": { cov: "Partly covered", ms: [["Azure Deployment Environments", "Creates test and staging environments from project templates, with environment types, a resource group per environment, governance and cost controls. Can run from a pipeline."], ["Workflows in Teams (Power Automate)", "Posts and routes messages in Teams, so booking alerts are possible."]], gap: "These tools create environments. The public pages do not describe a booking calendar for the staging servers you already have, a test-aware lock or a night switch-off tied to your regression runs.", move: "Extend", moveText: "If ADTECH runs on Azure, use Deployment Environments templates for new environments and keep the booking and lock layer as our own.", src: [["Azure Deployment Environments overview", MSL.ade]] },
  "IDEA-007": { cov: "Mostly covered", ms: [["Static data masking (Azure SQL)", "Makes a masked copy of a database for non-production use. The announcement was a preview, so check current availability."], ["Dynamic data masking (Azure SQL)", "Hides values from users without rights. The stored data is not changed, so it is not enough for lower-environment copies."], ["Microsoft Purview", "Finds and labels sensitive data so you know which columns to mask."]], gap: "Strong for Azure SQL. A single flow that finds private fields, refreshes the test copy, blocks unclassified columns and logs the proof across ADTECH's own databases is not described.", move: "Reuse + extend", moveText: "Reuse Microsoft's masking where the data is in Azure SQL. Build only the refresh, the block on unclassified columns and the audit record.", src: [["Dynamic data masking", MSL.ddm], ["Static data masking (preview post)", MSL.sdm], ["Purview data protection", MSL.purview]] },
  "IDEA-004": { cov: "Partly covered", ms: [["Copilot in the SQL extension for VS Code", "Assesses a SQL Server for Azure targets and flags unsupported features. Public preview."], ["Azure Database Migration Service", "Runs the migration itself."], ["GitHub Copilot app modernization", "Helps convert SQL and client code in some migration paths."]], gap: "These assess readiness and convert code. None is described as reviewing ADTECH's own migration scripts against your past hotfixes and incidents.", move: "Extend", moveText: "Use Microsoft's assessment for readiness. Build the reviewer that knows ADTECH's incident history and rollback habits.", src: [["SQL migration with AI skills", MSL.mig]] },
  "IDEA-005": { cov: "Not covered", ms: [["Calendar agent in Microsoft 365 Copilot", "Works on one signed-in user's own calendar from plain instructions. It does not work across mailboxes."], ["Workflows in Teams (Power Automate)", "Can build a custom flow, but no ready holiday sync exists."]], gap: "No public product found that syncs client holidays and leave across a PMO's accounts and calendars.", move: "Build", moveText: "Build on Power Automate or the calendar API so it fits what ADTECH already uses.", src: [] },
  "IDEA-006": { cov: "Not a software idea", ms: [], gap: "A coffee machine is a facilities request, so there is nothing to compare with Microsoft.", move: "Route", moveText: "Send to Workplace and Facilities. Keep it out of the engineering ranking.", src: [] },
  "IDEA-008": { cov: "Unclear until defined", ms: [["Power Apps and Copilot Studio", "Low-code tools for building apps and agents. General product knowledge, not checked against a specific need here."]], gap: "The idea is too short to compare. Define the user and the outcome first.", move: "Rescue first", moveText: "Run the rescue clinic, then compare again.", src: [] },
};
["IDEA-001", "IDEA-002", "IDEA-003"].forEach((k) => (MSMARKET[k] = { ...MSMARKET["IDEA-FUSION-01"], moveText: "Same as the merged booking idea: " + MSMARKET["IDEA-FUSION-01"].moveText.charAt(0).toLowerCase() + MSMARKET["IDEA-FUSION-01"].moveText.slice(1) }));
const MS_BY_TOPIC = {
  env: MSMARKET["IDEA-FUSION-01"], data: MSMARKET["IDEA-004"], priv: MSMARKET["IDEA-007"], plan: MSMARKET["IDEA-005"], work: MSMARKET["IDEA-006"],
  auto: { cov: "Unclear until defined", ms: [["Power Apps and Copilot Studio", "Low-code tools for apps and agents. General product knowledge."]], gap: "Depends on what exactly the automation does.", move: "Define first", moveText: "Say who it is for and what changes, then compare again.", src: [] },
};
function msFor(id, s) {
  if (MSMARKET[id]) return { ...MSMARKET[id], exact: true };
  const t = topicOf(id, s); const m = MS_BY_TOPIC[t.k];
  return m ? { ...m, exact: false, via: t.name } : { cov: "Unclear until defined", ms: [], gap: "No clear Microsoft product matches this topic yet.", move: "Check by hand", moveText: "Ask an owner to confirm before building.", src: [], exact: false };
}
function MicrosoftChip({ id, s }) {
  const m = msFor(id, s);
  return <div className="sm:col-span-2 flex flex-wrap items-center gap-2 text-[13px]"><Label className="mr-1">Microsoft check</Label><Pill tone={COV_TONE[m.cov]}>{m.cov}</Pill><span className="text-slate2 text-[12.5px]">{m.move}{m.exact ? "" : " (by topic)"}</span></div>;
}
function MicrosoftWatch({ id, s }) {
  const m = msFor(id, s);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2"><Pill tone={COV_TONE[m.cov]}>{m.cov}</Pill><span className="text-[13px] text-slate2">Move: <b className="text-ink">{m.move}</b></span></div>
      {m.ms.length > 0 && <div className="grid sm:grid-cols-2 gap-2.5">{m.ms.map(([n, w]) => <div key={n} className="rounded-[16px] tile px-4 py-3"><div className="text-[13.5px] font-semibold leading-snug">{n}</div><div className="text-[12.5px] text-slate2 leading-snug mt-1">{w}</div></div>)}</div>}
      <div className="rounded-[16px] bg-tangerine/[.07] px-4 py-3 text-[13px] leading-snug"><b>What stays ours. </b>{m.gap}</div>
      <p className="text-[13px] leading-snug"><b>Suggested move. </b><span className="text-slate2">{m.moveText}</span></p>
      {m.src.length > 0 && <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px]">{m.src.map(([n, u]) => <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="text-tangerine-hover underline underline-offset-2">{n}</a>)}</div>}
      <p className="text-[11.5px] text-silver leading-snug">Snapshot from public Microsoft pages, {MS_ASOF}.{m.exact ? "" : " Matched by topic: " + (m.via || "") + "."} Preview features and plans change, so confirm current availability before deciding. This is not a procurement recommendation.</p>
    </div>
  );
}

/* ---------- Sensitive data: detect, redact, route to an approved suite ---------- */
const luhn = (s) => { const d = s.replace(/\D/g, ""); if (d.length < 13 || d.length > 16) return false; let sum = 0, alt = false; for (let i = d.length - 1; i >= 0; i--) { let n = +d[i]; if (alt) { n *= 2; if (n > 9) n -= 9; } sum += n; alt = !alt; } return sum % 10 === 0; };
const SENS = [
  { k: "conn", label: "Connection string", sev: "high", tag: "[CONNECTION-STRING]", re: /\b(?:Server|Data Source|Host)=[^;\n]+;[^\n]*?(?:Password|Pwd)=[^;\n]+/gi },
  { k: "key", label: "API key or token", sev: "high", tag: "[SECRET]", re: /\b(?:sk-[A-Za-z0-9_-]{16,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,}|xox[baprs]-[A-Za-z0-9-]{10,})\b|Bearer\s+[A-Za-z0-9._-]{20,}/g },
  { k: "pwd", label: "Password or secret", sev: "high", tag: "[SECRET]", re: /\b(?:password|passwd|pwd|secret|api[_ -]?key|token)\s*[:=]\s*\S+/gi },
  { k: "card", label: "Card number", sev: "high", tag: "[CARD]", re: /(?<!\d)(?:\d[ -]?){13,16}(?!\d)/g, test: luhn },
  { k: "aadhaar", label: "Aadhaar-style ID", sev: "high", tag: "[ID-NUMBER]", re: /(?<!\d)(?:[2-9]\d{3}[\s-]\d{4}[\s-]\d{4}|[2-9]\d{11})(?!\d)/g },
  { k: "pan", label: "PAN number", sev: "high", tag: "[ID-NUMBER]", re: /\b[A-Z]{5}\d{4}[A-Z]\b/g },
  { k: "email", label: "Email address", sev: "medium", tag: "[EMAIL]", re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g },
  { k: "phone", label: "Phone number", sev: "medium", tag: "[PHONE]", re: /(?<!\d)(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/g },
  { k: "mark", label: "Marked confidential", sev: "medium", tag: null, re: /\b(?:strictly confidential|confidential|internal only|do not distribute|under nda)\b/gi },
];
const maskSample = (s) => (s.length <= 6 ? s[0] + "***" : s.slice(0, 2) + "***" + s.slice(-2));
function scanSensitive(text) {
  let t = String(text || ""); const out = [];
  for (const p of SENS) {
    const hits = (t.match(p.re) || []).filter((x) => !p.test || p.test(x)); if (!hits.length) continue;
    out.push({ k: p.k, label: p.label, sev: p.sev, n: hits.length, sample: maskSample(hits[0].trim()), redact: !!p.tag });
    if (p.tag) t = t.replace(p.re, (m) => (!p.test || p.test(m) ? p.tag : m));
  }
  return out;
}
function redactText(text) {
  let t = String(text || "");
  for (const p of SENS) if (p.tag) t = t.replace(p.re, (m) => (!p.test || p.test(m) ? p.tag : m));
  return t;
}
const SUITES = [
  { id: "m365", name: "Microsoft 365 Copilot", by: "Microsoft", how: "Works inside ADTECH's Microsoft 365 tenant, where sensitivity labels and Purview data loss prevention apply.", fit: "Documents, email and sheets with client or personal data" },
  { id: "claude", name: "Claude for Work", by: "Anthropic", how: "A company workspace under ADTECH's own agreement and admin settings, separate from this demo chat.", fit: "Long documents, policy and code review" },
  { id: "aoai", name: "Azure OpenAI in ADTECH's tenant", by: "Microsoft", how: "Models hosted in ADTECH's own Azure subscription, with network and access rules set by ADTECH IT.", fit: "Automations that must stay inside ADTECH's cloud" },
];
function GuardModal({ g, onClose, onAudit }) {
  const [step, setStep] = useState("choose"); const [suite, setSuite] = useState(SUITES[0]); const [copied, setCopied] = useState(false);
  const f = g.findings, high = f.some((x) => x.sev === "high"), canRedact = f.some((x) => x.redact), red = redactText(g.text);
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  const note = "Hand-off note for " + suite.name + "\n\nThe original contained sensitive data, so values were replaced with placeholders. Continue in " + suite.name + " and re-attach the original there.\n\n" + red;
  const done = (kind, extra) => { onAudit(kind + (extra || "") + " (" + f.map((x) => x.label + " x" + x.n).join(", ") + ")"); };
  const Opt = ({ title, body, onClick, primary, disabled }) => <button onClick={onClick} disabled={disabled} className={cx("w-full text-left rounded-[18px] px-4 py-3.5 transition disabled:opacity-40", primary ? "bg-ink text-white hover:bg-ink/90" : "tile hover:-translate-y-px")}><div className="text-[14px] font-semibold">{title}</div><div className={cx("text-[12.5px] leading-snug mt-0.5", primary ? "text-white/70" : "text-slate2")}>{body}</div></button>;
  return (
    <div className="fixed inset-0 z-[95] grid place-items-center p-4 bg-ink/45 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label="Sensitive data found">
      <div className="w-full max-w-[520px] max-h-[92vh] overflow-y-auto rounded-[28px] bg-[#FBFBFA] p-6 sm:p-7 pop shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start gap-3 mb-1"><span className="h-10 w-10 shrink-0 rounded-2xl bg-ink grid place-items-center"><Icon n="shield" s={20} c="#F26522" /></span><div className="flex-1"><h2 className="text-[20px] font-semibold tracking-tight leading-tight">Sensitive data found</h2><p className="text-[13px] text-slate2 mt-0.5">Nothing has been sent or saved yet. Choose how to continue.</p></div><button onClick={onClose} aria-label="Close" className="h-9 w-9 rounded-full hover:bg-ink/[.06] grid place-items-center text-[18px]">×</button></div>
        <div className="mt-4 rounded-[18px] tile divide-y divide-ink/8">{f.map((x) => <div key={x.k} className="flex items-center gap-3 px-4 py-2.5 text-[13px]"><span className="flex-1 min-w-0"><b>{x.label}</b> <span className="text-silver">· {x.n} found</span></span><span className="font-mono text-[12px] text-slate2">{x.sample}</span><Pill tone={x.sev === "high" ? "orange" : "slate"}>{x.sev === "high" ? "High" : "Medium"}</Pill></div>)}</div>
        {step === "choose" && <div className="mt-4 space-y-2.5">
          <Opt primary disabled={!canRedact} title="Redact and continue" body={canRedact ? "Replace the values with placeholders such as [EMAIL], then send." : "Nothing to replace. This text is only marked confidential."} onClick={() => { done("Redacted before sending"); g.onRedact(red); onClose(); }} />
          <Opt title="Use an approved suite" body="Keep the real data out of this chat and continue in ADTECH's approved Microsoft or Claude workspace." onClick={() => setStep("suite")} />
          {!high && <Opt title="Continue as is" body="Only if you are sure this is not confidential. This choice is logged." onClick={() => { done("Sent with a warning"); g.onProceed(); onClose(); }} />}
          {high && <p className="text-[12px] text-slate2 px-1">Secrets, card numbers and ID numbers cannot be sent as they are.</p>}
        </div>}
        {step === "suite" && <div className="mt-4">
          <Label className="mb-2">Approved suites</Label>
          <div className="space-y-2" role="radiogroup">{SUITES.map((x) => <button key={x.id} role="radio" aria-checked={suite.id === x.id} onClick={() => setSuite(x)} className={cx("w-full text-left rounded-[16px] px-4 py-3 transition border", suite.id === x.id ? "border-tangerine bg-tangerine/[.06]" : "border-ink/10 bg-white hover:border-ink/25")}><div className="flex items-center gap-2"><b className="text-[14px]">{x.name}</b><span className="text-[11.5px] text-silver">{x.by}</span></div><div className="text-[12.5px] text-slate2 leading-snug mt-0.5">{x.how}</div><div className="text-[12px] text-silver mt-1">Good for: {x.fit}</div></button>)}</div>
          <div className="flex gap-2.5 mt-4"><button onClick={() => setStep("choose")} className="h-11 px-5 rounded-full border border-ink/15 text-[14px] font-medium hover:bg-ink/[.04]">Back</button><button onClick={() => { done("Handed off to " + suite.name); setStep("note"); }} className="h-11 px-6 rounded-full bg-tangerine text-white text-[14px] font-semibold hover:bg-tangerine-hover flex-1">Prepare hand-off to {suite.name}</button></div>
          <p className="text-[11.5px] text-silver mt-3 leading-snug">Demo: nothing leaves this screen. ADTECH IT decides which suites are approved; this list is a placeholder. In production the hand-off would use the suite's own sign-in and data rules.</p>
        </div>}
        {step === "note" && <div className="mt-4">
          <Label className="mb-2">Hand-off note, sensitive values removed</Label>
          <textarea readOnly value={note} className="w-full h-40 rounded-[16px] tile p-3 text-[12.5px] font-mono leading-snug resize-none outline-none" aria-label="Hand-off note" />
          <div className="flex gap-2.5 mt-3"><button onClick={() => { navigator.clipboard && navigator.clipboard.writeText(note); setCopied(true); }} className="h-11 px-5 rounded-full border border-ink/15 text-[14px] font-medium hover:bg-ink/[.04]">{copied ? "Copied" : "Copy note"}</button><button onClick={() => { g.onSuite && g.onSuite(suite.name, red); onClose(); }} className="h-11 px-6 rounded-full bg-ink text-white text-[14px] font-semibold flex-1">Done</button></div>
        </div>}
      </div>
    </div>
  );
}
Object.assign(window, { CONCEPTS, conceptsOf, conceptsFor, topicOf, TopicTags, TopicFilter, DUP_RULES, dupCheck, DupCriteria, MSMARKET, msFor, MicrosoftChip, MicrosoftWatch, scanSensitive, redactText, SUITES, GuardModal, COV_TONE });
