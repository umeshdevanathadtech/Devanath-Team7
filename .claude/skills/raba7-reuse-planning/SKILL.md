---
name: raba7-reuse-planning
description: Compare building from scratch with reusing ADTECH code and assemble a team. Use in the Plan step.
---

# Reuse and planning

**Brief item:** Extra · Plan with existing ADTECH code

## Purpose
Compare building from scratch with reusing ADTECH code and assemble a team.

## When to use
Use in the Plan step.

## Inputs
- idea, Library sources, people and skills

## How it works
1. Search tickets, features, code and docs; every item names its source.
2. Two-way switch: what we already have, or projects this idea helps.
3. Roadmap has four phases (Discover, Build, Test, Roll out) with weeks from scratch and with reuse; show weeks saved.
4. Match a team by skill and free time; the admin confirms.

## Output
Reuse list, roadmap, weeks saved, matched team.

## Guardrails
- No fact without a named source.
- Team invites are sent only after the admin confirms.

## Design rules
Two bars without inside text, four phase cards (2x2 on phones), saved tile.

## Acceptance checks
- Idea #1 shows 13 vs 7 weeks.

## Where it lives in the code
src/risks.jsx (ReusePanel); src/stages.jsx (Pipeline); src/engine.jsx (Roadmap); src/library.jsx

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
