# POL-SEC-07 · Secure Development and Code Review

> TEMPLATE. This is a starting text written for the RABA 7 demo. Replace every part with ADTECH's real policy before relying on it. It is not legal advice.

| Field | Value |
|---|---|
| Policy ID | POL-SEC-07 |
| Owner | Security Engineering |
| Version | v0.1 draft |
| Effective date | [DD Month YYYY] |
| Review every | 12 months |
| Ideas it usually affects | all top ideas |
| Approved by | [Name, role] |

## 1. Purpose

Keep code, secrets and service accounts safe from the first commit.

## 2. Scope

All ADTECH source code, build pipelines, bots, integrations and the accounts they use.

## 3. Rules

Each line below is one checkable rule. RABA 7 reads these lines as the checks for an idea.

- All code must have peer review before it is merged.
- Bots that use chat or CI tokens must run on least-privilege service accounts.
- Secrets must never be stored in source code or chat.
- New dependencies must pass a security scan before release.
- Service-account permissions must be reviewed every quarter.

## 4. How it is checked

Evidence kept: Pull request approvals, scan reports, access review records.

## 5. Exceptions

An exception is approved in writing by the policy owner, has an end date, and is recorded in the exception register.

## 6. Roles

The policy owner keeps the text current. Team leads apply it. The admin in RABA 7 records the result of each check.

## 7. Related references (for information only)

OWASP ASVS and SAMM; ISO/IEC 27001 (reference only).

## 8. Change log

| Version | Date | Change | By |
|---|---|---|---|
| v0.1 | [date] | First draft from the RABA 7 template | [name] |
