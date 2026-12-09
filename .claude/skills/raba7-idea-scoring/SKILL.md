---
name: raba7-idea-scoring
description: Score an idea on clear criteria with a short reason for each, never a black-box number. Use when an idea is shown, ranked, added or re-scored, or when a user asks why a score is what it is.
---

# Idea scoring

**Brief item:** 1 · AI-Powered Idea Evaluation and Scoring

## Purpose
Score an idea on clear criteria with a short reason for each, never a black-box number.

## When to use
Use when an idea is shown, ranked, added or re-scored, or when a user asks why a score is what it is.

## Inputs
- idea text (title, problem, mechanism, effort, impact)
- department and submitter
- for sample ideas: model scores and hand-written reasons

## How it works
1. Score four criteria 0-100 with a one-line reason each: Business impact 35%, Strategic alignment 30%, Feasibility 20%, Cost and effort 15% (higher = cheaper, quicker).
2. Weighted total = 0.35 x impact + 0.30 x alignment + 0.20 x feasibility + 0.15 x cost.
3. Get three model views (Groq: overlap and memory, Gemini: market and future-proofing, Claude: architecture and upgrades). General score = their average (top ideas).
4. Compare: criteria total and model average should agree within a few points; show the gap, do not hide it.
5. Hand the general score to the policy-check skill to get the company score.
6. For a new idea with no model run, score from its own words (benefit words raise impact, ADTECH-area words raise alignment, small-tool words raise feasibility and cost, big words lower them, very short ideas lose points as vague).

## Output
Four criteria with reasons, weighted total, general score, model views, agreement gap.

## Guardrails
- Never show a number without its basis one tap away.
- State when a score is sample data or computed from words, not a live model call.
- Do not invent evidence. If a criterion cannot be judged, say so and score low with the reason 'not enough information'.
- A person can override; log who and why.
- Scores of 80-100 strong, 60-79 promising, below 60 needs rework.

## Design rules
Score popup with tap-for-why bars and what-if sliders; dot-matrix number; four bars in tangerine on a silver track.

## Acceptance checks
- Top ideas: criteria total within 1 point of the score of record.
- Sample idea IDEA-006 (coffee machine) scores 9 and is labelled not software.
- A new idea with no benefit words gets a low impact reason that asks for a number.
- Every criterion has a non-empty reason.

## Where it lives in the code
src/engine.jsx (CRITERIA, CRIT, critFor, evaluateText, CritBars, WhatIf); src/policy.jsx (scoreFor); src/data.jsx (TOP brains)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
