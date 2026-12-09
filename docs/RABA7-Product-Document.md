# RABA 7 · IdeaLoop AI
## Business Requirements, Product Requirements, Information Architecture, Strategy, Laws and How Everything Works

Team 7 · InnovateX 2026 · ADTECH · Version 2.0
Companion to `index.html`, a single file that opens offline. All people, tickets, code, policies and results in it are fictional sample data, as the InnovateX brief requires.

---

## 1. Summary

**What it is.** RABA 7 takes an employee idea from a one-line message to a decision and a measured result, and explains every number on the way. It is the answer to the InnovateX 2026 challenge "IdeaLoop AI": *not just an AI chatbot that scores ideas*.

**The journey.** Submit → check overlap → merge copies → score → improve → check risks → plan with existing code → see a demo → decide → track results → get a reasoning document.

**What makes it different.**
1. **Every score has a basis.** Tap any score to see the three models, the four criteria, the policy checks and a replayable process trail.
2. **Company-aware.** Scores change with ADTECH's own policies; Incognito shows the general score and where an idea does not match, with a fix and an owner.
3. **Reuse first.** The plan compares building from scratch with reusing ADTECH code.
4. **People stay in charge.** Every risk has an owner (AI, Human or Admin); anything the AI writes can be edited in the same slot.
5. **Works anywhere.** One file, phone to wide screen, with backup and restore.

---

## 2. Business Requirements (BRD)

### 2.1 Problem
Employee ideas arrive as one-line messages and are read by hand. Copies are reviewed three times, vague ideas are dropped, rules are checked late, and approved ideas are not tracked after the meeting. Good ideas are lost and reviewers lose time.

### 2.2 Business goal
Turn an idea into a decision and a measured result in one place: *submission → evaluation → refinement → discussion → approval → measurable impact*.

### 2.3 Objectives and measures
| Objective | Measure (demo target) |
|---|---|
| Review each idea once | Copies merged before review (sample: 3 ideas become 1, 84% overlap) |
| Make every score explainable | Every score opens its basis: models, criteria, policies, process trail |
| Rescue vague ideas | Sample: IDEA-008 goes from 34 to 86 after three answers |
| Respect company rules | Company score moves with policies; Incognito shows the policy-blind view |
| Show business value | Planned vs real KPIs, milestones, savings calculator, activity log |
| Reduce build time | Plan shows weeks saved by reusing code (sample: 13 weeks from scratch, 7 reusing) |

### 2.4 Stakeholders
| Who | Need |
|---|---|
| Employee / submitter (Ananya, demo user) | Submit, understand a score, improve the idea |
| Reviewer / admin (Vikramaditya Nair) | Decide, add policies, mark gaps fixed, own risks no AI should own |
| Delivery owners (DevOps, DBA, PMO) | A clear plan and reuse of existing code |
| Leadership | One ranked list, impact figures, a reasoning document per idea |

### 2.5 Scope
**In:** the 8 sample ideas (IDEA-001 to 008), dashboard, six-step workspace, policies, Incognito, library, meeting agent, chat, reasoning document, backup and restore, responsive web UI.
**Out:** real integrations (Jira, GitHub, HR, SSO), real employee data, notifications, multi-tenant administration.

### 2.6 Assumptions and constraints
- Sample data only; mock workflows are acceptable (brief).
- No install and no internet needed: one HTML file.
- Live AI is optional: `server.py` adds live Claude chat when `ANTHROPIC_API_KEY` is set.
- Two accounts only: Admin (Vikramaditya Nair) and Demo user (Ananya Sharma).

### 2.7 Risks
| Risk | Mitigation |
|---|---|
| Scores look authoritative but are demo data | Labelled as sample; every score shows its basis; humans can override |
| AI decides what it should not | Each risk has an owner (AI / Human / Admin); admin decisions are never automated |
| Sample policies are fictional | Admin adds real policy files; rules re-score the ideas |
| Words-only overlap misses meaning | Overlap shows the word match and the model reading side by side |
| Work lost in the browser | Autosave plus a downloadable backup and restore |

---

## 3. Product Requirements (PRD)

### 3.1 Users and permissions
| Capability | Admin (Vikramaditya Nair) | Demo user (Ananya) |
|---|---|---|
| Submit ideas, read all scores | Yes | Yes |
| Edit improvements in place | Yes | Yes |
| Change status, approve, advance delivery | Yes | No (can post notes) |
| Add policies, change checks, mark gaps fixed | Yes | No (asks the admin) |
| Approve library access requests | Yes | Request only |
| Backup, restore, restart demo | Yes | Yes |

### 3.2 Core requirements (the five min-haves of the brief)
| # | Brief requirement | Feature | Where |
|---|---|---|---|
| 1 | Scoring across clear criteria with rationale | Four criteria with reasons; three AI models; policy adjustment; future-proof rating | Score popup, idea rows, Score step |
| 2 | Duplicate and overlap detection | Merge panel with 84% overlap and how they overlap; live hint while typing; AI check with shared words | Dashboard |
| 3 | Improvement suggestions | Improvement slots (AI suggests or replaces, a person edits); MVP, edge-case and metric suggestions for new ideas | Score step, AI check |
| 4 | Review workflow, comments, decisions | Submitted, Under Review, Approved, Needs Revision, Parked; committee notes; logged decisions | Decide step |
| 5 | Implementation tracking and impact | Owner, milestones, planned vs real KPIs, savings calculator, activity log | Decide step |

### 3.3 Extra requirements (brownie points)
1. Ranking of all six ideas, live: the top three re-sort when policies change.
2. Rescue clinic for the vague idea (#4).
3. ADTECH Library with sources named; two-way reuse switch in the Plan step.
4. Policies page and Incognito mode.
5. Risks with owners, competitor table, news and videos.
6. Meeting agent that spots ideas, explains in simple words, finds articles, builds a prototype.
7. Process trail with replay; "what if priorities change" sliders.
8. Reasoning document per idea (download, print, copy).
9. Backup and restore.
10. Responsive layout from phone to 1920 px and wider.

### 3.4 Non-functional requirements
| Area | Requirement | Status |
|---|---|---|
| Portability | One file, works offline | Done (about 4.5 MB) |
| Responsive | No sideways scroll from 375 to 1920 px | Checked at 375, 768, 1440, 1920 |
| Accessibility | Keyboard tabs (arrow keys), labelled controls, Esc closes popups, visible focus | Done; not audited against a formal standard |
| Explainability | Every score has a basis | Done |
| Privacy | Sample data; state kept in the browser only | Done |
| Speed | Checks and scores appear instantly (no server call) | Done |

### 3.5 Acceptance criteria (examples)
- Tapping a score opens a popup with models, four criteria, what-if sliders, process trail and policy checks.
- Incognito shows the general score and lists mismatches with why, fix and owner.
- Adding a policy as admin changes the company score of matching ideas and may re-order the top three.
- Adding a new idea shows an AI check with four criteria, overlaps and suggestions; its status is Submitted.
- Approving an idea moves it to execution and shows planned vs real KPIs.
- Download backup, clear the browser, restore the file: the work returns.

---

## 4. Information Architecture (IA)

### 4.1 Principles
1. **One home, one idea at a time.** The dashboard is the hub; an idea opens into a fixed six-step path.
2. **Same place, same name.** Steps, statuses and score names never change between screens.
3. **Show less first.** Panels open to a summary; detail is one tap away.
4. **Facts name their source.** The Library is the home of every fact.
5. **Humans and AI are labelled.** Anything the AI wrote says so and can be edited.

### 4.2 Site map
```
Sign in (Admin Vikramaditya Nair / Demo user Ananya)
└─ App shell: left menu · top bar · page · "on this page" rail
   ├─ Dashboard
   │   ├─ Submitted ideas (add idea, upload file, from a meeting; AI check)
   │   ├─ Merge copies  →  Merged
   │   ├─ Ranking (top 3 cards) + Full ranking (all 6)
   │   └─ #4 Rescue clinic
   ├─ Idea workspace (tabs: top 3 ideas)
   │   ├─ 1 Overview   story · process trail · why it scored · what was submitted · related reading · ask RABA 7
   │   ├─ 2 Score      improvement slots (AI / person) · model choice · scores · future-proof
   │   ├─ 3 Risks      who handles each risk (AI / Human / Admin) · competitors · news and videos
   │   ├─ 4 Plan       ADTECH library reuse switch · four-phase roadmap · matched team
   │   ├─ 5 Demo       clickable prototype
   │   └─ 6 Decide     committee · status · execution · KPIs · milestones · savings · activity log · reasoning document
   ├─ Chat             open chat, model compare, search, extended thinking
   ├─ Meeting          link or paste · permissions · live agent · ideas spotted
   ├─ Library          connected sources · features in production · tickets · documents · access requests
   ├─ Policies         policy cards · read rules · add policy (admin)
   ├─ Reasoning document   per idea
   └─ Overlays: score / future-proof basis popup · backup and restore · command palette · guide
```

### 4.3 Navigation model
| Layer | Pattern | Notes |
|---|---|---|
| Global | Left menu (Dashboard, Chat, Meeting, Library, Policies), top ideas, recent chats, user menu | Hide button inside the menu; reopen icon in the top bar. Becomes a slide-over on phones |
| Local | Idea tabs (top 3) and the six-step tab bar with progress | Arrow keys move between steps; "Next" buttons at the bottom of each step |
| In-page | "On this page" rail (wide screens), accordions | Rail hides; accordions collapse |
| Overlay | Score basis, backup, command palette (search), guide | Esc closes; scroll is locked behind |
| Mode | Incognito toggle in the top bar | Changes which score is shown everywhere |

### 4.4 Content model (what the app stores)
| Entity | Key fields |
|---|---|
| Idea | id, title, department, submitter, problem, mechanism, effort, impact |
| Merged idea | id (IDEA-FUSION-01), source ideas, overlap %, shared words |
| Score set | three model scores, four criteria scores, policy adjustment, future-proof factors, rank |
| Policy | id, name, owner, version, rules, ideas it applies to |
| Check | policy, rule, status (meets, partly, gap, to verify), why, fix, owner |
| Improvement slot | base text, AI suggestion, person edit, who edited |
| Risk | text, owner (AI / Human / Admin), fix, confirmed |
| Plan | phases and weeks (scratch, reuse), reuse items, team |
| Decision | status, notes, who, when |
| Delivery | owner, milestones, KPIs (planned, realised) |
| Activity | who, what, when |

### 4.5 Labelling
Plain words are used throughout: "company score" (policy-aware), "general score" (policy-blind, Incognito), "future-proof" (out of 10), "Submitted ideas", "Merge copies", "Rescue clinic", "Reasoning document".

### 4.6 Main user flows
1. **Submit and review:** type an idea → hint shows overlap → add → AI check → admin sets Under Review → committee notes → decision.
2. **Merge copies:** see overlap → Merge them → one idea enters the ranking.
3. **Understand a score:** tap score → models → criteria → what-if → process trail → policy checks.
4. **Fit company rules:** Policies → add policy → scores update → Incognito shows gaps and fixes → admin marks fixed.
5. **Plan with reuse:** Plan → switch "what we already have" → see weeks saved → confirm team.
6. **Decide and track:** Decide → approve → execution stages → KPIs and milestones → reasoning document.
7. **Keep your work:** menu → Backup and restore → download or restore.

### 4.7 Responsive behaviour of the IA
| Width | Behaviour |
|---|---|
| Phone (under 640 px) | One column, menu slides over, step tabs show number above label, tables stack |
| Tablet (640 to 1023 px) | One column, wider cards, step labels shrink |
| Laptop (1024 to 1535 px) | Menu and rail visible; dashboard single column with three ranking cards across |
| Large (1536 px and up) | Dashboard in two columns (ideas left, ranking right); more room for content |

---

## 5. Strategy

### 5.1 Product strategy
1. **Explain first.** Trust comes from showing the basis, not from a bigger number.
2. **Company context beats generic AI.** The same idea scores differently inside ADTECH because policies and existing code matter.
3. **Reuse before build.** The cheapest week is the one you do not spend; the Plan step proves it.
4. **Human in the loop.** AI proposes, people decide. Ownership of each risk is explicit.
5. **Finish the loop.** An idea is not done at "approved"; it is tracked to measured impact.

### 5.2 AI strategy
- **Three models, three lenses:** Groq (overlap and memory), Gemini (market and future-proofing), Claude (architecture and upgrades). Agreement raises confidence; disagreement is visible.
- **Cross-check, not black box:** the four-criteria score is a second opinion; the app shows how far apart they are.
- **Fast local checks:** overlap and new-idea scoring run in the browser, so they work offline and instantly.
- **Live model optional:** Chat can use live Claude through `server.py`.

### 5.3 Design strategy
Calm Apple/Claude-like surfaces with ADTECH Tangerine Orange (#F26522), Obsidian Ink (#111827) and silver; frosted glass cards; a dot-matrix display font for numbers so scores feel like instruments. Interaction over reading: tap to reveal, replay, drag sliders.

### 5.4 Rollout strategy (proposal)
1. Pilot with one team using real policy files.
2. Connect Jira, GitHub and the HR system behind the Library.
3. Switch new-idea scoring to a live model with the word method as fallback.
4. Report realised impact monthly.

---

## 6. Laws and principles used

### 6.1 UX laws applied
| Law | Where it shows up |
|---|---|
| Hick's Law (fewer choices, faster decisions) | Six fixed steps; one "Next" button; panels closed by default |
| Fitts's Law (big, near targets) | Large tap areas, bottom "Next", step tabs span the full width |
| Miller's Law (about 7 items in memory) | Six steps; four criteria; four policy states; seven-node process trail |
| Jakob's Law (familiar patterns) | Left menu, tab bar, accordions, modal popups, Esc to close |
| Law of Proximity and Common Region | Related facts share a card; spacing groups scores with their reasons |
| Aesthetic-Usability Effect | Consistent radii, spacing and type scale make the tool feel reliable |
| Doherty Threshold (respond under 0.4 s) | Local scoring, overlap and what-if sliders update instantly |
| Zeigarnik Effect (unfinished tasks are remembered) | Progress line "N of 6 done" and the Try-it checklist |
| Peak-End Rule | The reasoning document and the savings figure close the journey |
| Tesler's Law (complexity must live somewhere) | The system absorbs the scoring math; the user sees one number and can open the detail |
| Progressive disclosure (principle) | Tap for why; accordions; Show reading; Replay |
| Postel's Law (be liberal in what you accept) | Ideas accepted as one sentence, a file, or a meeting; policies as typed rules or text files |

### 6.2 Product and AI principles
- Explain every automated output; label AI work; let a person override it.
- Admin-only for decisions with consequences (status, policy checks, delivery).
- Minimum data: sample data only; nothing leaves the browser.
- Reversible by default: edits can go back to the original; backups can be restored.

### 6.3 Legal and compliance context
The sample policies refer to real-world obligations. They are examples for the demo and **not legal advice**.
| Context | Why it matters here |
|---|---|
| India's Digital Personal Data Protection Act, 2023 | Customer personal data in test copies (IDEA-007 masks emails, phones, PAN and Aadhaar) |
| General data-protection practice (such as GDPR principles: purpose limitation, data minimisation) | Policies POL-PII-03 and POL-RET-02 in the sample set |
| Software supply-chain and change-control practice (peer review, rollback, approvals) | POL-CHG-05 and POL-SEC-07 |
| AI use policy (human review of AI output) | POL-AI-01; reflected in risk ownership and edit-in-place |
| Accessibility good practice (keyboard use, labels, contrast) | Built in as a goal; no formal audit has been done |

---

## 7. How every functionality works

### 7.1 Dashboard
- **Submitted ideas:** the 8 sample ideas plus any you add. Each row opens to problem, mechanism, effort, impact and a four-criteria view. Copies show "Merged → #1" once merged.
- **Add an idea:** type a sentence. While you type, words are compared with all ideas; if 14% or more match (and two or more words), a hint names the closest idea. After "Add idea", an AI check appears under the new row and the status is Submitted.
- **Merge copies:** IDEA-001, 002, 003 are one problem (test servers overwritten). The panel shows the 84% reading from the AI models and the words found in all three. "Merge them" creates IDEA-FUSION-01 and sends it into the ranking.
- **Ranking:** the top three are sorted by their current score (company score, or general score in Incognito). The list below ranks all six.
- **Rescue clinic (#4):** the vague "AI unit tests" idea gets three questions; answers raise it from 34 to 86.

### 7.2 Idea workspace
1. **Overview:** a three-tab story (Problem, Idea, What you get), four stat tiles (score, models, future-proof, ideas merged), a process trail with replay, accordions for the score basis, what was submitted, related reading and a question box.
2. **Score:** each improvement is one slot with Original, AI suggestion applied, and Corrected by a person; AI can replace, a human can edit and revert. The score shown reflects choices made.
3. **Risks:** each risk has an owner: AI handles it, Human reviews, or Admin decides. Competitor table, news and videos give outside evidence.
4. **Plan:** switch between "what we already have" (existing features, code, tickets) and "projects this idea helps". The four-phase roadmap compares from-scratch with reuse; tap a phase for what happens and weeks saved. A matched team is shown by skill and free time; the admin confirms.
5. **Demo:** a clickable mini-version of the idea.
6. **Decide:** committee notes and status; execution stages; planned vs real KPIs; milestones; savings calculator; activity log; reasoning document.

### 7.3 Policies and Incognito
- **Policies page:** 8 sample policy documents with rules, owner and version. The admin can add one by choosing a `.txt`, `.md`, `.csv` or `.json` file (sentences with "must", "shall" or "required" become rules) or by typing rules, then picks which ideas it applies to.
- **Checks:** each rule is Meets, Partly, Gap or To verify. New rules start as To verify until a person decides.
- **Incognito:** shows the general score and lists each mismatch with why, what can be done and the owner; the admin can mark a gap as fixed.

### 7.4 Library
Connected sources (Jira, GitHub, Confluence, data catalog, people directory, cost reports), features in production, tickets and documents. Every item names its source. Members request access; the admin approves.

### 7.5 Meeting agent
Create or paste a link; choose what RABA 7 may do (transcript, spot ideas, notes, answer, simplify, research, prototype). In the call it explains ideas in simple words, finds articles, builds a clickable prototype and answers questions. Spotted ideas can be added to the dashboard.

### 7.6 Chat
Open chat with model compare, search and extended thinking. It answers locally by default and uses live Claude if the server has a key.

### 7.7 Reasoning document
Built from the idea's current state: for each of the six steps the reason, how it works and what it produced; then the process trail, four-criteria check, policy checks, future-proof basis, improvements and who edited them, risks and owners, market view, plan, demo, decision and who decided what. Download as Markdown, print or save as PDF, or copy.

### 7.8 Backup and restore
Work saves in the browser after every change. "Backup and restore" (user menu or command palette) downloads a JSON file of everything saved; restoring a file puts it back and reloads. Files from other apps are refused.

---

## 8. Scoring model (all scores in one place)

### 8.1 Scales
| Score | Scale | Meaning |
|---|---|---|
| General score | 0 to 100 | How strong the idea is, ignoring company rules |
| Company score | 1 to 99 | General score adjusted by ADTECH policy checks |
| Four criteria | 0 to 100 each | Impact, alignment, feasibility, cost/effort |
| Future-proof | 0 to 10 | Still useful in about three years |
| Rank | 1 to 6 | Position by current score |

### 8.2 General score
Average of three AI models, each with a one-line reason: Groq (overlap and memory), Gemini (market and future-proofing), Claude (architecture and upgrades). For the three top ideas it is the score of record.

### 8.3 Four-criteria cross-check
`criteria score = 0.35 × impact + 0.30 × alignment + 0.20 × feasibility + 0.15 × cost/effort`
(Cost/effort: higher means cheaper and quicker.) For the three top ideas it matches the model average to within one point. For ideas without model runs (#4 to #6) it is the score of record.

### 8.4 Company score
`company = general + adjustment`, limited to 1 to 99, where each policy check adds or subtracts: Meets +1, Partly −2, Gap −4, To verify −1. The admin can change any check; a marked-fixed gap counts as Meets.

### 8.5 Future-proof
Four factors, each 0 to 3: industry direction, fit with ADTECH's plans, technology shelf life, regulation and risk. Total out of 12 is shown out of 10: `future-proof = round(total ÷ 12 × 10)`.

### 8.6 Rank
All six ideas sorted by the score currently shown (company score, or general in Incognito); ties go to the original order. IDEA-001/002/003 rank inside the merged idea.

### 8.7 New ideas
Scored from their own words. Benefit words (save, hours, cost, audit, prevent…) raise impact; ADTECH-area words (QA, staging, database, PII, client…) raise alignment; small-tool words (bot, script, Slack…) raise feasibility and cost; big words (platform, rewrite, hardware…) lower them; very short ideas lose points as vague. Each criterion gets a one-line reason, plus three suggestions: MVP scope, edge case or risk, success metric.

### 8.8 Overlap
Text is lower-cased, common words removed, words reduced to a simple stem. `overlap = shared words ÷ all distinct words`. Matches of 14% or more with at least two shared words are listed with the shared words. The 84% shown for the merged copies is the AI models' reading of meaning; the word match is shown next to it.

### 8.8a Future-proof with ADTECH policies
General rating = `round(total ÷ 12 × 10)`. Company rating: each open Gap on a regulation-type policy (privacy POL-PII-03, retention POL-RET-02, responsible AI POL-AI-01) takes 1 point off the "Regulation and risk" factor, never below 0, then the same formula applies. Incognito shows the general rating. Fixing the gap gives the point back. Example (fresh state): idea #1 is 9 general and 8 company (one AI-use gap); idea #2 is 9 and 8 (two gaps: free-text sign-off and 30-day deletion); idea #3 is 7 and 7.

### 8.8b Policy template and starter pack
ADTECH has not yet supplied its policies, so `policies/` holds a blank template (`ADTECH-Policy-Template.md`) and ten starter policies in `policies/pack/`: privacy, test environments, change management, cloud cost, secure development, responsible AI, vendors, retention, access control, incident response. Each file has: purpose, scope, rules (one checkable sentence each with "must"), how it is checked, exceptions, roles, related references and a change log. They are templates, not ADTECH's real policies and not legal advice. The admin uploads a file in Policies; RABA reads up to 8 rule lines per file, the admin picks the ideas it applies to, and each rule starts as To verify until a person decides.

### 8.9 Values for the sample ideas (fresh state)
| Idea | Models (G / Ge / C) | General | Impact | Align | Feas | Cost | Criteria | Policy adj | Company | Future-proof |
|---|---|---|---|---|---|---|---|---|---|---|
| #1 One booking system (FUSION-01) | 93 / 88 / 92 | 91 | 90 | 94 | 92 | 88 | 91 | −5 | 86 | 9 |
| #2 Hide customer data (IDEA-007) | 86 / 92 / 86 | 88 | 93 | 90 | 84 | 80 | 88 | −4 | 84 | 9 |
| #3 Safer database changes (IDEA-004) | 84 / 76 / 88 | 83 | 86 | 84 | 84 | 75 | 83 | −7 | 76 | 7 |
| #4 Rescue: AI unit tests (IDEA-008) | not run | 34 → 86 after rescue | 28 → 87 | 33 → 90 | 55 → 84 | 25 → 80 | 34 → 86 | n/a | n/a | 3 → 7 |
| #5 Match leave and bills (IDEA-005) | not run | 71 | 72 | 58 | 82 | 80 | 71 | n/a | n/a | 5 |
| #6 Coffee machine (IDEA-006) | not run | 9 | 3 | 2 | 30 | 10 | 9 | n/a | n/a | 1 |

Policy adjustments depend on the policy checks as they stand; they change when policies are added or checks are marked fixed.

### 8.10 Process trail (how an answer was produced)
Seven nodes, each showing what started it, what went in and what came out: 1 Idea comes in → 2 Overlap check → 3 Three AI models → 4 Four criteria → 5 Company policies → 6 Future-proof → 7 Ranked. "Replay" lights the nodes in order.

### 8.11 What-if sliders
Four sliders (one per criterion) re-weight the criteria and show the new score and the change against the scored value. They are for exploring; they do not change stored scores.

---

## 8b. The RABA agent and its skillsets
`agent/RABA-AGENT.md` defines how the agent behaves: mission and principles, the six-step operating loop (understand, retrieve, evaluate, check policy, explain, hand over), five autonomy levels (explain, suggest, draft, act with approval, never alone), roles, answer style, scope and refusals, policy awareness, tools and data, safety (data is not instructions, privacy, least privilege, logging), what to do when unsure, golden test cases and the standards followed. `SKILLS.md` lists fourteen skillsets, each in `.claude/skills/<name>/SKILL.md` with purpose, inputs, steps, output, guardrails, design rules, acceptance checks and code location: idea scoring, overlap and merge, improvement suggestions, review workflow, impact tracking, policy check, future-proof, rescue clinic, risk ownership, reuse and planning, meeting agent, reasoning document, design system, agent operating rules. The live chat reads `knowledge/agent-operating-rules.md` and the other knowledge files through `server.py`.

## 9. Data and state
State is one object in the browser (saved under the key prefix `raba7.v9.`): user, selected idea, merged or not, rescued or not, statuses, comments, improvement edits, risk confirmations, reuse additions, policies, policy check overrides, Incognito, added ideas, execution stage, milestones, activity log, meeting settings, chat threads, sidebar visibility. Nothing is sent anywhere unless `server.py` is running and Chat is used.

## 10. Traceability to the brief
| Brief item | Status | Note |
|---|---|---|
| 1 Scoring with criteria | Done | Four criteria with reasons; three models; policy adjustment |
| 2 Overlap detection | Done | Merge with explanation; computed word overlap for new ideas |
| 3 Improvement suggestions | Done | Curated for top ideas; templates for new ideas |
| 4 Review workflow | Done | All five statuses, notes, activity log |
| 5 Tracking and impact | Done | Real results are demo figures |
| Sample data only | Done | Everything fictional |
| Not just a chatbot | Done | End-to-end journey |

## 11. Verification done
- Pages and popups loaded without console errors and without sideways scroll at 375, 768, 1440 and 1920 px.
- Dashboard and Overview re-laid out; roadmap and execution stepper rebuilt for small screens.
- All top-three scores reconcile: model average, criteria total and future-proof agree with the scores of record.
- Rank order changes live when policy checks change.
- New idea: hint, AI check, criteria, overlap, Submitted status.
- Process trail replays; what-if sliders update; backup dialog opens and fits on a phone.
- Not done: formal accessibility audit, load testing, tests with real users.

## 12. Limits and roadmap
**Limits:** the 8 sample ideas' model scores and reasons are written by hand, not live model calls; only Chat is live. The new-idea scorer is a transparent word method, a first look rather than a replacement for a reviewer. Uploaded policy types other than text, Markdown, CSV and JSON are added by name and the rules are typed in. Scores for #5 and #6 come from the criteria view only.

**Roadmap:** (1) live model scoring and meaning-based overlap with the word method as fallback; (2) real sources behind the Library; (3) notifications and reviewer assignment; (4) real KPI feeds for realised impact; (5) roles beyond the two demo accounts; (6) accessibility audit.

## 13. Glossary
| Term | Meaning |
|---|---|
| General score | Idea strength with no company rules applied |
| Company score | General score adjusted by ADTECH policy checks |
| Incognito | View that shows the general score and where the idea does not match policy |
| Future-proof | Rating out of 10 for staying useful about three years |
| Process trail | The seven steps that produced a score, with replay |
| Rescue clinic | Questions that turn a vague idea into a clear one |
| Reuse | Starting from existing ADTECH code, tickets and features |
