# NuraPrep

> Independent, open-source TEAS 7 preparation with adaptive study plans, worked explanations, and a growing corpus of 1,200+ original questions.

[![CI](https://github.com/Ishan-Wakade/nuraprep/actions/workflows/ci.yml/badge.svg)](https://github.com/Ishan-Wakade/nuraprep/actions/workflows/ci.yml)
[![CodeQL](https://github.com/Ishan-Wakade/nuraprep/actions/workflows/codeql.yml/badge.svg)](https://github.com/Ishan-Wakade/nuraprep/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-0f766e.svg)](LICENSE)
[![Live MVP](https://img.shields.io/badge/Live_MVP-nuraprep.vercel.app-116b65.svg)](https://nuraprep.vercel.app)
[![AWS mirror](https://img.shields.io/badge/AWS_Mirror-Lambda-ff9900.svg)](https://mq6xnisbdyio5lcyhi6afmv7ti0lfomm.lambda-url.us-east-1.on.aws)

NuraPrep helps nursing-school applicants prepare for all four TEAS 7 sections: Reading, Math, Science, and English & Language Usage. Learners can diagnose gaps, work through explanations, and see uncertainty around their progress.

NuraPrep is not affiliated with, endorsed by, or sponsored by Assessment Technologies Institute, L.L.C. (ATI). ATI TEAS is a trademark of its owner. Questions published by NuraPrep must be original and are described as TEAS-aligned only after internal review against a documented content outline.

## Project status

**Public app at [nuraprep.vercel.app](https://nuraprep.vercel.app), with a separately verified [AWS Lambda mirror](https://mq6xnisbdyio5lcyhi6afmv7ti0lfomm.lambda-url.us-east-1.on.aws).** The all-section release corpus covers 42 skills. The current audit counts 1,217 questions across the release corpus, including 225 Reading, 470 Math, 270 Science, and 252 English & Language Usage questions. It builds on a 38-question owner-reviewed Math foundation and 432 deterministic Math variants. Generated material has automated checks and requires owner authorization for release. Independent educator review and learner-performance calibration remain open, along with manual assistive-technology review, managed recovery and load drills, and billing verification. Live deployment checks have covered the Vercel and Lambda applications, shared Neon database, Google OAuth, protected learner routes, and owner-only reviewer authorization.

| Area                                        | Status                                                                                                                             |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Public repository and engineering standards | Complete                                                                                                                           |
| TEAS 7 taxonomy and question data model     | Implemented for all four sections with migrations and seed data                                                                    |
| Reviewer and provenance workflow            | Deployed with role-protected review, publication, coverage, reports, pattern search, and approved improvement plans                |
| Topic practice                              | Multi-format learner flow backed by the growing 1,200+ question release corpus                                                     |
| Diagnostic                                  | Deployed with explicit coverage and conservative starting signals                                                                  |
| Adaptive mode                               | Deployed inspectable rules baseline                                                                                                |
| Timed practice tests                        | Section simulations and a 170-question full mock when all four section blueprints have sufficient coverage                         |
| Score estimate and study plan               | Working, versioned baseline; external calibration remains open                                                                     |
| Source and generation controls              | Source registry, deterministic generation, leased queue, and free LLM adapters for draft generation                                |
| Account and Google sign-in                  | Public Google OAuth, database sessions, logout, device revocation, export, erasure, privileged pseudonymization, and RBAC deployed |
| Billing                                     | Stripe-hosted integration implemented fail-closed; sandbox verification and product decisions remain open                          |
| AWS deployment                              | Public scale-to-zero Lambda/ECR mirror deployed by Terraform; health, Google OAuth, protected practice, SSM/IAM, and logs verified |

## Product preview

![NuraPrep landing page showing the illustrative learner plan](public/screenshots/landing-page.jpg)

The interface shown is a product-direction preview. The example readiness state and learning plan are illustrative, not live learner results or an ATI score.

### Working product flow

![NuraPrep topic-practice setup with topic, difficulty, response-format, pacing, and history filters](public/screenshots/topic-practice.png)

![NuraPrep answer feedback with a worked solution, deterministic misconception guidance, and distractor-specific explanations](public/screenshots/answer-feedback.png)

![NuraPrep diagnostic results with conservative skill signals and a personalized starting point](public/screenshots/diagnostic-results.png)

These screens are backed by the same PostgreSQL practice flow deployed on Vercel and Neon. The diagnostic samples one current published item per available skill and labels every result as preliminary. A learner can report an answered item, and the owner can append an auditable triage decision against that exact question version and attempt. The owner workspace searches learner and reviewer evidence together and summarizes recurring categories or stable issue codes while preserving source attribution.

![NuraPrep session summary separating practice accuracy from official or validated scores](public/screenshots/session-summary.png)

## Engineering highlights

- **Publication safety:** immutable question versions, reviewer attestations, versioned validator rubrics, and a database-enforced learner publication boundary.
- **Reproducible release content.** A typed, 38-family reviewed Math snapshot and a deterministic, replay-safe release process anchor the all-section corpus.
- **Deterministic educational checks:** typed answer contracts plus programmatic math, formatting, uniqueness, distractor, and originality signals instead of LLM-only grading.
- **Reviewable scale:** deterministic template anchors, finite-population defect-detection planning, and extra higher-risk format samples reduce repetitive review without inheriting approval across variants.
- **Accessible visual questions:** shared semantic table rendering and responsive SVG bar graphs include exact-value table alternatives without adding a charting dependency.
- **Inspectable personalization:** prerequisite-aware diagnostic signals, adaptive scheduling reasons, spaced-review dates, and versioned score-estimate inputs remain explainable.
- **Privacy-aware accounts:** database sessions, revocable roles, fresh-session export and learner erasure, second-admin privileged pseudonymization, token-safe audit events, and shared authentication rate limits.
- **Abuse-resistant mutations:** atomic per-account budgets protect session creation, answers, review marks, tutoring, reports, predictions, exports, billing sessions, and generation requests across replicas.
- **Fail-closed billing boundary:** server-owned Stripe Checkout/Portal flows, signed replay-safe webhook receipts, order-independent subscription synchronization, and no card-data handling.
- **Production-shaped delivery:** isolated browser-test databases, transactional failure tests, a non-root distroless standalone container, one-shot migrations, health checks, and a digest-pinned scale-to-zero AWS Lambda deployment managed by Terraform.
- **Layered application security:** a tested source-restricting browser policy and hidden framework identity complement dependency alerts, secret-scanning push protection, and weekly plus change-triggered CodeQL analysis using SHA-pinned actions.

For a system-level tour, exact rebuild sequence, tradeoff analysis, and truthful interview-story framework, read the [engineering walkthrough](docs/ENGINEERING_WALKTHROUGH.md). A concise, evidence-bounded [resume entry and behavioral-interview guide](docs/RESUME.md) is maintained alongside the implementation.

## Product direction

NuraPrep supports the following learner and reviewer workflows across all four sections.

1. use a development account or sign in;
2. take a short diagnostic;
3. practice by topic, difficulty, and question type;
4. receive answer-specific teaching and distractor explanations;
5. practice weak and overdue skills adaptively;
6. take a timed section simulation or a full mock when the bank meets the relevant coverage requirements;
7. view progress and a clearly labeled, uncertain score estimate;
8. report a questionable item; and
9. let an authorized reviewer correct and approve versioned questions.

The simulation counts and times reflect ATI's public TEAS Version 7 exam details as checked on September 5, 2026. NuraPrep stores those specifications as versioned, sourced configuration for future verification.

## Architecture

NuraPrep starts as a modular monolith: one Next.js deployment, one PostgreSQL database, and background jobs that use a queue abstraction. This keeps transactions, authorization, and local development understandable while leaving clean extraction points if generation workloads later justify separate workers.

```mermaid
flowchart LR
    Learner[Learner experience] --> Web[Next.js React application]
    Reviewer[Reviewer console] --> Web
    Web --> API[Server actions and route handlers]
    API --> DB[(PostgreSQL)]
    API --> Jobs[Background job interface]
    Jobs --> Gen[Question generation]
    Gen --> Checks[Deterministic and model-assisted checks]
    Checks --> Review[Human review gate]
    Review --> DB
    API --> Tutor[Guardrailed tutor service]
    Sources[Permitted public or licensed sources] --> Registry[Source and license registry]
    Registry --> Taxonomy[Coverage observations and taxonomy]
    Taxonomy --> Gen
```

Important boundaries:

- Question versions are immutable. Edits create a new draft; only an approved version can enter the learner bank.
- Source material is never copied into generated questions. Acquisition requires a recorded license/terms/robots decision.
- Objective math is checked in code wherever possible. LLM review supplements deterministic checks; it does not replace them.
- Adaptive recommendations and score estimates retain their inputs, model version, explanation, and uncertainty.
- Authentication foundations protect learner and reviewer flows. Billing is disabled by default and ready for a zero-upfront-cost Stripe sandbox exercise; no learner feature is paywalled yet.

## Documentation

| Guide                                                      | What it covers                                                                           |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [Engineering walkthrough](docs/ENGINEERING_WALKTHROUGH.md) | End-to-end build sequence, design decisions, tradeoffs, and interview framing            |
| [Architecture](docs/ARCHITECTURE.md)                       | System boundaries, request paths, data ownership, and infrastructure shape               |
| [Content system](docs/CONTENT_SYSTEM.md)                   | Taxonomy, provenance, question versions, validation, review, generation, and publication |
| [Learning system](docs/LEARNING_SYSTEM.md)                 | Diagnostic, adaptive scheduling, timed tests, readiness estimates, and study plans       |
| [Authentication](docs/AUTHENTICATION.md)                   | Google OAuth, sessions, authorization, account lifecycle, and privacy controls           |
| [Billing](docs/BILLING.md)                                 | Fail-closed Stripe boundary, entitlements, and unfinished launch decisions               |
| [Deployment](docs/DEPLOYMENT.md)                           | Vercel/Neon MVP, Docker operations, live Lambda mirror, and commercial AWS architecture  |
| [Operations](docs/OPERATIONS.md)                           | Incident response, launch gates, accessibility checks, and required drills               |
| [Roadmap](docs/ROADMAP.md)                                 | Project milestones and remaining validation                                              |
| [Resume and interviews](docs/RESUME.md)                    | Evidence-bounded resume bullets and project-story guidance                               |

## Technology

- Next.js 16 App Router, React 19, and TypeScript
- Tailwind CSS 4
- PostgreSQL 17 with Drizzle ORM and append-only audit records
- Database-backed sessions, account lifecycle controls, and shared authentication rate limits
- Stripe-hosted subscription boundary, disabled until sandbox or live credentials are explicitly configured
- Vitest, Testing Library, Playwright, and automated axe WCAG checks
- Docker Compose for local PostgreSQL
- No-cost deterministic variant generation and optional free LLM providers for draft generation through Gemini and Groq free tiers or local Ollama, with explicit review and publication
- Terraform 1.16 roots for a scale-to-zero AWS Lambda portfolio mirror and an approval-gated ECS/RDS commercial path, including a scheduled queue-maintenance Lambda

No vector database or separate API service is planned for version 1. They will be introduced only if measured product requirements justify them.

## Local development

Requirements:

- Node.js 24 LTS
- pnpm 11+
- Docker Desktop

```bash
git clone https://github.com/Ishan-Wakade/nuraprep.git
cd nuraprep
npm install --global pnpm@11.19.0 # skip when pnpm --version already reports 11.19.0
pnpm install --frozen-lockfile
cp .env.example .env.local
docker compose up -d postgres
pnpm db:migrate
pnpm db:seed
# Optional, with owner approval for the exact releases: load the Math baseline, then the other sections.
pnpm questions:mvp:release -- --confirm-owner-authorized-release
pnpm questions:all:release -- --confirm-owner-authorized-release
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The account entry point is [http://localhost:3000/sign-in](http://localhost:3000/sign-in), account data and portable export are at [http://localhost:3000/account](http://localhost:3000/account), and local topic practice is at [http://localhost:3000/practice](http://localhost:3000/practice); diagnostic, adaptive, and timed-test entry points are nested beneath it. The owner review queue is at [http://localhost:3000/review](http://localhost:3000/review), with a one-per-template deterministic draft sample linked from that page, source governance at `/review/sources`, and generation controls at `/review/generation`. Optional development identities are rejected whenever `APP_ENV=production`; Google sign-in is shown only when both provider credentials are configured.

The application uses system font stacks and does not download fonts during builds or page loads. This keeps fresh-clone and container builds independent of a third-party font host while avoiding an additional runtime privacy boundary.

To exercise the production-style image locally instead, run `docker compose --profile application up --build`. This starts PostgreSQL, runs migrations once, and serves a non-root standalone Next.js container. See [Deployment and container operations](docs/DEPLOYMENT.md) for port overrides, health checks, runtime configuration, the live Lambda mirror, and the unapplied commercial AWS plan.

## Environment variables

`.env.example` is the authoritative inventory. Variables are grouped by delivery phase, and secrets must never use the `NEXT_PUBLIC_` prefix. Its authentication value is an intentionally public local-only placeholder so a fresh clone builds without relying on a library default; production validation rejects it. Local database values are development-only, and every non-local environment needs unique credentials. Production startup requires a canonical HTTPS origin, PostgreSQL URLs, unique auth and Server Action encryption keys, and Google OAuth credentials. AWS and self-hosted deployments also require explicit reverse-proxy CIDRs; Vercel uses its platform-owned forwarding header when `DEPLOYMENT_PLATFORM=VERCEL`. Live Stripe mode is rejected outside production.

## Quality checks

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm test:db
pnpm questions:bank:audit
pnpm questions:bank:audit:all
pnpm build
pnpm test:e2e
pnpm test:load # with the local app already running
```

`pnpm check` runs formatting, linting, type-checking, unit tests, and the production build. `pnpm test:db` requires the local PostgreSQL container. `pnpm questions:bank:audit` checks the published Math bank, including the immutable 38-question foundation, for release approval, validator passes, provenance, and leaf-skill mapping. `pnpm questions:bank:audit:all` checks the generated four-section corpus and its coverage targets. `pnpm test:e2e` derives or uses `E2E_DATABASE_URL`, refuses any database name that does not end in `_e2e`, resets only that isolated schema, and applies migrations plus seed data automatically. This keeps synthetic browser fixtures out of development and production banks. GitHub Actions provisions fresh PostgreSQL databases for verification on pull requests and `main` pushes.

The browser suite runs the full transactional and automated WCAG A/AA regression coverage in Chromium, plus read-only critical-entry smoke checks at desktop and 320-CSS-pixel widths in Chromium, Firefox, and WebKit. It also verifies skip-link keyboard behavior and the reduced-motion CSS contract. Automated analysis is a regression gate, not a substitute for a complete keyboard, screen-reader, zoom, reduced-motion, and human usability review.

The load command is a bounded local smoke test, not a benchmark claim. It refuses remote targets without an explicit opt-in and prints its workload, thresholds, status counts, throughput, and latency percentiles so results remain interpretable.

## Deployment direction

The $0 serverless deployment uses Vercel for Next.js and Neon for PostgreSQL within their free allowances. The public app at [nuraprep.vercel.app](https://nuraprep.vercel.app) has Google OAuth enabled and billing disabled. The optional AWS Lambda mirror scales to zero. AWS usage beyond eligible allowances can incur charges.

The [AWS mirror](https://mq6xnisbdyio5lcyhi6afmv7ti0lfomm.lambda-url.us-east-1.on.aws) runs the Next.js 16 standalone output as an unprivileged user in a digest-pinned distroless Lambda container through AWS's Lambda Web Adapter. It reads one encrypted SSM runtime parameter through exact-resource IAM and uses a generated Function URL. The release image's September 14, 2026 ECR enhanced scan completed with no reported findings. The setup limits ECR image retention, runs without provisioned concurrency, expires CloudWatch logs after seven days, and uses an alarm for Lambda errors. See [`infra/serverless`](infra/serverless) for the reproducible two-pass procedure and cost details.

The validated, unapplied production target is AWS with separate staging and production environments:

- containerized Next.js application on ECS Fargate behind an HTTPS Application Load Balancer;
- a concurrency-limited scheduled Lambda for bounded generation-queue lease maintenance;
- PostgreSQL on RDS with encryption, automated backups, and deletion protection;
- S3 for permitted source artifacts and generated assets;
- Secrets Manager or Parameter Store for credentials;
- CloudWatch logs, alarms, and audit-friendly structured events;
- least-privilege IAM and budget alerts.

The standalone application image, Lambda-compatible image, migration job, Compose topology, database-aware health endpoint, and both Terraform configurations are implemented and validated. The scale-to-zero root is applied and deliberately retains Neon while omitting the always-on load balancer, NAT, Fargate, and RDS resources. The separate commercial infrastructure root enforces digest-pinned images, private tasks and database subnets, production availability guards, secret injection, alarms, and an account-wide budget, but that higher-cost stack remains unapplied. See [deployment operations](docs/DEPLOYMENT.md).

## Security, privacy, and educational integrity

- Collect the minimum learner data needed for progress and account operation.
- Never store raw payment-card data; Stripe-hosted checkout will handle payment details.
- Keep generation prompts, answer keys, reviewer operations, and provider secrets server-side.
- Separate learner, reviewer, and administrator permissions and record sensitive review actions.
- Keep portable export, transactional learner erasure, and administrator-assisted privileged pseudonymization available; obtain legal approval for production audit-retention periods before launch.
- Describe predictions as estimates, show uncertainty, and never present them as official ATI scores.
- Require review before generated questions reach learners and provide a visible error-report path.
- Do not claim official equivalence, pass-rate improvements, or predictive accuracy without evidence.

Please report vulnerabilities through the process in [SECURITY.md](SECURITY.md), not a public issue.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) before contributing. Content changes must follow the review and provenance rules and pass the applicable validation checks before publication.

## License

Source code is available under the [MIT License](LICENSE). Third-party source material and question content retain their own rights and are not relicensed by this repository.

## Authoritative references

- [ATI TEAS exam details](https://www.atitesting.com/teas/exam-details)
- [ATI TEAS Version 7 content outline](https://www.atitesting.com/docs/default-source/teas-resources/ati_teas7_content_outline.pdf)

These references establish public exam structure and high-level objectives. Their inclusion does not authorize copying ATI questions or protected preparation content.
