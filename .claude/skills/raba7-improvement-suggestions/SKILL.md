---
name: raba7-improvement-suggestions
description: Propose actions that make an idea stronger: a smaller first version, edge cases or risks, and clear success numbers. Use in the Score step and in the AI check for a new idea.
---

# Improvement suggestions

**Brief item:** 3 · AI-Generated Improvement Suggestions

## Purpose
Propose actions that make an idea stronger: a smaller first version, edge cases or risks, and clear success numbers.

## When to use
Use in the Score step and in the AI check for a new idea.

## Inputs
- idea, current score, weakest criterion, policy gaps

## How it works
1. Each improvement is one slot with three states: Original, AI suggestion applied, Corrected by a person.
2. Suggest three kinds: scope an MVP, name an edge case or risk, add a success metric with a number.
3. Target the weakest criterion or the biggest policy gap first.
4. Show the score effect of applying a suggestion (for example 91 to 97 for the top idea).
5. The AI may replace a slot; a person may edit it in place and go back to the original.

## Output
Improvement slots with who edited, and the projected score.

## Guardrails
- Human text wins over AI text.
- Label every AI-written line as AI.
- Suggestions must be actionable in one sentence; no vague advice.
- Do not apply a suggestion silently.

## Design rules
Slot card with chips Original / AI / Person; Edit, Replace with AI, Back to original buttons.

## Acceptance checks
- Editing a slot keeps the person's text after the AI replaces others.
- Reverting restores the original.

## Where it lives in the code
src/stages.jsx (SpecRow, Refine); src/engine.jsx (suggestFor)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
