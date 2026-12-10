# RABA 7 skillsets

Each skillset is a `SKILL.md` in `.claude/skills/<name>/`. Together they say how RABA, the agentic AI for ADTECH, should work, in line with the InnovateX brief, the design we built, AI standards and professional standards.

| Skillset | Brief item | What it does |
|---|---|---|
| [Idea scoring](.claude/skills/raba7-idea-scoring/SKILL.md) | 1 · AI-Powered Idea Evaluation and Scoring | Score an idea on clear criteria with a short reason for each, never a black-box number. |
| [Duplicate and overlap detection](.claude/skills/raba7-overlap-merge/SKILL.md) | 2 · Duplicate and Overlap Detection | Find ideas that say the same thing, explain how they overlap, and help merge or link them. |
| [Improvement suggestions](.claude/skills/raba7-improvement-suggestions/SKILL.md) | 3 · AI-Generated Improvement Suggestions | Propose actions that make an idea stronger: a smaller first version, edge cases or risks, and clear success numbers. |
| [Review workflow, comments and decisions](.claude/skills/raba7-review-workflow/SKILL.md) | 4 · Review Workflow, Comments and Decisions | Support structured discussion and clear status changes with a record of who decided what. |
| [Implementation tracking and impact](.claude/skills/raba7-impact-tracking/SKILL.md) | 5 · Implementation Tracking and Impact Dashboard | Follow an approved idea into delivery and compare planned with realised impact. |
| [ADTECH policy check and company score](.claude/skills/raba7-policy-check/SKILL.md) | Extra · Company-aware scoring (Incognito) | Match an idea against ADTECH policies, change the score, and show gaps with fixes. |
| [Future-proof rating](.claude/skills/raba7-future-proof/SKILL.md) | Extra · Future-proof | Rate how long an idea stays useful, with and without ADTECH's regulation rules. |
| [Rescue clinic](.claude/skills/raba7-rescue-clinic/SKILL.md) | Extra · Rescue a vague idea | Turn a vague idea into a clear one by asking the few questions that matter. |
| [Risk ownership and market scan](.claude/skills/raba7-risk-ownership/SKILL.md) | Extra · Risks with owners | List what could go wrong and say who handles each risk: AI, Human or Admin. |
| [Reuse and planning](.claude/skills/raba7-reuse-planning/SKILL.md) | Extra · Plan with existing ADTECH code | Compare building from scratch with reusing ADTECH code and assemble a team. |
| [Meeting agent](.claude/skills/raba7-meeting-agent/SKILL.md) | Extra · Meeting agent | Join a meeting, spot ideas, explain in simple words, research and build a prototype. |
| [Reasoning document and process trail](.claude/skills/raba7-reasoning-document/SKILL.md) | Extra · Show the work | Produce a document that explains why each step works the way it does and what happened to the idea. |
| [RABA 7 design system](.claude/skills/raba7-design-system/SKILL.md) | Design · Look, feel and responsive rules | Keep every screen consistent, calm and readable from phone to wide screen. |
| [Sensitive-data routing](.claude/skills/raba7-sensitive-data-routing/SKILL.md) | Extra · Protect company data | Detect personal, secret or client data, keep it out of the model and route the work to an approved suite (Microsoft 365 Copilot, Claude for Work). |
| [Microsoft market watch](.claude/skills/raba7-microsoft-market-watch/SKILL.md) | Brownie points · Reuse before build | Compare an idea with what Microsoft already offers and suggest reuse, extend, build or route. |
| [Topic grouping and filters](.claude/skills/raba7-idea-grouping/SKILL.md) | Extra · Group by concept | Tag ideas by topic, filter the lists and catch copies that use different words. |
| [RABA agent operating rules](.claude/skills/raba7-agent-operations/SKILL.md) | Agent · How the RABA agent behaves | Define how the ADTECH agentic assistant thinks, acts, asks for approval and stays inside its limits. |
| [Executive review pages](.claude/skills/raba7-executive-review/SKILL.md) | Review · Funnel to approved plan | Build or change Page 1 and the four-step Page 2 in the current look. |
| [Human in the loop](.claude/skills/raba7-human-in-the-loop/SKILL.md) | Trust · Person decides | Keep every score, merge, push, approval and send under human control. |

See also: `CLAUDE.md`, `docs/PAGES-GUIDE.md`, `docs/DESIGN-SYSTEM.md`, `agent/RABA-AGENT.md` (how the agent behaves), `policies/` (policy template and starter pack), `docs/RABA7-Product-Document.docx` (BRD, PRD, IA, strategy, scoring).
