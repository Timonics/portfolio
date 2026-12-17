// Mirrors public/resume.pdf. Update both together.
export const SUMMARY =
  "Backend engineer building Node.js and TypeScript APIs since late 2024, and NestJS services since mid-2025: in a production role, for freelance clients and in my own deployed projects. Strongest at secure API design, payments with verified webhooks, event-driven backends on PostgreSQL and Redis, and pipelines that block a release until tests and security scans pass.";

export interface Job {
  title: string;
  company: string;
  dates: string;
  points: string[];
}

export const JOBS: Job[] = [
  {
    title: "Software Engineer",
    company: "Wazobia Technologies, Lagos",
    dates: "Jun 2025 – Nov 2026",
    points: [
      "Built an editorial scoring service in NestJS that shows article-quality signals from Google Analytics data on the editorial dashboard.",
      "Closed a security audit finding on the GraphQL form service by enforcing token scopes, with regression tests in the same pull request.",
      "Added integration tests against a live PostgreSQL database to CI, so regressions are caught on every pull request instead of by hand.",
      "Extended the Next.js user portal with dashboard views on the GraphQL service and in-house OAuth flow.",
    ],
  },
  {
    title: "Frontend Developer, freelance",
    company: "Josbiz Technologies Limited",
    dates: "Aug 2025 – Present",
    points: [
      "Led the frontend of VerifyHub: identity and company lookups, AML and PEP screening, and bulk spreadsheet checks with live progress.",
      "Built LifeData’s registration wizard, admin KYC dashboard and role management, encrypting identity numbers in the browser.",
    ],
  },
  {
    title: "Quality Assurance Tester",
    company: "WitCorner",
    dates: "Jun 2023 – Dec 2023",
    points: [
      "Ran functional, usability and cross-browser testing on a B2B web platform and tracked defects through to release with the developers.",
    ],
  },
];

export const SKILLS = [
  ["Backend", "TypeScript, Node.js, NestJS, Express, REST, GraphQL, OpenAPI"],
  ["Data", "PostgreSQL, Redis, MongoDB, Prisma, SQL"],
  ["Security", "OAuth 2.0, JWT and JWKS, TOTP MFA, role-based access, argon2, rate limiting"],
  ["Payments", "Paystack, Stripe, Flutterwave"],
  ["Events", "BullMQ, transactional outbox, idempotent endpoints, optimistic locking"],
  ["Testing", "Jest, Vitest, Supertest, integration tests on live PostgreSQL"],
  ["Delivery", "Docker, GitHub Actions, Railway, Vercel, Trivy, CycloneDX"],
  ["Frontend", "React, Next.js, Tailwind CSS, TanStack Query"],
  ["Learning", "AWS: EC2, S3, RDS, IAM, VPC, Lambda, SQS, CloudFront"],
] as const;

export const CREDENTIALS = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    detail: "In progress. Exam planned for January or February 2027.",
  },
  {
    name: "B.Eng., Materials Science and Engineering",
    detail: "Kwara State University",
  },
];
