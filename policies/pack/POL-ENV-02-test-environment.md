# POL-ENV-02 · Test Environment Access and Usage

> TEMPLATE. This is a starting text written for the RABA 7 demo. Replace every part with ADTECH's real policy before relying on it. It is not legal advice.

| Field | Value |
|---|---|
| Policy ID | POL-ENV-02 |
| Owner | Platform Engineering |
| Version | v0.1 draft |
| Effective date | [DD Month YYYY] |
| Review every | 12 months |
| Ideas it usually affects | merged booking idea |
| Approved by | [Name, role] |

## 1. Purpose

Keep shared test environments predictable, owned and free of accidental overwrites.

## 2. Scope

All shared QA, staging and pre-production servers and the tools used to book or deploy to them.

## 3. Rules

Each line below is one checkable rule. RABA 7 reads these lines as the checks for an idea.

- Every shared test environment must have a named owner at all times.
- Only the owner may deploy to a booked environment.
- Emergency access must be approved by an on-call lead and logged.
- Bookings must expire automatically when the owner is idle.
- Production data must not be loaded into a test environment without an approved masking step.

## 4. How it is checked

Evidence kept: Booking records, deployment logs, override log.

## 5. Exceptions

An exception is approved in writing by the policy owner, has an end date, and is recorded in the exception register.

## 6. Roles

The policy owner keeps the text current. Team leads apply it. The admin in RABA 7 records the result of each check.

## 7. Related references (for information only)

ITIL change and release practice (reference only).

## 8. Change log

| Version | Date | Change | By |
|---|---|---|---|
| v0.1 | [date] | First draft from the RABA 7 template | [name] |
