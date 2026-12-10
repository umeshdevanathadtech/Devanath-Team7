# Pages guide

## Page 1 · `raba7-page1.html`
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


## Project chat (Page 1)

Creating a project opens **Chat** inside it. Every project and its chats are listed in the sidebar (Projects tab): click a project for its ideas, click a chat to open it, use **New chat in this project** for another one, and the search box finds projects and chats. Inside a chat, **Go to ideas** returns to the board. Everything is saved in the browser; **Reset demo data** clears it. Scale notes: the list scrolls, shows 5 chats per project with "Show all", and saves at most 40 chats per project and 120 messages per chat. In the chat you can: start an idea from scratch (two questions, then a draft with a quick score); explore the eight ideas and click **Add to project**; ask about scoring, policies, competitors, merging, risks, the database loop, pods or decisions; attach files (.txt, .md and .csv are read and drafted into an idea; other types are saved by name). The right-hand list shows the information files the answers come from; unticking one stops the chat using it. Answers are rules-based over those files, not a live AI model, and a person decides.
