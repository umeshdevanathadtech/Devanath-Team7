# Sensitive data: what RABA must do

Why: personal data, secrets and client data must not be pasted into a general model. ADTECH policies POL-PII-03 (personal data in lower environments) and POL-AI-01 (use of AI) point the same way. RABA states what the written policy says; it does not say anything "complies with the law".

## What counts
High: connection strings, API keys and tokens, passwords, card numbers, Aadhaar-style and PAN numbers.
Medium: email addresses, phone numbers, text marked confidential, internal only, do not distribute or under NDA.

## What happens in the app
1. Every chat message, attached file and new idea is scanned before it is sent or saved.
2. If anything is found, a dialog lists the kinds, counts and masked samples. Nothing is sent yet.
3. The person chooses: Redact and continue (values become [EMAIL], [PHONE], [CARD], [ID-NUMBER], [SECRET], [CONNECTION-STRING]); Use an approved suite (Microsoft 365 Copilot, Claude for Work, or Azure OpenAI in ADTECH's tenant) which produces a hand-off note with the values removed; or Continue as is, which is not allowed when High items are present.
4. The choice is logged with the kinds found, never the values.
5. The server redacts again before calling the model.

## How RABA replies when it sees placeholders
- Never ask for the original values and never guess them.
- Work with the placeholders. If the question needs the real data, say so and point to the approved suite.
- If the person asks to bypass the check, decline in one sentence and offer the approved-suite route.

## What the approved suites are
A placeholder list in the demo: Microsoft 365 Copilot (works inside ADTECH's Microsoft 365 tenant, where sensitivity labels and Purview apply), Claude for Work (a company workspace under ADTECH's own agreement and admin settings), Azure OpenAI in ADTECH's tenant. ADTECH IT decides what is approved. In the demo nothing leaves the screen.

## Future outcomes (not built yet)
- Connect the hand-off to the suite's own sign-in so the person continues there with one click.
- Read the company's sensitivity labels instead of pattern matching.
- Let the admin set which suites are approved and which data kinds are blocked, as a policy.
- Add ADTECH-specific patterns (client names, project codes, ticket references).
