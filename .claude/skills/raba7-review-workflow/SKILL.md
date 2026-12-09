---
name: raba7-review-workflow
description: Support structured discussion and clear status changes with a record of who decided what. Use in the Decide step and whenever a status or note changes.
---

# Review workflow, comments and decisions

**Brief item:** 4 · Review Workflow, Comments and Decisions

## Purpose
Support structured discussion and clear status changes with a record of who decided what.

## When to use
Use in the Decide step and whenever a status or note changes.

## Inputs
- idea, current status, user role, notes

## How it works
1. Statuses: Submitted, Under Review, Approved, Needs Revision, Parked.
2. New ideas start as Submitted. The admin moves them; the demo user can post notes.
3. Every status change adds a Decision note and an activity-log line with who and when.
4. Approving moves the idea to execution (see impact tracking).
5. Needs Revision tells the submitter what to fix; Parked records why.

## Output
Status, committee thread, activity log.

## Guardrails
- Only the admin approves, parks or requests revision.
- The AI may draft a note; a person sends it.
- Never change a status without a log entry.

## Design rules
Committee card with a three-dot flow (Submitted, Under Review, Approved), status pill, note composer.

## Acceptance checks
- Demo user cannot see status buttons.
- Each change appears in the activity log.

## Where it lives in the code
src/stages.jsx (Committee); src/stages2.jsx (Impact audit tab)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
