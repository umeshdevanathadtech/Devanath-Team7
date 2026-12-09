---
name: raba7-sensitive-data-routing
description: Detect personal, secret or client data in chat, new ideas and attached files, keep it out of the model, and route the work to an approved company suite such as Microsoft 365 Copilot or Claude for Work. Use before any text leaves the workspace.
---

# Sensitive-data routing

**Brief item:** Extra · Protect company data (links to POL-PII-03 and POL-AI-01)

## Purpose
Stop personal data, secrets and client data from reaching a general model, and give the person a safe way to continue.

## When to use
Use on every chat message, every attached file and every new idea, before sending or saving.

## Inputs
- the text of the message, idea or file

## How it works
1. Scan the text for: connection strings, API keys and tokens, passwords, card numbers (13-16 digits that pass the Luhn check), Aadhaar-style and PAN numbers, email addresses, phone numbers, and confidential markings.
2. Mask each sample (first and last two characters) and list the kinds found with counts and a High or Medium rating. High: secrets, cards, ID numbers. Medium: email, phone, confidential marking.
3. Offer three paths: Redact and continue (values become placeholders such as [EMAIL]); Use an approved suite (Microsoft 365 Copilot, Claude for Work, Azure OpenAI in ADTECH's tenant) with a hand-off note that has the values removed; Continue as is (never allowed for High).
4. Log the choice in the activity log with the kinds found, never the values.
5. The server redacts again as a second line of defence, so nothing reaches the model unmasked.

## Output
A confirmation dialog, a redacted message or a hand-off note, and an activity log entry.

## Guardrails
- Never send, store or repeat the original values.
- Never let a person send High items as they are.
- The suite list is a placeholder; ADTECH IT decides what is approved. In the demo nothing leaves the screen.
- Say 'matches the written policy', never 'compliant with the law'.

## Design rules
A calm dialog with a shield icon, a table of what was found, one primary action, plain wording, Escape closes.

## Acceptance checks
- A message with an email and a card number opens the dialog and sends nothing.
- Redact and continue sends only placeholders.
- Choosing a suite shows a note with no original values.
- Plain questions such as 'why is idea 1 at 86?' never trigger it.

## Where it lives in the code
src/suite.jsx (scanSensitive, redactText, SUITES, GuardModal); src/core.jsx (useChat guard); src/pages.jsx (AddIdea); server.py (redact_sensitive)

## Standards this skill follows
- **AI standard:** transparency (say what the AI did and why), human oversight (a person can override and decides anything consequential), accountability (an owner for every output), privacy (sample data only, no personal data to outside services), record-keeping (log inputs, outputs and who changed what). Principles drawn from NIST AI RMF 1.0, ISO/IEC 42001 and Microsoft's Guidelines for Human-AI Interaction.
- **Professional standard:** requirements traceable to the InnovateX brief (ISO/IEC/IEEE 29148 practice), human-centred design (ISO 9241-210), accessibility target WCAG 2.2 AA, software quality (ISO/IEC 25010).
- Alignment is by intent. No certification is claimed.
