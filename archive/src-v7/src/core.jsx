const { useState, useEffect, useRef, useMemo } = React;
const SKIN = { 1: "#F1C7A5", 2: "#D9A37E", 3: "#B07850" };
const HAIR = "#1F1A17";

// Stylized, generated avatar (no photos): gradient tile, shoulders, face and a hair style.
function Avatar({ id, size = 36, ring = false }) {
  const p = PEOPLE[id];
  const gid = `av-${id}-${size}`;
  const hair = {
    short: <path d="M13 17c0-6 5-9.5 11-9.5S35 11 35 17c-2-2.5-5-3.5-11-3.5S15 14.5 13 17z" fill={HAIR} />,
    wavy: <path d="M12.5 18c-.5-7 5-10.5 11.5-10.5S36 11 35.5 18c-1.2-1.6-2-3.6-4-3.6-1.4 0-2 1.4-3.6 1.4s-2.4-1.6-4-1.6-2.4 1.6-4 1.6-2.3-1.4-3.7-1.4c-2 0-2.5 2-3.7 3.6z" fill={HAIR} />,
    long: <path d="M12 30V18c0-6.5 5.2-10.5 12-10.5S36 11.5 36 18v12c-1.6-.6-2.6-2-2.6-4v-8c-2.5-2.4-5.5-3.4-9.4-3.4s-6.9 1-9.4 3.4v8c0 2-1 3.4-2.6 4z" fill={HAIR} />,
    bun: <g fill={HAIR}><circle cx="24" cy="6.5" r="4" /><path d="M13 18c0-6 5-10 11-10s11 4 11 10c-2.4-2.6-6-3.8-11-3.8S15.4 15.4 13 18z" /></g>,
  }[p.hair];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={`shrink-0 rounded-[30%] ${ring ? "ring-2 ring-white shadow-card" : ""}`} role="img" aria-label={p.name}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.bg[0]} /><stop offset="1" stopColor={p.bg[1]} />
        </linearGradient>
      </defs>
      <rect width="48" height="48" fill={`url(#${gid})`} />
      {p.hair === "long" && <path d="M12 30V20h24v10c0 3-2 5-4 6H16c-2-1-4-3-4-6z" fill={HAIR} />}
      <path d="M8 48c1-8 7.5-12 16-12s15 4 16 12z" fill="#FFFFFF" opacity=".9" />
      <rect x="20.5" y="27" width="7" height="8" rx="3" fill={SKIN[p.skin]} />
      <ellipse cx="24" cy="20" rx="9.5" ry="10.5" fill={SKIN[p.skin]} />
      {hair}
    </svg>
  );
}

const AvatarStack = ({ ids, size = 28 }) => (
  <div className="flex -space-x-2">
    {ids.map((id) => <Avatar key={id} id={id} size={size} ring />)}
  </div>
);

/* ---------- small helpers ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cx = (...a) => a.filter(Boolean).join(" ");
const P = (id) => PLAIN[id] || {};
const topIds = Object.keys(TOP);
const titleOf = (id) => (P(id).title) || (TOP[id] && TOP[id].title) || id;

const Icon = ({ n, s = 18, c = "currentColor" }) => {
  const d = {
    plus: "M12 5v14M5 12h14", home: "M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z",
    chat: "M5 5h14a1 1 0 011 1v9a1 1 0 01-1 1H10l-5 4v-4a1 1 0 01-1-1V6a1 1 0 011-1z",
    bulb: "M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z",
    search: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4", news: "M5 4h11a1 1 0 011 1v14H6a2 2 0 01-2-2V5a1 1 0 011-1zM17 8h3v9a2 2 0 01-2 2M8 8h6M8 12h6M8 15h4",
    send: "M12 19V5M6 11l6-6 6 6", chev: "M9 6l6 6-6 6", down: "M6 9l6 6 6-6", check: "M5 12.5l4.5 4.5L19 7.5",
    side: "M4 5h16v14H4zM9 5v14", spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", x: "M6 6l12 12M18 6L6 18",
    ext: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5", users: "M16 11a3 3 0 100-6M8 11a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M16 15c3 0 6 1.6 6 5",
    lock: "M7 11V8a5 5 0 0110 0v3M5 11h14v9H5z", shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", doc: "M7 3h7l4 4v14H7zM14 3v4h4", play: "M8 5v14l11-7z", menu: "M4 7h16M4 12h16M4 17h16", back: "M15 6l-6 6 6 6", copy: "M9 9h10v10H9zM5 15V5h10",
  }[n];
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
};

const Logo = ({ h = 22 }) => <img src="assets/adtech-logo.svg" alt="ADTECH" style={{ height: h }} />;
const Spark = ({ s = 20 }) => (
  <span className="inline-grid place-items-center rounded-full bg-tangerine text-white font-bold" style={{ width: s + 10, height: s + 10, fontSize: s * .6 }}>7</span>
);

const MODELS = {
  claude: { name: "Claude", dot: "bg-claude", note: "careful and practical", color: "#F26522" },
  gemini: { name: "Gemini", dot: "bg-gemini", note: "looks ahead", color: "#0B0B0C" },
  groq: { name: "Groq", dot: "bg-groq", note: "fast and number-driven", color: "#8E8E8A" },
};

/* ---------- tiny markdown ---------- */
function inline(s, k) {
  const out = []; const re = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g; let last = 0, m, i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) out.push(<strong key={k + "b" + i} className="font-semibold">{t.slice(2, -2)}</strong>);
    else if (t[0] === "`") out.push(<code key={k + "c" + i} className="font-mono text-[12.5px] bg-ink/[.06] rounded px-1.5 py-0.5">{t.slice(1, -1)}</code>);
    else { const mm = t.match(/\[([^\]]+)\]\(([^)]+)\)/); out.push(<a key={k + "a" + i} href={mm[2]} target="_blank" rel="noreferrer" className="text-tangerine-hover underline decoration-tangerine/30 underline-offset-2 hover:decoration-tangerine">{mm[1]}</a>); }
    last = m.index + t.length; i++;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
function Md({ text }) {
  const blocks = String(text || "").split(/\n{2,}/);
  return <div className="space-y-3.5">{blocks.map((b, i) => {
    const lines = b.split("\n");
    if (lines.every((l) => /^\s*[-•] /.test(l))) return <ul key={i} className="space-y-1.5 pl-1">{lines.map((l, j) => <li key={j} className="flex gap-2.5"><span className="mt-[9px] h-1 w-1 rounded-full bg-silver shrink-0" /><span>{inline(l.replace(/^\s*[-•] /, ""), i + "" + j)}</span></li>)}</ul>;
    if (lines.every((l) => /^\d+\. /.test(l))) return <ol key={i} className="space-y-1.5">{lines.map((l, j) => <li key={j} className="flex gap-2.5"><span className="text-silver tabular-nums w-4 shrink-0">{j + 1}.</span><span>{inline(l.replace(/^\d+\. /, ""), i + "" + j)}</span></li>)}</ol>;
    if (/^#{1,3} /.test(b)) return <h3 key={i} className="text-[17px] font-semibold tracking-tight">{inline(b.replace(/^#+ /, ""), i)}</h3>;
    return <p key={i}>{lines.map((l, j) => <React.Fragment key={j}>{j > 0 && <br />}{inline(l, i + "" + j)}</React.Fragment>)}</p>;
  })}</div>;
}

/* ---------- local answer engine (built from the 8 ideas) ---------- */
const KEYS = [
  ["IDEA-FUSION-01", /stag|test server|booking|\bbook\b|slack|teams|environment|collision|deploy|fusion|orchestrat/i],
  ["IDEA-007", /pii|mask|privacy|personal|customer data|aadhaar|\bpan\b|audit|dpdp|snapshot|clone/i],
  ["IDEA-004", /migrat|database|\bsql\b|alter|index|dba|schema|rollback|hotfix/i],
  ["IDEA-005", /leave|holiday|invoice|\booo\b|finance|billing sheet/i],
  ["IDEA-006", /coffee|espresso|pantry|floor/i],
  ["IDEA-008", /unit test|legacy|old code|ai test|coverage|write tests|tests for/i],
];
const findIdeas = (q) => KEYS.filter(([, re]) => re.test(q)).map(([id]) => id);
const weeks = (t, k) => t.phases.reduce((a, p) => a + p[k], 0);

const tokens = (q) => q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
function searchAll(q) {
  const tk = tokens(q); if (!tk.length) return { ideas: [], news: [], vids: [] };
  const sc = (txt) => tk.reduce((a, w) => a + (txt.toLowerCase().includes(w) ? 1 : 0), 0);
  const f = findIdeas(q);
  const ideas = Object.keys(PLAIN).filter((i) => !MERGED.includes(i)).map((i) => ({ i, s: sc(`${P(i).title} ${P(i).short} ${P(i).problem} ${P(i).fix}`) + (f.includes(i) ? 2 : 0) })).filter((x) => x.s).sort((a, b) => b.s - a.s).map((x) => x.i);
  return { ideas, news: NEWS.filter((n) => sc(`${n.title} ${n.why} ${n.tag}`) || f.includes(n.idea)), vids: VIDEOS.filter((v) => sc(v.title + " " + v.q) || f.includes(v.idea)) };
}
function ideaExplain(id) {
  const p = P(id), t = TOP[id];
  if (MERGED.includes(id)) return `**${p.title}** was one of three similar ideas. RABA 7 joined it with the other two into **${titleOf("IDEA-FUSION-01")}**, so you only review it once.\n\n${P("IDEA-FUSION-01").fix}`;
  let s = `**${p.title}**\n\nThe problem: ${p.problem}\n\nThe idea: ${p.fix}\n\nWhat you get: ${p.win}`;
  if (t) s += `\n\nRABA 7 scored it **${t.confidence}/100** (it can reach **${t.boosted}** with the suggested changes) and ranked it **#${t.rank}**.`;
  if (id === "IDEA-008") s += `\n\nThe first version scored only **${RESCUE.from}/100** because it was vague. After three questions it reached **${RESCUE.to}**.`;
  if (id === "IDEA-006") s += `\n\nThis is a facilities request, so RABA 7 kept it out of the engineering ranking.`;
  if (id === "IDEA-005") s += `\n\nIt is a good, low-effort idea. It just was not in the top three this round.`;
  return s;
}
function pickModel(q, models) {
  if (models.length === 1 && models[0] !== "auto") return models[0];
  if (/future|trend|news|years?|latest|next/i.test(q)) return ["gemini", "it is the one that looks furthest ahead"];
  if (/compare|duplicate|same|merge|number|score|fast|cost/i.test(q)) return ["groq", "this is a numbers question and Groq is the fastest at those"];
  return ["claude", "this needs careful, practical reasoning"];
}

function answer(q, { models = ["auto"], extended = false, ctx = null, search = false } = {}) {
  const text = q.trim(); const steps = []; let body = ""; let table = null; let cols = null; let chips = [];
  const found = findIdeas(text); const id = found[0] || ctx || null;
  const want = (re) => re.test(text);
  steps.push(`Read the question: “${text.length > 70 ? text.slice(0, 67) + "…" : text}”`);
  if (id) steps.push(`Matched it to ${titleOf(id)}`); else steps.push("No single idea named — looking at all eight");

  if (/^(hi|hello|hey|yo)\b/i.test(text) && text.length < 20) {
    body = "Hello! I’m RABA 7. I can explain any of the 8 ideas in plain words, compare them, show the risks, or help you decide what to do first. What would you like to know?";
    chips = ["Which idea should we do first, and why?", "Explain the test-server problem like I’m new here"];
  } else if (models.length > 1) {
    const t = TOP[id] || TOP["IDEA-FUSION-01"]; const tid = t.id;
    steps.push(`Asked ${models.map((m) => MODELS[m].name).join(", ")} the same question separately`, "Put the answers side by side");
    cols = models.map((m) => {
      const b = t.brains[m];
      const lead = { claude: "Here is how I’d make it work in practice.", gemini: "Here is how it holds up over the next few years.", groq: "Here are the numbers and overlaps." }[m];
      return { m, score: b.score, text: `${lead} ${b.note}` };
    });
    body = `All three look at **${titleOf(tid)}**. Where they agree is usually safe to trust; where they differ is worth a conversation.`;
    chips = ["Which one should I trust here?", "What could go wrong with this?"];
  } else if (want(/first|priorit|best|rank|recommend|start with|top|most important|which idea/i) && !want(/compare/i)) {
    steps.push("Ranked the ideas by score, effort and how many people they help");
    body = "I would start in this order:\n\n" + topIds.map((i, n) => `${n + 1}. **${titleOf(i)}** — ${TOP[i].confidence}/100. ${P(i).short}`).join("\n") +
      `\n\nStart with **${titleOf(topIds[0])}**: three teams asked for it, it saves the most time and it is the only one nobody else depends on. Hiding customer data is a close second and has a real deadline behind it (the new Indian privacy rules).`;
    chips = ["Compare the top three ideas", "What could go wrong with the first one?"];
  } else if (want(/compare|versus|\bvs\b|difference|side by side/i)) {
    steps.push("Lined up the top three ideas on the same questions");
    table = { head: ["", ...topIds.map((i) => P(i).title)], rows: [
      ["Score", ...topIds.map((i) => `${TOP[i].confidence} → ${TOP[i].boosted}`)],
      ["Biggest win", ...topIds.map((i) => P(i).win.split(".")[0])],
      ["Time to build", ...topIds.map((i) => `~${weeks(TOP[i], "vault")} weeks reusing company code`)],
      ["Main risk", ...topIds.map((i) => TOP[i].risks[0].risk.replace(/\.$/, ""))],
    ] };
    body = "Here are the top three side by side. The scores in the second line are what each idea can reach if the suggested changes are made.";
    chips = ["Which idea should we do first, and why?", "Show me the plan for the first one"];
  } else if (want(/risk|wrong|danger|fail|safe|problem with|concern/i)) {
    const t = TOP[id] || TOP[topIds[0]]; steps.push(`Pulled the risks and fixes for ${titleOf(t.id)}`);
    body = `Three things could go wrong with **${titleOf(t.id)}**, each with a fix:\n\n` + t.risks.map((r) => `- **${r.risk}** Fix: ${r.fix}`).join("\n");
    chips = ["Show me the plan for it", "Who should work on it?"];
  } else if (want(/how long|weeks|effort|plan|timeline|cost|build|steps/i)) {
    const t = TOP[id] || TOP[topIds[0]]; steps.push("Added up the plan phase by phase, with and without existing code");
    body = `**${titleOf(t.id)}** takes about **${weeks(t, "vault")} weeks** if the team reuses code the company already has, or **${weeks(t, "scratch")} weeks** from scratch.\n\n` +
      t.phases.map((p) => `- **${p.name}:** ${p.vault} week${p.vault > 1 ? "s" : ""} (${p.scratch} from scratch)`).join("\n") +
      `\n\nReusable code: ${t.vault.code.map((c) => `\`${c.repo}\``).join(" and ")}.`;
    chips = ["What could go wrong with this?", "Who should work on it?"];
  } else if (want(/who|team|people|owner|pod|work on/i)) {
    const t = TOP[id] || TOP[topIds[0]]; steps.push("Matched people by skills and free time");
    body = `Original author${t.authors.length > 1 ? "s" : ""}: ${t.authors.map((a) => PEOPLE[a].name).join(", ")}.\n\nBest team to build it:\n\n` + POD.map((p) => `- **${PEOPLE[p.who].name}** (${p.role}) — ${p.bandwidth.toLowerCase()}, ${p.match}% match`).join("\n");
  } else if (want(/meeting|invite|call|transcript|teams|meet\b/i) && !want(/staging|book/i)) {
    steps.push("Looked at how meeting capture works");
    body = "Open **Meeting** in the sidebar and invite RABA 7 to a Teams or Meet call. It listens, writes a live transcript, picks out the pain points people mention, and links each one to an existing idea. You then add them to Intake with one click.";
    chips = ["Which idea should we do first, and why?"];
  } else if (want(/vault|ticket|existing code|reuse/i)) {
    const t = TOP[id] || TOP[topIds[0]]; steps.push("Searched tickets and code for matches");
    body = `For **${titleOf(t.id)}** the company already has:\n\n` + t.vault.tickets.map((k) => `- **${k.id}** — ${k.title}`).join("\n") + "\n\n" + t.vault.code.map((c) => `- Code: \`${c.repo}/${c.path}\` (saves ~${c.weeks} wk)`).join("\n") + "\n\nThe library needs the leader’s approval: members request access, the leader approves (Dashboard → Risks & library).";
  } else if (want(/news|article|video|latest|read|watch|trend|update/i)) {
    const rel = NEWS.filter((n) => !id || n.idea === id).slice(0, 3); steps.push("Looked through the saved articles for this topic");
    body = "Here is some current reading:\n\n" + (rel.length ? rel : NEWS.slice(0, 3)).map((n) => `- [${n.title}](${n.url}) — ${n.src}. ${n.why}`).join("\n") + "\n\nThe **Insights** page has more, including videos.";
  } else if (found.length) {
    body = found.slice(0, 2).map(ideaExplain).join("\n\n---\n\n").replace(/\n\n---\n\n/g, "\n\n");
    chips = ["What could go wrong with this?", "Show me the plan for it"];
  } else {
    body = "I can help with the 8 ideas the team submitted. Try asking things like:\n\n- Which idea should we do first?\n- Explain the database change checker in simple words\n- What could go wrong with hiding customer data?\n- Who should build the test-server booking?\n\nFor general questions about advertising technology, switch on a live connection (see the note under the message box).";
    chips = STARTERS.slice(0, 3).map((s) => s.t);
  }
  let sources = null;
  if (search || want(/news|article|video|search|find|read|watch|latest|trend|update|insight/i)) {
    const r = searchAll(text); const known = { ideas: r.ideas.slice(0, 3), news: r.news.slice(0, 3), vids: r.vids.slice(0, 2) };
    if (known.ideas.length + known.news.length + known.vids.length) { sources = known; steps.push(`Searched ${Object.keys(PLAIN).length - 3} ideas, ${NEWS.length} articles and ${VIDEOS.length} videos`); }
    else if (search) steps.push("Searched ideas, articles and videos — no direct match");
  }
  const auto = models.includes("auto") ? pickModel(text, models) : null;
  if (extended) {
    steps.push("Extended mode: double-checked each claim against the idea’s scores and risks");
    if (id && TOP[id]) body += `\n\n**Going deeper.** The suggested upgrades are:\n\n` + TOP[id].spec.map((s) => `- ${s.up}`).join("\n") + `\n\nThe goal: ${TOP[id].brief.kpi}`;
    else if (!cols && !table) body += "\n\n**Going deeper.** Every number above comes from the scores and notes RABA 7 stored for each idea, not from guesses.";
  }
  return { steps, body, table, cols, chips, sources, auto: auto && auto.length ? { model: auto[0], why: auto[1] } : null };
}

/* ---------- live connection ---------- */
const live = { ok: null };
fetch("/api/status").then((r) => r.json()).then((j) => { live.ok = !!j.live; window.dispatchEvent(new Event("r7live")); }).catch(() => { live.ok = false; });
const CTX = "The user is inside RABA 7, an app that reviews 8 employee ideas. Top ideas: " + "(see app). Explain in plain, simple language.";
function ideaContext(ctxId) {
  const lines = Object.keys(PLAIN).filter((i) => !MERGED.includes(i)).map((i) => `${i}: ${PLAIN[i].title} — ${PLAIN[i].short}${TOP[i] ? ` (score ${TOP[i].confidence}/100)` : ""}`);
  return "The user is inside RABA 7, an app that reviews 8 employee ideas. Answer in plain, simple language, short paragraphs.\n" + lines.join("\n") + (ctxId ? `\nThey are looking at: ${titleOf(ctxId)}.` : "");
}
async function streamLive(history, ctx, onText) {
  const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history, context: ctx }) });
  if (!res.ok || !res.body) throw new Error("server " + res.status);
  const rd = res.body.getReader(), dec = new TextDecoder(); let buf = "", full = "", err = null;
  for (;;) {
    const { value, done } = await rd.read(); if (done) break;
    buf += dec.decode(value, { stream: true }); const evs = buf.split("\n\n"); buf = evs.pop();
    for (const e of evs) {
      const ty = (e.match(/^event: (.*)$/m) || [])[1], dl = (e.match(/^data: (.*)$/m) || [])[1]; if (!dl) continue;
      const d = JSON.parse(dl); if (ty === "delta") { full += d.text; onText(full); } else if (ty === "error") err = d.message;
    }
  }
  if (err && !full) throw new Error(err);
  return full;
}

/* ---------- chat hook: runs one turn with visible thinking ---------- */
function useChat(initial, onChange) {
  const [msgs, setMsgs] = useState(initial || []); const [busy, setBusy] = useState(false);
  const ref = useRef(msgs); const stop = useRef(false);
  const set = (fn) => setMsgs((m) => { const n = fn(m); ref.current = n; return n; });
  useEffect(() => { if (!busy && onChange) onChange(msgs); }, [msgs, busy]);
  const patch = (id, o) => set((m) => m.map((x) => (x.id === id ? { ...x, ...o } : x)));
  async function send(q, opt = {}) {
    if (busy || !q.trim()) return;
    if (!opt.skipGuard && window.__guard) { const f = scanSensitive(q); if (f.length) { window.__guard({ text: q, findings: f, onRedact: (r) => send(r, { ...opt, skipGuard: true, label: undefined }), onProceed: () => send(q, { ...opt, skipGuard: true }),
      onSuite: (name) => { const t = Date.now(); set((m) => [...m, { id: "u" + t, role: "user", text: "Message held back: sensitive data" }, { id: "a" + t, role: "assistant", done: true, src: "built-in", text: "I held this back because it contains **" + f.map((x) => x.label.toLowerCase()).join(", ") + "**. A hand-off note with the values removed is ready to continue in **" + name + "**. I have not sent the original anywhere." }]); } }); return; } }
    setBusy(true); stop.current = false;
    const uid = "u" + Date.now(), aid = "a" + Date.now();
    const history = ref.current.filter((m) => m.text).map((m) => ({ role: m.role, content: m.full || m.text })).concat({ role: "user", content: q });
    set((m) => [...m, { id: uid, role: "user", text: opt.label || q, full: opt.label ? q : undefined }, { id: aid, role: "assistant", text: "", steps: [], thinking: true, t0: Date.now() }]);
    const r = answer(q, opt); const gap = opt.extended ? 650 : 330; const shown = [];
    const useLive = live.ok && !(opt.models && opt.models.length > 1);
    for (const s of r.steps) { if (stop.current) break; await sleep(gap); shown.push(s); patch(aid, { steps: [...shown] }); }
    let final = r.body, src = "built-in", note = null;
    if (useLive) {
      try { final = await streamLive(history, ideaContext(opt.ctx), (t) => patch(aid, { text: t, thinking: false })); src = "live"; }
      catch (e) { note = String(e.message || e); final = r.body; }
    }
    if (src !== "live") {
      patch(aid, { thinking: false, cols: r.cols, table: r.table, sources: r.sources });
      const words = final.split(/(\s+)/); let acc = "";
      for (let i = 0; i < words.length && !stop.current; i += 3) { acc += words.slice(i, i + 3).join(""); patch(aid, { text: acc }); await sleep(18); }
    }
    patch(aid, { text: final, thinking: false, done: true, src, note, chips: r.chips, sources: r.sources, auto: r.auto, cols: r.cols, table: r.table, secs: Math.max(1, Math.round((Date.now() - ref.current.find((x) => x.id === aid).t0) / 1000)), model: (opt.models || ["auto"]) });
    setBusy(false);
  }
  return { msgs, setMsgs: set, busy, send, stop: () => { stop.current = true; }, reset: (m) => set(() => m || []) };
}

Object.assign(window, { searchAll, Avatar, AvatarStack, Icon, Logo, Spark, Md, MODELS, answer, findIdeas, useChat, live, sleep, cx, P, titleOf, topIds, weeks, ideaExplain });
