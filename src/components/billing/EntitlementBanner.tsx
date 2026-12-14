import Link from "next/link";

import {
  BILLING_PLAN,
  type LearnerEntitlements,
} from "@/lib/billing/contracts";

export function EntitlementBanner({
  entitlements,
}: {
  entitlements: LearnerEntitlements;
}) {
  if (!entitlements.billingEnabled) return null;

  return (
    <aside
      aria-label="Practice access"
      className="my-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-2xl border border-[#aebdb6] bg-[#f4f1e9] px-4 py-3 text-sm text-[#15383a]"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="rounded-full bg-[#116b65] px-3 py-1 text-xs font-bold text-white">
          {entitlements.isPro ? "Pro" : "Free"}
        </span>
        {entitlements.isPro ? (
          <p>
            {entitlements.plan === BILLING_PLAN.PREMIUM_MATH
              ? "Unlimited practice questions"
              : "Pro access is included with your role."}
          </p>
        ) : (
          <div>
            <p className="font-semibold">
              {entitlements.dailyQuestionsUsed} /{" "}
              {entitlements.dailyQuestionLimit} practice questions used today
            </p>
            <p className="text-xs">
              Usage resets at midnight UTC. Diagnostic answers count toward
              usage, and the diagnostic is always available.
            </p>
          </div>
        )}
      </div>
      {!entitlements.isPro && (
        <Link
          href="/account#billing"
          className="rounded-sm font-semibold text-[#116b65] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#116b65]"
        >
          Compare plans in your account
        </Link>
      )}
    </aside>
  );
}
