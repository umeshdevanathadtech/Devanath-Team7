---
name: raba7-idea-grouping
description: Group ideas by topic with simple keyword concepts, filter the lists, and use the topic to catch duplicates that use different words. Use on the dashboard and when checking overlap.
---

# Topic grouping and filters

**Brief item:** Extra · AI grouping and filters

## Purpose
Show the portfolio by theme, and catch copies that use different words for the same thing.

## When to use
Use when the dashboard opens, when a filter is used, and inside the duplicate check.

## Inputs
- idea titles, problems and mechanisms

## How it works
1. Tag each idea with up to three of seven topics: Environments and releases, Data and databases, Privacy and security, People and planning, Workplace, AI and automation, Testing and quality.
2. Rank topics by matches; AI and automation and Testing and quality count for less, so a specific topic leads.
3. Show topic chips with counts; selecting one filters the idea list and the full ranking.
4. Feed the main topic to the duplicate check (see the overlap skill).

## Output
Topic chips, topic tags on each row, a filtered list.

## Guardrails
- Topics are keyword based and can be wrong for short ideas; let a person see and ignore them.
- Never hide an idea permanently; 'All' always restores the list.

## Design rules
A single row of pill chips with counts above the lists; the active chip is dark.

## Acceptance checks
- Idea #2 is tagged Privacy and security first.
- Selecting Workplace leaves only the coffee idea.
- 'All' restores everything.

## Where it lives in the code
src/suite.jsx (CONCEPTS, conceptsOf, TopicFilter, TopicTags); src/pages.jsx (Dashboard)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
