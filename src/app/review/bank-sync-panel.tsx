"use client";

import { useActionState } from "react";

import { syncAllSectionsBankAction, type ReviewerActionState } from "./actions";

const initialState: ReviewerActionState = { status: "idle", message: "" };

export function BankSyncPanel() {
  const [state, action, pending] = useActionState(
    syncAllSectionsBankAction,
    initialState,
  );

  return (
    <section
      aria-labelledby="bank-sync-heading"
      className="mt-6 rounded-2xl border border-[#b9d4cb] bg-[#eef7f3] p-4 sm:p-5"
    >
      <h2 id="bank-sync-heading" className="font-serif text-2xl">
        Sync the four-section bank
      </h2>
      <p className="mt-1 text-sm leading-6 text-[#47615f]">
        Install or update the Reading, Science, and English question banks and
        skill catalogs. The existing Math bank is preserved.
      </p>
      <form action={action} className="mt-3 space-y-3">
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            name="ownerAuthorization"
            value="confirmed"
            required
            className="mt-1 size-4 shrink-0 accent-[#116b65]"
          />
          <span>I confirm the owner has authorized this release.</span>
        </label>
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-[#116b65] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-70"
        >
          {pending ? "Syncing question bank…" : "Sync question bank"}
        </button>
        <p
          role="status"
          className={
            state.status === "error" ? "text-sm text-red-800" : "text-sm"
          }
        >
          {state.message}
        </p>
      </form>
    </section>
  );
}
