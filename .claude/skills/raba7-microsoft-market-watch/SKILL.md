---
name: raba7-microsoft-market-watch
description: Compare each idea with what Microsoft already offers, say what is covered and what stays ADTECH's own, and suggest build, extend, reuse or route. Use on the idea overview, in the idea list and when someone asks what Microsoft does.
---

# Microsoft market watch

**Brief item:** Brownie points · Clever architecture, reuse before build

## Purpose
Stop ADTECH building what a mainstream platform already gives, and focus the build on what is truly ADTECH's.

## When to use
Use when an idea is opened, when a new idea is added, or when someone asks 'does Microsoft already do this?'.

## Inputs
- the idea and its topic
- the Microsoft snapshot in `knowledge/market-watch.md`

## How it works
1. Look up the idea in the snapshot; for a new idea use its main topic.
2. Show coverage: Mostly covered, Partly covered, Not covered, Not a software idea, or Unclear until defined.
3. List the Microsoft products with one line each, then the gap that stays ADTECH's.
4. Suggest one move: Reuse, Extend, Build, Route or Rescue first.
5. Link the public page and show the snapshot date.

## Output
A panel with coverage, products, the gap, the move, sources and the date.

## Guardrails
- Use only public product pages; label previews and the snapshot date.
- Never claim a product cannot do something; say 'the public pages do not describe it'.
- Not a procurement recommendation. A person decides.
- If the idea is too short to compare, say so and send it to the rescue clinic.

## Design rules
A quiet panel under Process trail; a coverage pill in each idea row; links open in a new tab.

## Acceptance checks
- Idea #2 (PII masking) shows Mostly covered and names static and dynamic masking and the difference.
- Idea #6 (coffee) shows Not a software idea and Route.
- A new idea about booking servers is matched by topic to Azure Deployment Environments.
- The snapshot date is visible.

## Where it lives in the code
src/suite.jsx (MSMARKET, msFor, MicrosoftWatch, MicrosoftChip); src/pages.jsx (Overview, IdeaLine); knowledge/market-watch.md

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
