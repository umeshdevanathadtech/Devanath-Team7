---
name: raba7-risk-ownership
description: List what could go wrong and say who handles each risk: AI, Human or Admin. Use in the Risks step.
---

# Risk ownership and market scan

**Brief item:** Extra · Risks with owners

## Purpose
List what could go wrong and say who handles each risk: AI, Human or Admin.

## When to use
Use in the Risks step.

## Inputs
- idea, risks, competitor data, news

## How it works
1. Each risk has a fix and an owner: AI handles it, Human reviews, or Admin decides.
2. Anything touching access, approval, money or policy exceptions goes to Admin.
3. Show a competitor table and recent news or videos with their source.
4. A person can confirm each risk handled.

## Output
Risk list with owner chips, competitor table, reading list.

## Guardrails
- The AI never owns a decision about people, access, money or compliance.
- Name sources for market claims.

## Design rules
Owner chips (AI, Human, Admin), counted summary tiles.

## Acceptance checks
- Every risk shows an owner.

## Where it lives in the code
src/stages.jsx (RiskVault); src/risks.jsx (RiskHandling, Competitors); src/data.jsx (HANDLING, BY)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
