# Sample data: four ideas that show every RABA 7 behaviour

Paste this (or click "Try the sample data" in a project chat). RABA 7 reads the four blocks, checks each idea and offers to build a new project from them. The dashboard of that project is then built from these ideas.

## 1. Smart Merge (80%+ overlap with IDEA-FUSION-01)
Title: Auto-Release Idle Staging Servers After QA Runs
Input to paste: QA and Dev teams leave staging containers running overnight after regression tests finish, burning AWS cloud budget and blocking morning deploys. Build a webhook that detects idle test servers for 30 minutes and automatically tears them down while posting a summary in MS Teams.
RABA 7 does: flags a meaning overlap of 84% or more with IDEA-FUSION-01 (Unified Test Server Booking & Auto-Lock), offers a reversible merge with co-author credit, and checks POL-FIN-01 (Cloud Cost) and POL-ENV-02 (Test Environment Governance).

## 2. Restricted "AdTech Copilot Suite" mode (zero external leakage)
Title: Automated Aadhaar & PAN Redaction in Production DB Exports
Input to paste: Support engineers export customer production database snapshots containing raw Aadhaar numbers, PAN cards, and client billing records to debug tickets. Build an automated pre-export scanner that masks customer PII fields and logs every access request for compliance audits.
RABA 7 does: detects customer personal data and production database references, cuts off public models (Grok, Gemini), locks routing to AdTech Copilot Suite only, enforces POL-PII-03 and POL-ACC-04, and pulls adtech-pii-masker and SEC-AUDIT-109 from the AdTech Database. Nothing from this idea is sent to a public model.

## 3. High-speed database reuse and cross-project resonance
Title: Pre-Deploy SQL Migration Risk & Rollback Validator
Input to paste: Schema migrations in CI/CD occasionally lock high-traffic tables during peak hours. Add an automated SQL linter in pull requests that detects table-locking queries, estimates rollback time, and blocks risky migrations unless a DBA approves.
RABA 7 does: matches the existing database guard hook (ci-cd-guard-hook) and POL-CHG-05 (Database Change Governance), shortens estimated delivery by about 55%, and shows Impact Out to the live ADTECH database project ERPLens Core.

## 4. Honest AI escalation (Needs Human Attention)
Title: Ergonomic Standing Desks & Quiet Pods for Hyderabad Floor 4
Input to paste: Developers on the 4th floor in Hyderabad get back fatigue during long sprints and lack quiet spaces for client calls. Install motorized standing desks and two acoustic phone booths near Wing B.
RABA 7 does: refuses to invent a software ROI score, routes it to Needs Human Attention • Admin/HR Decision, and raises the Needs Attention counter by one.

## How pasted data is read
- Blocks with "Title:" and "Input to paste:" (or "Description:") are one idea each. Numbered or bulleted lists, CSV with a title column, and three or more separate paragraphs also work.
- A project name can be given in the message ("project called X"); otherwise it is "Sample data project".
- The rules are keyword-based and run offline. A person confirms the project and every decision.
