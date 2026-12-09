---
name: raba7-rescue-clinic
description: Turn a vague idea into a clear one by asking the few questions that matter. Use for ideas scoring below 40 or flagged as too vague (sample: IDEA-008, 34).
---

# Rescue clinic

**Brief item:** Extra · Rescue a vague idea

## Purpose
Turn a vague idea into a clear one by asking the few questions that matter.

## When to use
Use for ideas scoring below 40 or flagged as too vague (sample: IDEA-008, 34).

## Inputs
- vague idea text

## How it works
1. Ask at most three questions: what exactly, how will success be measured, who reviews the result.
2. Show the answers as a rewritten idea with the new title.
3. Re-score: sample 34 becomes 86.
4. Offer to move the rewritten idea into the ranking.

## Output
Three Q&A pairs, rewritten idea, before/after score.

## Guardrails
- Never invent the answers; mark them as sample or from the submitter.
- Keep the original text visible.

## Design rules
Tangerine-ringed panel, closed by default; before/after score tiles.

## Acceptance checks
- After rescue the idea appears at #4 with 86.

## Where it lives in the code
src/stages.jsx (Rescue); src/data.jsx (RESCUE)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
