import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/session";
import { sanitizeReturnTo } from "@/lib/auth/return-to";
import { getServerEnvironment } from "@/lib/env/server";

import { GoogleSignInButton } from "./google-sign-in-button";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{
    returnTo?: string | string[];
    deleted?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const requestedReturnTo =
    typeof params.returnTo === "string" ? params.returnTo : undefined;
  const returnTo = sanitizeReturnTo(requestedReturnTo);
  const [session, environment] = await Promise.all([
    getCurrentSession(),
    Promise.resolve(getServerEnvironment()),
  ]);

  if (session?.user) redirect(returnTo);

  const googleConfigured = Boolean(
    environment.GOOGLE_CLIENT_ID && environment.GOOGLE_CLIENT_SECRET,
  );
  const developmentAccess =
    environment.APP_ENV !== "production" &&
    (returnTo.startsWith("/review")
      ? environment.DEV_REVIEWER_ENABLED
      : environment.DEV_LEARNER_ENABLED);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="grid min-h-screen bg-[#f4f1e9] px-4 py-8 text-[#15383a] sm:place-items-center sm:px-8 sm:py-12"
    >
      <div className="w-full max-w-md min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-bold tracking-tight text-[#15383a]"
          >
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px_11px_11px_3px] bg-[#116b65] font-serif text-xl text-white italic"
            >
              N
            </span>
            <span>NuraPrep</span>
          </Link>
          <span className="rounded-full border border-[#c7d6ce] bg-[#fffdf8] px-3 py-1 text-xs font-semibold text-[#405b5e]">
            Independent TEAS 7 prep
          </span>
        </div>

        <section className="mt-6 rounded-3xl border border-[#d5ddd7] bg-[#fffdf8] p-5 shadow-[0_18px_55px_rgba(24,56,56,0.09)] sm:mt-8 sm:p-8">
          {params.deleted === "1" ? (
            <p
              role="status"
              className="mb-5 rounded-xl border border-[#b9d9cd] bg-[#e8f2ee] p-3.5 text-sm font-semibold text-[#116b65]"
            >
              Your account and learner history were permanently deleted.
            </p>
          ) : null}

          <p className="text-xs font-bold tracking-[0.14em] text-[#116b65] uppercase">
            Your TEAS 7 workspace
          </p>
          <h1 className="mt-2.5 font-serif text-3xl leading-[1.08] tracking-[-0.035em] text-[#15383a] sm:text-4xl">
            Welcome to NuraPrep.
          </h1>
          <p className="mt-3.5 text-sm leading-6 text-[#405b5e]">
            Sign in to keep diagnostic results, practice history, adaptive
            priorities, and study plans connected to one account.
          </p>

          <div className="mt-4">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#b9d9cd] bg-[#e8f2ee] px-3.5 py-1.5 text-xs font-semibold leading-5 text-[#116b65]">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[#116b65]"
              />
              <span>
                All 4 TEAS 7 sections · Reading, Math, Science, English
              </span>
            </p>
          </div>

          <div className="mt-6">
            {googleConfigured ? (
              <GoogleSignInButton returnTo={returnTo} />
            ) : (
              <div className="rounded-2xl border border-[#d8ddd7] bg-[#f5f3ed] p-4">
                <p className="text-sm font-bold text-[#15383a]">
                  Google sign-in is not configured yet
                </p>
                <p className="mt-1.5 text-xs leading-5 text-[#47615f]">
                  The secure account foundation is installed, but this
                  environment has no Google OAuth credentials. No simulated
                  Google login is shown.
                </p>
              </div>
            )}
          </div>

          {developmentAccess ? (
            <div className="mt-5 border-t border-[#dce1dc] pt-5">
              <Link
                href={returnTo}
                className="flex min-h-11 items-center justify-center rounded-xl border border-[#a9c7bf] bg-[#e8f2ee] px-4 py-2.5 text-center text-sm font-bold text-[#116b65] transition hover:border-[#6b9d91]"
              >
                Continue with local development access
              </Link>
              <p className="mt-2 text-center text-xs leading-4 text-[#47615f]">
                This bypass is unavailable when the application runs in
                production.
              </p>
            </div>
          ) : null}

          <div className="mt-6 space-y-2 border-t border-[#e5e9e4] pt-5 text-xs leading-5 text-[#47615f]">
            <p>
              Your study history stays in your workspace and can be exported or
              deleted at any time from Account settings.
            </p>
            <p>
              NuraPrep is an independent study tool and is not affiliated with
              or endorsed by ATI. Readiness estimates are not official ATI
              scores.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
