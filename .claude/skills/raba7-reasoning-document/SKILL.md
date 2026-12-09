---
name: raba7-reasoning-document
description: Produce a document that explains why each step works the way it does and what happened to the idea. Use at the end of the Decide step or when a user wants the basis of a result.
---

# Reasoning document and process trail

**Brief item:** Extra · Show the work

## Purpose
Produce a document that explains why each step works the way it does and what happened to the idea.

## When to use
Use at the end of the Decide step or when a user wants the basis of a result.

## Inputs
- full idea state

## How it works
1. For each of the six steps give: why, how it works, what it produced, what happened.
2. Add the process trail (7 nodes: idea in, overlap, three models, four criteria, policies, future-proof, rank) with what started each, what went in, what came out.
3. Add policy checks, future-proof basis, improvements and who edited, risks and owners, plan, demo, decision.
4. Offer download (.md), print or PDF, and copy.

## Output
Markdown document and an on-screen trail with Replay.

## Guardrails
- Document reflects the current state, not a template.
- State that demo data is sample.

## Design rules
Trail with numbered tangerine nodes; light document page.

## Acceptance checks
- Document has every step and the trail.

## Where it lives in the code
src/report.jsx; src/engine.jsx (trailFor, Trail)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
