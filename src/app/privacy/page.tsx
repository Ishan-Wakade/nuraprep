import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How NuraPrep handles learner, authentication, and billing information.",
};

export default function PrivacyPage() {
  return (
    <main className="legal-page" id="main-content" tabIndex={-1}>
      <article className="legal-document">
        <Link className="legal-back" href="/">
          ← Back to NuraPrep
        </Link>
        <h1>Privacy notice</h1>
        <p className="legal-updated">Effective December 14, 2026</p>

        <section>
          <h2>What this covers</h2>
          <p>
            This notice describes NuraPrep, an independent TEAS preparation
            application operated by Ishan Wakade. NuraPrep is not affiliated
            with, sponsored by, or endorsed by ATI.
          </p>
        </section>

        <section>
          <h2>Information we use</h2>
          <ul>
            <li>
              Account information supplied through Google OpenID Connect
              sign-in, limited to identity scopes (your name, verified email
              address, optional profile image, and provider identifier).
            </li>
            <li>
              Study activity, including answers, timing, confidence, progress,
              question reports, and review history.
            </li>
            <li>
              Subscription identifiers and status synchronized with Stripe when
              billing is active. NuraPrep never collects or stores raw payment
              card numbers or security codes.
            </li>
            <li>
              Limited technical and security information needed to operate the
              service, including database-backed session metadata and rate-limit
              records.
            </li>
          </ul>
        </section>

        <section>
          <h2>Why we use it</h2>
          <p>
            We use this information to authenticate accounts, save progress,
            enforce plan entitlements, personalize practice, estimate readiness,
            investigate content reports, secure the service, and improve the
            learning experience. We do not sell personal information or use
            learner answers for advertising.
          </p>
        </section>

        <section>
          <h2>Service providers</h2>
          <p>
            NuraPrep relies on Google for authentication, AWS (serverless Lambda
            and CloudFront) or Vercel for application hosting, Neon for managed
            PostgreSQL storage, and Stripe for hosted checkout and subscription
            management when billing is enabled. Those providers process
            information according to their own terms and privacy commitments.
          </p>
        </section>

        <section>
          <h2>Retention and your choices</h2>
          <p>
            We retain account and study data while the account is active and as
            reasonably needed for security and operational records. You can
            export a portable JSON copy of your history or permanently delete
            your account (including cancelling any linked Stripe customer) from
            the account page. Non-identifying deletion receipts and immutable
            audit logs may persist where necessary for integrity and security.
          </p>
        </section>

        <section>
          <h2>Security and contact</h2>
          <p>
            No internet service can guarantee absolute security. Please report
            vulnerabilities privately using the instructions in the
            project&apos;s{" "}
            <a href="https://github.com/Ishan-Wakade/nuraprep/security/policy">
              security policy
            </a>
            . Privacy questions may be opened as a private security advisory so
            personal information is not posted publicly.
          </p>
        </section>
      </article>
    </main>
  );
}
