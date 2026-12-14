import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { SignOutButton } from "@/app/sign-out-button";
import { PracticeNav } from "@/components/practice/PracticeNav";
import { requireLearner } from "@/lib/auth/learner";

export const metadata: Metadata = {
  title: {
    default: "TEAS practice",
    template: "%s | NuraPrep",
  },
  robots: { index: false, follow: false },
};

export default async function PracticeLayout({
  children,
}: {
  children: ReactNode;
}) {
  const learner = await requireLearner();

  return (
    <div className="min-h-screen bg-[#f4f1e9] text-[#15383a]">
      <header className="sticky top-0 z-20 border-b border-[#d7ddd7] bg-[#fffdf8]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-4 py-3 sm:px-8">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 font-bold tracking-tight text-[#15383a]"
          >
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-[10px_10px_10px_3px] bg-[#116b65] font-serif text-lg text-white italic"
            >
              N
            </span>
            <span>NuraPrep</span>
          </Link>
          <div className="order-3 w-full border-t border-[#e8ece8] pt-2 lg:order-2 lg:w-auto lg:border-t-0 lg:pt-0">
            <PracticeNav />
          </div>
          <div className="order-2 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#405b5e] lg:order-3">
            <span className="hidden max-w-44 truncate rounded-full bg-[#e8f2ee] px-3 py-1.5 text-[#116b65] sm:inline">
              {learner.displayName}
            </span>
            <Link
              href="/account"
              className="rounded-lg px-2 py-1 text-[#116b65] transition hover:bg-[#edf3ef] hover:text-[#15383a]"
            >
              Account
            </Link>
            {learner.mode === "authenticated" ? <SignOutButton /> : null}
          </div>
        </div>
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-8 sm:px-8 sm:py-12"
      >
        {children}
      </main>
    </div>
  );
}
