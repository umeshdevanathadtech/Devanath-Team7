# Pages guide

## Page 1 · `index.html`
- **Top bar:** sidebar toggle, ADTECH logo, RABA 7, project name (click to rename, `InnovateX 2026`), Share (intake link and email, copy buttons), search.
- **Sidebar:** Projects (+ New Project), RABA 7 Chat, MS Teams Meeting (join by link or start a call with the pod), AdTech Database & Library (conversational search over code, tickets, meetings). Account switcher at the bottom.
- **KPI cards:** Received 8, Merged 3, Active Unique 6, Needs Attention 2. Clicking Needs Attention filters to IDEA-006 and IDEA-008.
- **Controls:** topic pills (All, Environments, Data & Security, Finance & Ops, Workplace), special views (Merged Ideas, Needs Human Attention), **Rank Top 3 Ideas** (off by default).
- **Rows:** ticket, title, authors, topic, source, status, score, **Open Idea →**. Expand a row for details. IDEA-FUSION-01 shows the merge-flow graphic, the three source ideas, Undo merge and a human-confirmation badge.
- **Open Idea →:** opens a pre-flight prompt (about 3 minutes, four steps). **Start Evaluation →** opens Page 2. Only ideas with a full review (FUSION-01, 007, 004) can be opened.

## Page 2 · `executive-dashboard.html#<idea id>`
- **Header:** back to Page 1, idea switcher, lineage pill, status stepper (Submitted, Under Review, Approved), account switcher, Build Sample Prototype.
- **Step bar:** four steps, Back and Next Step, routing mode toggle (public council vs AdTech Copilot Suite only).
- **KPI ribbon (sticky):** Idea Confidence, Future-Proof, Open Risks, Delivery Timeline, Pod Readiness. All recalculate live.

### Step 1 · Overview
Problem, solution, three rings (policy fit, weeks reused, demand), locked policy list (aligned or gap), **competitive analysis**, live market pulse.

**Competitive analysis:** a three-step coverage scale (Not, Partly, Mostly covered by Microsoft), a card per Microsoft product (what it does today, where it falls short for us), a strip for what stays ADTECH's, and the recommended move (Reuse, Extend, Build). Source: `knowledge/market-watch.md`, snapshot Dec 2026. A person checks current availability.

### Step 2 · Scoring and future-proofing
- Gauges open the five-step derivation drawer (weights, criterion values, formula, disclaimer).
- **AI improvisations:** four per idea, each tuned to a gap in the competitive analysis and showing its **Competitive edge**. Tick to switch on or off, pencil to reword, **Add your own** (counts as +1 score, +0.1 future-proof, tagged Human-added). **Apply Improvisations** applies the ones that are on. Score, policy gaps and risks follow. An edit log records who changed what. Reset returns to the AI draft.
- **Step 3B:** Launch Sample Prototype (staging lock, deploy guard, break-glass override simulator).
- **Live risk reduction:** likelihood by impact grid; risks move to the safe corner when mitigated.

### Step 3 · Database loop
- Loop graphic: AdTech database to this idea to the project manager, and learnings back.
- **Reuse in:** design kit, reusable code, Jira tickets and meetings (click to preview).
- **Impact out:** meeting pain-point match, live project match, **Push Idea to Project Manager** (Admin picks the person, confirms, then Sent, Seen, Accepted; Simulate PM reply; Withdraw).
- **Delivery pipeline:** Gantt with phases, owners, go-live and today markers, scratch comparison. Click a phase for details.

### Step 4 · Pod, approval and kickoff
- Approval ladder: pod confirmed, Admin decision, kickoff sent.
- Pod cards with match ring, skills, workload, Mark confirmed, Remove. Add from the roster. Request all confirmations.
- **Governance:** Approve Idea, Needs Revision, Park Idea (Admin only), committee comment.
- **Planned vs realised impact:** unlocks after approval; Simulate next week.
- **Teams kickoff:** pre-filled prompt, editable, sent only when a person clicks Send & Invite.

## Shared state
Browser `localStorage`: `raba7.exec` (decisions and edits per idea), `raba7.role`. Page 1 reads decisions from Page 2. Clear site data to reset the demo.

## Scoring maths (summary)
- Idea score = weighted sum of four criteria (30, 30, 25, 15 %). Improvisations raise each criterion in proportion to the share switched on; human-added ones add 1 point each.
- Future-proof = weighted sum of four ratings (35, 25, 25, 15 %); each human-added improvisation adds 0.1.
- Delivery weeks = base weeks, plus 0.75 per missing pod member, minus 0.25 per extra (floor base minus 1). Compared with the from-scratch estimate.


## Projects: Dashboard and Chat (Page 1)

Each project has two views. **Chat** is where work starts: a new project opens in Chat first. **Dashboard** is built from the chats: every idea added to the project in a chat appears there. A new project's dashboard is empty and says "This dashboard builds itself from your chats", with an **Open chat** button. InnovateX 2026 is the sample project and starts on its filled dashboard.

In the sidebar (Projects tab) each project lists **Dashboard** and **Chat**, with its chats under Chat. Click Dashboard for the ideas, click Chat (or a chat) to open it, **New chat** starts another, and the search box finds projects and chats. Inside a chat, **Open dashboard** goes to the dashboard, and after you add an idea the chat confirms it and offers the same link.

In the chat you can: start an idea from scratch (two questions, then a draft with a quick score); explore the eight ideas and click **Add to project**; ask about scoring, policies, competitors, merging, risks, the database loop, pods, decisions or "quick win"; attach files (.txt, .md and .csv are read and drafted into an idea; other types are saved by name). The right-hand list shows the information files the answers come from; unticking one stops the chat using it. Answers are rules-based over those files, not a live AI model, and a person decides.

Saving and scale: everything is saved in the browser (**Reset demo data** clears it). The sidebar list scrolls and shows 5 chats per project with "Show all". The idea list shows 100 rows at a time. At most 40 chats per project and 120 messages per chat are saved.

## Teams tab (Page 1 sidebar)
The top card lists what RABA 7 can do in a Microsoft Teams call, each with an on/off switch: **Join a call from a link**, **Start a call with the pod**, **Spot ideas as people speak** and **Write a meeting summary**. A master switch, **RABA 7 in Teams calls**, turns all of it off; RABA 7 then leaves any call and shows no join or start buttons. Switches are saved in the browser (`raba7.teams`). RABA 7 only listens while it is in a call, never records audio, and a person adds every idea.

## Competitive analysis (Page 2, step 1)
A general comparison with tools already on the market (commercial and open source) and what ADTECH already uses, per reviewed idea: tool group, what it does today, where it falls short for us, then what stays ADTECH's and the move (Extend, or Reuse and extend). It is a snapshot (Dec 2026); a person confirms current availability. `knowledge/market-watch.md` holds the Microsoft-specific notes used as one source among others.

## Paste data, get a project (Page 1 chat)
Paste several ideas into a project chat, or click **Try the sample data**, or attach a .txt, .md or .csv. RABA 7 reads each idea, runs its checks and shows them: **Smart Merge** (80%+ overlap with IDEA-FUSION-01, reversible, co-author credit), **Restricted mode** (customer personal data: AdTech Copilot Suite only, public models cut off), **Reuse** (database guard hook, about 55% faster, Impact Out to ERPLens Core) and **Honest escalation** (a facilities request goes to Needs Human Attention • Admin/HR Decision with no made-up score). Then click **Create a new project with these N** (its dashboard is built from the ideas and opens at once) or **Add to this project**. Each idea's row expands to a "What RABA 7 checked" list, and a merge suggestion has Merge and Undo buttons. The data is in `knowledge/sample-data.md`.

**Sample set 2** (click "Try sample data, set 2"): vendor SLA tracker (POL-VEN-02, POL-SEC-07, admin-only Vendor Compatibility 76% Fit), incident RCA builder (POL-INC-06, POL-AI-01, OPS-884, about 55% faster), token cost guardrail (POL-FIN-01, POL-ACC-04, future-proof 9.0+) and an under-specified "AI Dashboard for Sales" (no score, Needs Attention • Clarify Spec, Rescue Clinic opens with three questions on its dashboard).

## One project, one idea (Page 1)
A project built from **New Project** works on one idea only. The chat runs in four steps: describe the idea, answer short questions (suggested answers are buttons), **Lock this version and check it**, then the result card: closest existing ideas with a percentage, a suggestion (merge, related, some overlap, stands alone), the policy, privacy, reuse and human-escalation checks, and a quick score. Nothing is compared or scored before the lock. Questions about other ideas ("Tell me about IDEA-004") or about scoring before the lock get a one-line answer and the next question. Time, date and other off-topic questions still get the one-line answer and the usual scope line, then the chat returns to the idea. The dashboard of the project shows that one idea: "Being shaped · n of m answered", then "Solid draft · ready to lock", then the checked result with its idea brief, merge button and checks. **New idea** is replaced by **Continue in chat**. InnovateX 2026 stays the existing-ideas bank. Pasting several ideas, or "Try the sample data", creates one project per idea.

**Live analysis at the lock (Page 1).** With `server.py` running and Claude signed in, locking an idea runs the full structured analysis from `agent/RABA-ANALYSIS-PROMPT.md` and `agent/analysis-schema.json`. It takes about 30 to 60 seconds. The result card shows the score with its four pillars and future-proof rating, "How the score was derived", live market pulse (real links, opened in a new tab), AI improvements, pod and planned impact. Ideas that touch personal or production data are never sent; they get the built-in check and the AdTech Copilot Suite routing.

**Delete a project.** In the sidebar (Projects tab) expand a project and click **Delete project** under its chats. It asks once ("This cannot be undone"), then removes the project, its idea and all its chats, and opens InnovateX 2026 if it was the open project. InnovateX 2026 (the existing-ideas bank) has no delete button; **Reset demo data** restores everything.

**Act on an existing idea.** Expand any idea on the InnovateX 2026 dashboard (that is not held for a person) and click **Work on this idea in a new project**. It creates a project for that one idea, seeded with its problem and solution, and opens its chat. RABA 7 asks the questions that are still open, then you lock it to compare and score. Ideas 004, 007 and the merged booking idea also keep their review and prototype buttons.
