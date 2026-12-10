# Reasoning

Why the product works the way it does.

## The problem
Employees submit many ideas. Many overlap, few are scored on the same terms, and good ones stall between "nice idea" and "staffed project". Reviewers have little time.

## Principles
1. **AI drafts, a person decides.** Scores, merges and suggestions are proposals. Approval, pushing and sending stay with people.
2. **Show the work.** Every number opens a derivation with weights and inputs, so a reviewer can disagree with a specific line, not a black box.
3. **Editable AI.** Improvisations can be reworded, switched off or added to. Results follow instantly, so people see the consequence of their choice.
4. **Policies are fixed.** Company policy is locked and read-only. Ideas adapt to policy, never the reverse.
5. **Reuse before build.** The AdTech database already holds code, tickets and meetings. Showing what exists turns 10 weeks into 4.5.
6. **Close the loop.** Learnings return to the database, and impact flows out to the person who runs the project.
7. **Calm interface.** One accent colour, warm greys, short copy. Decisions stand out because nothing else shouts.

## Decisions and why
| Decision | Reason |
|---|---|
| Competitive analysis in the overview; improvisations tuned to it | Reviewers see what Microsoft already offers before they judge the idea, so effort goes into what stays ADTECH's, and reuse is chosen where it exists. |
| Merge duplicates into one fused idea, with Undo | Reviewers judge one idea, authors still get credit, and nothing is lost. |
| Rank Top 3 is off by default | Ranking is a choice for the reviewer, not a default. |
| Page 1 is a scan, Page 2 is a review | Different jobs: decide what to look at, then decide on it. |
| Pre-flight prompt with a time estimate | Sets expectations: a full review takes about three minutes. |
| Four linear steps | Keeps a live presentation on track. |
| Push goes to a named project manager the Admin picks | Accountability sits with the person in charge of the project. Never a vendor thread. |
| Teams only | One channel for meetings, kickoff and follow-up. |
| Approval unlocks the kickoff and impact tracker | Execution starts only after a human decision. |
| Planned versus realised impact | Ideas are judged by results, not only by promise. |
| No pure black, no sparklines, no dot numerals | A professional, restrained look that reads well on screen share. |

## Trade-offs and limits
- All data is sample data; connections to Jira, Teams and Groq are simulated.
- Full review data exists for three ideas; IDEA-005, 006 and 008 are marked as pending or needing a person.
- Scoring weights are a judgement call and are shown, so a committee can change them.
