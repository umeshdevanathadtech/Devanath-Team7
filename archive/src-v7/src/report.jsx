/* ---------- Reason for every step, and the reasoning document ---------- */
const STEP_WHY = [
  { why: "Before anyone spends time on an idea, RABA 7 needs to know what it is, whether it repeats another idea, and how strong it looks.", how: ["It reads every submission and writes one plain sentence for each.", "It compares ideas with each other. Three test-server ideas overlap by 84%, so they are merged and reviewed once.", "Three AI models score the idea on their own: Groq on memory and overlap, Gemini on market and future, Claude on architecture. RABA 7 blends them.", "It then checks the idea against ADTECH’s policies to give the company score."], out: "One clear summary, a score you can open to see the basis, and a rank." },
  { why: "A score is only useful if the idea can be made stronger. This step shows where the models agree and lets people improve the idea.", how: ["Each model’s score and reason are shown side by side.", "RABA 7 suggests an improvement for each part of the idea. The AI can replace the original, and a person can correct the wording in the same slot. The person’s version wins.", "The score and daily AI cost update as improvements are applied."], out: "A stronger version of the idea, with who changed what." },
  { why: "Most ideas fail for reasons that can be seen early. This step looks six months ahead and says who must handle each risk.", how: ["RABA 7 imagines the idea has failed and lists why.", "Each risk gets an owner: the AI, a person who reviews, or the admin who decides. RABA 7 does not decide privacy or approval calls alone.", "It compares the idea with products on the market and suggests build, buy or mix. The admin makes the final call."], out: "Safeguards with owners, and a build-buy-mix suggestion." },
  { why: "A good idea still needs a realistic plan. This step finds what ADTECH already has, so less is built from scratch.", how: ["RABA 7 searches ADTECH’s tickets, code, models and features and shows where each came from.", "You add the useful items to the plan. The weeks saved come from comparing building from scratch with reusing code.", "It matches people by skill and free time, and the admin confirms the team."], out: "A roadmap, a reuse list and a matched team." },
  { why: "People trust what they can click. A small working version shows the idea in action before any real code is written.", how: ["RABA 7 builds a sample from the improved idea, using sample data only.", "Everything in the demo is safe to try. Nothing touches real servers or data."], out: "A clickable mini version of the idea." },
  { why: "The last step turns the analysis into a decision a person owns.", how: ["The admin sets the status and committee notes record the reasons.", "After approval the plan is tracked with milestones, savings and an activity log."], out: "A decision with a name and a reason beside it." },
];
const fmtScore = (id, s) => { const sc = scoreFor(id, s); return sc; };
function buildReport(id, s, user) {
  const t = TOP[id]; const p = P(id); const sc = scoreFor(id, s); const edits = s.edits || {}; const imp = t.spec.map((x, i) => ({ x, e: edits[id + i] }));
  const hs = HANDLING[id]; const m = MARKET[id]; const add = s.reuseAdd || {}; const picked = Object.keys(add).filter((k) => add[k] && k.startsWith(id));
  const status = s.status[id] || "Under Review"; const cm = (s.comments[id] || []);
  const L = []; const h = (x) => L.push("", x, ""), li = (x) => L.push("- " + x);
  L.push(`# Reasoning document: ${p.title}`, "", `Idea ${id} · prepared for ${user.first || PEOPLE[user.id].name} on ${new Date().toLocaleDateString([], { day: "numeric", month: "long", year: "numeric" })}`, "", `**Status:** ${status} · **Rank:** #${rankOf(id, s)} of 6 · **Company score:** ${sc.company}/100 · **General score:** ${sc.general}/100 · **Future-proof:** ${t.futureProof}/10`);
  h("## At a glance"); L.push(p.short, "", `**Problem.** ${p.problem}`, `**Idea.** ${p.fix}`, `**What you get.** ${p.win}`);
  const why = (n) => { const w = STEP_WHY[n - 1]; h(`**Why this step.** ${w.why}`); L.push("", "**How it works.**", ""); w.how.forEach(li); L.push("", `**What it produces.** ${w.out}`); };
  h("## Step 1 · Overview"); why(1);
  h("**What happened for this idea.**"); li(id === "IDEA-FUSION-01" ? "Three submissions (IDEA-001, 002, 003) overlapped by 84% and were merged into this one." : "No other idea overlapped, so it stands alone.");
  Object.entries(t.brains).forEach(([k, b]) => li(`${BRAINS[k].name} (${BRAINS[k].lens}) scored ${b.score}: ${b.note}`));
  li(`General score ${sc.general}. Company policy checks changed it by ${sc.adj >= 0 ? "+" : ""}${sc.adj} to ${sc.company}.`);
  { const cr = critFor(id, s, null); h("**Four-criteria check.**"); cr.rows.forEach((r) => li(`${r.label}: ${r.score}/100 (${Math.round(r.w * 100)}% of the total). ${r.why}`)); li(`Weighted criteria score: ${cr.total}.`); }
  h("**Process trail.**"); if (TOP[id]) trailFor(id, s).forEach((n, i) => li(`${i + 1}. ${n.t}. Started by: ${n.trig} Went in: ${n.used}. Came out: ${n.out}.`));
  h("**Company policy checks.**"); sc.cs.forEach((c) => li(`${STATUS_LABEL[c.status]}: ${c.rule} (${polName(s, c.pol)})${c.status !== "meets" && c.fix ? ` · To fix: ${c.fix}` : ""}`));
  { const fs = futureShown(id, s); li(`Future-proof: general ${fs.base}/10${fs.cut ? `, company ${fs.company}/10 after ${fs.cut} open regulation gap(s)` : ", no open regulation gaps"}.`); }
  h("**Future-proof basis.**"); FUTURE[id].forEach((x) => li(`${x.f}: ${x.got}/3. ${x.note}`));
  h("## Step 2 · Score and improve"); why(2);
  h("**What happened for this idea.**"); imp.forEach(({ x, e }, i) => { const mode = e && e.mode; li(`Slot ${i + 1}: ${mode === "human" ? `corrected by ${PEOPLE[e.by].name} to “${e.text}” (AI had suggested “${x.up}”)` : mode === "ai" ? `AI suggestion applied: “${x.up}” (original: “${x.base}”)` : `still the original: “${x.base}”. AI suggests “${x.up}”`}`); });
  li(`Estimated AI helper cost about $${t.compute.baseCost} a day for ${t.compute.agents.join(" and ")}.`);
  h("## Step 3 · Risks and market"); why(3);
  h("**What happened for this idea.**"); t.risks.forEach((r, i) => { const hd = hs[i]; const ok = (s.riskOk || {})[id + i]; li(`If ${r.risk.charAt(0).toLowerCase() + r.risk.slice(1)} Safeguard: ${r.fix} Owner: ${BY[hd.by][0]}${hd.ask ? ` · ${hd.ask}: ${ok ? "done" : "not yet"}` : ""}.`); });
  li(`Market view: ${m.products.map((x) => x.name).join(", ")}. RABA 7 suggests: **${m.verdict.call}**. ${m.verdict.why}`);
  h("## Step 4 · Plan and team"); why(4);
  h("**What happened for this idea.**"); li(picked.length ? `${picked.length} items from the ADTECH library were added to the plan.` : "No library items were added to the plan yet.");
  li(`Reusing company code takes ${weeks(t, "vault")} weeks instead of ${weeks(t, "scratch")} (${weeks(t, "scratch") - weeks(t, "vault")} weeks saved).`); li(s.podConfirmed ? "The admin confirmed the team and sent invites." : "The team is matched but not confirmed yet.");
  h("## Step 5 · Demo"); why(5); h("**What happened for this idea.**"); li(s.built[id] ? "A sample prototype was built and tried." : "No prototype was built yet.");
  h("## Step 6 · Decide"); why(6); h("**What happened for this idea.**"); li(`Status: ${status}.`); cm.forEach((c) => li(`${PEOPLE[c.who].name} (${c.tag}): ${c.text}`));
  h("## Who decided what"); li("AI proposed: scores, improvements, risks, matches and the prototype."); li("People decided: " + ([...Object.values(edits).filter((e) => e && e.mode === "human").map(() => "wording corrections"), s.podConfirmed && "team confirmation", status !== "Under Review" && "the final status"].filter(Boolean).join(", ") || "nothing yet. Decisions will be listed here."));
  L.push("", "---", "Generated by RABA 7. Policy documents and ADTECH sources in this demo are sample data.");
  return L.join("\n");
}
const mdToHtml = (md) => "<!doctype html><meta charset=utf-8><title>Reasoning document</title><style>body{font:15px/1.6 system-ui,sans-serif;max-width:780px;margin:40px auto;padding:0 20px;color:#111827}h1{font-size:28px;line-height:1.2}h2{font-size:20px;margin-top:32px;border-bottom:1px solid #ddd;padding-bottom:6px}li{margin:4px 0}hr{margin-top:32px}</style>" + md.split("\n").map((l) => { const b = (x) => x.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/&/g, "&amp;"); if (l.startsWith("# ")) return "<h1>" + b(l.slice(2)) + "</h1>"; if (l.startsWith("## ")) return "<h2>" + b(l.slice(3)) + "</h2>"; if (l.startsWith("- ")) return "<li>" + b(l.slice(2)) + "</li>"; if (l === "---") return "<hr>"; return l.trim() ? "<p>" + b(l) + "</p>" : ""; }).join("\n");
function ReportPage({ s, user, id, go }) {
  const md = buildReport(id, s, user); const t = TOP[id]; const done = [s.wstep > 1 || s.opened, !!Object.values(s.improved).some(Boolean), !!s.vaultSeen, !!s.podConfirmed, !!s.built[id], (s.status[id] || "Under Review") !== "Under Review"];
  const file = "reasoning-" + id.toLowerCase() + ".md";
  const dl = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([md], { type: "text/markdown" })); a.download = file; a.click(); toast("Downloaded " + file); };
  const pr = () => { const w = window.open("", "_blank"); if (!w) { toast("Allow pop-ups to print"); return; } w.document.write(mdToHtml(md)); w.document.close(); w.focus(); setTimeout(() => w.print(), 300); };
  return (
    <Page wide>
      <Eyebrow>Reasoning document</Eyebrow>
      <h1 className="text-[32px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.12] mb-3">Why RABA 7 did what it did.</h1>
      <p className="text-slate2 text-[16px] max-w-[62ch] mb-6">Every step, the reason behind it, and what happened to this idea. It updates as you finish steps.</p>
      <div className="flex flex-wrap gap-3 mb-6"><Btn kind="orange" onClick={dl}>Download (.md)</Btn><Btn kind="dark" onClick={pr}>Print or save as PDF</Btn><Btn kind="ghost" onClick={() => { navigator.clipboard && navigator.clipboard.writeText(md); toast("Copied"); }}>Copy text</Btn><Btn kind="ghost" onClick={() => go(6)}>Back to the idea</Btn></div>
      <div className="grid xl:grid-cols-[1fr_300px] gap-6 items-start">
        <article className="rounded-[28px] glass p-6 sm:p-10 doc"><Md text={md} /></article>
        <aside className="rounded-[24px] glass p-5 xl:sticky xl:top-6"><Label className="mb-3">Steps completed</Label><ol className="space-y-2.5">{STEPS6.map((x, i) => <li key={x.id} className="flex items-center gap-3 text-[13.5px]"><span className={cx("h-6 w-6 rounded-full grid place-items-center text-[11px] font-bold", done[i] ? "bg-tangerine text-white" : "bg-ink/10 text-slate2")}>{done[i] ? "✓" : i + 1}</span><span className={done[i] ? "font-medium" : "text-slate2"}>{x.short}</span></li>)}</ol></aside>
      </div>
    </Page>
  );
}
/* shown at the bottom of every step */
function StepWhy({ n }) {
  const w = STEP_WHY[n - 1];
  return <Acc title="Why this step works this way" meta="The reason, in plain words"><p className="text-[14.5px] leading-relaxed mb-3">{w.why}</p><ul className="space-y-1.5 text-[13.5px] leading-relaxed">{w.how.map((x, i) => <li key={i} className="flex gap-2.5"><span className="mt-[9px] h-1 w-1 rounded-full bg-tangerine shrink-0" />{x}</li>)}</ul><p className="text-[13.5px] mt-3"><b>You get: </b>{w.out}</p></Acc>;
}
Object.assign(window, { STEP_WHY, buildReport, ReportPage, StepWhy });
