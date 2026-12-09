---
name: raba7-overlap-merge
description: Find ideas that say the same thing, explain how they overlap, and help merge or link them. Use when someone types or adds an idea, when the dashboard opens, or when a user asks whether an idea is a copy.
---

# Duplicate and overlap detection

**Brief item:** 2 · Duplicate and Overlap Detection

## Purpose
Find ideas that say the same thing, explain how they overlap, and help merge or link them.

## When to use
Use when someone types or adds an idea, when the dashboard opens, or when a user asks whether an idea is a copy.

## Inputs
- new or existing idea texts

## How it works
1. Lower-case, drop common words, reduce words to a simple stem.
2. Word overlap = shared words / all distinct words, with the shared words listed.
3. Topic check: tag each idea with up to three of seven topics. The same main topic, with enough topic words, counts even when the wording differs (book and reserve).
4. Verdict. **Likely copy:** word overlap 50% or more; or same main topic and 25% overlap; or same main topic, 3 or more topic words in each idea and 10% overlap. **Related:** 14% or more with at least 2 shared words; or same main topic and 2 or more topic words in each idea. **Different:** anything lower. Show the three closest.
5. Ask the models to read the meaning; sample copies IDEA-001/002/003 read 84% overlap. Show both and say why they differ.
6. Offer Merge (one idea enters the ranking) or Link. Keep the originals visible, marked Merged.

## Output
Matches with %, shared words, a one-line explanation, merge or link action.

## Guardrails
- Merging is a person's action; the AI only proposes.
- Never delete the originals; show 'Merged into #1'.
- Say when a match is weak. Do not force a merge.
- Limits: short ideas have few words, and common ADTECH terms can make unrelated ideas look close. Say 'first look'.

## Design rules
Live 'Heads up: close to...' hint under the add box; merge panel with a tangerine left rule; merged tile after merging.

## Acceptance checks
- Typing a Slack booking idea names a booking idea as the closest match and rates it Likely copy.
- The three sample booking ideas each rate Likely copy against one another.
- After merge the ranking has one booking idea.
- Originals remain readable.

## Where it lives in the code
src/engine.jsx (similarity, findOverlaps, MergeProof); src/suite.jsx (dupCheck, DupCriteria, topics); src/pages.jsx (AddIdea, Dashboard merge panel)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
