// RABA 7 — shared data.
// The 8 ideas are the InnovateX 2026 sample dataset. People, tickets, code paths,
// scores and KPIs are fictional mock data for the concept demo.

const PEOPLE = {
  ananya:     { name: "Ananya Sharma",     role: "Senior QA Automation Lead",      city: "Hyderabad", hair: "long",  skin: 2, bg: ["#FFB37A", "#F26522"] },
  vikram:     { name: "Vikramaditya Nair", role: "VP — AI Product Engineering",    city: "Bengaluru", hair: "short", skin: 3, bg: ["#4B5563", "#111827"] },
  rohan:      { name: "Rohan Kulkarni",    role: "QA Engineer",                    city: "Pune",      hair: "short", skin: 1, bg: ["#A7F3D0", "#0B0B0C"] },
  meera:      { name: "Meera Krishnan",    role: "Full-Stack Developer",           city: "Chennai",   hair: "bun",   skin: 3, bg: ["#BFDBFE", "#0B0B0C"] },
  karthik:    { name: "Karthik Reddy",     role: "Lead DevOps Engineer",           city: "Hyderabad", hair: "short", skin: 2, bg: ["#FDE68A", "#F26522"] },
  siddharth:  { name: "Siddharth Verma",   role: "Principal DBA",                  city: "Bengaluru", hair: "wavy",  skin: 1, bg: ["#DDD6FE", "#7C3AED"] },
  priya:      { name: "Priya Deshmukh",    role: "Senior PMO Analyst",             city: "Mumbai",    hair: "long",  skin: 1, bg: ["#FBCFE8", "#DB2777"] },
  arjun:      { name: "Arjun Menon",       role: "Workplace Admin",                city: "Kochi",     hair: "wavy",  skin: 3, bg: ["#E5E7EB", "#9CA3AF"] },
  divya:      { name: "Divya Sundaram",    role: "Data Security & DBA Architect",  city: "Chennai",   hair: "bun",   skin: 2, bg: ["#C7D2FE", "#4F46E5"] },
  nikhil:     { name: "Nikhil Joshi",      role: "Junior Software Developer",      city: "Hyderabad", hair: "wavy",  skin: 1, bg: ["#FED7AA", "#FB923C"] },
  kavya:      { name: "Kavya Iyer",        role: "UI/UX Lead",                     city: "Bengaluru", hair: "long",  skin: 2, bg: ["#FFE4D6", "#F26522"] },
};

const IDEAS = [
  { id: "IDEA-001", title: "Automated QA Environment Booking Bot", dept: "QA", by: "rohan",
    problem: "QA runs get overwritten when someone deploys to a busy staging server.",
    mechanism: "Slack bot books staging in 2-hour blocks; auto-releases when idle.",
    effort: "Low", impact: "Saves ~5 hrs/week of blocked testing across 4 squads." },
  { id: "IDEA-002", title: "Shared Staging Server Scheduler in Teams", dept: "Dev", by: "meera",
    problem: "Developers and testers clash on the same test environment.",
    mechanism: "Calendar booking inside Microsoft Teams to lock environments before deploying.",
    effort: "Low", impact: "Eliminates deployment collisions before release sign-off." },
  { id: "IDEA-003", title: "Smart Staging Lock & Auto-Teardown", dept: "DevOps", by: "karthik",
    problem: "Deploys break running tests, and idle staging costs money overnight.",
    mechanism: "CI/CD lock manager blocks deploys during tests; idle containers spin down at night.",
    effort: "Medium", impact: "Cuts cloud staging costs by 25%; stops mid-test deploy failures." },
  { id: "IDEA-004", title: "AI-Assisted Database Migration Reviewer", dept: "DBA", by: "siddharth",
    problem: "Risky SQL migrations reach production and cause hotfixes.",
    mechanism: "Scans migration PRs for missing indexes, table-locking ALTERs and rollback risks.",
    effort: "Medium", impact: "Fewer hotfixes; PR review turnaround 40% faster." },
  { id: "IDEA-005", title: "One-Click Client Holiday & Leave Sync", dept: "PMO", by: "priya",
    problem: "Leave records and client billing sheets disagree at month-end.",
    mechanism: "Parses OOO emails and invites; flags mismatches before invoicing.",
    effort: "Low", impact: "Prevents invoice disputes; saves Finance 12 hrs/month." },
  { id: "IDEA-006", title: "Free Coffee Machine on 3rd Floor", dept: "Admin", by: "arjun",
    problem: "People walk downstairs for coffee.",
    mechanism: "Install an espresso machine near the east-wing pantry.",
    effort: "None (facilities)", impact: "Better employee mood." },
  { id: "IDEA-007", title: "Automated PII Masking for Lower Environments", dept: "DBA", by: "divya",
    problem: "Production snapshots cloned to QA expose customer PII.",
    mechanism: "Sanitisation pipeline masks emails, phones, PAN and Aadhaar on every clone.",
    effort: "Medium", impact: "100% privacy-audit compliance; faster QA data refresh." },
  { id: "IDEA-008", title: "App Idea", dept: "Dev", by: "nikhil",
    problem: "Unclear — “old code” lacks tests.",
    mechanism: "Use AI to write unit tests automatically.",
    effort: "Unknown", impact: "Faster coding." },
];

const DUP_IDS = ["IDEA-001", "IDEA-002", "IDEA-003"];

const TOP = {
  "IDEA-FUSION-01": {
    id: "IDEA-FUSION-01", rank: 1, title: "Unified ChatOps & CI/CD Staging Orchestrator",
    authors: ["rohan", "meera", "karthik"],
    confidence: 91, boosted: 97, futureProof: 9,
    brief: {
      what: "One staging lock that QA books in Slack, Dev sees in Teams, and CI/CD enforces automatically.",
      why: "Fuses three teams' ideas into one shared service instead of three competing tools.",
      kpi: "−25% cloud staging cost · −5 hrs/week blocked QA · 0 deploy collisions per release.",
    },
    compute: { agents: ["Lock-Arbiter Agent", "ChatOps Concierge Agent"], baseCost: 18 },
    brains: {
      groq: { score: 93, note: "Found that 3 ideas say nearly the same thing (84% overlap)." },
      gemini: { score: 88, note: "Booking test servers stays useful for 2–3 years." },
      claude: { score: 92, note: "Build one booking system first; Slack and Teams just plug into it." },
    },
    spec: [
      { base: "Slack bot to book test servers", up: "Lock API first; Slack and Teams bots as thin clients in sprint 2" },
      { base: "Free the server when nobody is using it", up: "Bookings expire after 10 quiet minutes, so a crashed test cannot block everyone" },
      { base: "Switch off idle servers at night", up: "Only unbooked servers are switched off; add a “keep on” tag to skip one" },
    ],
    risks: [
      { risk: "A crashed test leaves the server booked for everyone.", fix: "Bookings expire unless the test keeps reporting in." },
      { risk: "People skip the bot and put code on the server directly.", fix: "Make the release check the only way in; report skips weekly." },
      { risk: "An urgent fix is stuck behind a long test run.", fix: "An emergency override for on-call leads, recorded in the activity log." },
    ],
    vault: {
      tickets: [
        { id: "OPS-884", title: "Staging-02 overwritten mid-regression (release 4.12)", status: "Resolved", tag: "Incident" },
        { id: "OPS-731", title: "Idle staging containers cost ₹3.1L last quarter", status: "Open", tag: "Cost" },
      ],
      code: [
        { repo: "adtech/release-gate", path: "src/gates/lockGuard.ts", lang: "TypeScript", weeks: 3,
          snippet: "export async function guardDeploy(env: string) {\n  const lock = await locks.get(env);\n  if (lock?.activeTests) throw new DeployBlocked(env, lock.owner);\n}" },
        { repo: "adtech/opsbot", path: "bots/slack/commands/book.py", lang: "Python", weeks: 2,
          snippet: "@command('/book')\ndef book(env, hours=2):\n    return locks.acquire(env, user, ttl=hours * 3600)" },
      ],
    },
    phases: [
      { name: "Discover", scratch: 2, vault: 1 },
      { name: "Build", scratch: 6, vault: 3 },
      { name: "Test", scratch: 3, vault: 2 },
      { name: "Roll out", scratch: 2, vault: 1 },
    ],
  },
  "IDEA-007": {
    id: "IDEA-007", rank: 2, title: "Automated PII Masking for Lower Environments",
    authors: ["divya"],
    confidence: 88, boosted: 95, futureProof: 9,
    brief: {
      what: "Every production snapshot cloned to QA is automatically scrubbed of emails, phones, PAN and Aadhaar.",
      why: "Turns a recurring audit risk into an automatic, provable control.",
      kpi: "100% privacy-audit compliance · −60% QA data refresh time · 0 unmasked PII fields.",
    },
    compute: { agents: ["PII Classifier Agent"], baseCost: 11 },
    brains: {
      groq: { score: 86, note: "Shares a column scanner with the database-change idea." },
      gemini: { score: 92, note: "Privacy rules only get stricter; strong 3-year outlook." },
      claude: { score: 89, note: "Find private columns first, then replace their values." },
    },
    spec: [
      { base: "Hide emails, phones, PAN and Aadhaar", up: "RABA 7 spots private columns; the data team confirms the list" },
      { base: "Run on every copy", up: "Stop the copy if any unchecked column appears" },
      { base: "Fake data for testers", up: "Fake values keep the same shape, so tests still pass" },
    ],
    risks: [
      { risk: "A new table arrives with an unprotected PAN column.", fix: "Stop the copy on any unchecked column and alert the data team." },
      { risk: "Fake data breaks the testers’ checks.", fix: "Fake values keep the same length and format." },
      { risk: "Free-text notes leak phone numbers.", fix: "A pattern scanner cleans free-text columns." },
    ],
    vault: {
      tickets: [
        { id: "SEC-AUDIT-109", title: "Unmasked customer phone numbers found in QA-3 snapshot", status: "Open", tag: "Audit" },
        { id: "JIRA-DB-388", title: "Snapshot clone job takes 6 hours", status: "In Progress", tag: "Performance" },
      ],
      code: [
        { repo: "adtech/schemascout", path: "classifier/pii_rules.yaml", lang: "YAML", weeks: 2,
          snippet: "pan:\n  pattern: '[A-Z]{5}[0-9]{4}[A-Z]'\n  mask: keep_last_1\naadhaar:\n  pattern: '\\\\d{4}\\\\s?\\\\d{4}\\\\s?\\\\d{4}'\n  mask: keep_last_4" },
        { repo: "adtech/snapclone", path: "dags/clone_to_qa.py", lang: "Python", weeks: 2,
          snippet: "with DAG('clone_to_qa') as dag:\n    snapshot >> classify >> mask >> restore_qa" },
      ],
    },
    phases: [
      { name: "Discover", scratch: 2, vault: 1 },
      { name: "Build", scratch: 5, vault: 3 },
      { name: "Test", scratch: 3, vault: 2 },
      { name: "Roll out", scratch: 1, vault: 1 },
    ],
  },
  "IDEA-004": {
    id: "IDEA-004", rank: 3, title: "AI-Assisted Database Migration Reviewer",
    authors: ["siddharth"],
    confidence: 83, boosted: 91, futureProof: 7,
    brief: {
      what: "A pull-request check that flags risky SQL migrations before a DBA has to review them.",
      why: "Most recent production hotfixes started as an unreviewed migration.",
      kpi: "−40% PR review turnaround · −60% migration hotfixes · 5 blocking rules at launch.",
    },
    compute: { agents: ["SQL Risk Reviewer Agent", "Rollback Writer Agent"], baseCost: 14 },
    brains: {
      groq: { score: 84, note: "3 of last quarter's 5 hotfixes were migration-related." },
      gemini: { score: 76, note: "Database change checking is becoming common — keep it lean." },
      claude: { score: 88, note: "Fixed rules block; AI explains and writes the undo script." },
    },
    spec: [
      { base: "Check database changes in code review", up: "Block only on 5 serious-risk checks; others are quiet hints" },
      { base: "Flag missing indexes and changes that lock a table", up: "Suggest a safer way for tables with over 10 million rows" },
      { base: "Point out missing “undo” steps", up: "AI writes the undo script in the review comment" },
    ],
    risks: [
      { risk: "A change that locks a table freezes checkout at peak hours.", fix: "Block such changes on big tables and suggest a safer way." },
      { risk: "Developers ignore a noisy bot.", fix: "Only serious risks block; wrong alarms are tracked weekly." },
      { risk: "The undo script is missing or wrong.", fix: "Require an undo step; AI drafts it for review." },
    ],
    vault: {
      tickets: [
        { id: "JIRA-DB-412", title: "ALTER TABLE orders locked checkout for 11 minutes", status: "Resolved", tag: "Incident" },
        { id: "JIRA-DB-377", title: "Missing index on campaign_events caused report timeouts", status: "Resolved", tag: "Performance" },
      ],
      code: [
        { repo: "adtech/pr-lint-bot", path: "rules/sql/lockingAlter.ts", lang: "TypeScript", weeks: 1,
          snippet: "export const lockingAlter: Rule = (stmt, meta) =>\n  stmt.isAlter && meta.rows(stmt.table) > 10_000_000\n    ? block('Use an online migration') : ok();" },
        { repo: "adtech/schemascout", path: "scanner/ddl_parser.py", lang: "Python", weeks: 1,
          snippet: "def parse_ddl(sql: str) -> list[Statement]:\n    return [classify(s) for s in sqlparse.parse(sql)]" },
      ],
    },
    phases: [
      { name: "Discover", scratch: 1, vault: 1 },
      { name: "Build", scratch: 4, vault: 3 },
      { name: "Test", scratch: 2, vault: 1 },
      { name: "Roll out", scratch: 1, vault: 1 },
    ],
  },
};

const RESCUE = {
  id: "IDEA-008", by: "nikhil", from: 34, to: 86,
  questions: [
    { q: "Which codebase is “old code”, and what language is it in?", a: "The legacy campaign-billing service — Java 8, about 140k lines." },
    { q: "What is test coverage today, and what would success look like?", a: "Around 12% today. Success is 60% coverage on the billing module in one quarter." },
    { q: "Who reviews AI-written tests before merge?", a: "The billing squad's tech lead reviews every generated test in the PR." },
  ],
  newTitle: "AI Unit-Test Generator for Legacy Billing Service",
};

const POD = [
  { who: "kavya", role: "UI/UX Lead", match: 91, tags: ["OpsBot chat flows", "Release dashboard"], bandwidth: "Available" },
  { who: "siddharth", role: "Principal DBA", match: 88, tags: ["SchemaScout", "Lock-state schema"], bandwidth: "70% Allocated" },
  { who: "karthik", role: "Lead DevOps", match: 96, tags: ["ReleaseGate CI", "NightOwl auto-scaler"], bandwidth: "Available" },
  { who: "ananya", role: "QA Lead", match: 94, tags: ["Regression scheduler", "QA env booking"], bandwidth: "70% Allocated" },
];

const MEETING = {
  title: "Release 4.13 Retro — Staging Pain Points",
  people: ["ananya", "karthik", "meera", "siddharth"],
  lines: [
    { who: "ananya", text: "Our regression on Staging-02 got wiped again yesterday — someone deployed mid-run." },
    { who: "meera", text: "We honestly can't see who's using which environment before we deploy." },
    { who: "karthik", text: "And those staging containers stay up all night. That's a big chunk of our cloud bill." },
    { who: "siddharth", text: "Separately — last week's ALTER on orders locked checkout for eleven minutes." },
  ],
  extracted: [
    { title: "Staging collisions wipe regression runs", maps: "IDEA-001 · IDEA-002 · IDEA-003", tone: "purple" },
    { title: "Idle staging containers inflate cloud cost", maps: "IDEA-003", tone: "orange" },
    { title: "Table-locking migrations hit production", maps: "IDEA-004", tone: "slate" },
  ],
};

const STEPS = ["Login & Intake", "Breakdown & Fuse", "Refine & Score", "Risks & library", "Pipeline & Pod", "Sample Prototype"];
const STATUSES = ["Submitted", "Under Review", "Approved", "Needs Revision", "Parked"];
const BRAINS = {
  groq: { name: "Groq", lens: "Memory & overlap", color: "#8E8E8A" },
  gemini: { name: "Gemini", lens: "Market & future-proofing", color: "#0B0B0C" },
  claude: { name: "Claude", lens: "Architecture & upgrades", color: "#F26522" },
};

Object.assign(window, { PEOPLE, IDEAS, DUP_IDS, TOP, RESCUE, POD, MEETING, STEPS, STATUSES, BRAINS });

/* ---------- Plain-language layer ---------- */
const PLAIN = {
  "IDEA-FUSION-01": { title: "One booking system for test servers", short: "Three teams asked for almost the same thing. RABA 7 joined them into one idea.",
    problem: "Testers and developers share the same test server. When someone puts new code on it in the middle of a test, the test run is ruined.",
    fix: "A single ‘booking’ for the test server. Book it in Slack or Teams, and the deploy system refuses to touch it while it is booked.",
    win: "About 5 hours a week of lost testing back, and roughly a quarter off the test-server bill.", emoji: "🗓️" },
  "IDEA-007": { title: "Hide customer personal data in test copies", short: "Test copies of the live database contain real customer details. Hide them automatically.",
    problem: "When the live database is copied for testers, real phone numbers, emails, PAN and Aadhaar numbers come along with it.",
    fix: "Every copy passes through a step that swaps real details for realistic fake ones. If a new, unknown column shows up, the copy stops until someone checks it.",
    win: "Passes privacy audits, and testers get fresh data about 60% faster.", emoji: "🔒" },
  "IDEA-004": { title: "Catch risky database changes before they go live", short: "A helper reads every database change in review and warns about the dangerous ones.",
    problem: "Some database changes quietly freeze the whole system for minutes, or make reports crawl. They are often noticed only after release.",
    fix: "A check on every code review that blocks the 5 most dangerous patterns, and drafts the ‘undo’ script for you.",
    win: "Fewer emergency fixes and about 40% faster reviews.", emoji: "🛡️" },
  "IDEA-005": { title: "Match leave records with client bills", short: "Leave sheets and invoices disagree every month-end. Compare them early.",
    problem: "People’s leave is tracked in emails, while clients are billed from a sheet. The two rarely match.",
    fix: "Read leave emails and calendar invites, then flag differences before the invoice is sent.",
    win: "Fewer invoice disputes and about 12 hours a month back for Finance.", emoji: "📅" },
  "IDEA-006": { title: "Coffee machine on the 3rd floor", short: "A nice-to-have for the office, not a software idea.",
    problem: "People walk downstairs for coffee.", fix: "Put an espresso machine in the east-wing pantry.",
    win: "Better mood. This one belongs with Facilities, not the engineering plan.", emoji: "☕" },
  "IDEA-008": { title: "Use AI to write tests for old code", short: "The first version was too vague. RABA 7 asked three questions and made it clear.",
    problem: "Old code has almost no automatic tests, so changing it feels risky.",
    fix: "AI writes the first draft of unit tests for the old billing service; the tech lead reviews every one.",
    win: "Test coverage from about 12% to 60% in a quarter.", emoji: "🧪" },
  "IDEA-001": { title: "Slack bot to book test servers", short: "Part of the booking idea above.", emoji: "💬" },
  "IDEA-002": { title: "Teams calendar for test servers", short: "Part of the booking idea above.", emoji: "📆" },
  "IDEA-003": { title: "Lock test servers and switch them off at night", short: "Part of the booking idea above.", emoji: "🌙" },
};
// Fallback copy for the ideas that were merged into FUSION-01
const MERGED = ["IDEA-001", "IDEA-002", "IDEA-003"];

const JOURNEY = [
  { id: "in", label: "Ideas in", help: "Everyone’s ideas are collected in one place." },
  { id: "group", label: "Grouped", help: "Ideas that say the same thing are joined together." },
  { id: "score", label: "Scored", help: "Each idea gets a score and the reasons behind it." },
  { id: "plan", label: "Planned", help: "Steps, effort, risks and who should work on it." },
  { id: "decide", label: "Decided", help: "A leader approves, asks for changes, or parks it." },
  { id: "track", label: "Tracking", help: "After approval, progress and results are followed." },
];

const NEWS = [
  { tag: "Privacy", title: "India’s data protection rules are now official — companies have until May 2027", src: "Hogan Lovells",
    url: "https://www.hoganlovells.com/en/publications/indias-digital-personal-data-protection-act-2023-brought-into-force-",
    why: "Real customer data in test servers is exactly what these rules are about.", idea: "IDEA-007" },
  { tag: "Privacy", title: "The DPDP rules: what the 18-month countdown means", src: "Legal 500",
    url: "https://www.legal500.com/firms/237811-saga-legal/c-india/news-and-developments/the-privacy-timer-starts-now-analysing-the-dpdp-rules-and-its-18-month-countdown",
    why: "A plain walk-through of the deadlines.", idea: "IDEA-007" },
  { tag: "Test servers", title: "How Plane replaced a shared staging server with a fresh test copy per change", src: "Plane",
    url: "https://plane.so/blog/how-we-replaced-shared-staging-with-ephemeral-deployment-preview",
    why: "A real team solving the same ‘one shared test server’ problem.", idea: "IDEA-FUSION-01" },
  { tag: "Test servers", title: "Reimagining environments for cloud-native teams", src: "The New Stack",
    url: "https://thenewstack.io/reimagining-environments-for-cloud-native-architectures/",
    why: "Argues for one shared base environment — close to our booking idea.", idea: "IDEA-FUSION-01" },
  { tag: "Test servers", title: "Staging bottleneck: why one shared server slows everyone down", src: "Upsun",
    url: "https://upsun.com/blog/staging-bottleneck-preview-environments/",
    why: "Describes the queueing problem testers face today.", idea: "IDEA-FUSION-01" },
  { tag: "Databases", title: "Postgres schema changes without downtime: a practical guide", src: "Bytebase",
    url: "https://www.bytebase.com/blog/postgres-schema-migration-without-downtime/",
    why: "Explains which database changes lock a table and how to avoid it.", idea: "IDEA-004" },
  { tag: "Databases", title: "Lock timeouts and retries for safe schema changes", src: "Postgres.ai",
    url: "https://postgres.ai/blog/20210923-zero-downtime-postgres-schema-migrations-lock-timeout-and-retries",
    why: "The standard safety trick our reviewer would suggest.", idea: "IDEA-004" },
];
const VIDEOS = [
  { title: "Preview / ephemeral environments, explained", q: "ephemeral preview environments explained", idea: "IDEA-FUSION-01" },
  { title: "PII masking for test data", q: "data masking test data PII explained", idea: "IDEA-007" },
  { title: "Zero-downtime database migrations", q: "zero downtime database migrations postgres", idea: "IDEA-004" },
  { title: "AI-generated unit tests for legacy code", q: "AI generate unit tests legacy code", idea: "IDEA-008" },
].map(v => ({ ...v, url: "https://www.youtube.com/results?search_query=" + encodeURIComponent(v.q) }));

const STARTERS = [
  { t: "Which idea should we do first, and why?", ic: "★" },
  { t: "Explain the test-server problem like I’m new here", ic: "?" },
  { t: "Compare the top three ideas", ic: "⇄" },
  { t: "What could go wrong with hiding customer data?", ic: "!" },
];

/* ---------- Governance / impact data (from the v1 prototype) ---------- */
const STAGES7 = [
  { id: "intake", short: "Collect", title: "Add ideas", help: "Type an idea, upload a file, or let RABA 7 listen in a meeting." },
  { id: "breakdown", short: "Compare", title: "Compare ideas", help: "See every idea side by side and merge the copies." },
  { id: "score", short: "Score", title: "Score & improve", help: "Three AI models score each idea. Then make it stronger." },
  { id: "risk", short: "Risks", title: "Risks & library", help: "What could go wrong, and what the company already has." },
  { id: "pipeline", short: "Plan", title: "Plan & team", help: "How long it takes, and who should build it." },
  { id: "proto", short: "Try it", title: "Try a demo", help: "Click through a mini version of the idea." },
  { id: "impact", short: "Results", title: "Approve & track", help: "Approve it, follow progress and see the savings." },
];
const EXEC_STAGES = ["Submitted", "Under Review", "Approved", "In Execution"];
const IMPACT = {
  "IDEA-FUSION-01": { owner: "Karthik Reddy (DevOps)", milestones: [
      { name: "Booking system and release check live", owner: "Karthik Reddy", done: true }, { name: "Slack and Teams bots", owner: "Meera Krishnan", done: true }, { name: "Switch off idle servers at night", owner: "Karthik Reddy", done: false }],
    kpis: [{ name: "Cloud staging cost", planned: "-25%", realized: "-21%", pct: 84 }, { name: "QA blocked hours", planned: "-5 hrs/wk", realized: "-4.5 hrs/wk", pct: 90 }, { name: "Deploy collisions / release", planned: "0", realized: "1", pct: 75 }] },
  "IDEA-007": { owner: "Divya Sundaram (Data security)", milestones: [
      { name: "List of private columns", owner: "Divya Sundaram", done: true }, { name: "Hide data in 20 tables", owner: "Siddharth Verma", done: false }, { name: "Audit sign-off", owner: "Compliance", done: false }],
    kpis: [{ name: "Audit compliance", planned: "100%", realized: "Tracking", pct: 0 }, { name: "QA data refresh time", planned: "-60%", realized: "Tracking", pct: 0 }, { name: "Unmasked PII in QA", planned: "0 fields", realized: "Tracking", pct: 0 }] },
  "IDEA-004": { owner: "Siddharth Verma (DBA)", milestones: [
      { name: "5 serious-risk checks", owner: "Siddharth Verma", done: false }, { name: "Connect to code review", owner: "Karthik Reddy", done: false }],
    kpis: [{ name: "PR review turnaround", planned: "-40%", realized: "Not started", pct: 0 }, { name: "Migration hotfixes", planned: "-60%", realized: "Not started", pct: 0 }] },
};
const PERSONAS = [
  { id: "vikram", role: "admin", label: "Leader", d: "Decides, sees the whole vault, confirms teams" },
  { id: "ananya", role: "member", label: "Team member", d: "Explores ideas, asks questions, requests access" },
  { id: "karthik", role: "member", label: "DevOps lead", d: "Author of the test-server idea" },
  { id: "divya", role: "member", label: "Data security", d: "Author of the customer-data idea" },
];
Object.assign(window, { STAGES7, EXEC_STAGES, IMPACT, PERSONAS });
