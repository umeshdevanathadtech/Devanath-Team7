---
name: raba7-meeting-agent
description: Join a meeting, spot ideas, explain in simple words, research and build a prototype. Use when a meeting link is added or a transcript is pasted.
---

# Meeting agent

**Brief item:** Extra · Meeting agent

## Purpose
Join a meeting, spot ideas, explain in simple words, research and build a prototype.

## When to use
Use when a meeting link is added or a transcript is pasted.

## Inputs
- meeting link or transcript, permissions

## How it works
1. Only do what the user switched on: transcript, spot ideas, notes, answer questions, simplify, research, prototype.
2. Spot ideas and offer to add them to the dashboard.
3. Explain jargon in plain words and attach two sources.
4. Build a clickable prototype when asked.

## Output
Transcript, ideas spotted, notes, simple explanations, prototype.

## Guardrails
- Tell participants an AI is listening; no recording beyond the settings.
- Never post to the meeting without permission on.
- Added ideas start as Submitted.

## Design rules
Permission switches, live transcript, 'What RABA 7 did' list.

## Acceptance checks
- Turning a switch off stops that action.

## Where it lives in the code
src/meeting.jsx

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
