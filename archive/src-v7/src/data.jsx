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
  { t: "Explain programmatic advertising in simple words", ic: "?" },
  { t: "Which idea should we do first, and why?", ic: "★" },
  { t: "Compare the top three ideas", ic: "⇄" },
  { t: "Show me news about customer data privacy", ic: "◎" },
];

/* ---------- Governance / impact data (from the v1 prototype) ---------- */
const STAGES7 = [
  { id: "intake", short: "Collect", title: "Add ideas", help: "Type an idea, upload a file, or let RABA 7 listen in a meeting." },
  { id: "breakdown", short: "Compare", title: "Compare ideas", help: "See every idea side by side and merge the copies." },
  { id: "score", short: "Score", title: "Score & improve", help: "Three AI models score each idea. Then make it stronger." },
  { id: "risk", short: "Risks", title: "Risks & library", help: "What could go wrong, who handles it, and who else sells this." },
  { id: "pipeline", short: "Plan", title: "Plan & team", help: "What ADTECH already has, how long it takes, and who builds it." },
  { id: "proto", short: "Try it", title: "Try a demo", help: "Click through a mini version of the idea." },
  { id: "impact", short: "Results", title: "Approve & track", help: "Approve it, follow progress and see the savings." },
];
const STEPS6 = [
  { id: "overview", short: "Overview", help: "What the idea is and how RABA 7 judged it." },
  { id: "score", short: "Score", help: "Three AI models score it. Make it stronger." },
  { id: "risks", short: "Risks", help: "What could go wrong, who handles it, and who else sells this." },
  { id: "plan", short: "Plan", help: "What ADTECH already has, how long it takes, and who builds it." },
  { id: "demo", short: "Demo", help: "Click through a mini version of the idea." },
  { id: "decide", short: "Decide", help: "Approve it and track the results." },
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
  { id: "vikram", role: "admin", label: "Admin", d: "Decides, approves library access, confirms the team" },
  { id: "ananya", role: "member", label: "Demo user", d: "Explores ideas, asks questions, requests access" },
];
Object.assign(window, { STEPS6, STAGES7, EXEC_STAGES, IMPACT, PERSONAS });

/* ---------- ADTECH library: where every fact comes from ---------- */
const SOURCES = [
  { id: "jira", name: "Jira", kind: "Tickets", icon: "🎫", what: "Incidents, bugs, audits and cost tickets", count: "1,284 tickets", scope: "Projects OPS, JIRA-DB, SEC-AUDIT", sync: "12 min ago", how: "Read-only API token", usedIn: "Step 3 · Risks & library", feeds: ["IDEA-FUSION-01", "IDEA-007", "IDEA-004"] },
  { id: "github", name: "GitHub", kind: "Source code", icon: "💻", what: "Working code, config and pipelines the company already runs", count: "6 repos · 212 files indexed", scope: "adtech/release-gate, opsbot, schemascout, snapclone, pr-lint-bot", sync: "35 min ago", how: "Read-only app, default branches only", usedIn: "Step 3 · Library, Step 4 · Plan (weeks saved)", feeds: ["IDEA-FUSION-01", "IDEA-007", "IDEA-004"] },
  { id: "confluence", name: "Confluence", kind: "Docs & runbooks", icon: "📄", what: "Runbooks, privacy policy, architecture notes", count: "318 pages", scope: "Spaces ENG, DATA, SEC", sync: "1 h ago", how: "Read-only API token", usedIn: "Step 3 · Risks, Step 5 · Demo", feeds: ["IDEA-007", "IDEA-004"] },
  { id: "catalog", name: "Data catalog", kind: "Database schemas", icon: "🗄️", what: "Table and column names. Never row data.", count: "47 databases · 2,940 columns", scope: "Metadata only, no customer rows", sync: "4 h ago", how: "Schema-only service account", usedIn: "Step 2 · Score, Step 5 · Demo (masking)", feeds: ["IDEA-007", "IDEA-004"] },
  { id: "people", name: "People directory", kind: "Skills & workload", icon: "👥", what: "Skills, roles and free time of engineers", count: "86 people", scope: "Engineering and Data teams", sync: "Today 06:00", how: "HR sync, no personal data beyond work", usedIn: "Step 4 · Matched team", feeds: ["IDEA-FUSION-01", "IDEA-007", "IDEA-004"] },
  { id: "cost", name: "Cost reports", kind: "Cloud spend", icon: "₹", what: "Monthly cloud bills by environment", count: "12 months", scope: "Staging, QA, Production", sync: "Yesterday", how: "Finance export (CSV)", usedIn: "Step 6 · Savings calculator", feeds: ["IDEA-FUSION-01"] },
];
const FEATURES = [
  { name: "Release gate", repo: "adtech/release-gate", owner: "Platform", state: "In production", does: "Blocks a deploy when tests are running on that server.", reuse: "IDEA-FUSION-01", reuseHow: "Becomes the lock that stops two teams overwriting a test server.", src: "github" },
  { name: "Ops bot", repo: "adtech/opsbot", owner: "DevOps", state: "In production", does: "Slack commands such as /book and /status for servers.", reuse: "IDEA-FUSION-01", reuseHow: "/book already exists; it only needs a time limit and a queue.", src: "github" },
  { name: "Schema scout", repo: "adtech/schemascout", owner: "Data", state: "In production", does: "Reads database structure and tags private columns (PAN, Aadhaar).", reuse: "IDEA-007", reuseHow: "Its rules file is the masking list. No new scanner needed.", src: "github" },
  { name: "Snapshot clone", repo: "adtech/snapclone", owner: "Data", state: "In production", does: "Copies production snapshots into QA each night.", reuse: "IDEA-007", reuseHow: "Add one “mask” step between copy and restore.", src: "github" },
  { name: "PR lint bot", repo: "adtech/pr-lint-bot", owner: "Developer Experience", state: "In production", does: "Comments on pull requests when a rule is broken.", reuse: "IDEA-004", reuseHow: "Already hosts the SQL rules; add 5 blocking checks and the undo-script writer.", src: "github" },
];
const DOCS = [
  { title: "Staging environment runbook", where: "Confluence · ENG", src: "confluence", for: "IDEA-FUSION-01", note: "Who may override a lock, and how to record it." },
  { title: "Customer data handling policy v3", where: "Confluence · SEC", src: "confluence", for: "IDEA-007", note: "Lists PAN and Aadhaar as ‘must mask’ outside production." },
  { title: "Database change checklist", where: "Confluence · DATA", src: "confluence", for: "IDEA-004", note: "The manual review steps the bot would automate." },
  { title: "Cloud spend by environment (Q3)", where: "Finance export", src: "cost", for: "IDEA-FUSION-01", note: "Source of the idle-server saving shown in Step 6." },
];

/* ---------- Risks: market, competitors, who handles each risk ---------- */
const gnews = (q) => "https://news.google.com/search?q=" + encodeURIComponent(q);
const yt = (q) => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
const MARKET = {
  "IDEA-FUSION-01": {
    rows: ["Book a shared test server", "Bookings expire on their own", "Blocks a deploy during a test", "Slack booking bot", "Fresh copy for every change"],
    us: ["yes", "yes", "yes", "yes", "no"],
    products: [
      { name: "Bunnyshell", vendor: "Bunnyshell", url: "https://www.bunnyshell.com", what: "Spins up a short-lived copy of the whole app for each pull request.", vals: ["no", "yes", "no", "part", "yes"], gap: "Solves the problem by copying, not sharing. Costs more cloud time and needs the app to be copy-ready." },
      { name: "Uffizzi", vendor: "Uffizzi", url: "https://www.uffizzi.com", what: "Preview environments on Kubernetes that clean up after themselves.", vals: ["no", "yes", "no", "no", "yes"], gap: "Needs Kubernetes. ADTECH’s shared servers are not all on it." },
      { name: "Qovery", vendor: "Qovery", url: "https://www.qovery.com", what: "Environment platform with a clone-an-environment button.", vals: ["part", "part", "no", "no", "yes"], gap: "A platform to move onto, not a light guard on today’s servers." },
      { name: "Release", vendor: "Release", url: "https://release.com", what: "Environments-as-a-service with a shared-environment queue.", vals: ["yes", "yes", "part", "part", "yes"], gap: "Closest match, but a paid vendor and a new tool for every team." },
    ],
    verdict: { call: "Build it, small", why: "ADTECH already runs a deploy lock and a Slack booking command. Booking and a queue are a few weeks on top. Try a preview-environment tool later only if teams want a fresh copy per change." },
    edge: "It works on the servers you already have. Nothing to migrate.",
    news: [["Why one shared test server slows everyone down", "Upsun", "https://upsun.com/blog/staging-bottleneck-preview-environments/"], ["Reimagining environments for cloud-native teams", "The New Stack", "https://thenewstack.io/reimagining-environments-for-cloud-native-architectures/"]],
  },
  "IDEA-007": {
    rows: ["Hides emails and phone numbers", "Knows PAN and Aadhaar", "Runs on every copy", "Stops the copy on an unchecked column", "Runs inside ADTECH’s network"],
    us: ["yes", "yes", "yes", "yes", "yes"],
    products: [
      { name: "Delphix", vendor: "Perforce Delphix", url: "https://www.delphix.com", what: "Virtual test-data copies with built-in masking.", vals: ["yes", "part", "yes", "part", "yes"], gap: "Heavy, enterprise-priced, and Indian ID formats need custom rules." },
      { name: "Tonic.ai", vendor: "Tonic.ai", url: "https://www.tonic.ai", what: "Makes realistic fake data from production databases.", vals: ["yes", "part", "yes", "part", "part"], gap: "Strong fake data, but the cloud version sends schema information outside ADTECH." },
      { name: "K2view", vendor: "K2view", url: "https://www.k2view.com", what: "Data masking and test data management platform.", vals: ["yes", "part", "yes", "part", "yes"], gap: "A full platform; far more than the one job we need." },
      { name: "Gretel", vendor: "Gretel", url: "https://gretel.ai", what: "Synthetic data that looks like real data.", vals: ["yes", "part", "part", "no", "part"], gap: "Synthetic data is great for tests, but it does not gate each copy." },
    ],
    verdict: { call: "Build on what we have", why: "ADTECH’s own scanner already knows the private columns, and the nightly copy job exists. The missing piece is one mask step and a stop rule. A vendor would add cost and move schema details outside." },
    edge: "Fails closed: an unknown column stops the copy instead of leaking.",
    news: [["India’s data protection rules are now official", "Hogan Lovells", "https://www.hoganlovells.com/en/publications/indias-digital-personal-data-protection-act-2023-brought-into-force-"], ["The DPDP rules: the 18-month countdown", "Legal 500", "https://www.legal500.com/firms/237811-saga-legal/c-india/news-and-developments/the-privacy-timer-starts-now-analysing-the-dpdp-rules-and-its-18-month-countdown"]],
  },
  "IDEA-004": {
    rows: ["Flags table-locking changes", "Hints for missing indexes", "Writes the undo script", "Comments inside the pull request", "Tuned to ADTECH’s big tables"],
    us: ["yes", "yes", "yes", "yes", "yes"],
    products: [
      { name: "Squawk", vendor: "Open source", url: "https://squawkhq.com", what: "Linter that flags unsafe Postgres changes.", vals: ["yes", "part", "no", "yes", "no"], gap: "Rules only. No undo script and no idea which tables are big." },
      { name: "Bytebase", vendor: "Bytebase", url: "https://www.bytebase.com", what: "Review workflow for database changes.", vals: ["yes", "part", "part", "yes", "no"], gap: "A new review tool for teams to adopt; not tuned to ADTECH’s data." },
      { name: "Atlas", vendor: "Ariga", url: "https://atlasgo.io", what: "Schema-as-code with a migration linter.", vals: ["yes", "part", "part", "yes", "no"], gap: "Works best if every team switches how they write schema." },
      { name: "Liquibase", vendor: "Liquibase", url: "https://www.liquibase.com", what: "Change tracking with rollback steps.", vals: ["part", "no", "part", "part", "no"], gap: "Tracks changes well, but is not a risk reviewer." },
    ],
    verdict: { call: "Mix: build on the open source rules", why: "Start from an open-source rule set, add ADTECH’s table sizes and the undo-script writer. ADTECH’s pull-request bot already hosts the checks." },
    edge: "It knows which ADTECH tables are huge, so it blocks only what really hurts.",
    news: [["Postgres schema changes without downtime", "Bytebase", "https://www.bytebase.com/blog/postgres-schema-migration-without-downtime/"], ["Lock timeouts and retries for safe schema changes", "Postgres.ai", "https://postgres.ai/blog/20210923-zero-downtime-postgres-schema-migrations-lock-timeout-and-retries"]],
  },
};
/* who handles each of the 3 risks: ai | human | admin */
const HANDLING = {
  "IDEA-FUSION-01": [
    { by: "ai", how: "RABA 7’s bot expires a booking on its own when the test stops reporting in. No person needed." },
    { by: "human", how: "A team lead checks the weekly report of skipped bookings and talks to the team involved.", ask: "Who reviews the weekly skip report?" },
    { by: "admin", how: "Only an on-call lead may override a lock. RABA 7 asks the admin to approve the override rule.", ask: "Approve the emergency override rule" },
  ],
  "IDEA-007": [
    { by: "ai", how: "The scanner stops the copy and alerts the data team on any unchecked column." },
    { by: "ai", how: "RABA 7 keeps fake values the same length and shape, and re-runs the testers’ checks." },
    { by: "admin", how: "A person must approve which free-text columns may be cleaned automatically. This is a privacy call, so RABA 7 does not decide it.", ask: "Approve the free-text cleaning list" },
  ],
  "IDEA-004": [
    { by: "ai", how: "RABA 7 blocks locking changes on tables over 10 million rows and suggests a safer way." },
    { by: "human", how: "The database team reviews wrong alarms every week and tunes the five blocking rules.", ask: "Who owns the weekly rule review?" },
    { by: "human", how: "AI drafts the undo script, but a database engineer must read it before it ships.", ask: "Assign an undo-script reviewer" },
  ],
};
const BY = { ai: ["AI handles it", "No person needed"], human: ["Human reviews", "A person checks the AI’s work"], admin: ["Admin decides", "RABA 7 will not decide this alone"] };

/* ---------- Plan: what ADTECH already has, and what the idea helps ---------- */
const INHOUSE = [
  { name: "pii-classifier-v2", kind: "ML model", idea: "IDEA-007", what: "ADTECH’s own model that tags private columns from names and sample values.", state: "Trained in-house", reuse: "Use as the first-pass detector; people confirm the list." },
  { name: "sql-risk-scorer", kind: "ML model", idea: "IDEA-004", what: "Scores a SQL change by table size and lock type. Built for the DBA team’s dashboard.", state: "Trained in-house", reuse: "Becomes the ‘how risky is this change’ number in the pull-request comment." },
  { name: "idle-server-detector", kind: "ML model", idea: "IDEA-FUSION-01", what: "Predicts which test servers are idle from CPU and login patterns.", state: "Trained in-house", reuse: "Decides when a booking can be released early." },
];
const PROJECTS = [
  { name: "Audit readiness — Q4", owner: "Security", idea: "IDEA-007", helps: "Gives the auditors proof that QA never holds real customer data.", copy: "Add ‘automatic data masking’ as evidence item 4 in the Q4 audit checklist." },
  { name: "Cloud cost-down 2027", owner: "Finance & DevOps", idea: "IDEA-FUSION-01", helps: "Switching off idle test servers overnight lands directly in the cost target.", copy: "Add ‘auto-release idle test servers’ to the cost-down project plan." },
  { name: "Release 4.13 hardening", owner: "QA", idea: "IDEA-FUSION-01", helps: "Stops tests being wiped mid-run during release week.", copy: "Add ‘test-server booking’ to the release-week checklist." },
  { name: "Campaign reporting rebuild", owner: "Data", idea: "IDEA-004", helps: "The rebuild changes many big tables. The reviewer blocks the risky ones.", copy: "Add the migration reviewer as a required check on the reporting repo." },
  { name: "Snapshot clone speed-up", owner: "Data", idea: "IDEA-007", helps: "Masking can run in the same pass as the copy, so the 6-hour job does not grow.", copy: "Add the mask step to the new clone pipeline design." },
  { name: "Checkout reliability", owner: "Payments", idea: "IDEA-004", helps: "Stops locking changes that froze checkout last quarter.", copy: "Link JIRA-DB-412 as the first test case for the reviewer." },
];

Object.assign(window, { MARKET, HANDLING, BY, INHOUSE, PROJECTS, gnews, yt, SOURCES, FEATURES, DOCS });

const MTG_AGENT = [
  { plain: "Two teams use the same test server, so one team’s test gets wiped when the other deploys. Fix: a booking that says who has it and blocks others.", idea: "IDEA-FUSION-01", proto: "booking", say: "Heard a problem. I can make a booking screen for it." },
  { plain: "Test servers stay switched on all night and you pay for them. Fix: switch them off by themselves when nobody is using them.", idea: "IDEA-FUSION-01", proto: "idle", say: "Heard a cost problem. I can show what auto-off would save." },
  { plain: "One database change locked the checkout page for eleven minutes. Fix: a robot checks every change first and stops the risky ones.", idea: "IDEA-004", proto: "review", say: "Heard a risk. I can show the check in action." },
];
const MTG_QS = ["Do we already have something for this?", "Who has solved this before?", "Explain the first idea in simple words", "Which idea saves the most money?"];
Object.assign(window, { MTG_AGENT, MTG_QS });
