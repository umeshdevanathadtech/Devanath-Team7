// RABA 7 × Agent KAI — prototype data.
// The 8 submissions come from the InnovateX 2026 sample dataset; everything else
// (scores, people, projects, KPIs) is fictional mock data for the concept demo.

window.RAW_IDEAS = [
  { id: "IDEA-001", title: "Automated QA Environment Booking Bot", dept: "QA", impact: "Saves ~5 hours/week of blocked testing across 4 squads." },
  { id: "IDEA-002", title: "Shared Staging Server Scheduler in Teams", dept: "Dev", impact: "Eliminates deployment collisions before release sign-off." },
  { id: "IDEA-003", title: "Smart Staging Lock & Auto-Teardown", dept: "DevOps", impact: "Cuts cloud staging costs by 25% and stops mid-test deployment failures." },
  { id: "IDEA-004", title: "AI-Assisted Database Migration Reviewer", dept: "DBA", impact: "Reduces production hotfixes and speeds up PR review turnaround by 40%." },
  { id: "IDEA-005", title: "One-Click Client Holiday & Leave Sync", dept: "PMO", impact: "Prevents invoice disputes and saves 12 hours/month for Finance." },
  { id: "IDEA-006", title: "Free Coffee Machine on 3rd Floor", dept: "Admin", impact: "Better employee mood." },
  { id: "IDEA-007", title: "Automated PII Masking for Lower Environments", dept: "DBA", impact: "100% compliance with data privacy audits and faster QA data refresh." },
  { id: "IDEA-008", title: "App Idea", dept: "Dev", impact: "Faster coding." },
];

window.TOP3 = [
  {
    id: "IDEA-FUSION-01",
    rank: 1,
    title: "Unified ChatOps & CI/CD Staging Orchestrator",
    summary: "One staging lock that QA books in chat, Dev sees in Teams, and CI/CD enforces — with idle environments torn down at night.",
    dept: "QA · Dev · DevOps",
    fusedFrom: [
      { id: "IDEA-001", dept: "QA" },
      { id: "IDEA-002", dept: "Dev" },
      { id: "IDEA-003", dept: "DevOps" },
    ],
    linkedTo: null,
    confidence: 91, boosted: 97,
    futureProof: 9,
    consensus: 3,
    vaultMatch: 78,
    criteria: [
      { name: "Feasibility", score: 9, why: "Lock manager + chat bot reuse existing CI hooks." },
      { name: "Business impact", score: 9, why: "25% staging cost cut + ~5 hrs/week unblocked QA." },
      { name: "Cost / effort", score: 7, why: "3 teams to align; one shared service, not three tools." },
      { name: "Strategic fit", score: 9, why: "Directly supports the release-velocity goal." },
    ],
    brains: {
      groq: {
        headline: "3 ideas describe the same pain",
        points: [
          "IDEA-001, 002 and 003 all solve staging collisions — 82% text overlap.",
          "QA wants booking, Dev wants visibility, DevOps wants enforcement → one product.",
          "A 2024 'env-reservation sheet' was abandoned after 6 weeks (manual upkeep).",
        ],
        stat: { label: "Overlap merged", value: "3 → 1" },
      },
      gemini: {
        headline: "Market is moving to ephemeral environments",
        points: [
          "Benchmarked against preview-environment tools common in modern CI/CD stacks.",
          "Locking stays valuable while shared staging exists (2–3 yrs in most enterprises).",
          "Design the lock API so it can later spin up per-branch environments.",
        ],
        stat: { label: "3-year longevity", value: "9 / 10" },
      },
      claude: {
        headline: "Build one lock service, many front doors",
        points: [
          "Single lock API; Slack + Teams bots and the CI gate are thin clients.",
          "Lease-based locks with heartbeat so crashed runs auto-release.",
          "Nightly teardown driven by the same lock state, with an opt-out tag.",
        ],
        premortem: "Six months in, teams bypass the bot by deploying directly. Safeguard: make the CI gate the only path to staging and report bypass attempts weekly.",
      },
    },
    improvisations: [
      "MVP = lock API + CI gate first; chat bots in sprint 2.",
      "Add success metric: deployment collisions per release (target 0).",
      "Edge case: long performance runs get a 'pinned' lock with owner approval.",
    ],
    vault: [
      { name: "ReleaseGate CI Plugin", type: "Internal module", stack: ["Node.js", "GitHub Actions"], weeks: 3, match: 86 },
      { name: "OpsBot Chat Framework", type: "Reusable repo", stack: ["Python", "Slack API", "Teams SDK"], weeks: 2, match: 74 },
      { name: "NightOwl Auto-Scaler (2024)", type: "Past project", stack: ["Terraform", "Kubernetes"], weeks: 1, match: 69 },
    ],
    phases: [
      { name: "Discover", scratch: 2, vault: 1 },
      { name: "Build", scratch: 6, vault: 3 },
      { name: "Test", scratch: 3, vault: 2 },
      { name: "Roll out", scratch: 2, vault: 1 },
    ],
    team: [
      { role: "UI/UX", name: "Meera Iyer", match: 88, projects: ["OpsBot chat flows", "Release dashboard"], bandwidth: "Available" },
      { role: "Dev", name: "Arjun Rao", match: 93, projects: ["ReleaseGate CI Plugin"], bandwidth: "60% Allocated" },
      { role: "QA", name: "Sana Qureshi", match: 90, projects: ["Regression scheduler"], bandwidth: "Available" },
      { role: "DevOps", name: "Vikram Nair", match: 95, projects: ["NightOwl Auto-Scaler"], bandwidth: "60% Allocated" },
      { role: "DBA", name: "Priya Menon", match: 61, projects: ["Lock-state schema review"], bandwidth: "Available" },
    ],
    stage: 3,
    owner: "Vikram Nair (DevOps)",
    milestones: [
      { name: "Lock API + CI gate live", owner: "Arjun Rao", done: true },
      { name: "Slack & Teams bots", owner: "Meera Iyer", done: true },
      { name: "Nightly auto-teardown", owner: "Vikram Nair", done: false },
    ],
    feedback: [
      { who: "Engineering Council", verdict: "Approved", text: "Great call merging three teams' ideas. Credit all three submitters." },
      { who: "Finance", verdict: "Approved", text: "Track staging spend monthly against the 25% target." },
    ],
    kpis: [
      { name: "Cloud staging cost", planned: "-25%", realized: "-21%", pct: 84 },
      { name: "QA blocked hours", planned: "-5 hrs/wk", realized: "-4.5 hrs/wk", pct: 90 },
      { name: "Deploy collisions / release", planned: "0", realized: "1", pct: 75 },
    ],
  },
  {
    id: "IDEA-007",
    rank: 2,
    title: "Automated PII Masking for Lower Environments",
    summary: "Masks emails, phone numbers and PAN/Aadhaar fields automatically whenever production snapshots are cloned to QA.",
    dept: "DBA",
    fusedFrom: null,
    linkedTo: "IDEA-004",
    confidence: 88, boosted: 95,
    futureProof: 9,
    consensus: 3,
    vaultMatch: 64,
    criteria: [
      { name: "Feasibility", score: 8, why: "Field patterns are well known; needs a schema catalogue." },
      { name: "Business impact", score: 10, why: "Removes audit risk — 100% compliance target." },
      { name: "Cost / effort", score: 7, why: "One pipeline, but every new table must be classified." },
      { name: "Strategic fit", score: 10, why: "Privacy compliance is non-negotiable." },
    ],
    brains: {
      groq: {
        headline: "Related to the migration reviewer",
        points: [
          "Shares the schema scanner with IDEA-004 — build it once.",
          "No duplicate submissions found.",
          "Past audit flagged unmasked QA data twice.",
        ],
        stat: { label: "Cross-links", value: "1" },
      },
      gemini: {
        headline: "Privacy rules only get stricter",
        points: [
          "Data-protection laws keep widening the definition of personal data.",
          "Masking in lower environments is an expected audit control.",
          "Design for new field types (biometrics, device IDs) from day one.",
        ],
        stat: { label: "3-year longevity", value: "9 / 10" },
      },
      claude: {
        headline: "Classify first, then mask by policy",
        points: [
          "Auto-detect PII columns, then a DBA confirms the catalogue.",
          "Format-preserving masking so QA tests still pass validations.",
          "Block the clone if an unclassified column appears.",
        ],
        premortem: "Six months in, a new table ships with an unmasked PAN column. Safeguard: fail the snapshot job on any unclassified column and alert the DBA channel.",
      },
    },
    improvisations: [
      "MVP = top 20 tables by row count; expand weekly.",
      "Add success metric: unmasked PII fields found in QA (target 0).",
      "Edge case: free-text notes columns get a regex scrubber.",
    ],
    vault: [
      { name: "SchemaScout Classifier", type: "Internal module", stack: ["Python", "PostgreSQL"], weeks: 2, match: 72 },
      { name: "SnapClone Pipeline (2023)", type: "Past project", stack: ["Airflow", "AWS RDS"], weeks: 2, match: 66 },
    ],
    phases: [
      { name: "Discover", scratch: 2, vault: 1 },
      { name: "Build", scratch: 5, vault: 3 },
      { name: "Test", scratch: 3, vault: 2 },
      { name: "Roll out", scratch: 1, vault: 1 },
    ],
    team: [
      { role: "UI/UX", name: "Kavya Shah", match: 70, projects: ["Audit report views"], bandwidth: "Available" },
      { role: "Dev", name: "Rohan Das", match: 82, projects: ["SnapClone Pipeline"], bandwidth: "Available" },
      { role: "QA", name: "Sana Qureshi", match: 79, projects: ["Test-data refresh"], bandwidth: "Available" },
      { role: "DevOps", name: "Vikram Nair", match: 74, projects: ["Snapshot automation"], bandwidth: "60% Allocated" },
      { role: "DBA", name: "Priya Menon", match: 97, projects: ["SchemaScout Classifier"], bandwidth: "60% Allocated" },
    ],
    stage: 2,
    owner: "Priya Menon (DBA)",
    milestones: [
      { name: "PII column catalogue", owner: "Priya Menon", done: true },
      { name: "Masking pipeline on 20 tables", owner: "Rohan Das", done: false },
      { name: "Audit sign-off", owner: "Compliance", done: false },
    ],
    feedback: [
      { who: "Security & Compliance", verdict: "Approved", text: "Must-do. Please share the catalogue with the audit team." },
    ],
    kpis: [
      { name: "Audit compliance", planned: "100%", realized: "Tracking", pct: 0 },
      { name: "QA data refresh time", planned: "-60%", realized: "Tracking", pct: 0 },
      { name: "Unmasked PII in QA", planned: "0 fields", realized: "Tracking", pct: 0 },
    ],
  },
  {
    id: "IDEA-004",
    rank: 3,
    title: "AI-Assisted Database Migration Reviewer",
    summary: "Scans SQL migrations in pull requests for missing indexes, table-locking ALTERs and rollback risks before DBA approval.",
    dept: "DBA",
    fusedFrom: null,
    linkedTo: "IDEA-007",
    confidence: 83, boosted: 91,
    futureProof: 8,
    consensus: 2,
    vaultMatch: 52,
    criteria: [
      { name: "Feasibility", score: 8, why: "Rule checks first, AI explanations on top." },
      { name: "Business impact", score: 8, why: "40% faster PR review, fewer hotfixes." },
      { name: "Cost / effort", score: 8, why: "Runs as a PR check; small surface area." },
      { name: "Strategic fit", score: 7, why: "Helps velocity; not a top-3 company goal." },
    ],
    brains: {
      groq: {
        headline: "Shares a scanner with PII masking",
        points: [
          "Cross-linked with IDEA-007 — both parse schema changes.",
          "3 of last quarter's 5 production hotfixes were migration-related.",
          "No duplicate submissions found.",
        ],
        stat: { label: "Cross-links", value: "1" },
      },
      gemini: {
        headline: "Useful, but tools are catching up",
        points: [
          "Migration linting is appearing in mainstream database tooling.",
          "Our edge: rules tuned to our own schemas and past incidents.",
          "Dissent: may become a commodity in ~2 years — keep it light.",
        ],
        stat: { label: "3-year longevity", value: "7 / 10" },
      },
      claude: {
        headline: "Deterministic rules, AI for the explanation",
        points: [
          "Hard rules for locks and missing indexes — no AI guesswork on blockers.",
          "AI writes the plain-English risk note and a rollback script.",
          "Comment directly on the PR line that triggers the risk.",
        ],
        premortem: "Six months in, developers ignore the bot because of noisy warnings. Safeguard: only block on high-severity rules; everything else is a quiet suggestion.",
      },
    },
    improvisations: [
      "MVP = 5 high-severity rules only; measure false-positive rate.",
      "Add success metric: PR review turnaround (target -40%).",
      "Edge case: very large tables get an 'online migration' suggestion.",
    ],
    vault: [
      { name: "SchemaScout Classifier", type: "Internal module", stack: ["Python", "PostgreSQL"], weeks: 1, match: 58 },
      { name: "PR-Lint Bot", type: "Reusable repo", stack: ["TypeScript", "GitHub API"], weeks: 1, match: 61 },
    ],
    phases: [
      { name: "Discover", scratch: 1, vault: 1 },
      { name: "Build", scratch: 4, vault: 3 },
      { name: "Test", scratch: 2, vault: 1 },
      { name: "Roll out", scratch: 1, vault: 1 },
    ],
    team: [
      { role: "UI/UX", name: "Kavya Shah", match: 64, projects: ["PR comment design"], bandwidth: "Available" },
      { role: "Dev", name: "Arjun Rao", match: 85, projects: ["PR-Lint Bot"], bandwidth: "60% Allocated" },
      { role: "QA", name: "Leo Fernandes", match: 72, projects: ["DB regression suite"], bandwidth: "Available" },
      { role: "DevOps", name: "Nisha Kapoor", match: 68, projects: ["CI check runners"], bandwidth: "Available" },
      { role: "DBA", name: "Priya Menon", match: 94, projects: ["SchemaScout Classifier"], bandwidth: "60% Allocated" },
    ],
    stage: 1,
    owner: "Priya Menon (DBA)",
    milestones: [
      { name: "5 high-severity rules", owner: "Priya Menon", done: false },
      { name: "PR bot integration", owner: "Arjun Rao", done: false },
    ],
    feedback: [
      { who: "Engineering Council", verdict: "Needs Revision", text: "Share the scanner with IDEA-007 before we fund separately." },
    ],
    kpis: [
      { name: "PR review turnaround", planned: "-40%", realized: "Not started", pct: 0 },
      { name: "Migration hotfixes", planned: "-60%", realized: "Not started", pct: 0 },
    ],
  },
];

window.TRIAGE = [
  {
    id: "IDEA-008",
    title: "App Idea",
    dept: "Dev",
    lane: "Rescue Clinic",
    badge: "34% Confidence",
    tone: "amber",
    note: "Promising but too vague to score. RABA 7 asks the submitter 3 questions.",
    questions: [
      "Which codebase or service counts as “old code”, and what language is it in?",
      "What is today's test coverage, and what target would make this a success?",
      "Who reviews AI-written tests before they are merged?",
    ],
  },
  {
    id: "IDEA-005",
    title: "One-Click Client Holiday & Leave Sync",
    dept: "PMO",
    lane: "Quick-Win Pod",
    badge: "Finance / PMO",
    tone: "green",
    note: "Clear value (12 hrs/month saved), small scope. Fast-tracked to a 2-week pod.",
  },
  {
    id: "IDEA-006",
    title: "Free Coffee Machine on 3rd Floor",
    dept: "Admin",
    lane: "Facilities Fast-Track",
    badge: "0 sprint points",
    tone: "slate",
    note: "Not an engineering project. Sent straight to Facilities — no sprint time used.",
  },
];

window.STAGES = ["Submitted", "Under Review", "Approved", "In Execution"];
