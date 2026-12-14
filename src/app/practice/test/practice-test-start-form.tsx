"use client";

import { useActionState } from "react";

import type { PracticeSection } from "@/lib/practice/contracts";

import { startPracticeTestSession, type PracticeActionState } from "../actions";

const initialState: PracticeActionState = { status: "idle", message: "" };

export function PracticeTestStartForm({
  ready,
  label,
  section,
}: {
  ready: boolean;
  label: string;
  section?: PracticeSection;
}) {
  const [state, action, pending] = useActionState(
    startPracticeTestSession,
    initialState,
  );

  return (
    <form action={action}>
      {section ? (
        <input type="hidden" name="section" value={section} />
      ) : (
        <input type="hidden" name="fullMock" value="true" />
      )}
      <button
        type="submit"
        disabled={pending || !ready}
        className="button button-primary min-h-11 max-w-full whitespace-normal disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Assembling test…" : label}
      </button>
      <p aria-live="polite" className="mt-3 max-w-xl text-sm text-[#fde4d9]">
        {state.message}
      </p>
    </form>
  );
}
