# POL-PII-03 · Data Privacy and PII Handling

> TEMPLATE. This is a starting text written for the RABA 7 demo. Replace every part with ADTECH's real policy before relying on it. It is not legal advice.

| Field | Value |
|---|---|
| Policy ID | POL-PII-03 |
| Owner | Security and Privacy |
| Version | v0.1 draft |
| Effective date | [DD Month YYYY] |
| Review every | 12 months |
| Ideas it usually affects | IDEA-007, IDEA-004, merged booking idea |
| Approved by | [Name, role] |

## 1. Purpose

Protect customer personal data wherever ADTECH stores, copies, masks or shares it.

## 2. Scope

Production databases, snapshots, test and staging copies, logs, exports and analytics extracts that may hold customer personal data (email, phone, PAN, Aadhaar, device and user identifiers).

## 3. Rules

Each line below is one checkable rule. RABA 7 reads these lines as the checks for an idea.

- Customer PII (email, phone, PAN, Aadhaar) must not exist unmasked outside production.
- Masking must be irreversible in test copies.
- Free-text fields must be reviewed by the data owner before a masking rule goes live.
- Any new data field that holds personal data must be registered in the data catalog before release.
- Personal data must be shared only with people who have a recorded business need.
- A suspected personal-data exposure must be reported to Security within 24 hours.

## 4. How it is checked

Evidence kept: Masking job logs, data catalog entries, sampled test-copy scans, access reviews.

## 5. Exceptions

An exception is approved in writing by the policy owner, has an end date, and is recorded in the exception register.

## 6. Roles

The policy owner keeps the text current. Team leads apply it. The admin in RABA 7 records the result of each check.

## 7. Related references (for information only)

India's Digital Personal Data Protection Act 2023; ISO/IEC 27001 and 27701 (reference only).

## 8. Change log

| Version | Date | Change | By |
|---|---|---|---|
| v0.1 | [date] | First draft from the RABA 7 template | [name] |
