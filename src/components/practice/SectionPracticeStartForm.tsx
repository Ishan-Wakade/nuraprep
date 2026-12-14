"use client";

import { useActionState } from "react";

import {
  startAdaptiveSession,
  startDiagnosticSession,
  type PracticeActionState,
} from "@/app/practice/actions";
import type { PracticeSection } from "@/lib/practice/contracts";

const initialState: PracticeActionState = { status: "idle", message: "" };

export function SectionPracticeStartForm({
  mode,
  section,
  availableCount,
}: {
  mode: "adaptive" | "diagnostic";
  section: PracticeSection;
  availableCount: number;
}) {
  const adaptive = mode === "adaptive";
  const [state, action, pending] = useActionState(
    adaptive ? startAdaptiveSession : startDiagnosticSession,
    initialState,
  );
  const ready = availableCount >= (adaptive ? 1 : 4);
  const label = adaptive ? "Start adaptive practice" : "Start diagnostic";
  const pendingLabel = adaptive ? "Prioritizing…" : "Building diagnostic…";

  return (
    <form action={action} className="flex flex-wrap items-end gap-4">
      <input type="hidden" name="section" value={section} />
      {adaptive && (
        <label className="text-sm font-bold">
          Session length
          <select
            name="questionCount"
            defaultValue="5"
            className="mt-2 block rounded-xl border border-[#cdd7d0] bg-white px-4 py-3 font-normal"
          >
            <option value="3">Up to 3 questions</option>
            <option value="5">Up to 5 questions</option>
            <option value="10">Up to 10 questions</option>
          </select>
        </label>
      )}
      <button
        type="submit"
        disabled={pending || !ready}
        className="button button-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? pendingLabel : label}
      </button>
      <p
        aria-live="polite"
        className={`w-full text-sm ${state.status === "error" ? "text-red-700" : "text-[#587073]"}`}
      >
        {state.message}
      </p>
      {!adaptive && !ready && (
        <p className="text-sm leading-6 text-amber-900">
          At least four distinct skills need a current published question. This
          section has {availableCount}.
        </p>
      )}
    </form>
  );
}
