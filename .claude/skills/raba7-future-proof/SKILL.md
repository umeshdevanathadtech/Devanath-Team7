---
name: raba7-future-proof
description: Rate how long an idea stays useful, with and without ADTECH's regulation rules. Use when the future-proof tile is shown or opened.
---

# Future-proof rating

**Brief item:** Extra · Future-proof

## Purpose
Rate how long an idea stays useful, with and without ADTECH's regulation rules.

## When to use
Use when the future-proof tile is shown or opened.

## Inputs
- idea, factor notes, policy gaps

## How it works
1. Four factors, each 0-3: Industry direction, Fit with ADTECH plans, Technology shelf life, Regulation and risk.
2. General rating = round(total / 12 x 10).
3. Company rating: each open Gap on a privacy, retention or AI-use policy (POL-PII-03, POL-RET-02, POL-AI-01) takes 1 point off Regulation and risk, never below 0.
4. Incognito shows the general rating; fixing the gap restores the point.
5. Each factor has a one-line note and a link to evidence.

## Output
General and company rating, four factor bars, gaps that cost points.

## Guardrails
- Do not predict beyond about three years.
- Cite evidence or say 'not enough evidence'.
- Regulation notes are not legal advice.

## Design rules
Tile with ten segments; modal with four 3-segment bars and a With ADTECH policies box.

## Acceptance checks
- Idea #1 shows 9 general and 8 company while the AI-use gap is open.
- Fixing the gap returns 9.

## Where it lives in the code
src/engine.jsx (futureFor, futureShown, REG_POLS); src/policy.jsx (FUTURE, BasisModal)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
