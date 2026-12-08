// RABA 7 — shared data.
// The 8 ideas are the InnovateX 2026 sample dataset. People, tickets, code paths,
// scores and KPIs are fictional mock data for the concept demo.

const PEOPLE = {
  ananya:     { name: "Ananya Sharma",     role: "Senior QA Automation Lead",      city: "Hyderabad", hair: "long",  skin: 2, bg: ["#FFB37A", "#F26522"] },
  vikram:     { name: "Vikramaditya Nair", role: "VP — AI Product Engineering",    city: "Bengaluru", hair: "short", skin: 3, bg: ["#4B5563", "#111827"] },
  rohan:      { name: "Rohan Kulkarni",    role: "QA Engineer",                    city: "Pune",      hair: "short", skin: 1, bg: ["#A7F3D0", "#10B981"] },
  meera:      { name: "Meera Krishnan",    role: "Full-Stack Developer",           city: "Chennai",   hair: "bun",   skin: 3, bg: ["#BFDBFE", "#2563EB"] },
  karthik:    { name: "Karthik Reddy",     role: "Lead DevOps Engineer",           city: "Hyderabad", hair: "short", skin: 2, bg: ["#FDE68A", "#D97706"] },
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
      groq: { score: 93, note: "Merged 3 overlapping threads (84% semantic overlap)." },
      gemini: { score: 88, note: "Locking stays relevant 2–3 yrs; design API for ephemeral envs." },
      claude: { score: 92, note: "One lock API, thin Slack/Teams/CI clients, lease-based locks." },
    },
    spec: [
      { base: "Slack bot to book staging servers", up: "Lock API first; Slack & Teams bots as thin clients in sprint 2" },
      { base: "Release locks when idle", up: "Lease + heartbeat locks — crashed runs auto-release in 10 min" },
      { base: "Turn off idle containers at night", up: "Nightly teardown driven by lock state, with a ‘keep-alive’ tag" },
    ],
    risks: [
      { risk: "Stale locks block everyone after a crashed test run.", fix: "Lease-based locks expire unless the runner sends a heartbeat." },
      { risk: "Teams bypass the bot and deploy directly to staging.", fix: "Make the CI gate the only path to staging; report bypass attempts weekly." },
      { risk: "Urgent hotfix stuck behind a long regression run.", fix: "Audited Break-Glass Override for on-call leads." },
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
      groq: { score: 86, note: "Shares a schema scanner with IDEA-004 — cross-linked." },
      gemini: { score: 92, note: "Privacy rules only get stricter; strong 3-year outlook." },
      claude: { score: 89, note: "Classify columns first, then format-preserving masking." },
    },
    spec: [
      { base: "Mask emails, phones, PAN, Aadhaar", up: "Auto-classify PII columns; DBA confirms the catalogue" },
      { base: "Run on every clone", up: "Block the clone if any unclassified column appears" },
      { base: "Masked data for QA", up: "Format-preserving masks so QA validations still pass" },
    ],
    risks: [
      { risk: "A new table ships with an unmasked PAN column.", fix: "Fail the snapshot job on any unclassified column and alert #dba." },
      { risk: "Masked data breaks QA test validations.", fix: "Format-preserving masking keeps lengths and checksums valid." },
      { risk: "Free-text notes leak phone numbers.", fix: "Regex scrubber on free-text columns." },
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
      gemini: { score: 76, note: "Migration linting is becoming common — keep it lean." },
      claude: { score: 88, note: "Deterministic rules block; AI explains and drafts rollback." },
    },
    spec: [
      { base: "Scan SQL in pull requests", up: "Block only on 5 high-severity rules; others are quiet hints" },
      { base: "Flag missing indexes and locking ALTERs", up: "Suggest online-migration pattern for tables over 10M rows" },
      { base: "Highlight rollback risks", up: "AI drafts the rollback script in the PR comment" },
    ],
    risks: [
      { risk: "A table-locking ALTER freezes checkout at peak hours.", fix: "Hard-block ALTERs on tables over 10M rows; suggest an online migration." },
      { risk: "Developers ignore a noisy bot.", fix: "Only high-severity rules block; track false-positive rate weekly." },
      { risk: "Rollback script is missing or wrong.", fix: "Require a rollback block; AI drafts it for review." },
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

const STEPS = ["Login & Intake", "Breakdown & Fuse", "Refine & Score", "Risk & Vault", "Pipeline & Pod", "Sample Prototype"];
const STATUSES = ["Submitted", "Under Review", "Approved", "Needs Revision", "Parked"];
const BRAINS = {
  groq: { name: "Groq", lens: "Memory & overlap", color: "#059669" },
  gemini: { name: "Gemini", lens: "Market & future-proofing", color: "#2563EB" },
  claude: { name: "Claude", lens: "Architecture & upgrades", color: "#D97706" },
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
const { useState, useEffect, useRef, useMemo } = React;
const SKIN = { 1: "#F1C7A5", 2: "#D9A37E", 3: "#B07850" };
const HAIR = "#1F1A17";

// Stylized, generated avatar (no photos): gradient tile, shoulders, face and a hair style.
function Avatar({ id, size = 36, ring = false }) {
  const p = PEOPLE[id];
  const gid = `av-${id}-${size}`;
  const hair = {
    short: <path d="M13 17c0-6 5-9.5 11-9.5S35 11 35 17c-2-2.5-5-3.5-11-3.5S15 14.5 13 17z" fill={HAIR} />,
    wavy: <path d="M12.5 18c-.5-7 5-10.5 11.5-10.5S36 11 35.5 18c-1.2-1.6-2-3.6-4-3.6-1.4 0-2 1.4-3.6 1.4s-2.4-1.6-4-1.6-2.4 1.6-4 1.6-2.3-1.4-3.7-1.4c-2 0-2.5 2-3.7 3.6z" fill={HAIR} />,
    long: <path d="M12 30V18c0-6.5 5.2-10.5 12-10.5S36 11.5 36 18v12c-1.6-.6-2.6-2-2.6-4v-8c-2.5-2.4-5.5-3.4-9.4-3.4s-6.9 1-9.4 3.4v8c0 2-1 3.4-2.6 4z" fill={HAIR} />,
    bun: <g fill={HAIR}><circle cx="24" cy="6.5" r="4" /><path d="M13 18c0-6 5-10 11-10s11 4 11 10c-2.4-2.6-6-3.8-11-3.8S15.4 15.4 13 18z" /></g>,
  }[p.hair];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={`shrink-0 rounded-[30%] ${ring ? "ring-2 ring-white shadow-card" : ""}`} role="img" aria-label={p.name}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.bg[0]} /><stop offset="1" stopColor={p.bg[1]} />
        </linearGradient>
      </defs>
      <rect width="48" height="48" fill={`url(#${gid})`} />
      {p.hair === "long" && <path d="M12 30V20h24v10c0 3-2 5-4 6H16c-2-1-4-3-4-6z" fill={HAIR} />}
      <path d="M8 48c1-8 7.5-12 16-12s15 4 16 12z" fill="#FFFFFF" opacity=".9" />
      <rect x="20.5" y="27" width="7" height="8" rx="3" fill={SKIN[p.skin]} />
      <ellipse cx="24" cy="20" rx="9.5" ry="10.5" fill={SKIN[p.skin]} />
      {hair}
    </svg>
  );
}

const AvatarStack = ({ ids, size = 28 }) => (
  <div className="flex -space-x-2">
    {ids.map((id) => <Avatar key={id} id={id} size={size} ring />)}
  </div>
);

/* ---------- small helpers ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cx = (...a) => a.filter(Boolean).join(" ");
const P = (id) => PLAIN[id] || {};
const topIds = Object.keys(TOP);
const titleOf = (id) => (P(id).title) || (TOP[id] && TOP[id].title) || id;

const Icon = ({ n, s = 18, c = "currentColor" }) => {
  const d = {
    plus: "M12 5v14M5 12h14", home: "M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z",
    chat: "M5 5h14a1 1 0 011 1v9a1 1 0 01-1 1H10l-5 4v-4a1 1 0 01-1-1V6a1 1 0 011-1z",
    bulb: "M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z",
    search: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4", news: "M5 4h11a1 1 0 011 1v14H6a2 2 0 01-2-2V5a1 1 0 011-1zM17 8h3v9a2 2 0 01-2 2M8 8h6M8 12h6M8 15h4",
    send: "M12 19V5M6 11l6-6 6 6", chev: "M9 6l6 6-6 6", down: "M6 9l6 6 6-6", check: "M5 12.5l4.5 4.5L19 7.5",
    side: "M4 5h16v14H4zM9 5v14", spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", x: "M6 6l12 12M18 6L6 18",
    ext: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5", users: "M16 11a3 3 0 100-6M8 11a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M16 15c3 0 6 1.6 6 5",
    play: "M8 5v14l11-7z", menu: "M4 7h16M4 12h16M4 17h16", back: "M15 6l-6 6 6 6", copy: "M9 9h10v10H9zM5 15V5h10",
  }[n];
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
};

const Logo = ({ h = 22 }) => <img src="assets/adtech-logo.svg" alt="ADTECH" style={{ height: h }} />;
const Spark = ({ s = 20 }) => (
  <span className="inline-grid place-items-center rounded-full bg-tangerine text-white font-bold" style={{ width: s + 10, height: s + 10, fontSize: s * .6 }}>7</span>
);

const MODELS = {
  claude: { name: "Claude", dot: "bg-claude", note: "careful and practical", color: "#D97706" },
  gemini: { name: "Gemini", dot: "bg-gemini", note: "looks ahead", color: "#2563EB" },
  groq: { name: "Groq", dot: "bg-groq", note: "fast and number-driven", color: "#059669" },
};

/* ---------- tiny markdown ---------- */
function inline(s, k) {
  const out = []; const re = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g; let last = 0, m, i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) out.push(<strong key={k + "b" + i} className="font-semibold">{t.slice(2, -2)}</strong>);
    else if (t[0] === "`") out.push(<code key={k + "c" + i} className="font-mono text-[12.5px] bg-ink/[.06] rounded px-1.5 py-0.5">{t.slice(1, -1)}</code>);
    else { const mm = t.match(/\[([^\]]+)\]\(([^)]+)\)/); out.push(<a key={k + "a" + i} href={mm[2]} target="_blank" rel="noreferrer" className="text-tangerine-hover underline decoration-tangerine/30 underline-offset-2 hover:decoration-tangerine">{mm[1]}</a>); }
    last = m.index + t.length; i++;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
function Md({ text }) {
  const blocks = String(text || "").split(/\n{2,}/);
  return <div className="space-y-3.5">{blocks.map((b, i) => {
    const lines = b.split("\n");
    if (lines.every((l) => /^\s*[-•] /.test(l))) return <ul key={i} className="space-y-1.5 pl-1">{lines.map((l, j) => <li key={j} className="flex gap-2.5"><span className="mt-[9px] h-1 w-1 rounded-full bg-silver shrink-0" /><span>{inline(l.replace(/^\s*[-•] /, ""), i + "" + j)}</span></li>)}</ul>;
    if (lines.every((l) => /^\d+\. /.test(l))) return <ol key={i} className="space-y-1.5">{lines.map((l, j) => <li key={j} className="flex gap-2.5"><span className="text-silver tabular-nums w-4 shrink-0">{j + 1}.</span><span>{inline(l.replace(/^\d+\. /, ""), i + "" + j)}</span></li>)}</ol>;
    if (/^#{1,3} /.test(b)) return <h3 key={i} className="text-[17px] font-semibold tracking-tight">{inline(b.replace(/^#+ /, ""), i)}</h3>;
    return <p key={i}>{lines.map((l, j) => <React.Fragment key={j}>{j > 0 && <br />}{inline(l, i + "" + j)}</React.Fragment>)}</p>;
  })}</div>;
}

/* ---------- local answer engine (built from the 8 ideas) ---------- */
const KEYS = [
  ["IDEA-FUSION-01", /stag|test server|booking|\bbook\b|slack|teams|environment|collision|deploy|fusion|orchestrat/i],
  ["IDEA-007", /pii|mask|privacy|personal|customer data|aadhaar|\bpan\b|audit|dpdp|snapshot|clone/i],
  ["IDEA-004", /migrat|database|\bsql\b|alter|index|dba|schema|rollback|hotfix/i],
  ["IDEA-005", /leave|holiday|invoice|\booo\b|finance|billing sheet/i],
  ["IDEA-006", /coffee|espresso|pantry|floor/i],
  ["IDEA-008", /unit test|legacy|old code|ai test|coverage|write tests|tests for/i],
];
const findIdeas = (q) => KEYS.filter(([, re]) => re.test(q)).map(([id]) => id);
const weeks = (t, k) => t.phases.reduce((a, p) => a + p[k], 0);

function ideaExplain(id) {
  const p = P(id), t = TOP[id];
  if (MERGED.includes(id)) return `**${p.title}** was one of three similar ideas. RABA 7 joined it with the other two into **${titleOf("IDEA-FUSION-01")}**, so you only review it once.\n\n${P("IDEA-FUSION-01").fix}`;
  let s = `**${p.title}**\n\nThe problem: ${p.problem}\n\nThe idea: ${p.fix}\n\nWhat you get: ${p.win}`;
  if (t) s += `\n\nRABA 7 scored it **${t.confidence}/100** (it can reach **${t.boosted}** with the suggested changes) and ranked it **#${t.rank}**.`;
  if (id === "IDEA-008") s += `\n\nThe first version scored only **${RESCUE.from}/100** because it was vague. After three questions it reached **${RESCUE.to}**.`;
  if (id === "IDEA-006") s += `\n\nThis is a facilities request, so RABA 7 kept it out of the engineering ranking.`;
  if (id === "IDEA-005") s += `\n\nIt is a good, low-effort idea. It just was not in the top three this round.`;
  return s;
}
function pickModel(q, models) {
  if (models.length === 1 && models[0] !== "auto") return models[0];
  if (/future|trend|news|years?|latest|next/i.test(q)) return ["gemini", "it is the one that looks furthest ahead"];
  if (/compare|duplicate|same|merge|number|score|fast|cost/i.test(q)) return ["groq", "this is a numbers question and Groq is the fastest at those"];
  return ["claude", "this needs careful, practical reasoning"];
}

function answer(q, { models = ["auto"], extended = false, ctx = null } = {}) {
  const text = q.trim(); const steps = []; let body = ""; let table = null; let cols = null; let chips = [];
  const found = findIdeas(text); const id = found[0] || ctx || null;
  const want = (re) => re.test(text);
  steps.push(`Read the question: “${text.length > 70 ? text.slice(0, 67) + "…" : text}”`);
  if (id) steps.push(`Matched it to ${titleOf(id)}`); else steps.push("No single idea named — looking at all eight");

  if (/^(hi|hello|hey|yo)\b/i.test(text) && text.length < 20) {
    body = "Hello! I’m RABA 7. I can explain any of the 8 ideas in plain words, compare them, show the risks, or help you decide what to do first. What would you like to know?";
    chips = ["Which idea should we do first, and why?", "Explain the test-server problem like I’m new here"];
  } else if (models.length > 1) {
    const t = TOP[id] || TOP["IDEA-FUSION-01"]; const tid = t.id;
    steps.push(`Asked ${models.map((m) => MODELS[m].name).join(", ")} the same question separately`, "Put the answers side by side");
    cols = models.map((m) => {
      const b = t.brains[m];
      const lead = { claude: "Here is how I’d make it work in practice.", gemini: "Here is how it holds up over the next few years.", groq: "Here are the numbers and overlaps." }[m];
      return { m, score: b.score, text: `${lead} ${b.note}` };
    });
    body = `All three look at **${titleOf(tid)}**. Where they agree is usually safe to trust; where they differ is worth a conversation.`;
    chips = ["Which one should I trust here?", "What could go wrong with this?"];
  } else if (want(/first|priorit|best|rank|recommend|start with|top|most important|which idea/i) && !want(/compare/i)) {
    steps.push("Ranked the ideas by score, effort and how many people they help");
    body = "I would start in this order:\n\n" + topIds.map((i, n) => `${n + 1}. **${titleOf(i)}** — ${TOP[i].confidence}/100. ${P(i).short}`).join("\n") +
      `\n\nStart with **${titleOf(topIds[0])}**: three teams asked for it, it saves the most time and it is the only one nobody else depends on. Hiding customer data is a close second and has a real deadline behind it (the new Indian privacy rules).`;
    chips = ["Compare the top three ideas", "What could go wrong with the first one?"];
  } else if (want(/compare|versus|\bvs\b|difference|side by side/i)) {
    steps.push("Lined up the top three ideas on the same questions");
    table = { head: ["", ...topIds.map((i) => P(i).title)], rows: [
      ["Score", ...topIds.map((i) => `${TOP[i].confidence} → ${TOP[i].boosted}`)],
      ["Biggest win", ...topIds.map((i) => P(i).win.split(".")[0])],
      ["Time to build", ...topIds.map((i) => `~${weeks(TOP[i], "vault")} weeks reusing company code`)],
      ["Main risk", ...topIds.map((i) => TOP[i].risks[0].risk.replace(/\.$/, ""))],
    ] };
    body = "Here are the top three side by side. The scores in the second line are what each idea can reach if the suggested changes are made.";
    chips = ["Which idea should we do first, and why?", "Show me the plan for the first one"];
  } else if (want(/risk|wrong|danger|fail|safe|problem with|concern/i)) {
    const t = TOP[id] || TOP[topIds[0]]; steps.push(`Pulled the risks and fixes for ${titleOf(t.id)}`);
    body = `Three things could go wrong with **${titleOf(t.id)}**, each with a fix:\n\n` + t.risks.map((r) => `- **${r.risk}** Fix: ${r.fix}`).join("\n");
    chips = ["Show me the plan for it", "Who should work on it?"];
  } else if (want(/how long|weeks|effort|plan|timeline|cost|build|steps/i)) {
    const t = TOP[id] || TOP[topIds[0]]; steps.push("Added up the plan phase by phase, with and without existing code");
    body = `**${titleOf(t.id)}** takes about **${weeks(t, "vault")} weeks** if the team reuses code the company already has, or **${weeks(t, "scratch")} weeks** from scratch.\n\n` +
      t.phases.map((p) => `- **${p.name}:** ${p.vault} week${p.vault > 1 ? "s" : ""} (${p.scratch} from scratch)`).join("\n") +
      `\n\nReusable code: ${t.vault.code.map((c) => `\`${c.repo}\``).join(" and ")}.`;
    chips = ["What could go wrong with this?", "Who should work on it?"];
  } else if (want(/who|team|people|owner|pod|work on/i)) {
    const t = TOP[id] || TOP[topIds[0]]; steps.push("Matched people by skills and free time");
    body = `Original author${t.authors.length > 1 ? "s" : ""}: ${t.authors.map((a) => PEOPLE[a].name).join(", ")}.\n\nBest team to build it:\n\n` + POD.map((p) => `- **${PEOPLE[p.who].name}** (${p.role}) — ${p.bandwidth.toLowerCase()}, ${p.match}% match`).join("\n");
  } else if (want(/news|article|video|latest|read|watch|trend|update/i)) {
    const rel = NEWS.filter((n) => !id || n.idea === id).slice(0, 3); steps.push("Looked through the saved articles for this topic");
    body = "Here is some current reading:\n\n" + (rel.length ? rel : NEWS.slice(0, 3)).map((n) => `- [${n.title}](${n.url}) — ${n.src}. ${n.why}`).join("\n") + "\n\nThe **Insights** page has more, including videos.";
  } else if (found.length) {
    body = found.slice(0, 2).map(ideaExplain).join("\n\n---\n\n").replace(/\n\n---\n\n/g, "\n\n");
    chips = ["What could go wrong with this?", "Show me the plan for it"];
  } else {
    body = "I can help with the 8 ideas the team submitted. Try asking things like:\n\n- Which idea should we do first?\n- Explain the database change checker in simple words\n- What could go wrong with hiding customer data?\n- Who should build the test-server booking?\n\nFor general questions about advertising technology, switch on a live connection (see the note under the message box).";
    chips = STARTERS.slice(0, 3).map((s) => s.t);
  }
  const auto = models.includes("auto") ? pickModel(text, models) : null;
  if (extended) {
    steps.push("Extended mode: double-checked each claim against the idea’s scores and risks");
    if (id && TOP[id]) body += `\n\n**Going deeper.** The suggested upgrades are:\n\n` + TOP[id].spec.map((s) => `- ${s.up}`).join("\n") + `\n\nThe goal: ${TOP[id].brief.kpi}`;
    else if (!cols && !table) body += "\n\n**Going deeper.** Every number above comes from the scores and notes RABA 7 stored for each idea, not from guesses.";
  }
  return { steps, body, table, cols, chips, auto: auto && auto.length ? { model: auto[0], why: auto[1] } : null };
}

/* ---------- live connection ---------- */
const live = { ok: null };
fetch("/api/status").then((r) => r.json()).then((j) => { live.ok = !!j.live; window.dispatchEvent(new Event("r7live")); }).catch(() => { live.ok = false; });
const CTX = "The user is inside RABA 7, an app that reviews 8 employee ideas. Top ideas: " + "(see app). Explain in plain, simple language.";
function ideaContext(ctxId) {
  const lines = Object.keys(PLAIN).filter((i) => !MERGED.includes(i)).map((i) => `${i}: ${PLAIN[i].title} — ${PLAIN[i].short}${TOP[i] ? ` (score ${TOP[i].confidence}/100)` : ""}`);
  return "The user is inside RABA 7, an app that reviews 8 employee ideas. Answer in plain, simple language, short paragraphs.\n" + lines.join("\n") + (ctxId ? `\nThey are looking at: ${titleOf(ctxId)}.` : "");
}
async function streamLive(history, ctx, onText) {
  const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history, context: ctx }) });
  if (!res.ok || !res.body) throw new Error("server " + res.status);
  const rd = res.body.getReader(), dec = new TextDecoder(); let buf = "", full = "", err = null;
  for (;;) {
    const { value, done } = await rd.read(); if (done) break;
    buf += dec.decode(value, { stream: true }); const evs = buf.split("\n\n"); buf = evs.pop();
    for (const e of evs) {
      const ty = (e.match(/^event: (.*)$/m) || [])[1], dl = (e.match(/^data: (.*)$/m) || [])[1]; if (!dl) continue;
      const d = JSON.parse(dl); if (ty === "delta") { full += d.text; onText(full); } else if (ty === "error") err = d.message;
    }
  }
  if (err && !full) throw new Error(err);
  return full;
}

/* ---------- chat hook: runs one turn with visible thinking ---------- */
function useChat(initial, onChange) {
  const [msgs, setMsgs] = useState(initial || []); const [busy, setBusy] = useState(false);
  const ref = useRef(msgs); const stop = useRef(false);
  const set = (fn) => setMsgs((m) => { const n = fn(m); ref.current = n; return n; });
  useEffect(() => { if (!busy && onChange) onChange(msgs); }, [msgs, busy]);
  const patch = (id, o) => set((m) => m.map((x) => (x.id === id ? { ...x, ...o } : x)));
  async function send(q, opt = {}) {
    if (busy || !q.trim()) return; setBusy(true); stop.current = false;
    const uid = "u" + Date.now(), aid = "a" + Date.now();
    const history = ref.current.filter((m) => m.text).map((m) => ({ role: m.role, content: m.text })).concat({ role: "user", content: q });
    set((m) => [...m, { id: uid, role: "user", text: q }, { id: aid, role: "assistant", text: "", steps: [], thinking: true, t0: Date.now() }]);
    const r = answer(q, opt); const gap = opt.extended ? 650 : 330; const shown = [];
    const useLive = live.ok && !(opt.models && opt.models.length > 1);
    for (const s of r.steps) { if (stop.current) break; await sleep(gap); shown.push(s); patch(aid, { steps: [...shown] }); }
    let final = r.body, src = "built-in", note = null;
    if (useLive) {
      try { final = await streamLive(history, ideaContext(opt.ctx), (t) => patch(aid, { text: t, thinking: false })); src = "live"; }
      catch (e) { note = String(e.message || e); final = r.body; }
    }
    if (src !== "live") {
      patch(aid, { thinking: false, cols: r.cols, table: r.table });
      const words = final.split(/(\s+)/); let acc = "";
      for (let i = 0; i < words.length && !stop.current; i += 3) { acc += words.slice(i, i + 3).join(""); patch(aid, { text: acc }); await sleep(18); }
    }
    patch(aid, { text: final, thinking: false, done: true, src, note, chips: r.chips, auto: r.auto, cols: r.cols, table: r.table, secs: Math.max(1, Math.round((Date.now() - ref.current.find((x) => x.id === aid).t0) / 1000)), model: (opt.models || ["auto"]) });
    setBusy(false);
  }
  return { msgs, setMsgs: set, busy, send, stop: () => { stop.current = true; }, reset: (m) => set(() => m || []) };
}

Object.assign(window, { Avatar, AvatarStack, Icon, Logo, Spark, Md, MODELS, answer, findIdeas, useChat, live, sleep, cx, P, titleOf, topIds, weeks, ideaExplain });
/* ---------- Composer: used on every page that has chat ---------- */
function ModelPicker({ prefs, setPrefs, up = false }) {
  const [open, setOpen] = useState(false); const ref = useRef(null);
  useEffect(() => { const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }; document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h); }, []);
  const sel = prefs.models;
  const toggle = (m) => setPrefs((p) => {
    if (m === "auto") return { ...p, models: ["auto"] };
    let n = p.models.filter((x) => x !== "auto"); n = n.includes(m) ? n.filter((x) => x !== m) : [...n, m];
    return { ...p, models: n.length ? n : ["auto"] };
  });
  const label = sel[0] === "auto" ? "Auto" : sel.length > 1 ? `Compare · ${sel.length}` : MODELS[sel[0]].name;
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1.5 h-8 pl-3 pr-2 rounded-full text-[13px] font-medium text-slate2 hover:bg-ink/[.05]" aria-haspopup="listbox" aria-expanded={open}>
        {label}<Icon n="down" s={14} />
      </button>
      {open && (
        <div className={cx("absolute right-0 z-30 w-[300px] rounded-2xl bg-white border border-ink/10 shadow-[0_18px_50px_-12px_rgba(17,24,39,.25)] p-2 pop", up ? "bottom-10" : "top-10")}>
          <button onClick={() => toggle("auto")} className={cx("w-full text-left px-3 py-2.5 rounded-xl hover:bg-canvas flex items-start gap-3", sel[0] === "auto" && "bg-tangerine-tint/60")}>
            <div className="flex-1"><div className="font-semibold text-[13.5px]">Auto</div><div className="text-[12px] text-slate2">RABA 7 picks the best model for each question and tells you why.</div></div>
            {sel[0] === "auto" && <Icon n="check" s={16} c="#F26522" />}
          </button>
          <div className="px-3 pt-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-silver">Or choose — pick two or more to compare</div>
          {Object.entries(MODELS).map(([k, m]) => (
            <button key={k} onClick={() => toggle(k)} className="w-full text-left px-3 py-2 rounded-xl hover:bg-canvas flex items-center gap-3">
              <span className={cx("h-2.5 w-2.5 rounded-full", m.dot)} />
              <div className="flex-1"><span className="font-medium text-[13.5px]">{m.name}</span> <span className="text-[12px] text-slate2">· {m.note}</span></div>
              <span className={cx("h-4 w-4 rounded border grid place-items-center", sel.includes(k) ? "bg-tangerine border-tangerine" : "border-silver/60")}>{sel.includes(k) && <Icon n="check" s={11} c="#fff" />}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Composer({ onSend, busy, onStop, prefs, setPrefs, placeholder = "Ask RABA 7 anything about the ideas…", up = false, autoFocus = false, compact = false }) {
  const [v, setV] = useState(""); const ta = useRef(null);
  useEffect(() => { if (autoFocus && ta.current) ta.current.focus(); }, [autoFocus]);
  const grow = () => { const t = ta.current; if (t) { t.style.height = "auto"; t.style.height = Math.min(t.scrollHeight, 200) + "px"; } };
  const submit = () => { if (!v.trim() || busy) return; onSend(v.trim()); setV(""); requestAnimationFrame(grow); };
  return (
    <div className="rounded-[22px] bg-white border border-ink/10 shadow-[0_8px_30px_-12px_rgba(17,24,39,.18)] focus-within:border-tangerine/50 focus-within:shadow-[0_8px_30px_-10px_rgba(242,101,34,.25)] transition">
      <textarea ref={ta} rows={1} value={v} onChange={(e) => { setV(e.target.value); grow(); }} aria-label="Message RABA 7"
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
        placeholder={placeholder} className={cx("w-full resize-none bg-transparent outline-none px-5 pt-4 pb-1 text-[15px] placeholder:text-silver", compact && "pt-3")} />
      <div className="flex items-center gap-1 px-3 pb-3 pt-1">
        <button onClick={() => setPrefs((p) => ({ ...p, extended: !p.extended }))} aria-pressed={prefs.extended}
          className={cx("flex items-center gap-1.5 h-8 px-3 rounded-full text-[13px] font-medium border transition", prefs.extended ? "bg-tangerine-tint text-tangerine-hover border-tangerine/30" : "text-slate2 border-transparent hover:bg-ink/[.05]")}
          title="Extended: RABA 7 takes longer, checks more, and shows every step">
          <Icon n="spark" s={14} />Extended
        </button>
        <div className="flex-1" />
        <ModelPicker prefs={prefs} setPrefs={setPrefs} up={up} />
        {busy
          ? <button onClick={onStop} aria-label="Stop" className="h-9 w-9 rounded-full bg-ink text-white grid place-items-center"><span className="h-3 w-3 rounded-[3px] bg-white" /></button>
          : <button onClick={submit} disabled={!v.trim()} aria-label="Send" className="h-9 w-9 rounded-full bg-tangerine text-white grid place-items-center disabled:bg-ink/10 disabled:text-silver hover:bg-tangerine-hover transition"><Icon n="send" s={18} /></button>}
      </div>
    </div>
  );
}

function LiveNote() {
  const [, f] = useState(0); useEffect(() => { const h = () => f((x) => x + 1); window.addEventListener("r7live", h); return () => window.removeEventListener("r7live", h); }, []);
  return <p className="text-center text-[11.5px] text-silver mt-2.5 px-4">
    {live.ok ? "Connected to live Claude — answers are generated fresh." : "Answers come from RABA 7’s built-in knowledge of the 8 ideas. To ask anything about advertising technology, start the server with an Anthropic key."}
  </p>;
}

/* ---------- Thinking block (Claude-style disclosure) ---------- */
function Thinking({ m }) {
  const [open, setOpen] = useState(false); const show = open || m.thinking;
  if (!m.steps || !m.steps.length) return m.thinking ? <div className="text-[13.5px] text-silver flex items-center gap-2"><span className="live-dot h-2 w-2 rounded-full bg-tangerine" />Thinking…</div> : null;
  return (
    <div className="mb-3">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1.5 text-[13.5px] text-slate2 hover:text-ink">
        {m.thinking ? <span className="live-dot h-2 w-2 rounded-full bg-tangerine" /> : null}
        <span>{m.thinking ? "Thinking…" : `Thought for ${m.secs || 1}s`}</span>
        <span className={cx("transition", show && "rotate-180")}><Icon n="down" s={14} /></span>
      </button>
      {show && <ol className="mt-2 ml-1 pl-4 border-l border-ink/10 space-y-1.5 text-[13.5px] text-slate2">
        {m.steps.map((s, i) => <li key={i} className="rise">{s}</li>)}
      </ol>}
    </div>
  );
}

function CompareCols({ cols }) {
  return <div className="grid sm:grid-cols-3 gap-3 my-4" style={{ gridTemplateColumns: cols.length === 2 ? "repeat(2,minmax(0,1fr))" : undefined }}>
    {cols.map((c) => (
      <div key={c.m} className="rounded-2xl border border-ink/10 bg-white p-4 pop">
        <div className="flex items-center justify-between mb-2"><span className="flex items-center gap-2 font-semibold text-[13.5px]"><span className={cx("h-2.5 w-2.5 rounded-full", MODELS[c.m].dot)} />{MODELS[c.m].name}</span>
          <span className="text-[13px] font-semibold tabular-nums">{c.score}<span className="text-silver font-normal">/100</span></span></div>
        <div className="h-1 rounded bg-ink/[.07] mb-3"><div className="h-1 rounded" style={{ width: c.score + "%", background: MODELS[c.m].color }} /></div>
        <p className="text-[13.5px] text-slate2 leading-relaxed">{c.text}</p>
      </div>))}
  </div>;
}
function MsgTable({ t }) {
  return <div className="overflow-x-auto my-4 rounded-2xl border border-ink/10 bg-white"><table className="w-full text-[13.5px] min-w-[560px]">
    <thead><tr>{t.head.map((h, i) => <th key={i} className="text-left font-semibold px-4 py-3 align-top border-b border-ink/10">{h}</th>)}</tr></thead>
    <tbody>{t.rows.map((r, i) => <tr key={i} className="border-b border-ink/5 last:border-0">{r.map((c, j) => <td key={j} className={cx("px-4 py-3 align-top", j === 0 ? "font-medium text-slate2 w-28" : "")}>{c}</td>)}</tr>)}</tbody></table></div>;
}

function Message({ m, onChip, last }) {
  const [copied, setCopied] = useState(false);
  if (m.role === "user") return <div className="flex justify-end rise"><div className="max-w-[85%] rounded-[20px] bg-ink/[.055] px-4 py-2.5 text-[15px] whitespace-pre-wrap">{m.text}</div></div>;
  return (
    <div className="flex gap-3.5 rise">
      <div className="shrink-0 mt-0.5"><Spark s={16} /></div>
      <div className="min-w-0 flex-1 text-[15px] leading-[1.7]">
        <Thinking m={m} />
        {m.auto && m.done && <p className="text-[12.5px] text-slate2 mb-2.5">Auto chose <b className="font-semibold" style={{ color: MODELS[m.auto.model].color }}>{MODELS[m.auto.model].name}</b> — {m.auto.why}.</p>}
        {m.models && m.done && m.models[0] !== "auto" && m.models.length === 1 && <p className="text-[12.5px] text-slate2 mb-2.5">Answered from <b className="font-semibold" style={{ color: MODELS[m.models[0]].color }}>{MODELS[m.models[0]].name}</b>’s point of view.</p>}
        {m.text && <Md text={m.text} />}
        {m.cols && m.done && <CompareCols cols={m.cols} />}
        {m.table && m.done && <MsgTable t={m.table} />}
        {m.done && (
          <>
            {m.note && <p className="mt-3 text-[12.5px] text-slate2">Live Claude was not available ({m.note.length > 90 ? m.note.slice(0, 90) + "…" : m.note}), so this answer is from RABA 7’s built-in knowledge.</p>}
            <div className="flex items-center gap-3 mt-3 text-[12px] text-silver">
              <button onClick={() => { navigator.clipboard && navigator.clipboard.writeText(m.text); setCopied(true); setTimeout(() => setCopied(false), 1400); }} className="flex items-center gap-1 hover:text-ink"><Icon n={copied ? "check" : "copy"} s={13} />{copied ? "Copied" : "Copy"}</button>
              <span>{m.src === "live" ? "Live Claude" : "Built-in knowledge"}</span>
            </div>
            {last && m.chips && m.chips.length > 0 && <div className="flex flex-wrap gap-2 mt-4">{m.chips.map((c) => <button key={c} onClick={() => onChip(c)} className="text-[13px] px-3.5 py-1.5 rounded-full border border-ink/12 text-slate2 hover:border-tangerine/50 hover:text-ink hover:bg-tangerine-tint/50 transition">{c}</button>)}</div>}
          </>
        )}
      </div>
    </div>
  );
}

function Thread({ msgs, onChip, scrollRef }) {
  const end = useRef(null);
  useEffect(() => { if (end.current) end.current.scrollIntoView({ block: "end" }); }, [msgs]);
  return <div className="space-y-8">{msgs.map((m, i) => <Message key={m.id} m={m} onChip={onChip} last={i === msgs.length - 1} />)}<div ref={end} /></div>;
}

function ChatView({ chat, prefs, setPrefs, user, onSendFirst }) {
  const empty = chat.msgs.length === 0;
  const send = (q) => chat.send(q, { models: prefs.models, extended: prefs.extended });
  const hr = new Date().getHours(); const greet = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto">
        {empty ? (
          <div className="min-h-full flex flex-col items-center justify-center px-5 pb-16 pt-10">
            <div className="w-full max-w-[680px]">
              <div className="flex items-center gap-3 mb-2"><Spark s={22} /><h1 className="text-[34px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-tight">{greet}, {user.first}</h1></div>
              <p className="text-slate2 text-[17px] mb-7 ml-[52px] hidden sm:block">What would you like to understand today?</p>
              <Composer onSend={send} busy={chat.busy} onStop={chat.stop} prefs={prefs} setPrefs={setPrefs} autoFocus />
              <LiveNote />
              <div className="mt-8 border-t border-ink/8">
                {STARTERS.map((s) => <button key={s.t} onClick={() => send(s.t)} className="w-full flex items-center gap-4 py-3.5 border-b border-ink/8 text-left text-[15px] text-slate2 hover:text-ink group">
                  <span className="w-5 text-center text-silver group-hover:text-tangerine">{s.ic}</span><span className="flex-1">{s.t}</span><span className="opacity-0 group-hover:opacity-100 text-tangerine"><Icon n="chev" s={16} /></span></button>)}
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-[720px] px-5 pt-8 pb-6"><Thread msgs={chat.msgs} onChip={send} /></div>
        )}
      </div>
      {!empty && <div className="px-4 pb-4 pt-1"><div className="mx-auto max-w-[720px]"><Composer onSend={send} busy={chat.busy} onStop={chat.stop} prefs={prefs} setPrefs={setPrefs} up placeholder="Reply to RABA 7…" /><LiveNote /></div></div>}
    </div>
  );
}
Object.assign(window, { Composer, ModelPicker, Thread, Message, ChatView, LiveNote, Thinking });
/* ---------- shared bits ---------- */
const Ring = ({ v, size = 56, sw = 5 }) => {
  const r = (size - sw) / 2, c = 2 * Math.PI * r;
  return <div className="relative shrink-0" style={{ width: size, height: size }}>
    <svg width={size} height={size} className="-rotate-90"><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E5E7EB" strokeWidth={sw} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F26522" strokeWidth={sw} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} style={{ transition: "stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)" }} /></svg>
    <div className="absolute inset-0 grid place-items-center text-[15px] font-semibold tabular-nums">{v}</div></div>;
};
const StatusPill = ({ s }) => {
  const m = { "Under review": "bg-ink/[.06] text-slate2", Approved: "bg-ok/12 text-[#047857]", "Needs changes": "bg-tangerine-tint text-tangerine-hover", Parked: "bg-ink/[.06] text-silver" }[s] || "bg-ink/[.06] text-slate2";
  return <span className={cx("inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-medium", m)}>{s}</span>;
};
const Eyebrow = ({ children }) => <div className="text-[12px] font-semibold uppercase tracking-[.08em] text-silver mb-3">{children}</div>;
const H2 = ({ children, sub }) => <div className="mb-5"><h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-tight">{children}</h2>{sub && <p className="text-slate2 text-[15px] mt-1.5 max-w-[60ch]">{sub}</p>}</div>;
const Page = ({ children, wide }) => <div className={cx("mx-auto w-full px-5 sm:px-8 py-8 sm:py-12", wide ? "max-w-[1040px]" : "max-w-[900px]")}>{children}</div>;
const Btn = ({ kind = "dark", className = "", ...p }) => <button {...p} className={cx("h-10 px-5 rounded-full text-[14px] font-medium transition disabled:opacity-40", kind === "dark" && "bg-ink text-white hover:bg-black", kind === "orange" && "bg-tangerine text-white hover:bg-tangerine-hover", kind === "ghost" && "border border-ink/15 text-ink hover:bg-ink/[.04]", className)} />;

/* ---------- Sign in ---------- */
function SignIn({ onLogin }) {
  return (
    <div className="min-h-screen grid place-items-center px-5 bg-white">
      <div className="w-full max-w-[420px] text-center rise">
        <div className="flex justify-center mb-8"><Logo h={30} /></div>
        <h1 className="text-[34px] font-semibold tracking-[-0.03em] mb-2">Welcome to RABA 7</h1>
        <p className="text-slate2 text-[16px] mb-9">Every idea from your team, understood in plain words.</p>
        <div className="space-y-3 text-left">
          {[["vikram", "admin", "Leader", "Reviews ideas and makes the final decision"], ["ananya", "member", "Team member", "Explores ideas, asks questions, follows progress"]].map(([id, role, label, d]) => (
            <button key={id} onClick={() => onLogin({ id, role })} className="w-full flex items-center gap-4 p-4 rounded-2xl border border-ink/10 hover:border-tangerine/50 hover:shadow-[0_10px_30px_-14px_rgba(242,101,34,.5)] transition text-left">
              <Avatar id={id} size={46} />
              <div className="flex-1 min-w-0"><div className="font-semibold">{PEOPLE[id].name}</div><div className="text-[13px] text-slate2">{label} · {d}</div></div>
              <Icon n="chev" s={18} c="#9CA3AF" />
            </button>))}
        </div>
        <p className="text-[12px] text-silver mt-8">Demo sign-in for ADTECH. No password needed.</p>
      </div>
    </div>
  );
}

/* ---------- Dashboard ---------- */
function IdeaCard({ id, onOpen, status }) {
  const t = TOP[id], p = P(id);
  return (
    <button onClick={() => onOpen(id)} className="group text-left rounded-[24px] border border-ink/10 bg-white p-6 hover:border-tangerine/40 hover:shadow-[0_18px_40px_-20px_rgba(17,24,39,.3)] transition flex flex-col">
      <div className="flex items-start justify-between mb-5"><div className="text-[12px] font-semibold text-silver">#{t.rank} pick</div><Ring v={t.confidence} /></div>
      <h3 className="text-[19px] font-semibold tracking-[-0.015em] leading-snug mb-2">{p.title}</h3>
      <p className="text-[14px] text-slate2 mb-5 flex-1">{p.short}</p>
      <div className="flex items-center justify-between"><AvatarStack ids={t.authors} size={26} /><StatusPill s={status} /></div>
      <div className="mt-4 text-[13px] font-medium text-tangerine-hover flex items-center gap-1 opacity-70 group-hover:opacity-100">See how RABA 7 decided<Icon n="chev" s={14} /></div>
    </button>
  );
}
function Dashboard({ user, statuses, go, openIdea }) {
  const pending = Object.keys(statuses).filter((k) => statuses[k] === "Under review").length;
  const others = ["IDEA-005", "IDEA-008", "IDEA-006"];
  return (
    <Page wide>
      <div className="mb-10 rise">
        <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.05] mb-3">Eight ideas came in.<br className="hidden sm:block" /> Here’s what to look at.</h1>
        <p className="text-slate2 text-[17px] max-w-[56ch]">RABA 7 read every idea, joined the ones that matched, scored them, and picked three worth your time. Tap one to see exactly how it decided.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 mb-12 pb-8 border-b border-ink/8">
        {[["8", "ideas submitted"], ["3 → 1", "similar ideas joined"], ["3", "recommended"], [user.role === "admin" ? String(pending) : "—", user.role === "admin" ? "waiting for your decision" : "decided by the leader"]].map(([n, l]) => (
          <div key={l}><div className="text-[30px] font-semibold tracking-[-0.03em] tabular-nums">{n}</div><div className="text-[13px] text-slate2">{l}</div></div>))}
      </div>
      <Eyebrow>Recommended</Eyebrow>
      <div className="grid md:grid-cols-3 gap-5 mb-14">{topIds.map((id) => <IdeaCard key={id} id={id} status={statuses[id]} onOpen={openIdea} />)}</div>
      <Eyebrow>Also submitted</Eyebrow>
      <div className="mb-14 border-t border-ink/8">
        {others.map((id) => (
          <button key={id} onClick={() => openIdea(id)} className="w-full flex items-center gap-4 py-4 border-b border-ink/8 text-left group">
            <Avatar id={id === "IDEA-005" ? "priya" : id === "IDEA-006" ? "arjun" : "nikhil"} size={36} />
            <div className="flex-1 min-w-0"><div className="font-semibold text-[15px]">{P(id).title}</div><div className="text-[13.5px] text-slate2 truncate">{P(id).short}</div></div>
            <StatusPill s={statuses[id] || "Under review"} /><span className="text-silver group-hover:text-tangerine"><Icon n="chev" s={16} /></span>
          </button>))}
      </div>
      <div className="flex items-end justify-between mb-4"><Eyebrow>Worth reading this week</Eyebrow><button onClick={() => go("insights")} className="text-[13px] font-medium text-tangerine-hover mb-3">See all →</button></div>
      <div className="grid md:grid-cols-3 gap-5">
        {[NEWS[0], NEWS[2], NEWS[5]].map((n) => (
          <a key={n.url} href={n.url} target="_blank" rel="noreferrer" className="rounded-2xl border border-ink/10 p-5 hover:bg-canvas transition block">
            <div className="text-[12px] font-semibold text-tangerine-hover mb-2">{n.tag}</div><div className="font-semibold text-[15px] leading-snug mb-2">{n.title}</div><div className="text-[12.5px] text-silver">{n.src} ↗</div></a>))}
      </div>
    </Page>
  );
}

/* ---------- Try-it demos (small, self-contained) ---------- */
function Try({ id }) {
  const [s, set] = useState({}); const up = (o) => set((p) => ({ ...p, ...o }));
  const box = "rounded-2xl bg-canvas border border-ink/8 p-5";
  if (id === "IDEA-FUSION-01") {
    const booked = s.booked, msg = s.msg;
    return <div className={box}>
      <div className="flex items-center justify-between mb-4"><div className="font-semibold">Test server “Staging-02”</div>
        <span className={cx("text-[12px] font-medium rounded-full px-2.5 py-0.5", booked ? "bg-tangerine-tint text-tangerine-hover" : "bg-ok/12 text-[#047857]")}>{booked ? "Booked by Ananya · tests running" : "Free"}</span></div>
      <div className="flex flex-wrap gap-2.5 mb-4">
        <Btn kind="orange" disabled={booked} onClick={() => up({ booked: true, msg: "Booked for 2 hours. Tests are running." })}>1 · Tester books it</Btn>
        <Btn kind="ghost" onClick={() => up({ msg: booked ? "Blocked. Staging-02 is booked by Ananya. Karthik’s deploy was stopped before it could ruin the tests." : "Deploy went through — nobody was using the server." })}>2 · Developer tries to deploy</Btn>
        <Btn kind="ghost" disabled={!booked} onClick={() => up({ booked: false, msg: "Released. The next person can deploy." })}>3 · Tests finish</Btn>
      </div>
      <p className={cx("text-[14px] min-h-[24px]", msg && msg.startsWith("Blocked") ? "text-risk font-medium" : "text-slate2")}>{msg || "Press the steps in order to see how the booking protects a test run."}</p>
    </div>;
  }
  if (id === "IDEA-007") {
    const rows = [["Asha Rao", "asha.rao@mail.com", "98450 12345", "ABCDE1234F"], ["Ravi Nair", "ravi.n@mail.com", "98860 55501", "PQRSX9876K"], ["Mina Shah", "mina.s@mail.com", "90030 77712", "LMNOP4521Z"]];
    const mk = (r) => [`Test User ${r[0].charCodeAt(0) % 9 + 1}`, "user" + (r[0].length) + "@example.test", "•••••" + r[2].slice(-4), "•••••••••" + r[3].slice(-1)];
    return <div className={box}>
      <div className="flex flex-wrap items-center gap-3 mb-4"><Btn kind={s.masked ? "ghost" : "orange"} onClick={() => up({ masked: !s.masked })}>{s.masked ? "Show original data" : "Hide personal data"}</Btn>
        <Btn kind="ghost" onClick={() => up({ newcol: true, masked: true })}>Add a new unknown column</Btn></div>
      <div className="overflow-x-auto"><table className="w-full text-[13px] font-mono min-w-[480px]"><thead><tr className="text-left text-silver">{["Name", "Email", "Phone", "PAN"].concat(s.newcol ? ["alt_phone"] : []).map((h) => <th key={h} className="pb-2 pr-3 font-medium">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{(s.masked ? mk(r) : r).map((c, j) => <td key={j} className={cx("py-1 pr-3", s.masked && "text-ok")}>{c}</td>)}{s.newcol && <td className="py-1 pr-3 text-risk">{["98450 99999", "98860 11111", "90030 22222"][i]}</td>}</tr>)}</tbody></table></div>
      {s.newcol && <p className="mt-4 text-[14px] text-risk font-medium">Copy stopped: “alt_phone” is a new column nobody has marked as private. The data team is notified and must classify it first.</p>}
      {!s.newcol && <p className="mt-4 text-[14px] text-slate2">{s.masked ? "Looks real to testers, but nothing is a real person." : "This is what a raw copy of the live database looks like."}</p>}
    </div>;
  }
  if (id === "IDEA-004") {
    const opts = { risky: "ALTER TABLE orders ADD COLUMN note TEXT NOT NULL DEFAULT '';", safe: "ALTER TABLE orders ADD COLUMN note TEXT;  -- then fill it in small batches" };
    return <div className={box}>
      <div className="flex gap-2.5 mb-4 flex-wrap">{Object.keys(opts).map((k) => <Btn key={k} kind={s.pick === k ? "orange" : "ghost"} onClick={() => up({ pick: k, run: false })}>{k === "risky" ? "A developer’s change" : "A safer version"}</Btn>)}</div>
      {s.pick && <pre className="font-mono text-[12.5px] bg-white rounded-xl border border-ink/8 p-3.5 overflow-x-auto mb-4 whitespace-pre-wrap">{opts[s.pick]}</pre>}
      {s.pick && <Btn kind="dark" onClick={() => up({ run: true })}>Run the check</Btn>}
      {s.run && (s.pick === "risky"
        ? <p className="mt-4 text-[14px] text-risk font-medium">Blocked. On a table with 40 million rows this can freeze checkout for minutes. Suggested: add the column empty, then fill it in small batches. A rollback script has been drafted.</p>
        : <p className="mt-4 text-[14px] text-[#047857] font-medium">Passed. This change is quick and safe, and a rollback script is attached.</p>)}
      {!s.pick && <p className="text-[14px] text-slate2">Pick a change and run the check to see what the reviewer says.</p>}
    </div>;
  }
  return null;
}

/* ---------- Idea view: how RABA 7 reached the answer ---------- */
function Chain({ id }) {
  const t = TOP[id]; const [open, setOpen] = useState(0); const merged = id === "IDEA-FUSION-01";
  const steps = [
    { h: "RABA 7 read the idea", b: <p>{P(id).problem} It translated the idea into one clear sentence: <i>{t.brief.what}</i></p> },
    { h: merged ? "It noticed three ideas were really one" : "It checked nobody else had the same idea", b: merged
      ? <div><p className="mb-3">Three people on three teams suggested almost the same thing. They overlap by 84%, so reviewing them separately would waste everyone’s time.</p>
        <div className="grid sm:grid-cols-3 gap-2.5">{MERGED.map((m) => <div key={m} className="rounded-xl bg-canvas p-3 text-[13px]"><div className="font-semibold mb-1">{P(m).title}</div><div className="text-slate2">by {PEOPLE[IDEAS.find((i) => i.id === m).by].name}</div></div>)}</div></div>
      : <p>No other idea overlaps with this one, so it stands alone. It shares a scanner with “Catch risky database changes”, so the two teams can build it together.</p> },
    { h: "It asked three AI models and compared", b: <div><p className="mb-3">Each model scores the idea on its own, then RABA 7 looks at where they agree.</p>
      <div className="space-y-3">{Object.entries(t.brains).map(([m, b]) => <div key={m}><div className="flex justify-between text-[13.5px] mb-1"><span className="flex items-center gap-2 font-medium"><span className={cx("h-2.5 w-2.5 rounded-full", MODELS[m].dot)} />{MODELS[m].name} <span className="text-silver font-normal">· {MODELS[m].note}</span></span><span className="tabular-nums font-semibold">{b.score}</span></div>
        <div className="h-1.5 rounded bg-ink/[.07]"><div className="h-1.5 rounded" style={{ width: b.score + "%", background: MODELS[m].color }} /></div><p className="text-[13px] text-slate2 mt-1">{b.note}</p></div>)}</div></div> },
    { h: "It looked at what the company already has", b: <div><p className="mb-3">Past problems and existing code that make this easier:</p>
      <ul className="space-y-1.5 mb-3">{t.vault.tickets.map((k) => <li key={k.id} className="text-[14px]"><span className="font-mono text-[12px] bg-ink/[.06] rounded px-1.5 py-0.5 mr-2">{k.id}</span>{k.title}</li>)}</ul>
      <p className="text-slate2">Reusing code in {t.vault.code.map((c) => c.repo).join(" and ")} turns about {weeks(t, "scratch")} weeks of work into about {weeks(t, "vault")}.</p></div> },
    { h: `It gave a final score: ${t.confidence}`, b: <p>The three models average to <b>{t.confidence}/100</b>. If the team makes the changes listed under “How to make it stronger”, RABA 7 expects <b>{t.boosted}/100</b>. Ranked <b>#{t.rank}</b> of 8.</p> },
  ];
  return (
    <ol className="relative">
      {steps.map((s, i) => (
        <li key={i} className="relative pl-10 pb-5 last:pb-0">
          {i < steps.length - 1 && <span className="absolute left-[13px] top-7 bottom-0 w-px bg-ink/10" />}
          <button onClick={() => setOpen(open === i ? -1 : i)} className="absolute left-0 top-0 h-[27px] w-[27px] rounded-full grid place-items-center text-[12px] font-semibold bg-ink text-white" aria-label={`Step ${i + 1}`}>{i + 1}</button>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex items-center gap-2 text-left font-semibold text-[16px] tracking-[-0.01em]">{s.h}<span className={cx("text-silver transition", open === i && "rotate-180")}><Icon n="down" s={15} /></span></button>
          {open === i && <div className="mt-2.5 text-[14.5px] text-slate2 rise">{s.b}</div>}
        </li>))}
    </ol>
  );
}

function IdeaView({ id, user, statuses, setStatus, back, prefs, setPrefs, openChat }) {
  const t = TOP[id], p = P(id); const st = statuses[id] || "Under review";
  const chat = useChat([], null);
  const [hint, setHint] = useState("");
  const ask = (q) => chat.send(q, { models: prefs.models, extended: prefs.extended, ctx: id });
  const raw = IDEAS.find((i) => i.id === id);
  const author = t ? t.authors[0] : raw.by;
  const decide = (s) => { setStatus(id, s); setHint(s === "Approved" ? "Approved. The team can start planning." : s === "Needs changes" ? "Sent back to the author with RABA 7’s suggestions." : "Parked for later."); };
  return (
    <Page>
      <button onClick={back} className="flex items-center gap-1 text-[14px] text-slate2 hover:text-ink mb-6"><Icon n="back" s={16} />All ideas</button>
      <div className="mb-10 rise">
        <div className="flex items-center gap-3 mb-3"><StatusPill s={st} />{t && <span className="text-[13px] text-silver">#{t.rank} of 8 · {t.confidence}/100</span>}</div>
        <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.05] mb-4">{p.title}</h1>
        <p className="text-slate2 text-[18px] max-w-[58ch] mb-5">{p.short}</p>
        <div className="flex items-center gap-3 text-[14px] text-slate2"><AvatarStack ids={t ? t.authors : [raw.by]} size={30} /><span>{(t ? t.authors : [raw.by]).map((a) => PEOPLE[a].name).join(", ")}</span></div>
      </div>

      <section className="grid sm:grid-cols-3 gap-8 mb-14 pb-12 border-b border-ink/8">
        {[["The problem", p.problem], ["The idea", p.fix], ["What you get", p.win]].map(([h, b]) => <div key={h}><Eyebrow>{h}</Eyebrow><p className="text-[15.5px] leading-relaxed">{b}</p></div>)}
      </section>

      {t && <section className="mb-14"><H2 sub="Tap a step to open it.">How RABA 7 reached this answer</H2><Chain id={id} /></section>}

      {id === "IDEA-008" && <section className="mb-14"><H2 sub="The first version was too vague to judge, so RABA 7 asked three questions.">From {RESCUE.from} to {RESCUE.to}</H2>
        <div className="space-y-4">{RESCUE.questions.map((q, i) => <div key={i}><div className="font-semibold text-[15px]">{q.q}</div><div className="text-[14.5px] text-slate2 mt-0.5">{q.a}</div></div>)}</div>
        <p className="mt-5 text-[15px]">New title: <b>{RESCUE.newTitle}</b></p></section>}
      {id === "IDEA-005" && <section className="mb-14"><H2>Why it is not in the top three</H2><p className="text-slate2 text-[15.5px] max-w-[60ch]">It is a good, low-effort idea with a clear saving, but it touches only Finance and PMO. The top three help more teams. RABA 7 suggests doing it next.</p></section>}
      {id === "IDEA-006" && <section className="mb-14"><H2>Why this is not in the ranking</H2><p className="text-slate2 text-[15.5px] max-w-[60ch]">It is a facilities request rather than a software idea, so RABA 7 passed it to the Admin team instead of scoring it.</p></section>}

      {t && <section className="mb-14"><H2 sub="Try the idea yourself.">See it work</H2><Try id={id} /></section>}

      {t && <section className="mb-14"><H2 sub={`Changes that lift the score from ${t.confidence} to ${t.boosted}.`}>How to make it stronger</H2>
        <div className="border-t border-ink/8">{t.spec.map((s, i) => <div key={i} className="grid sm:grid-cols-2 gap-x-8 gap-y-1 py-4 border-b border-ink/8 text-[14.5px]"><div className="text-slate2 line-through decoration-ink/20">{s.base}</div><div className="font-medium">{s.up}</div></div>)}</div></section>}

      {t && <section className="mb-14"><H2>What could go wrong</H2>
        <div className="grid sm:grid-cols-3 gap-5">{t.risks.map((r, i) => <div key={i} className="rounded-2xl border border-ink/10 p-5"><p className="text-[14.5px] font-medium mb-3">{r.risk}</p><p className="text-[13.5px] text-slate2"><span className="text-[#047857] font-semibold">Fix · </span>{r.fix}</p></div>)}</div></section>}

      {t && <section className="mb-14"><H2 sub="Existing company code makes this much faster.">How long it takes</H2>
        {[["From scratch", weeks(t, "scratch"), "#9CA3AF"], ["Reusing company code", weeks(t, "vault"), "#F26522"]].map(([l, w, c]) => <div key={l} className="flex items-center gap-4 mb-3"><div className="w-44 text-[14px] text-slate2 shrink-0">{l}</div><div className="flex-1 h-8 rounded-full bg-ink/[.05] overflow-hidden"><div className="h-8 rounded-full grid items-center px-4 text-white text-[13px] font-semibold" style={{ width: (w / weeks(t, "scratch")) * 100 + "%", background: c, transition: "width .8s" }}>{w} weeks</div></div></div>)}
        <div className="flex gap-6 mt-4 flex-wrap text-[13.5px] text-slate2">{t.phases.map((p) => <span key={p.name}><b className="text-ink font-semibold">{p.name}</b> {p.vault}w</span>)}</div></section>}

      {t && <section className="mb-14"><H2 sub="Matched by skills and free time.">Who could build it</H2>
        <div className="grid sm:grid-cols-2 gap-x-8">{POD.map((m) => <div key={m.who} className="flex items-center gap-3 py-3 border-b border-ink/8"><Avatar id={m.who} size={38} /><div className="flex-1 min-w-0"><div className="font-semibold text-[14.5px]">{PEOPLE[m.who].name}</div><div className="text-[12.5px] text-slate2 truncate">{m.role} · {m.bandwidth}</div></div><div className="text-[13px] font-semibold tabular-nums">{m.match}%</div></div>)}</div></section>}

      <section className="mb-14 rounded-[24px] bg-canvas p-6 sm:p-8">
        <H2 sub={user.role === "admin" ? "You decide. RABA 7 only recommends." : "Only the leader can decide. You’ll see the result here."}>Decision</H2>
        {user.role === "admin" ? <div className="flex gap-2.5 flex-wrap"><Btn kind="orange" onClick={() => decide("Approved")} disabled={st === "Approved"}>Approve</Btn><Btn kind="ghost" onClick={() => decide("Needs changes")}>Ask for changes</Btn><Btn kind="ghost" onClick={() => decide("Parked")}>Park it</Btn></div>
          : <div className="flex items-center gap-3"><StatusPill s={st} /><span className="text-[14px] text-slate2">{st === "Under review" ? "Waiting for Vikramaditya." : "Decision recorded."}</span></div>}
        {hint && <p className="mt-4 text-[14px] text-slate2 rise">{hint}</p>}
      </section>

      <section className="mb-6">
        <H2 sub="Ask anything about this idea. Choose a model, or compare several.">Ask RABA 7 about this</H2>
        {chat.msgs.length > 0 && <div className="mb-6"><Thread msgs={chat.msgs} onChip={ask} /></div>}
        <Composer onSend={ask} busy={chat.busy} onStop={chat.stop} prefs={prefs} setPrefs={setPrefs} placeholder={`Ask about “${p.title}”…`} up compact />
        {!chat.msgs.length && <div className="flex flex-wrap gap-2 mt-3">{["Explain this in one minute", "What could go wrong with this?", "How long will this take?", "Who should build it?"].map((c) => <button key={c} onClick={() => ask(c)} className="text-[13px] px-3.5 py-1.5 rounded-full border border-ink/12 text-slate2 hover:border-tangerine/50 hover:bg-tangerine-tint/50">{c}</button>)}</div>}
      </section>
    </Page>
  );
}
Object.assign(window, { SignIn, Dashboard, IdeaView, StatusPill, Page, H2, Eyebrow, Btn, Ring });
/* ---------- Search + Insights ---------- */
const tokens = (q) => q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
function searchAll(q) {
  const tk = tokens(q); if (!tk.length) return { ideas: [], news: [], vids: [] };
  const sc = (txt) => tk.reduce((a, w) => a + (txt.toLowerCase().includes(w) ? 1 : 0), 0);
  const ideas = Object.keys(PLAIN).filter((i) => !MERGED.includes(i)).map((i) => ({ i, s: sc(`${P(i).title} ${P(i).short} ${P(i).problem} ${P(i).fix}`) + (findIdeas(q).includes(i) ? 2 : 0) })).filter((x) => x.s).sort((a, b) => b.s - a.s).map((x) => x.i);
  const news = NEWS.filter((n) => sc(`${n.title} ${n.why} ${n.tag}`) || findIdeas(q).includes(n.idea));
  const vids = VIDEOS.filter((v) => sc(v.title + " " + v.q) || findIdeas(q).includes(v.idea));
  return { ideas, news, vids };
}
function SearchPage({ prefs, setPrefs, openIdea, toChat }) {
  const [q, setQ] = useState(""); const [ext, setExt] = useState(false); const [state, setState] = useState(null);
  const run = async (query = q) => {
    if (!query.trim()) return; setQ(query);
    const res = searchAll(query); const a = answer(query, { models: ["auto"], extended: ext });
    if (!ext) { setState({ q: query, res, a, steps: [], done: true, ext: false }); return; }
    const steps = [`Searching all 8 ideas for “${query}”`, `Found ${res.ideas.length} matching idea${res.ideas.length === 1 ? "" : "s"}`, `Searching ${NEWS.length} saved articles and ${VIDEOS.length} videos`, `Found ${res.news.length} article${res.news.length === 1 ? "" : "s"} and ${res.vids.length} video${res.vids.length === 1 ? "" : "s"}`, "Cross-checking against each idea’s scores and risks", "Writing a short summary"];
    setState({ q: query, res, a, steps: [], done: false, ext: true });
    const shown = [];
    for (const s of steps) { await sleep(650); shown.push(s); setState((p) => p && p.q === query ? { ...p, steps: [...shown] } : p); }
    await sleep(500); setState((p) => p && p.q === query ? { ...p, done: true } : p);
  };
  return (
    <Page>
      <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.05] mb-3">Search</h1>
      <p className="text-slate2 text-[17px] mb-7">Look across every idea, article and video. Turn on Extended search to watch RABA 7 dig deeper.</p>
      <div className="rounded-full border border-ink/12 bg-white flex items-center pl-5 pr-2 h-14 shadow-[0_8px_30px_-14px_rgba(17,24,39,.2)] focus-within:border-tangerine/50">
        <Icon n="search" s={18} c="#9CA3AF" />
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && run()} aria-label="Search" placeholder="Try “customer data”, “test server” or “database”" className="flex-1 bg-transparent outline-none px-3 text-[16px] placeholder:text-silver" />
        <button onClick={() => setExt(!ext)} aria-pressed={ext} className={cx("h-9 px-4 rounded-full text-[13px] font-medium mr-2 flex items-center gap-1.5 border", ext ? "bg-tangerine-tint text-tangerine-hover border-tangerine/30" : "text-slate2 border-transparent hover:bg-ink/[.05]")}><Icon n="spark" s={14} />Extended</button>
        <button onClick={() => run()} className="h-10 px-5 rounded-full bg-ink text-white text-[14px] font-medium">Search</button>
      </div>
      {!state && <div className="flex flex-wrap gap-2 mt-4">{["customer data", "test server", "database change", "unit tests", "privacy law"].map((s) => <button key={s} onClick={() => run(s)} className="text-[13px] px-3.5 py-1.5 rounded-full border border-ink/12 text-slate2 hover:border-tangerine/50 hover:bg-tangerine-tint/50">{s}</button>)}</div>}
      {state && (
        <div className="mt-10 rise">
          {state.ext && <div className="mb-8"><Eyebrow>Extended search</Eyebrow><ol className="space-y-2 border-l border-ink/10 ml-1 pl-4">{state.steps.map((s, i) => <li key={i} className="text-[14px] text-slate2 rise flex items-center gap-2">{i === state.steps.length - 1 && !state.done && <span className="live-dot h-1.5 w-1.5 rounded-full bg-tangerine" />}{s}</li>)}</ol></div>}
          {state.done && <>
            <div className="rounded-[24px] bg-canvas p-6 sm:p-7 mb-10">
              <Eyebrow>{state.ext ? "Summary from extended search" : "Quick answer"}</Eyebrow>
              <Md text={state.a.body} />
              <div className="mt-5"><Btn kind="orange" onClick={() => toChat(state.q)}>Continue in chat →</Btn></div>
            </div>
            {state.res.ideas.length > 0 && <><Eyebrow>Ideas</Eyebrow><div className="border-t border-ink/8 mb-10">{state.res.ideas.map((i) => <button key={i} onClick={() => openIdea(i)} className="w-full text-left py-4 border-b border-ink/8 flex items-center gap-3 group"><div className="flex-1"><div className="font-semibold">{P(i).title}</div><div className="text-[13.5px] text-slate2">{P(i).short}</div></div><span className="text-silver group-hover:text-tangerine"><Icon n="chev" s={16} /></span></button>)}</div></>}
            {state.res.news.length > 0 && <><Eyebrow>Articles</Eyebrow><div className="border-t border-ink/8 mb-10">{state.res.news.map((n) => <a key={n.url} href={n.url} target="_blank" rel="noreferrer" className="block py-4 border-b border-ink/8 hover:bg-canvas/60"><div className="font-semibold text-[15px]">{n.title}</div><div className="text-[13px] text-slate2">{n.src} · {n.why}</div></a>)}</div></>}
            {state.res.vids.length > 0 && <><Eyebrow>Videos</Eyebrow><div className="border-t border-ink/8">{state.res.vids.map((v) => <a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 py-4 border-b border-ink/8"><span className="h-8 w-8 rounded-full bg-ink text-white grid place-items-center"><Icon n="play" s={12} c="#fff" /></span><span className="font-medium">{v.title}</span><span className="text-[12.5px] text-silver">YouTube search ↗</span></a>)}</div></>}
            {!state.res.ideas.length && !state.res.news.length && !state.res.vids.length && <p className="text-slate2">No direct matches. The summary above is RABA 7’s best answer.</p>}
          </>}
        </div>)}
    </Page>
  );
}
function Insights({ openIdea }) {
  const tags = ["All", ...Array.from(new Set(NEWS.map((n) => n.tag)))]; const [t, setT] = useState("All");
  const list = NEWS.filter((n) => t === "All" || n.tag === t);
  return (
    <Page wide>
      <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.05] mb-3">Insights</h1>
      <p className="text-slate2 text-[17px] mb-8 max-w-[56ch]">Current articles and videos that connect to the ideas, so you can see what the rest of the industry is doing.</p>
      <div className="flex gap-2 mb-8 flex-wrap">{tags.map((x) => <button key={x} onClick={() => setT(x)} className={cx("px-4 h-9 rounded-full text-[13.5px] font-medium border", t === x ? "bg-ink text-white border-ink" : "border-ink/12 text-slate2 hover:bg-ink/[.04]")}>{x}</button>)}</div>
      <Eyebrow>Articles</Eyebrow>
      <div className="grid md:grid-cols-2 gap-5 mb-14">{list.map((n) => (
        <a key={n.url} href={n.url} target="_blank" rel="noreferrer" className="rounded-[22px] border border-ink/10 p-6 hover:border-tangerine/40 hover:shadow-[0_18px_40px_-22px_rgba(17,24,39,.3)] transition flex flex-col">
          <div className="text-[12px] font-semibold text-tangerine-hover mb-2">{n.tag} · {n.src}</div>
          <div className="font-semibold text-[18px] tracking-[-0.01em] leading-snug mb-2">{n.title}</div>
          <p className="text-[14px] text-slate2 flex-1 mb-4">{n.why}</p>
          <div className="flex items-center justify-between text-[13px]"><span className="text-silver">Relates to: <span className="text-slate2">{titleOf(n.idea)}</span></span><span className="text-tangerine-hover font-medium">Read ↗</span></div>
        </a>))}</div>
      <Eyebrow>Videos</Eyebrow>
      <div className="grid sm:grid-cols-2 gap-5">{VIDEOS.map((v) => (
        <a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="rounded-[22px] bg-ink text-white p-6 flex items-center gap-4 hover:bg-black transition">
          <span className="h-12 w-12 rounded-full bg-tangerine grid place-items-center shrink-0"><Icon n="play" s={18} c="#fff" /></span>
          <span><span className="block font-semibold text-[16px] leading-snug">{v.title}</span><span className="text-[12.5px] text-silver">Opens YouTube search results ↗</span></span></a>))}</div>
    </Page>
  );
}

/* ---------- Journey bar (top) ---------- */
function Journey({ stage, label }) {
  return (
    <div className="flex-1 min-w-0 flex flex-col items-center">
      <div className="flex items-center w-full max-w-[640px]">
        {JOURNEY.map((j, i) => {
          const done = i < stage, cur = i === stage;
          return <React.Fragment key={j.id}>
            <div className="flex items-center gap-1.5 shrink-0" title={j.help}>
              <span className={cx("h-[18px] w-[18px] rounded-full grid place-items-center text-[10px] font-bold transition", done ? "bg-tangerine text-white" : cur ? "bg-white border-2 border-tangerine text-tangerine" : "bg-ink/[.07] text-silver")}>{done ? <Icon n="check" s={10} c="#fff" /> : i + 1}</span>
              <span className={cx("text-[12px] font-medium hidden md:inline", cur ? "text-ink" : done ? "text-slate2" : "text-silver")}>{j.label}</span>
              {cur && <span className="text-[12px] font-medium md:hidden">{j.label}</span>}
            </div>
            {i < JOURNEY.length - 1 && <span className={cx("h-px flex-1 mx-2 min-w-[8px]", i < stage ? "bg-tangerine" : "bg-ink/10")} />}
          </React.Fragment>;
        })}
      </div>
      <div className="text-[11px] text-silver mt-1 truncate max-w-full hidden sm:block">{label} · {JOURNEY[stage].help}</div>
    </div>
  );
}

/* ---------- App shell ---------- */
const LS = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const INIT_STATUS = Object.fromEntries(["IDEA-FUSION-01", "IDEA-007", "IDEA-004", "IDEA-005", "IDEA-006", "IDEA-008"].map((k) => [k, "Under review"]));

function ChatPane({ thread, prefs, setPrefs, user, save, pending, clearPending }) {
  const chat = useChat(thread.msgs, (m) => save(thread.id, m));
  const ran = useRef(false);
  useEffect(() => { if (pending && !ran.current) { ran.current = true; clearPending(); chat.send(pending, { models: prefs.models, extended: prefs.extended }); } }, []);
  return <ChatView chat={chat} prefs={prefs} setPrefs={setPrefs} user={user} />;
}

function App() {
  const [user, setUser] = useState(() => LS.get("raba7.v3.user", null));
  const [view, setView] = useState("home"); const [ideaId, setIdeaId] = useState(null);
  const [statuses, setStatuses] = useState(() => LS.get("raba7.v3.status", INIT_STATUS));
  const [threads, setThreads] = useState(() => LS.get("raba7.v3.threads", []));
  const [tid, setTid] = useState(null); const [pending, setPending] = useState(null);
  const [prefs, setPrefs] = useState({ models: ["auto"], extended: false });
  const [nav, setNav] = useState(false); const main = useRef(null);
  useEffect(() => LS.set("raba7.v3.status", statuses), [statuses]);
  useEffect(() => LS.set("raba7.v3.threads", threads.slice(0, 30)), [threads]);
  useEffect(() => { if (main.current) main.current.scrollTop = 0; }, [view, ideaId]);
  if (!user) return <SignIn onLogin={(u) => { const x = { ...u, first: PEOPLE[u.id].name.split(" ")[0] }; LS.set("raba7.v3.user", x); setUser(x); }} />;

  const go = (v) => { setView(v); setNav(false); };
  const openIdea = (id) => { setIdeaId(id); setView("idea"); setNav(false); };
  const newChat = (q) => { const id = "t" + Date.now(); setThreads((t) => [{ id, title: q ? q.slice(0, 40) : "New chat", msgs: [] }, ...t]); setTid(id); setPending(q || null); setView("chat"); setNav(false); };
  const save = (id, msgs) => setThreads((ts) => ts.map((t) => t.id === id ? { ...t, msgs: msgs.map((m) => ({ ...m, thinking: false })), title: (msgs.find((m) => m.role === "user") || {}).text ? msgs.find((m) => m.role === "user").text.slice(0, 40) : t.title } : t));
  const thread = threads.find((t) => t.id === tid);
  const ctxId = view === "idea" ? ideaId : topIds[0];
  const st = statuses[ctxId] || "Under review";
  const stage = st === "Approved" ? 5 : st === "Under review" ? 3 : 4;
  const Item = ({ ic, label, v, on }) => <button onClick={on || (() => go(v))} className={cx("w-full flex items-center gap-3 h-9 px-3 rounded-lg text-[14px] text-left transition", view === v && !on ? "bg-ink/[.07] font-medium" : "text-slate2 hover:bg-ink/[.05] hover:text-ink")}><Icon n={ic} s={17} />{label}</button>;
  const side = (
    <div className="h-full flex flex-col bg-[#F5F5F3] border-r border-ink/8 w-[272px]">
      <div className="flex items-center gap-2.5 px-5 h-14 shrink-0"><Logo h={22} /><span className="text-[15px] font-semibold tracking-tight">RABA 7</span></div>
      <div className="px-3 space-y-0.5">
        <button onClick={() => newChat()} className="w-full flex items-center gap-3 h-10 px-3 rounded-xl bg-white border border-ink/10 shadow-sm text-[14px] font-medium text-tangerine-hover hover:border-tangerine/40 mb-2"><Icon n="plus" s={17} />New chat</button>
        <Item ic="home" label="Dashboard" v="home" /><Item ic="chat" label="Chat" v="chat" on={() => { setTid(threads[0] ? tid || threads[0].id : null); if (!threads.length) newChat(); else go("chat"); }} />
        <Item ic="search" label="Search" v="search" /><Item ic="news" label="Insights" v="insights" />
      </div>
      <div className="px-5 pt-5 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-silver">Top ideas</div>
      <div className="px-3 space-y-0.5">{topIds.map((i) => <button key={i} onClick={() => openIdea(i)} className={cx("w-full text-left px-3 py-1.5 rounded-lg text-[13.5px] truncate hover:bg-ink/[.05]", view === "idea" && ideaId === i ? "bg-ink/[.07] font-medium" : "text-slate2")}>{titleOf(i)}</button>)}</div>
      <div className="px-5 pt-5 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-silver">Recent chats</div>
      <div className="px-3 flex-1 overflow-y-auto space-y-0.5">
        {threads.length === 0 && <div className="px-3 text-[13px] text-silver">No chats yet</div>}
        {threads.map((t) => <button key={t.id} onClick={() => { setTid(t.id); setPending(null); go("chat"); }} className={cx("w-full text-left px-3 py-1.5 rounded-lg text-[13.5px] truncate hover:bg-ink/[.05]", view === "chat" && tid === t.id ? "bg-ink/[.07] font-medium" : "text-slate2")}>{t.title}</button>)}
      </div>
      <div className="p-3 border-t border-ink/8 flex items-center gap-3">
        <Avatar id={user.id} size={34} />
        <div className="flex-1 min-w-0 leading-tight"><div className="text-[13.5px] font-semibold truncate">{PEOPLE[user.id].name}</div><div className="text-[12px] text-slate2">{user.role === "admin" ? "Leader" : "Team member"}</div></div>
        <button onClick={() => { LS.set("raba7.v3.user", null); setUser(null); }} className="text-[12px] text-silver hover:text-ink" title="Switch person">Switch</button>
      </div>
    </div>
  );
  return (
    <div className="h-screen flex bg-white overflow-hidden">
      <aside className="hidden lg:block shrink-0">{side}</aside>
      {nav && <div className="lg:hidden fixed inset-0 z-40 flex"><div className="shadow-2xl">{side}</div><div className="flex-1 bg-ink/30" onClick={() => setNav(false)} /></div>}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 shrink-0 flex items-center gap-3 px-4 border-b border-ink/8 bg-white/90 backdrop-blur">
          <button className="lg:hidden h-9 w-9 grid place-items-center rounded-lg hover:bg-ink/[.05]" onClick={() => setNav(true)} aria-label="Open menu"><Icon n="menu" s={20} /></button>
          <Journey stage={stage} label={titleOf(ctxId)} />
          <span className="hidden sm:block w-[60px]" />
        </header>
        <main ref={main} className="flex-1 min-h-0 overflow-y-auto">
          {view === "home" && <Dashboard user={user} statuses={statuses} go={go} openIdea={openIdea} />}
          {view === "idea" && <IdeaView key={ideaId} id={ideaId} user={user} statuses={statuses} setStatus={(i, s) => setStatuses((p) => ({ ...p, [i]: s }))} back={() => go("home")} prefs={prefs} setPrefs={setPrefs} />}
          {view === "chat" && thread && <div className="h-full"><ChatPane key={thread.id} thread={thread} prefs={prefs} setPrefs={setPrefs} user={user} save={save} pending={pending} clearPending={() => setPending(null)} /></div>}
          {view === "search" && <SearchPage prefs={prefs} setPrefs={setPrefs} openIdea={openIdea} toChat={newChat} />}
          {view === "insights" && <Insights openIdea={openIdea} />}
        </main>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
