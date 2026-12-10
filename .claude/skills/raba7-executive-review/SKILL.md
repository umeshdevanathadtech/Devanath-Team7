---
name: raba7-executive-review
description: Build or change Page 1 (idea funnel) and Page 2 (four-step executive review). Use for any edit to raba7-page1.html or executive-dashboard.html.
---

# RABA 7 executive review pages

**Brief item:** Idea review, planning and kickoff

## Purpose
Take an idea from the funnel to an approved, planned project in about three minutes, with a person deciding at each step.

## How it works
1. Page 1 lists the eight ideas. **Open Idea →** shows the pre-flight prompt, then Page 2.
2. Page 2 steps: Overview, Scoring and future-proof (improvisations, Step 3B prototype, risks), Database loop (reuse in, push to a project manager, delivery pipeline), Pod, approval and Teams kickoff.
3. State is saved per idea in `localStorage` (`raba7.exec`); the role in `raba7.role`.

## Rules
- Follow `CLAUDE.md` and `docs/DESIGN-SYSTEM.md`: grey ink, one orange accent, no black, no sparklines.
- Use only the eight ideas. No placeholder text.
- Pushes go to a project manager the Admin picks. Never a vendor.
- Teams is the only channel. Nothing is sent without a person clicking.
- Edit sources in `archive/src-v7/`, rebuild per `docs/BUILD.md`, then test all four steps in both roles.

## Check before finishing
- No console errors; no horizontal scroll at 375, 1280, 1920 px.
- Scores, risks, KPIs and charts all update together when improvisations change.
- README change log updated.
