# Risk playbook (SAMPLE DATA - replace with real content)

Risk handlers:
- AI handles: routine checks such as duplicate detection, log scanning, draft test cases.
- Human handles: judgement calls such as design trade-offs and rollout timing.
- Admin handles: approvals, access, budget and compliance sign-off.

Common risks (sample):
- Data privacy: real customer data in non-production. Mitigation: masking before any copy; admin approves access.
- Production impact: risky database changes. Mitigation: review before merge, run on a copy first, schedule off-peak.
- Adoption: people keep using the old process. Mitigation: pilot with one team, make the new way the easier way.
- Cost: tooling or cloud spend grows. Mitigation: auto-teardown of idle resources, monthly cost report.
- Single owner: only one person knows the tool. Mitigation: documentation and a named backup.

Each risk is rated Low, Medium or High by impact and likelihood. High risks need a named owner before the idea moves to Plan.
