# Skillset

What RABA 7 can do, and where the detailed skill files live (`.claude/skills/<name>/SKILL.md`, indexed in `SKILLS.md`).

## Skills the two pages use
| Skill | What it does on the pages |
|---|---|
| Idea scoring | Four weighted criteria, each with a reason; gauges and the five-step derivation. |
| Duplicate and overlap detection | Merges IDEA-001, 002, 003 into IDEA-FUSION-01 with similarity and per-person contribution; Undo and Merge again. |
| Improvement suggestions | Three AI improvisations per idea that a human can reword, switch, or add to. |
| Policy check and future-proof | Locked policies show aligned or gap; gaps close through improvisations; future-proof rating. |
| Risk ownership | Risk list with a likelihood by impact grid; mitigated risks move to the safe corner. |
| Reuse and planning | AdTech database reuse, delivery pipeline, editable pod with match scores. |
| Review workflow | Approve, Needs Revision, Park, with a committee comment. |
| Impact tracking | Planned versus realised impact after approval. |
| Meeting agent | Teams meeting join, simulated summary, Build Sample Prototype. |
| Executive review pages | Rules for building and changing Page 1 and Page 2. |
| Human in the loop | Every decision stays with a person; badges, confirmations, logs. |
| Design system | Tokens, spacing, motion and responsive rules. |

## Agent behaviour
See `agent/RABA-AGENT.md`: mission, principles, autonomy levels (what it may do alone and what always needs a person), answer style, safety.

## Library and chat
- **AdTech Database & Library:** code modules, Jira tickets, meeting notes, vendor entries. The chat bar answers in plain words with the source named, or says nothing matched.
- **RABA 7 Chat:** turns a raw idea into a tidy one and checks it against the ideas already in the funnel.

## Adding a skill
Create `.claude/skills/<name>/SKILL.md` with `name`, `description`, purpose, rules and checks. Add a row to `SKILLS.md`.
