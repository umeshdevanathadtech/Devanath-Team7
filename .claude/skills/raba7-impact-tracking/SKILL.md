---
name: raba7-impact-tracking
description: Follow an approved idea into delivery and compare planned with realised impact. Use after approval and whenever progress, a milestone or a result changes.
---

# Implementation tracking and impact

**Brief item:** 5 · Implementation Tracking and Impact Dashboard

## Purpose
Follow an approved idea into delivery and compare planned with realised impact.

## When to use
Use after approval and whenever progress, a milestone or a result changes.

## Inputs
- owner, milestones, planned and realised KPIs, stage

## How it works
1. Stages: Approved, Planned, In build, In execution.
2. Milestones toggle done (admin).
3. Each KPI shows planned vs realised and a progress bar.
4. The savings calculator turns teams x hours x rate into a yearly figure.
5. Everything appears in the activity log.

## Output
Owner, milestones, KPI cards, savings estimate.

## Guardrails
- Label demo figures as sample.
- Realised numbers must come from a named source in a real deployment.
- Do not claim savings without the inputs shown.

## Design rules
Four-column stepper (number above label on phones), KPI cards, milestone list.

## Acceptance checks
- Approving shows KPIs.
- Stepper has no sideways scroll at 375 px.

## Where it lives in the code
src/stages2.jsx (Impact); src/data.jsx (IMPACT, EXEC_STAGES)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
