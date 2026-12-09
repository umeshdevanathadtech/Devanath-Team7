# RABA 7 · IdeaLoop AI — BRD, PRD and "How it works"

Team 7 · InnovateX 2026 · Sample-data demo for ADTECH
Version 1.0 · Companion to `index.html` (single file, opens offline)

---

## Part A · Business Requirements (BRD)

### A1. Problem
Employee ideas arrive as one-line messages. Today they are read by hand, duplicated ideas are reviewed three times, vague ideas are dropped, and approved ideas are not tracked after the meeting. Good ideas are lost; reviewers lose time.

### A2. Business goal
Turn an idea into a decision and a measured result in one place, not just score it. This is the InnovateX 2026 "IdeaLoop AI" challenge: *submission → evaluation → refinement → discussion → approval → measurable impact.*

### A3. Objectives and success measures
| Objective | Measure (demo target) |
|---|---|
| Review each idea once, not three times | Copies are merged before review (sample: 3 ideas → 1, 84% overlap) |
| Make every score explainable | Every score opens a basis popup with models, criteria, policy checks |
| Rescue ideas that are too vague | Sample: IDEA-008 from 34 to 86 after three answers |
| Respect company rules | Score changes with company policies; a policy-blind view exists (Incognito) |
| Show business value | Planned vs real KPIs, milestones, savings calculator, activity log |

### A4. Stakeholders
| Who | Need |
|---|---|
| Employee / submitter (Ananya, demo user) | Submit, see why an idea scored as it did, improve it |
| Reviewer / admin (Vikramaditya Nair) | Decide, add policies, mark policy gaps fixed, own risks no AI should own |
| Delivery owners (DevOps, DBA, PMO…) | Clear plan, reuse of existing ADTECH code |
| Leadership | One ranked list, impact figures, a reasoning document per idea |

### A5. Scope
**In scope:** the 8 sample ideas (IDEA-001…008), the six-step workspace, policies, Incognito, library, meeting agent, chat, reasoning document, responsive web UI.
**Out of scope:** real production integrations (Jira, GitHub, HR, SSO), real employee data, notifications, multi-tenant admin. All people, tickets, code and policies are fictional sample data, as the brief requires.

### A6. Assumptions and constraints
- Sample data only; mock workflows are acceptable (brief, "Important Guidelines").
- Must run with no install: one HTML file, no internet.
- Live AI is optional: `server.py` adds live Claude chat when `ANTHROPIC_API_KEY` is set.
- Two accounts only (Admin, Demo user).

### A7. Risks
| Risk | Mitigation |
|---|---|
| Scores look authoritative but are demo data | Labelled as sample; every score shows its basis; humans can override |
| AI decides things it should not | Each risk has an owner: AI, Human or Admin; admin decisions are never automated |
| Policy documents are fictional | Policies page lets the admin add real documents; rules re-score ideas |
| Words-only overlap misses meaning | Overlap shows both the computed word match and the model reading |

---

## Part B · Product Requirements (PRD)

### B1. Users and permissions
| Capability | Admin (Vikramaditya Nair) | Demo user (Ananya) |
|---|---|---|
| Submit ideas, read all scores | Yes | Yes |
| Edit improvements in place | Yes | Yes |
| Change status, approve, advance delivery | Yes | No (can post notes) |
| Add policies, change policy checks, mark gaps fixed | Yes | No (asks the admin) |
| Approve library access requests | Yes | Request only |

### B2. Functional requirements, mapped to the brief
| # | Brief requirement | RABA 7 feature | Where |
|---|---|---|---|
| 1 | Scoring across clear criteria with rationale | Four criteria (Business impact 35%, Strategic alignment 30%, Feasibility 20%, Cost and effort 15%), each with a reason; plus three AI models; plus company-policy adjustment | Score popup, idea rows, Score step |
| 2 | Duplicate and overlap detection | Merge panel (copies, 84%, explanation of how they overlap); live "close to…" hint while typing; AI check lists overlaps with shared words | Dashboard |
| 3 | Improvement suggestions | Improvement slots (AI suggests or replaces, a person edits); new ideas get MVP, edge-case and metric suggestions | Score step, new-idea AI check |
| 4 | Review workflow, comments, decisions | Statuses Submitted → Under Review → Approved / Needs Revision / Parked; committee comments; every decision logged | Decide step |
| 5 | Implementation tracking and impact dashboard | Owner, milestones, planned vs real KPIs, savings calculator, activity log | Decide step tabs |

### B3. Extra requirements (brownie points)
1. **Ranking 1–6** with live order by score; the top three reorder when policies change.
2. **Rescue clinic** for the vague idea (#4): three questions turn 34 into 86.
3. **ADTECH Library and reuse:** facts name their source (Jira, GitHub, Confluence, catalog, people, cost); two-way switch between "what we already have" and "projects this helps".
4. **Policies and Incognito:** company score = general score ± policy checks; Incognito shows the general score and where the idea does not match, with a fix and an owner.
5. **Risks with owners and competitors:** AI / Human / Admin ownership, competitor table, news and videos.
6. **Meeting agent:** joins a call, spots ideas, explains in simple words, finds articles, builds a prototype.
7. **Reasoning document:** per idea, with a reason for each of the six steps and what happened; download, print or copy.
8. **Responsive:** phone to wide screen, tabs for steps, collapsible sidebars.

### B4. Non-functional requirements
| Area | Requirement | Status |
|---|---|---|
| Portability | One file, works offline | Done (about 4.5 MB) |
| Responsive | 375 px to 1920 px+, no sideways scroll | Verified at 375, 634, 768, 1920 |
| Accessibility | Keyboard-operable tabs, labelled controls, Esc closes popups | Done |
| Explainability | Every score has a basis | Done |
| Privacy | Sample data only; state stored in the browser (`localStorage`) | Done |

### B5. Acceptance criteria (examples)
- Clicking a score opens a popup showing the three models, four criteria and policy checks.
- Turning on Incognito shows the general score and lists mismatches with "why" and "what can be done".
- Adding a policy as admin changes the company score of matching ideas.
- Adding a new idea shows an AI check with four criteria, overlaps and suggestions, and gives it the status Submitted.
- Marking an idea Approved moves it to execution and its planned vs real KPIs appear.

---

## Part C · How it works

### C1. Architecture
```
index.html  (React 18 + Tailwind + Babel + fonts + logo, all inlined)
 ├─ data       sample ideas, scores, risks, KPIs, library sources
 ├─ policy     8 sample policies, checks, future-proof factors, score model, basis popup
 ├─ engine     four criteria, word overlap, on-the-spot scoring of new ideas
 ├─ pages      dashboard, overview
 ├─ stages     score, risks, plan, decide
 ├─ meeting / library / chat / report / app (shell, routing, state)
server.py  (optional) serves the file and /api/chat → live Claude
```
State lives in one object in the browser and is saved to `localStorage` (so a refresh keeps your work).

### C2. The user journey
1. **Dashboard:** see submitted ideas first, merge copies, see the ranking of all six, rescue #4.
2. **Open an idea:** six tabs: Overview → Score → Risks → Plan → Demo → Decide.
3. **Reasoning document** at the end, with a reason for each step.

### C3. How scores are made
1. **Three AI models** (Groq: overlap and memory; Gemini: market and future-proofing; Claude: architecture and upgrades) each give a score and a one-line reason. The general score is their agreed result.
2. **Four criteria** give a second view: `0.35·impact + 0.30·alignment + 0.20·feasibility + 0.15·cost`. For the three top ideas the criteria result lands within about 1–3 points of the model score, which is a built-in cross-check.
3. **Company policy checks** adjust the general score: Meets +1, Partly −2, Gap −4, To verify −1 (each rule). Result = company score, limited to 1–99.
4. **Future-proof** is four factors (industry direction, fit with ADTECH plans, technology shelf life, regulation) that add up to its rating.
5. **Incognito** shows step 1 only (the general score) and lists the step-3 mismatches with fixes.

### C4. How overlap works
- **Seed ideas:** IDEA-001/002/003 are merged into IDEA-FUSION-01. The panel shows the 84% reading from the AI models, and also the words found in all three, computed live.
- **New ideas:** text is lower-cased, stop words removed, words reduced to a simple stem; overlap = shared words ÷ all words. Matches of 14% or more with at least two shared words are listed, with the shared words. This runs offline and instantly.

### C5. How a new idea is scored
When someone adds an idea, RABA 7 reads its words: benefit words (save, hours, cost, audit…) raise Impact; ADTECH-area words (QA, staging, database, PII, client…) raise Alignment; small-tool words (bot, script, Slack…) raise Feasibility and Cost; big words (platform, rewrite, hardware…) lower them; very short ideas are penalised as vague. It then writes a reason per criterion and three suggestions (MVP scope, edge case, success metric). Status starts at Submitted.

### C6. Review and tracking
Statuses: Submitted → Under Review → Approved / Needs Revision / Parked. The admin sets the status; everyone can add notes. Approving moves the idea to Execution with an owner, milestones, planned vs real KPIs, a savings calculator and an activity log.

### C7. Why each step exists
| Step | Why | What it produces |
|---|---|---|
| Overview | People decide faster with the idea in simple words | Plain summary, score and future-proof basis |
| Score | A number alone is not trusted | Criteria, model views, improvements |
| Risks | Surprises late are costly | Owners (AI / Human / Admin), competitors |
| Plan | Reuse beats rebuilding | Phases, effort with and without existing code, team |
| Demo | Seeing it working beats reading | Clickable prototype |
| Decide | A person owns the decision | Status, notes, KPIs, reasoning document |

---

## Part D · Traceability and honest limits

| Brief item | Status | Note |
|---|---|---|
| 1 Scoring with criteria | Done | Hand-written reasons for the 8 sample ideas; computed from words for new ones |
| 2 Overlap | Done | Seed overlap is pre-set plus a computed word check; new-idea overlap is computed |
| 3 Improvements | Done | Templates for new ideas, curated for the top ideas |
| 4 Review workflow | Done | |
| 5 Tracking and impact | Done | "Real" results are demo figures |

**Limits to state openly**
- Model scores and most reasoning are sample data, not live model calls. Only Chat is live, and only with `server.py` and an API key.
- The new-idea scorer is a transparent word-based method. It is a good first look, not a replacement for a reviewer.
- Ideas 005, 006 and 008 have less depth than the top three; #5 and #6 scores are estimates (71, 9).
- Uploaded policy files: `.txt`/`.md`/`.csv`/`.json` are read for must/shall/required sentences; other types are added by name and rules are typed in.

## Part E · Roadmap
1. Call a live model for new-idea scoring and overlap by meaning (embeddings), keeping the word method as fallback.
2. Connect real sources (Jira, GitHub, HR) behind the Library.
3. Notifications and reviewer assignment.
4. Real KPI feeds for "realised" impact.
5. Role management beyond the two demo accounts.

## Part F · Verification done
- Pages and popups loaded with no console errors at 375, 768 and 1920 px, with no sideways overflow.
- Rank order changes live when policy gaps are fixed.
- New idea: hint while typing, AI check card, criteria bars, overlap with shared words, status Submitted.
- Merge panel shows the computed word proof; Decide step offers all five statuses.
