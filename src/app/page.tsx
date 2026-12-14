import Link from "next/link";

import { SectionPreviewShowcase } from "@/components/marketing/SectionPreviewShowcase";

const teBlueprintSections = [
  {
    code: "READING",
    label: "Reading",
    questions: 45,
    minutes: 55,
    activeBank: 360,
    calculator: "Not allowed",
    summary:
      "Key ideas, craft and structure, evaluating claims, and synthesizing clinical & informational passages.",
  },
  {
    code: "MATH",
    label: "Mathematics",
    questions: 38,
    minutes: 57,
    activeBank: 470,
    calculator: "4-function enabled",
    summary:
      "Fractions, percentages, ratios, dosage conversions, linear equations, geometry, and data interpretation.",
  },
  {
    code: "SCIENCE",
    label: "Science",
    questions: 50,
    minutes: 60,
    activeBank: 489,
    calculator: "Not allowed",
    summary:
      "Human anatomy & physiology, cell & molecular biology, chemistry, solutions/pH, and scientific reasoning.",
  },
  {
    code: "ENGLISH_LANGUAGE_USAGE",
    label: "English & Language Usage",
    questions: 37,
    minutes: 37,
    activeBank: 385,
    calculator: "Not allowed",
    summary:
      "Standard conventions, clause punctuation, grammar agreement, medical word parts, and formal clarity.",
  },
] as const;

const principles = [
  {
    number: "01",
    title: "Find the real gap",
  },
  {
    number: "02",
    title: "Practice with purpose",
  },
  {
    number: "03",
    title: "Learn from every answer",
  },
];

const topics = [
  "Math",
  "Reading",
  "Science",
  "English & Language Usage",
  "Algebra",
  "Reading comprehension",
  "Anatomy & physiology",
  "Scientific reasoning",
  "Grammar & usage",
];

const qualityChecks = [
  "Programmatic answer verification",
  "Ambiguity and distractor checks",
  "Source and license provenance",
  "Versioned release decisions",
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
      <path
        d="M3 8h9M8.5 3.5 13 8l-4.5 4.5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
      <path
        d="m5 10 3 3 7-7"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <header className="site-header">
        <div className="shell nav-row gap-1.5 sm:gap-4">
          <Link
            className="brand min-w-0 shrink-0"
            href="/"
            aria-label="NuraPrep home"
          >
            <span className="brand-mark" aria-hidden="true">
              N
            </span>
            <span>NuraPrep</span>
            <span className="beta-badge">TEAS 7</span>
          </Link>
          <nav aria-label="Primary navigation">
            <a href="#approach">Approach</a>
            <a href="#quality">Question quality</a>
            <a href="#scope">Exam scope</a>
          </nav>
          <div className="flex min-w-0 items-center gap-1 sm:gap-3">
            <Link
              href="/sign-in"
              className="rounded-lg px-1.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-[#123136] transition-colors hover:bg-white/60 hover:text-[#0b4c49] sm:px-3 sm:py-2 sm:text-[13px]"
            >
              Sign in
            </Link>
            <a className="nav-cta shrink-0 whitespace-nowrap" href="#roadmap">
              Follow the build
            </a>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-grid shell">
          <div className="hero-copy">
            <div className="eyebrow">
              <span />
              Independent TEAS 7 preparation
            </div>
            <h1>Prepare for all four sections of the TEAS 7</h1>
            <p className="hero-lede">
              Build your skills with adaptive practice, reviewed questions, and
              explanations that help you learn from each answer.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/practice">
                Open TEAS practice <ArrowIcon />
              </Link>
            </div>
            <p className="build-note">
              <span aria-hidden="true" />
              Practice for all four sections
            </p>
          </div>

          <div
            className="preview-wrap min-w-0"
            aria-label="Illustrative NuraPrep dashboard preview"
          >
            <div className="preview-glow" />
            <SectionPreviewShowcase />
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Product principles">
        <div className="shell trust-grid">
          <div>
            <span className="trust-symbol">∑</span>
            <p>
              <strong>All four sections</strong>
              <br />
              Reviewed practice for every TEAS 7 section
            </p>
          </div>
          <div>
            <span className="trust-symbol">◇</span>
            <p>
              <strong>Transparent estimates</strong>
              <br />
              Honest score predictions using evidence
            </p>
          </div>
          <div>
            <span className="trust-symbol">◎</span>
            <p>
              <strong>Review before release</strong>
              <br />
              Questions reviewed with traceable evidence
            </p>
          </div>
          <div>
            <span className="trust-symbol">↗</span>
            <p>
              <strong>Built to adapt</strong>
              <br />
              Practice follows learner needs
            </p>
          </div>
        </div>
      </section>

      <section className="section shell" id="approach">
        <div className="section-heading centered">
          <span className="section-label">The learning loop</span>
          <h2>A study plan that responds to you.</h2>
          <p>
            NuraPrep is designed to connect each answer to a skill, a
            misconception, and a useful next action.
          </p>
        </div>
        <div className="principle-grid">
          {principles.map((principle) => (
            <article className="principle-card" key={principle.number}>
              <span className="card-number">{principle.number}</span>
              <div className="card-rule" />
              <h3>{principle.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="quality-section" id="quality">
        <div className="shell quality-grid">
          <div className="quality-copy">
            <span className="section-label light">Question quality</span>
            <h2>Every question should earn its place.</h2>
            <p>
              Original questions move through deterministic checks and a
              versioned reviewer workflow before a learner can see them.
            </p>
            <ul>
              {qualityChecks.map((check) => (
                <li key={check}>
                  <CheckIcon />
                  {check}
                </li>
              ))}
            </ul>
          </div>
          <div className="review-panel">
            <div className="review-header">
              <span>Reviewer console</span>
              <span className="review-status">
                <i /> Draft
              </span>
            </div>
            <div className="review-body">
              <div className="question-meta">
                <span>NUM.PCT.03</span>
                <span>Medium · 90 sec</span>
              </div>
              <p className="question-copy">
                A clinic orders 240 supply kits. If 15% are reserved for
                training, how many remain for daily use?
              </p>
              <div className="answer-row">
                <span>A</span>
                <p>36</p>
              </div>
              <div className="answer-row selected">
                <span>B</span>
                <p>204</p>
                <small>Verified</small>
              </div>
              <div className="review-checks">
                <div>
                  <CheckIcon />
                  <span>
                    <strong>Math check passed</strong>
                    <small>240 × 0.85 = 204</small>
                  </span>
                </div>
                <div>
                  <CheckIcon />
                  <span>
                    <strong>Provenance complete</strong>
                    <small>Original template v3</small>
                  </span>
                </div>
              </div>
              <div className="review-actions">
                <button type="button">Needs revision</button>
                <button className="approve" type="button">
                  Approve version
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell" id="scope">
        <div className="scope-grid">
          <div className="section-heading">
            <span className="section-label">Exam coverage</span>
            <h2>Four TEAS 7 sections</h2>
            <p>
              Practice Reading, Math, Science, and English &amp; Language Usage
              with reviewed questions and worked explanations.
            </p>
            <p className="mt-3 text-sm font-semibold text-[#116b65]">
              Full 170-question, 209-minute TEAS 7 blueprint · 1,704 verified
              questions across all 42 skills
            </p>
          </div>
          <div
            className="topic-cloud"
            aria-label="TEAS 7 sections and example topics"
          >
            {topics.map((topic, index) => (
              <span
                className={index < 4 ? "topic active" : "topic"}
                key={topic}
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {teBlueprintSections.map((item) => (
            <article
              key={item.code}
              className="flex flex-col justify-between rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold tracking-wider text-[#0f5c57] uppercase">
                  <span>
                    {item.questions} Qs · {item.minutes} min
                  </span>
                  <span className="shrink-0 rounded-full bg-[#e8f2ee] px-2.5 py-0.5 whitespace-nowrap text-[#123136]">
                    {item.activeBank} active
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl text-[#123136]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#405b5e]">
                  {item.summary}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e7ece8] pt-3 text-xs font-semibold text-[#405b5e]">
                <span>Calculator: {item.calculator}</span>
                <Link
                  href={`/practice?section=${item.code}`}
                  className="inline-flex shrink-0 items-center rounded-full bg-[#f2f7f4] px-3 py-1 font-bold whitespace-nowrap text-[#0b4c49] transition-colors hover:bg-[#e8f2ee] hover:text-[#123136]"
                >
                  Practice →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="roadmap-section" id="roadmap">
        <div className="shell roadmap-card">
          <div>
            <span className="section-label">Open development</span>
            <h2>Follow the open-source project.</h2>
          </div>
          <a
            className="button button-cream"
            href="https://github.com/Ishan-Wakade/nuraprep"
          >
            View on GitHub <ArrowIcon />
          </a>
        </div>
      </section>

      <footer>
        <div className="shell footer-grid">
          <div>
            <Link className="brand footer-brand" href="/">
              <span className="brand-mark" aria-hidden="true">
                N
              </span>
              <span>NuraPrep</span>
            </Link>
            <p className="text-xs! leading-relaxed! text-[#364f52]!">
              Thoughtful TEAS 7 preparation for nursing-school readiness.
            </p>
          </div>
          <div className="footer-links flex-wrap">
            <a
              className="text-xs font-semibold text-[#123136] underline-offset-4 hover:text-[#0b4c49]! hover:underline"
              href="https://github.com/Ishan-Wakade/nuraprep"
            >
              GitHub
            </a>
            <Link
              className="text-xs font-semibold text-[#123136] underline-offset-4 hover:text-[#0b4c49]! hover:underline"
              href="/privacy"
            >
              Privacy
            </Link>
            <Link
              className="text-xs font-semibold text-[#123136] underline-offset-4 hover:text-[#0b4c49]! hover:underline"
              href="/terms"
            >
              Terms
            </Link>
            <a
              className="text-xs font-semibold text-[#123136] underline-offset-4 hover:text-[#0b4c49]! hover:underline"
              href="https://github.com/Ishan-Wakade/nuraprep/blob/main/SECURITY.md"
            >
              Security
            </a>
            <a
              className="text-xs font-semibold text-[#123136] underline-offset-4 hover:text-[#0b4c49]! hover:underline"
              href="https://github.com/Ishan-Wakade/nuraprep/blob/main/docs/CONTENT_SYSTEM.md"
            >
              Content policy
            </a>
          </div>
        </div>
        <div className="shell legal-row">
          <p className="text-[11px]! text-[#364f52]!">
            © 2026 Ishan Wakade. MIT licensed.
          </p>
          <p className="text-[11px]! text-[#364f52]!">
            Independent project. Not affiliated with or endorsed by ATI.
          </p>
        </div>
      </footer>
    </main>
  );
}
