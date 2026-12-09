# What Microsoft already offers (snapshot, Dec 2026)

Source: public Microsoft pages. Preview features and plans change. This is a comparison to help decide reuse, extend or build; it is not a procurement recommendation. When asked, give the coverage, the products, what stays ADTECH's, and the move. If asked about a product not listed here, say you do not have it in the workspace.

Coverage words: Mostly covered, Partly covered, Not covered, Not a software idea, Unclear until defined. Moves: Reuse, Extend, Build, Route, Rescue first.

## IDEA-001, 002, 003 and the merged booking idea (IDEA-FUSION-01): Partly covered, Extend
- Azure Deployment Environments creates test and staging environments from project templates, with environment types, a resource group per environment, governance and cost controls, and can run from a pipeline.
- Workflows in Teams (Power Automate) can post and route Teams messages.
- Stays ADTECH's: the public pages do not describe a booking calendar for the staging servers you already have, a test-aware lock, or a night switch-off tied to regression runs.
- Move: use Deployment Environments templates for new environments if ADTECH runs on Azure; keep booking and lock as our own.

## IDEA-007 PII masking for lower environments: Mostly covered, Reuse and extend
- Static data masking for Azure SQL makes a masked copy for non-production (announced as a preview, so check current availability).
- Dynamic data masking hides values from users without rights but does not change stored data, so it is not enough for lower-environment copies.
- Microsoft Purview finds and labels sensitive data.
- Stays ADTECH's: one flow that finds private fields, refreshes the test copy, blocks unclassified columns and logs proof across ADTECH's own databases is not described.

## IDEA-004 AI-assisted database migration reviewer: Partly covered, Extend
- Copilot in the SQL extension for VS Code assesses SQL Server for Azure targets and flags unsupported features (public preview).
- Azure Database Migration Service runs the migration.
- GitHub Copilot app modernization helps convert SQL and client code in some paths.
- Stays ADTECH's: reviewing ADTECH's own scripts against its past hotfixes and incidents.

## IDEA-005 client holiday and leave sync: Not covered, Build
- The calendar agent in Microsoft 365 Copilot works on one signed-in user's own calendar only.
- Workflows in Teams (Power Automate) can build a custom flow, but no ready holiday sync was found.
- Move: build on Power Automate or the calendar API.

## IDEA-006 free coffee machine: Not a software idea, Route
- A facilities request. Send to Workplace and Facilities; keep it out of the engineering ranking.

## IDEA-008 "App Idea": Unclear until defined, Rescue first
- Power Apps and Copilot Studio are general low-code tools; the idea is too short to compare. Run the rescue clinic, then compare again.

## New ideas
Match by main topic: environments and releases -> Deployment Environments; data and databases -> the migration tools; privacy and security -> masking and Purview; people and planning -> the calendar agent and Power Automate; workplace -> route to Facilities; AI and automation -> Power Apps and Copilot Studio, general only. If no topic fits, say "No clear Microsoft product matches yet; ask an owner to confirm."

## Ideas Microsoft applies that RABA mirrors
- Label and classify sensitive data, and apply data loss prevention to AI prompts and attachments (Purview with Copilot). RABA does the same in small form: detect, redact, or hand off to an approved suite.
- Templates for environments (Deployment Environments). RABA's reuse step compares building from scratch with reusing ADTECH code.
- Agents with limited permissions. RABA's autonomy levels keep approvals with people.
