# Sample data: two sets of four ideas that show every RABA 7 behaviour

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

# Set 2

Click "Try sample data, set 2" in a project chat, or paste the blocks below.

## 5. Vendor onboarding and SLA drift (tests POL-VEN-02 and the two-way database loop)
Title: Automated Third-Party Vendor SLA & Security Renewal Radar
Input to paste: New SaaS and cloud vendors often slip into production before security questionnaires expire, and teams miss SLA breach credits when vendor APIs slow down. Build an automated tracker integrated with MS Teams that monitors third-party API uptime against contracted SLAs, flags expiring SOC2/ISO certificates 30 days early, and auto-drafts penalty credit claims.
RABA 7 does: triggers POL-VEN-02 (Vendor Onboarding & Governance) and POL-SEC-07 (Secure Development). Matches past vendor SLA complaints from MS Teams meetings (CloudOps Vendor SLA issue) and shows an admin-only Vendor Compatibility of 76% Fit.

## 6. Post-incident runbook and root-cause auto-drafter (tests POL-INC-06 and the live market pulse)
Title: One-Click MS Teams Incident War-Room Summarizer & Jira RCA Builder
Input to paste: During P1 production outages, engineers spend 2+ hours manually stitching together MS Teams chat logs, error spikes, and deployment timestamps to write Root Cause Analysis documents. Build a bot that listens to active incident war-room threads, extracts the timeline of fixes, creates a pre-filled Jira RCA ticket, and updates internal runbooks.
RABA 7 does: aligns with POL-INC-06 (Incident Response) and POL-AI-01 (AI Transparency). Pulls the historical incident ticket OPS-884 and reuses the MS Teams transcript extraction hooks to cut build time by about 55%.

## 7. Internal API and LLM token quota guardrail (tests POL-FIN-01 and AdTech Copilot Suite routing)
Title: Per-Squad GenAI Token & Cloud API Cost Anomaly Circuit Breaker
Input to paste: Internal microservices and developer scripts occasionally enter retry loops against paid external LLM and cloud APIs, causing unexpected weekend billing spikes. Build a lightweight gateway proxy that enforces per-squad daily token budgets, alerts pod leads on MS Teams at 80% spend, and automatically throttles non-critical batch jobs at 100%.
RABA 7 does: passes POL-FIN-01 (Cloud Cost Governance) and POL-ACC-04 (Access Control). Future-proof rating 9.0+ out of 10, because a model-agnostic gateway scales across Gemini, Claude, Groq and AdTech's private Copilot Suite.

## 8. Under-specified pitch (tests Needs Human Attention and the Rescue Clinic)
Title: AI Dashboard for Sales
Input to paste: Make an AI dashboard for the sales team so they can close deals faster.
RABA 7 does: refuses to invent an ROI score, routes it to Needs Human Attention • Clarify Spec, raises the Needs Attention counter by one and opens the Rescue Clinic with three questions: Who is the target user? Which CRM data source is used? What is the measurable success metric?

## How pasted data is read
- **One project per idea.** Each idea becomes its own project and starts with questions. The checks described above run after that idea is locked, not when the data is pasted.
- Lines such as "Expected RABA 7 Output:" and "What RABA 7 will do:" are read as notes and never become part of the idea.
- Blocks with "Title:" and "Input to paste:" (or "Description:") are one idea each. Numbered or bulleted lists, CSV with a title column, and three or more separate paragraphs also work.
- A project name can be given in the message ("project called X"); otherwise it is "Sample data project".
- The rules are keyword-based and run offline. A person confirms the project and every decision.
