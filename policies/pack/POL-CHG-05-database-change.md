# POL-CHG-05 · Change Management and Database Changes

> TEMPLATE. This is a starting text written for the RABA 7 demo. Replace every part with ADTECH's real policy before relying on it. It is not legal advice.

| Field | Value |
|---|---|
| Policy ID | POL-CHG-05 |
| Owner | Database Engineering |
| Version | v0.1 draft |
| Effective date | [DD Month YYYY] |
| Review every | 12 months |
| Ideas it usually affects | IDEA-004 |
| Approved by | [Name, role] |

## 1. Purpose

Make production changes safe, reviewed and reversible.

## 2. Scope

Schema changes, data migrations and configuration changes to production databases and the pull requests that carry them.

## 3. Rules

Each line below is one checkable rule. RABA 7 reads these lines as the checks for an idea.

- Every production database change must have a tested rollback.
- High-risk changes (locking a large table) must have DBA approval before merge.
- Every migration must be reviewed by a second engineer before merge.
- Changes to large tables must run in a low-traffic window agreed with the service owner.
- A failed change must be rolled back within the time agreed in the change ticket.

## 4. How it is checked

Evidence kept: Pull request history, rollback test results, change tickets.

## 5. Exceptions

An exception is approved in writing by the policy owner, has an end date, and is recorded in the exception register.

## 6. Roles

The policy owner keeps the text current. Team leads apply it. The admin in RABA 7 records the result of each check.

## 7. Related references (for information only)

ITIL change enablement; OWASP guidance on safe migrations (reference only).

## 8. Change log

| Version | Date | Change | By |
|---|---|---|---|
| v0.1 | [date] | First draft from the RABA 7 template | [name] |
