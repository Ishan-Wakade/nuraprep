"use client";

import { useActionState, useState } from "react";

import type { PracticeSection } from "@/lib/practice/contracts";
import { startPracticeSession } from "./actions";

const initialState = { status: "idle" as const, message: "" };

const QUICK_START_PRESETS = [
  {
    id: "quick-sprint",
    label: "5-Q Quick Sprint",
    detail: "Untimed",
    questionCount: "5",
    timingMode: "UNTIMED" as const,
  },
  {
    id: "focus-drill",
    label: "10-Q Focus Drill",
    detail: "Untimed",
    questionCount: "10",
    timingMode: "UNTIMED" as const,
  },
  {
    id: "endurance",
    label: "20-Q Endurance",
    detail: "Timed",
    questionCount: "20",
    timingMode: "TIMED" as const,
  },
] as const;

export function PracticeSetupForm({
  section,
  skills,
  totalAvailable,
  defaultSkillCode,
}: {
  section?: PracticeSection;
  skills: { skillCode: string; skillTitle: string; availableCount: number }[];
  totalAvailable: number;
  defaultSkillCode?: string;
}) {
  const [state, action, pending] = useActionState(
    startPracticeSession,
    initialState,
  );
  const [questionCount, setQuestionCount] = useState("5");
  const [timingMode, setTimingMode] = useState<"UNTIMED" | "TIMED">("UNTIMED");

  return (
    <form action={action} className="space-y-6">
      {section && <input type="hidden" name="section" value={section} />}

      <div className="space-y-2.5">
        <p className="text-xs font-bold tracking-[0.1em] text-[#405b5e] uppercase">
          Quick-start presets
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_START_PRESETS.map((preset) => {
            const selected =
              questionCount === preset.questionCount &&
              timingMode === preset.timingMode;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setQuestionCount(preset.questionCount);
                  setTimingMode(preset.timingMode);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs transition ${
                  selected
                    ? "border-[#116b65] bg-[#e8f2ee] font-bold text-[#116b65]"
                    : "border-[#cdd7d0] bg-[#fcfbf7] font-semibold text-[#405b5e] hover:border-[#85afa6] hover:bg-[#edf3ef] hover:text-[#15383a]"
                }`}
              >
                <span>{preset.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    selected
                      ? "bg-[#fffdf8] text-[#116b65]"
                      : "bg-[#edf3ef] text-[#47615f]"
                  }`}
                >
                  {preset.detail}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Topic">
          <select
            name="skillCode"
            defaultValue={defaultSkillCode ?? ""}
            className={controlClass}
          >
            <option value="">All published topics</option>
            {skills.map((skill) => (
              <option value={skill.skillCode} key={skill.skillCode}>
                {skill.skillTitle} ({skill.availableCount})
              </option>
            ))}
          </select>
        </Field>
        <Field label="Difficulty">
          <select name="difficulty" defaultValue="" className={controlClass}>
            <option value="">Mixed internal difficulty</option>
            <option value="FOUNDATIONAL">Foundational</option>
            <option value="DEVELOPING">Developing</option>
            <option value="PROFICIENT">Proficient</option>
            <option value="ADVANCED">Advanced</option>
          </select>
        </Field>
        <Field label="Question type">
          <select name="questionType" defaultValue="" className={controlClass}>
            <option value="">Mixed response formats</option>
            <option value="SINGLE_CHOICE">Multiple choice</option>
            <option value="MULTIPLE_SELECT">Multiple select</option>
            <option value="NUMERIC">Numeric response</option>
            <option value="ORDERED_RESPONSE">Ordered response</option>
          </select>
        </Field>
        <Field label="Number of questions">
          <select
            name="questionCount"
            value={questionCount}
            onChange={(event) => setQuestionCount(event.target.value)}
            className={controlClass}
          >
            {[1, 3, 5, 10, 15, 20].map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className="text-sm font-bold text-[#15383a]">Pacing</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <RadioCard
            name="timingMode"
            value="UNTIMED"
            title="Untimed"
            body="Focus on reasoning without a countdown."
            checked={timingMode === "UNTIMED"}
            onChange={() => setTimingMode("UNTIMED")}
          />
          <RadioCard
            name="timingMode"
            value="TIMED"
            title="Timed"
            body="Use the sum of reviewed item-time estimates as a pacing target."
            checked={timingMode === "TIMED"}
            onChange={() => setTimingMode("TIMED")}
          />
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-bold text-[#15383a]">
          Question history
        </legend>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:gap-6">
          <label className="flex items-center gap-2 text-sm text-[#15383a]">
            <input name="newOnly" type="checkbox" className="h-4 w-4" />
            New questions only
          </label>
          <label className="flex items-center gap-2 text-sm text-[#15383a]">
            <input name="missedOnly" type="checkbox" className="h-4 w-4" />
            Previously missed
          </label>
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-4 border-t border-[#dde2dd] pt-6">
        <button
          type="submit"
          disabled={pending || totalAvailable === 0}
          className="rounded-xl bg-[#116b65] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0b4c49] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {pending ? "Building session…" : "Start practice"}
        </button>
        <p
          aria-live="polite"
          className={`text-sm ${state.status === "error" ? "text-red-700" : "text-[#405b5e]"}`}
        >
          {state.message ||
            `${totalAvailable} published ${totalAvailable === 1 ? "question" : "questions"} available`}
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="min-w-0 text-sm font-bold text-[#15383a]">
      {label}
      <span className="mt-2 block">{children}</span>
    </label>
  );
}

function RadioCard({
  name,
  value,
  title,
  body,
  checked,
  onChange,
}: {
  name: string;
  value: string;
  title: string;
  body: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer gap-3 rounded-xl border border-[#d6ddd7] bg-white p-4 transition has-checked:border-[#116b65] has-checked:bg-[#edf6f2]">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="mt-1 h-4 w-4"
      />
      <span>
        <strong className="block text-sm text-[#15383a]">{title}</strong>
        <span className="mt-1 block text-xs leading-5 text-[#47615f]">
          {body}
        </span>
      </span>
    </label>
  );
}

const controlClass =
  "w-full rounded-xl border border-[#cdd7d0] bg-white px-3 py-3 text-sm font-normal text-[#15383a]";

export function ReviewStartForm({ section }: { section?: PracticeSection }) {
  const [state, action, pending] = useActionState(
    startPracticeSession,
    initialState,
  );
  return (
    <form action={action} className="mt-4">
      {section && <input type="hidden" name="section" value={section} />}
      <input type="hidden" name="reviewDue" value="true" />
      <input type="hidden" name="skillCode" value="" />
      <input type="hidden" name="questionType" value="" />
      <input type="hidden" name="difficulty" value="" />
      <input type="hidden" name="questionCount" value="5" />
      <input type="hidden" name="timingMode" value="UNTIMED" />
      <button className="button button-primary" disabled={pending}>
        {pending ? "Starting…" : "Start review"}
      </button>
      <p aria-live="polite" className="text-sm text-red-800">
        {state.message}
      </p>
    </form>
  );
}
