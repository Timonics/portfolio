export type DiagramId =
  | "cerberus"
  | "charon"
  | "calliope"
  | "editorial-quality"
  | "lifedata"
  | "verifyhub"
  | "velto";

export interface Project {
  slug: DiagramId;
  name: string;
  /** What it is, in a few words. */
  kind: string;
  /** One sentence for listings. */
  summary: string;
  role: string;
  status: string;
  stack: string[];
  repo: string;
  live?: string;
  /** What the diagram shows, for readers who can’t see it. */
  diagramAlt: string;
  problem: string[];
  decisions: { title: string; body: string }[];
  evidence: { figure: string; label: string }[];
  open: string[];
}

// Every claim here should be checkable in the linked repository.
export const PROJECTS: Project[] = [
  {
    slug: "cerberus",
    name: "Cerberus",
    kind: "Identity provider",
    summary:
      "A self-hosted login service other products plug into, with separate doors for the public and for operators.",
    role: "Sole developer",
    status: "Deployed on Railway",
    stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Redis", "GraphQL"],
    repo: "https://github.com/Timonics/cerberus",
    diagramAlt:
      "Client apps reach a public listener on port 3000 with a JWT. Operators reach an admin listener on port 3001 with an API key. Both run in one process and share Postgres and Redis.",
    problem: [
      "Every product I started needed the same things before it could do anything useful: registration, login, sessions, password resets, a second factor, an audit trail. Writing that again each time meant every app had slightly different security.",
      "Cerberus does it once. Apps register with it, users sign in through it, and other services verify its tokens against a public key without calling back.",
    ],
    decisions: [
      {
        title: "Two listeners in one process",
        body: "The public API and the admin API run on separate ports, with separate dependency containers and separate authentication: JWTs on one, API keys plus an IP allowlist on the other. An admin route can’t be exposed by forgetting a guard on the public side, and there is still only one thing to deploy.",
      },
      {
        title: "A stolen refresh token shuts down the whole session family",
        body: "Refresh tokens rotate on every use. If an old one turns up again outside a short grace window, Cerberus assumes theft, revokes every session descended from that login, and records it in the audit log.",
      },
      {
        title: "No token without the second factor",
        body: "With MFA on, a correct password returns only a short-lived token that can do one thing: verify the code. Every path that issues tokens checks the same flag, so there is no side route around it.",
      },
      {
        title: "Events are saved with the change that caused them",
        body: "Emails and audit entries go through a transactional outbox. The event is written in the same database transaction as the change, so a crash between the two can’t lose it.",
      },
    ],
    evidence: [
      { figure: "26", label: "end-to-end test suites, including MFA bypass, token reuse and cross-tenant access" },
      { figure: "7", label: "bounded contexts, with no framework imports in the domain layer" },
      { figure: "15 min", label: "access token lifetime, with 30-day rotating refresh tokens" },
    ],
    open: [
      "Finish first-run setup in production: signing key, organization and admin key.",
      "Point Calliope and Editorial Quality at the deployed service.",
    ],
  },
  {
    slug: "charon",
    name: "Charon",
    kind: "Payments ledger",
    summary:
      "Records every charge, refund and escrow release across Stripe, Paystack and Flutterwave in one ledger that is never edited.",
    role: "Sole developer",
    status: "Pre-production",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "dinero.js", "Docker", "GitHub Actions"],
    repo: "https://github.com/Timonics/charon",
    diagramAlt:
      "Webhooks from Stripe, Paystack and Flutterwave pass through signature verification, then append numbered entries to a ledger. Entries are added, never changed.",
    problem: [
      "When a payment provider says a charge succeeded, that first response isn’t proof. Providers time out, send the same webhook twice, and deliver events out of order. If your database trusts the first answer, the books drift and nobody can say when.",
      "Charon keeps its own record. Money moves at the provider, and Charon writes down what happened, when and why, in a form that can be replayed.",
    ],
    decisions: [
      {
        title: "Only a verified webhook settles a payment",
        body: "The provider’s immediate response is treated as provisional. A payment becomes successful when a signed webhook arrives and its signature checks out. That makes settlement slightly slower and much harder to get wrong.",
      },
      {
        title: "The ledger is the truth, tables are a cache",
        body: "Each state change appends an immutable entry. The payment and escrow tables exist for fast reads and can be rebuilt from the ledger. A unique constraint on each record’s sequence number stops two writers from claiming the same step.",
      },
      {
        title: "Duplicates are settled by the database",
        body: "Idempotency keys are claimed with INSERT … ON CONFLICT DO NOTHING. Two identical requests can arrive at the same instant and exactly one wins. The other gets a typed error instead of a second charge.",
      },
      {
        title: "Partial escrow releases from the start",
        body: "Each release is its own line, and released plus refunded can never exceed what was held. Adding that later would have meant redesigning the schema with money already in it.",
      },
    ],
    evidence: [
      { figure: "236", label: "unit tests on the money rules and state transitions" },
      { figure: "15", label: "integration tests against a real Postgres 16" },
      { figure: "8", label: "money-handling guarantees written down and tested" },
    ],
    open: [
      "Add the outbound gateways for Stripe and Flutterwave; Paystack came first.",
      "Run end to end against each provider’s sandbox.",
      "Enforce tenant scoping before more than one app uses it.",
    ],
  },
  {
    slug: "calliope",
    name: "Calliope",
    kind: "Headless content API",
    summary:
      "A multi-tenant publishing backend: register a blog, connect any frontend, and no organization can touch another’s articles.",
    role: "Sole developer",
    status: "API deployed",
    stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Zod", "Docker"],
    repo: "https://github.com/Timonics/calliope",
    diagramAlt:
      "A request carrying an organization’s token passes one access check. Its own blog opens; another organization’s blog answers 403.",
    problem: [
      "A blog backend is easy for one blog. With many organizations in one database, every query is a chance to show someone the wrong draft.",
      "Calliope holds articles, authors, categories and series for any number of blogs. Visitors read published work without signing in. Managing it takes a Cerberus token.",
    ],
    decisions: [
      {
        title: "One place decides who gets in",
        body: "Every management query goes through a single access check. An unknown blog answers 404 and someone else’s answers 403. One function to review beats a condition repeated across dozens of queries.",
      },
      {
        title: "It has no users table",
        body: "Identity belongs to Cerberus. Calliope checks tokens locally against a public key, using an npm package I published for the purpose, so it stores no passwords and makes no call per request.",
      },
      {
        title: "Two editors can’t silently overwrite each other",
        body: "Articles carry a version number. Saving over a version you haven’t seen returns a conflict instead of erasing someone’s work.",
      },
      {
        title: "The pipeline can say no",
        body: "CI audits dependencies, scans the Docker image, produces a bill of materials and rejects licenses outside an approved list. The image is published only when all of it passes.",
      },
    ],
    evidence: [
      { figure: "170+", label: "tests, with a full integration run against real Postgres" },
      { figure: "6", label: "CI jobs between a commit and a published image" },
      { figure: "0", label: "passwords or signing keys stored" },
    ],
    open: [
      "Launch WideAngle, the Next.js publication that reads from it.",
      "Extend the AI-assisted drafting pipeline, which only ever saves drafts for a person to review.",
    ],
  },
  {
    slug: "editorial-quality",
    name: "Editorial Quality",
    kind: "AI drafting and scoring",
    summary:
      "Drafts articles in a real writer’s voice, scores them against the site’s own published work, and leaves the final call to an editor.",
    role: "Developer",
    status: "In development",
    stack: ["NestJS", "TypeScript", "GraphQL", "Prisma", "PostgreSQL", "React"],
    repo: "https://github.com/Timonics/editorial-quality",
    diagramAlt:
      "Web research feeds a draft, which is scored. Below the bar it goes back for a rewrite, up to three times. Once it passes, it goes to an editor as a draft.",
    problem: [
      "Asking a language model for an article is easy. Getting one that sounds like a particular writer, cites real sources and meets a publication’s standard is not, and reading every attempt by hand defeats the purpose.",
      "Editorial Quality treats a draft like code: it has to pass checks before a person spends time on it.",
    ],
    decisions: [
      {
        title: "The bar comes from the site itself",
        body: "Before it will draft anything, the system scores the site’s published articles and sets a threshold from them. A draft is compared with what that publication already considers good, not with a number I picked.",
      },
      {
        title: "Most of the score isn’t AI",
        body: "Twelve of the eighteen quality metrics are computed directly from the text. Only six ask a language model to judge, and they share one call. That keeps scores repeatable and cheap.",
      },
      {
        title: "It never learns from its own writing",
        body: "A writer’s voice is measured from their own published articles. Anything the system wrote is excluded, so the voice can’t slowly drift toward the machine’s.",
      },
      {
        title: "Quality rewrites are capped at three",
        body: 'A draft that misses the bar goes back with specific feedback, not just "try again", and the loop has a hard limit. Separate checks for plagiarism and unsupported claims can put it on hold. What passes is saved as a draft unless someone chooses to publish.',
      },
    ],
    evidence: [
      { figure: "18", label: "quality metrics, 12 of them computed without a model" },
      { figure: "1,200+", label: "tests across the pipeline, API and dashboard" },
      { figure: "3", label: "ways in: GraphQL API, React dashboard and command line" },
    ],
    open: [
      "Use it to fill WideAngle, its first publication.",
      "Turn editor feedback into better per-writer scoring.",
    ],
  },
  {
    slug: "lifedata",
    name: "LifeData",
    kind: "Insurance onboarding",
    summary:
      "Onboarding and identity checks for group-life insurance, covering individuals, companies and their employees.",
    role: "Freelance frontend developer, team project",
    status: "Live",
    stack: ["Next.js", "TypeScript", "TanStack Query", "React Hook Form", "Zod", "Web Crypto"],
    repo: "https://github.com/Timonics/empdata-new",
    live: "https://empdata-new.vercel.app",
    diagramAlt:
      "An identity number typed into the onboarding form is encrypted in the browser, sent to the server as ciphertext, and reviewed in the admin dashboard.",
    problem: [
      "Group-life insurance has three kinds of applicant: a person, a company, and a company’s employees. Each needs different documents, and all of them have to hand over a national identity number.",
      "I built the frontend: the registration wizard, the company portal, and the dashboard where the insurer’s team checks each application.",
    ],
    decisions: [
      {
        title: "One wizard, three applicants",
        body: "Individual, corporate and employee registration share one multi-step wizard. Only the steps and their validation change, so a fix to navigation or error handling reaches everyone.",
      },
      {
        title: "Identity numbers are encrypted before they leave the browser",
        body: "During registration, identity numbers are encrypted with RSA-OAEP using the browser’s built-in Web Crypto API, and the plain number is removed from the form data before it’s submitted. It never reaches a request log.",
      },
      {
        title: "Reviewers decide on one screen",
        body: "Identity numbers, documents and company records open in the same verification window, so a reviewer compares what was submitted with the official record without switching pages.",
      },
    ],
    evidence: [
      { figure: "3", label: "registration types on one shared wizard" },
      { figure: "2", label: "workspaces: insurer dashboard and company portal" },
    ],
    open: ["Add automated tests around the wizard’s validation rules."],
  },
  {
    slug: "verifyhub",
    name: "VerifyHub",
    kind: "Identity and compliance dashboard",
    summary:
      "Checks Nigerian identity and business records one at a time, or a whole spreadsheet at once.",
    role: "Freelance frontend lead, team of two",
    status: "Delivered to client",
    stack: ["Next.js", "TypeScript", "TanStack Query", "Tailwind CSS", "SheetJS", "Recharts"],
    repo: "https://github.com/Timonics/verification-portal",
    diagramAlt:
      "Rows from an uploaded spreadsheet are checked one by one. Each is marked as a match or flagged for review.",
    problem: [
      "Compliance teams check people against several official sources: national identity numbers, bank verification numbers, the company registry, and sanctions lists. Each is a separate lookup, and the work often arrives as a spreadsheet of names.",
      "VerifyHub puts those lookups behind one sign-in and works through the spreadsheet for them.",
    ],
    decisions: [
      {
        title: "Bulk checks show their progress",
        body: "Uploaded rows are processed one at a time with a running count. If row 140 fails, the first 139 results are still there.",
      },
      {
        title: "A match needs more than a name",
        body: "Names repeat and middle names go missing. A row counts as a match only when first and last name, date of birth, gender and phone agree. Anything less goes to a side-by-side comparison for a person to judge.",
      },
      {
        title: "Tokens stay out of reach of scripts",
        body: "Sign-in needs an emailed one-time code, and session tokens live in HTTP-only cookies that page JavaScript can’t read.",
      },
    ],
    evidence: [
      { figure: "5", label: "identity and business lookups in one dashboard" },
      { figure: "3", label: "screening lists: PEP, sanctions and adverse media" },
    ],
    open: ["Connect the activity log to the backend; it currently falls back to the browser’s storage."],
  },
  {
    slug: "velto",
    name: "Velto",
    kind: "Storefront platform",
    summary:
      "Gives small Nigerian businesses a shop on their own subdomain, plus a feed where customers can find them.",
    role: "Backend developer",
    status: "In development",
    stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Redis", "Bull"],
    repo: "https://github.com/Timonics/velto",
    diagramAlt:
      "Several shop subdomains all resolve to one application, which hands email, WhatsApp and analytics work to separate queues.",
    problem: [
      "Many small businesses in Nigeria sell through WhatsApp and Instagram. Orders live in chat threads, and new customers arrive only when someone shares a link.",
      "Velto gives each business its own storefront for products or bookings, and one marketplace that sends customers to them.",
    ],
    decisions: [
      {
        title: "One application behind every shop",
        body: "All subdomains resolve to the same app, which reads the shop’s name from the address and limits the request to that business. Opening a new shop is a database row, not a deployment.",
      },
      {
        title: "Each side effect has its own queue",
        body: "Email, WhatsApp and analytics jobs are queued separately. If WhatsApp is slow, orders and emails carry on.",
      },
      {
        title: "Responses are built by hand",
        body: "Explicit serializers choose every field that leaves the API, so adding a column to the user table can’t accidentally publish it.",
      },
    ],
    evidence: [
      { figure: "8", label: "business domains in one modular codebase" },
      { figure: "3", label: "independent queues for side effects" },
    ],
    open: [
      "Finish hardening payouts before real money moves through it.",
      "Widen test coverage beyond the current handful of suites.",
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export interface Link {
  name: string;
  note: string;
  href: string;
}

export interface Group {
  id: "timonics" | "client" | "earlier";
  title: string;
  intro: string;
  slugs: DiagramId[];
  links: Link[];
}

export const GROUPS: Group[] = [
  {
    id: "timonics",
    title: "Timonics",
    intro:
      "My own platform: services that share one identity system and two packages I publish on npm. Each one stays small and does one job.",
    slugs: ["cerberus", "charon", "calliope", "editorial-quality"],
    links: [
      { name: "WideAngle", note: "Server-rendered publication on Next.js that reads from Calliope", href: "https://github.com/Timonics/wideangle" },
      { name: "@timonics/auth-guard", note: "Token and scope checks for NestJS, used by Calliope and Editorial Quality", href: "https://www.npmjs.com/package/@timonics/auth-guard" },
      { name: "@timonics/rate-limit", note: "Five rate-limiting algorithms over Redis or memory, used by Cerberus", href: "https://www.npmjs.com/package/@timonics/rate-limit" },
    ],
  },
  {
    id: "client",
    title: "Client work",
    intro: "Built for clients, mostly as a freelance frontend developer.",
    slugs: ["lifedata", "verifyhub"],
    links: [
      { name: "Dolfs Shipping", note: "Website redesign for a marine services company", href: "https://dolfsshipping.com" },
    ],
  },
  {
    id: "earlier",
    title: "Earlier projects",
    intro: "Where I learned most of what Timonics is built on.",
    slugs: ["velto"],
    links: [
      { name: "TAJ Kulture", note: "E-commerce backend for a streetwear brand", href: "https://github.com/Timonics/taj-kulture" },
      { name: "ChatBin", note: "Encrypted secrets that delete themselves", href: "https://github.com/Timonics/chat-bin" },
      { name: "Whispr", note: "Real-time messaging app", href: "https://github.com/Timonics/Whispr" },
      { name: "ThriftEase", note: "Marketplace for second-hand fashion", href: "https://github.com/Timonics/Thrift-Ease" },
    ],
  },
];
