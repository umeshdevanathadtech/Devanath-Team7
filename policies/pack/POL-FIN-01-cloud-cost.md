# POL-FIN-01 · Cloud Cost Governance

> TEMPLATE. This is a starting text written for the RABA 7 demo. Replace every part with ADTECH's real policy before relying on it. It is not legal advice.

| Field | Value |
|---|---|
| Policy ID | POL-FIN-01 |
| Owner | Finance and DevOps |
| Version | v0.1 draft |
| Effective date | [DD Month YYYY] |
| Review every | 12 months |
| Ideas it usually affects | merged booking idea |
| Approved by | [Name, role] |

## 1. Purpose

Stop paying for idle non-production cloud resources.

## 2. Scope

All non-production compute, storage and containers in ADTECH cloud accounts.

## 3. Rules

Each line below is one checkable rule. RABA 7 reads these lines as the checks for an idea.

- Idle non-production resources must shut down within 12 hours.
- Every cloud resource must carry an owner and cost-centre tag.
- Resources without a tag must be reported weekly and removed after 14 days.
- Savings claimed by a project must be confirmed by Finance before they are reported.

## 4. How it is checked

Evidence kept: Cost reports, tag audits, shutdown logs.

## 5. Exceptions

An exception is approved in writing by the policy owner, has an end date, and is recorded in the exception register.

## 6. Roles

The policy owner keeps the text current. Team leads apply it. The admin in RABA 7 records the result of each check.

## 7. Related references (for information only)

FinOps Foundation framework (reference only).

## 8. Change log

| Version | Date | Change | By |
|---|---|---|---|
| v0.1 | [date] | First draft from the RABA 7 template | [name] |
