# RABA 7 · Earlier workspace notes (archive)

This is the previous README, kept for reference. The current guide is ../README.md.

Open `http://localhost:8000/` after `python3 server.py` (or `.venv/bin/python server.py`). Everything the UI needs is in one file, `index.html` (React, Tailwind, Babel, fonts and logo are embedded; no internet needed). Just double-click it.

**Sign in** with one of two accounts: Admin (Vikramaditya Nair) or Demo user (Ananya Sharma).

## Flow
1. **Dashboard** – compact panels you can collapse: submitted ideas (add your own; it is scored and checked for overlap on the spot), merge copies, ranking of all 6 ideas, **#4 Rescue clinic**.
2. **Open a top idea** – a tab bar with progress appears: Overview (compact accordions) → Score (each improvement is one slot: AI suggests or replaces, a person can edit it in place) → Risks (who handles each risk: AI, human or admin; competitor table, news and videos) → Plan (ADTECH library with a two-way switch: what we already have ⇄ projects the idea helps; copy and add-to-plan) → Demo → Decide. Tabs switch between the top 3 ideas.
3. **Library** – where RABA 7 gets its facts: connected sources (Jira, GitHub, Confluence, data catalog, people directory, cost reports), features already in production, tickets, docs. Every item names its source. Members request access; the admin approves.
4. **Meeting** – create or paste a link, choose what RABA 7 may do (on/off), in the call RABA 7 explains ideas in simple words, finds articles, builds a clickable prototype and answers questions; add spotted ideas to the dashboard.
5. **Chat** – open chat with model compare, search and extended thinking. Local answers by default; live Claude if `ANTHROPIC_API_KEY` is set.

The library sources are sample data for the demo.

Older versions live in `archive/`. Editable sources are in `archive/src-v7/`: copy `src/`, `build.py`, `inline.py` and the vendor `assets/` (from git history) into a work folder, then run `python3 build.py && python3 inline.py`.

## Scores, policies and the reasoning document
- Click any **score** or **future-proof** figure (dashboard, ranking cards, Overview, Score step) to see how it was made.
- **Policies** page: sample ADTECH policy documents, plus a place for the admin to add more (read a .txt/.md file or type the rules). Each rule an idea meets, partly meets or misses moves its **company score**.
- **Incognito** (top bar): shows the general score and lists where an idea does not match company policy, with what can be done. The admin can mark a gap as fixed.
- Every step has a "Why this step works this way" box. **Reasoning document** (Decide step or the link above the stepper): a downloadable / printable document with the reason for each step and what happened to the idea.
- Layouts adapt from phones up to 1920px and wider (two-column dashboard on large screens).

## Four-criteria scoring, live checks and the product documents
- Every idea is scored on **business impact, strategic alignment, feasibility and cost/effort**, each with a reason (score popup and idea rows).
- A newly added idea gets an **AI check** straight away: criteria, overlap with other ideas (shared words), and MVP / edge-case / metric suggestions. It starts as **Submitted**; the admin moves it through Under Review → Approved / Needs Revision / Parked.
- **`docs/RABA7-Product-Document.docx`** (and `.md`): BRD, PRD, information architecture, strategy, laws and principles, how every feature works, the full scoring model, traceability to the InnovateX brief, limits and roadmap.

## Process trail, what-if and backup
- Every top idea has a **process trail** (Overview and the score popup): seven steps showing what started each, what went in and what came out, with a Replay button.
- The score popup has **what-if sliders** for the four criteria.
- **Backup and restore** (user menu or command palette) downloads or restores everything saved in the browser.

## Agent, skillsets and policy templates
- **`agent/RABA-AGENT.md`**: how the RABA agentic AI for ADTECH should function: mission, principles, operating loop, autonomy levels (what it may do alone and what always needs a person), roles, answer style, scope, policy awareness, safety, golden test cases and standards.
- **`SKILLS.md`** and **`.claude/skills/`**: fourteen skillsets (scoring, overlap and merge, improvements, review workflow, impact tracking, policy check, future-proof, rescue clinic, risk ownership, reuse and planning, meeting agent, reasoning document, design system, agent rules), each with steps, guardrails, design rules and acceptance checks.
- **`policies/`**: a common ADTECH policy template and ten starter policies. Upload one in the Policies page (admin) and its rules become checks. They are templates, not ADTECH's real policies.
- **Future-proof and policies**: open gaps on privacy, retention and AI-use policies take 1 point off the future-proof rating each; Incognito shows the general rating.
- `knowledge/` files (including `agent-operating-rules.md`) are read by the live chat in `server.py`.


## Chat behaviour and going live with Claude
The chat answers only about the ideas, the workspace, ADTECH policies and needed adtech concepts. It asks up to two short questions when a request is unclear, says "I don't have that in the workspace" when unsure, and never approves or changes anything. The rules are in `knowledge/chat-behaviour.md` (read by `server.py`), with ten test dialogues at the end. To go live: set `ANTHROPIC_API_KEY`, run `python server.py`, and open http://localhost:8000. Attached files are read by the server (`/api/extract`) and sent to Claude: text, Markdown, CSV, Word `.docx` (built in) and PDF with selectable text (needs `pip install -r requirements.txt`). Old `.doc`, scanned PDFs and files over 15 MB are declined with a plain message, and the chat then asks for a text version.


## Topics, Microsoft watch and sensitive data
- **Topics and filters:** seven topics group the ideas; chips on the dashboard filter the list and the full ranking.
- **Duplicate criteria:** word overlap plus a topic check give Likely copy, Related or Different. The rules are shown in the app ("How duplicates are found") and in `knowledge/duplicates-and-topics.md`.
- **What Microsoft already offers:** a panel per idea (public pages, snapshot Dec 2026) with coverage, what stays ours and a suggested move. See `knowledge/market-watch.md`.
- **Sensitive data:** chat, attachments and new ideas are scanned first. Redact, or hand off to an approved suite. The server redacts again. See `knowledge/sensitive-data.md`. The suite hand-off is a demo; no live connection yet.

## Executive Dashboard (Page 1)

`executive-dashboard.html` is a standalone single-file page: the Executive Funnel and Ranking Dashboard (collapsible intake rail, topic slicers, ranking modes, four live KPI cards, a lineage / topic / ranking table with Why? popovers, Rescue Clinic, simulated Teams meeting capture, CSV export and a pinned AI Transparency Notice). It uses sample data only. It also has a project selector with a + New Project dialog (generates a demo intake link and intake email with Copy buttons), a Simulate Incoming Email / Link Idea button in the sidebar (duplicate check, then live KPI update) and a source pill on each row (Email Sync, Intake Link, Batch File, RABA 7 Chat). The link and email are demo addresses; no mailbox is created. Source: `archive/src-v7/exec/`.

Note: the slicer counts add up to 8 only because IDEA-008 (AI unit tests) is grouped under Environments & Releases on this page.

## Page 1: Smart Merge Dashboard

`raba7-page1.html` is a standalone single-file page. Header: Menu button, logo, RABA 7 badge, project dropdown, copyable intake link and email, global idea search and the Admin / User switch. A 300px drawer (Menu or any rail icon opens it; the same icon or Menu closes it) has four tabs: New Project, RABA 7 Chat, Meeting Bot and AdTech Library. A sticky strip keeps four live KPIs (Total Received, Duplicates Merged, Active Unique Concepts, Needs Human Attention), the topic filters and a Rank Top 3 Ideas switch in view. Ideas are a flat grid of cards in submission order with no rank numbers; switching Rank Top 3 Ideas on moves the three best eligible ideas in the current view to the top with #1 to #3 badges. IDEA-FUSION-01 (IDEA-001, 002, 003 merged, score 86) has a merged-ideas accordion and Undo Merge, with a banner to re-merge. IDEA-006 (Record Admin Decision, Admin only) and IDEA-008 (Rescue / Clarify) need a person and lower the attention count when resolved. Sample data and demo addresses only. Source: `archive/src-v7/page1/`.

### Page 1 update: sidebar projects and Merged Ideas
- One icon-only sidebar toggle (no "Menu" text). Account (Admin / User) switcher lives in the sidebar footer.
- InnovateX 2026 is a project file: rename it in the header, and open Share for its intake link and email.
- Ideas are expandable line items (Expand all / Collapse all).
- "Rank Top N Ideas" only appears when more than 3 ideas are eligible (Top 3), or exactly 3 (Top 2); otherwise it is hidden.
- New "Merged Ideas" topic: grouping by topic, step-by-step duplicate reasoning, similarity, per-person contribution, ideas kept separate, and a renamable merge file with Undo / Merge again.

### Page 2: Executive Review (`executive-dashboard.html`)
Idea switcher (FUSION-01, 007, 004), lineage pill and status stepper, a sticky 5-KPI ribbon (score, future-proof, risks, timeline, pod) that recalculates live, locked policy check, 3-model scoring with clickable criteria breakdown, Apply / Undo improvisations, AdTech database match, Admin-only ecosystem fit, editable pod, Admin decision bar and, after approval, an impact tracker plus Microsoft Teams kickoff. Role and decisions are shared with Page 1 through local storage. `Build Sample Prototype` opens the same simulator from Page 2, Page 1 rows and the Teams meeting summary (`archive/src-v7/exec/proto.jsx`). The previous version is kept as `exec-v1.jsx`.

### Page 2 update: 4-step idea flow
Overview (problem, solution, locked policies, Groq Market Pulse) → Scoring & Future-Proof (clickable 5-step derivation, Apply Improvisations) → Database Pull & Push (AdTech assets, timeline, meeting pain-point and vendor match, Admin-approved push) → Pod & Kickoff (editable pod, decision, planned vs realised, Microsoft Teams invite). Use `Next Step` or click a step. AdTech Library now has a RABA 7 chat bar ("Show vendor issues from past meetings"). `Needs Attention • Human-in-the-Loop` badges mark AI suggestions that touch policy, external pushes and approvals; the RABA 7 AI disclaimer is pinned on every screen.

### Visual system: Claude Warmth x Nothing OS x AdTech
Alabaster canvas `#F7F6F2` with a dot grid, white cards with `1px #E4E2DD` borders and a grounded shadow, stone `#F1EFEA` wells, obsidian `#111111` pills and CTAs, Tangerine `#F26522` for AI actions and the merged card, amber/red only for attention and gaps, emerald only for aligned/approved. Dot-matrix numerals are used for KPIs, scores and IDs only. Tokens live in `archive/src-v7/*/theme.css` plus the Tailwind config in the build scripts. Checked with no horizontal overflow from 1280px to 2560px.

## v8 — Monotone polish, Database Loop, editable improvisations
- Strict mono + tangerine palette on both pages (no green/amber/red/purple; status via icons, fills and labels).
- Step 3 renamed **Database Loop** with an animated loop graphic; Delivery pipeline is its own Gantt-style section (also used as the Step 4 tracker).
- Push Idea now goes to a project manager chosen by the Admin (project + PM list), with Sent → Seen → Accepted status; never a vendor thread.
- AI improvisations are human-editable: reword, switch on/off, add your own; scores, policy gaps and risks recalculate; edit log kept.
- New visuals: score gauges, KPI sparklines, risk heat grid, pod match rings, approval ladder, merge-flow graphic on Page 1; HITL badges added to merge, pod, Teams send.

## v8.1 — Pre-flight and prototype step
- Page 1: **Open Idea →** on each scored row opens a pre-flight prompt ("Ready to Evaluate … ~3 Minutes", four steps with times) and **Start Evaluation →** opens Page 2.
- Page 2: **Routing Mode** toggle (Public Council vs AdTech Copilot Suite only) and a **Step 3B: Test the refined concept live** card with **Launch Sample Prototype**, placed right after the improvisations.

## v8.2 — Professional pass
- No pure black: ink is now warm charcoal grey (#44403C) on both pages.
- Removed KPI sparklines and the dot-matrix numerals; clean tabular numbers instead.
- Improvisation cards simplified (white cards, small impact chips).
- Delivery pipeline redesigned: summary tiles, week axis, graded phase bars with progress fill, go-live and today markers, owners, scratch comparison, and a clickable phase detail panel.
