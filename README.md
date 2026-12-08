# RABA 7 · ADTECH idea workspace

Open `http://localhost:8000/` after `python3 server.py` (or `.venv/bin/python server.py`). Everything the UI needs is in one file, `index.html` (React, Tailwind, Babel, fonts and logo are embedded; no internet needed). Just double-click it.

**Sign in** with one of two accounts: Admin (Vikramaditya Nair) or Demo user (Ananya Sharma).

## Flow
1. **Dashboard** – compact panels you can collapse or hide (chips under the title): merge copies, ranking with scores (top 3), **#4 Rescue clinic**, submitted ideas, more ideas.
2. **Open a top idea** – a stepper appears: Overview (compact accordions) → Score (each improvement is one slot: AI suggests or replaces, a person can edit it in place) → Risks (who handles each risk: AI, human or admin; competitor table, news and videos) → Plan (ADTECH library with a two-way switch: what we already have ⇄ projects the idea helps; copy and add-to-plan) → Demo → Decide. Tabs switch between the top 3 ideas.
3. **Library** – where RABA 7 gets its facts: connected sources (Jira, GitHub, Confluence, data catalog, people directory, cost reports), features already in production, tickets, docs. Every item names its source. Members request access; the admin approves.
4. **Meeting** – create or paste a link, choose what RABA 7 may do (on/off), in the call RABA 7 explains ideas in simple words, finds articles, builds a clickable prototype and answers questions; add spotted ideas to the dashboard.
5. **Chat** – open chat with model compare, search and extended thinking. Local answers by default; live Claude if `ANTHROPIC_API_KEY` is set.

The library sources are sample data for the demo.

Older versions live in `archive/`. Editable sources are in `archive/src-v7/`: copy `src/`, `build.py`, `inline.py` and the vendor `assets/` (from git history) into a work folder, then run `python3 build.py && python3 inline.py`.
