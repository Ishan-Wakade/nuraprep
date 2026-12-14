"use client";

import { useState } from "react";

type SectionKey = "READING" | "MATH" | "SCIENCE" | "ENGLISH_LANGUAGE_USAGE";

type SampleQuestion = {
  section: SectionKey;
  tabLabel: string;
  badge: string;
  blueprintSummary: string;
  calculatorNote: string;
  stimulusLabel?: string;
  stimulusText?: string;
  prompt: string;
  choices: { id: string; label: string; text: string }[];
  correctChoiceId: string;
  workedSolution: string;
  hint: string;
};

const samples: SampleQuestion[] = [
  {
    section: "SCIENCE",
    tabLabel: "Science",
    badge: "Anatomy & Physiology · Proficient",
    blueprintSummary: "50 Qs · 60 min · 489 NuraPrep questions",
    calculatorNote: "No calculator",
    prompt:
      "After leaving the right ventricle, through which valve and vessel does deoxygenated blood travel next?",
    choices: [
      { id: "a", label: "A", text: "Bicuspid valve into the aorta" },
      { id: "b", label: "B", text: "Pulmonary valve into the pulmonary trunk" },
      {
        id: "c",
        label: "C",
        text: "Tricuspid valve into the superior vena cava",
      },
      { id: "d", label: "D", text: "Aortic valve into the pulmonary veins" },
    ],
    correctChoiceId: "b",
    workedSolution:
      "Right ventricular contraction opens the pulmonary semilunar valve and pumps venous blood through the pulmonary trunk toward the lungs for oxygenation.",
    hint: "Trace which circulation (pulmonary vs. systemic) leaves the right side of the heart.",
  },
  {
    section: "READING",
    tabLabel: "Reading",
    badge: "Key Ideas & Inference · Proficient",
    blueprintSummary: "45 Qs · 55 min · 360 NuraPrep questions",
    calculatorNote: "No calculator",
    stimulusLabel: "Clinical Briefing Excerpt",
    stimulusText:
      "When three outpatient clinics replaced handwritten discharge notes with large-print medication grids, 14-day dose-timing callouts fell by 28%. However, the clinics also added 48-hour follow-up calls during the same month.",
    prompt:
      "Which conclusion about the 28% improvement is best supported by the excerpt?",
    choices: [
      {
        id: "a",
        label: "A",
        text: "The printed grids alone caused every fewer callout.",
      },
      {
        id: "b",
        label: "B",
        text: "Follow-up calls could share credit with the new printed grids.",
      },
      {
        id: "c",
        label: "C",
        text: "Clinics discontinued verbal counseling before starting the grids.",
      },
      {
        id: "d",
        label: "D",
        text: "Patients ignored large-print instructions at home.",
      },
    ],
    correctChoiceId: "b",
    workedSolution:
      "Because both the large-print medication grids and 48-hour follow-up calls began during the same month, either or both interventions could explain the drop in callouts.",
    hint: "Check whether more than one operational change occurred during the same measurement window.",
  },
  {
    section: "MATH",
    tabLabel: "Math",
    badge: "Measurement & Dosage · Developing",
    blueprintSummary: "38 Qs · 57 min · 470 NuraPrep questions",
    calculatorNote: "4-function calculator allowed",
    prompt:
      "An IV bag holds 750 mL of normal saline and infuses at 125 mL/hour. How many hours will the infusion take?",
    choices: [
      { id: "a", label: "A", text: "4.5 hours" },
      { id: "b", label: "B", text: "5.5 hours" },
      { id: "c", label: "C", text: "6 hours" },
      { id: "d", label: "D", text: "6.5 hours" },
    ],
    correctChoiceId: "c",
    workedSolution:
      "Divide total volume by hourly infusion rate: 750 mL ÷ 125 mL/hour = 6 hours.",
    hint: "Notice what happens when you double 125 mL/hour to 250 mL/2 hours.",
  },
  {
    section: "ENGLISH_LANGUAGE_USAGE",
    tabLabel: "English",
    badge: "Conventions & Clauses · Proficient",
    blueprintSummary: "37 Qs · 37 min · 385 NuraPrep questions",
    calculatorNote: "No calculator",
    stimulusLabel: "Sentence Revision",
    stimulusText:
      "Neither the thermometer nor the pulse oximeters (is / are) ready for calibration.",
    prompt:
      "Which verb form follows formal proximity agreement in the clinical inventory log?",
    choices: [
      { id: "a", label: "A", text: "is — matching the singular first noun" },
      {
        id: "b",
        label: "B",
        text: "are — matching the nearer plural noun",
      },
      { id: "c", label: "C", text: "was — signaling past readiness" },
      { id: "d", label: "D", text: "being — acting as a finite main verb" },
    ],
    correctChoiceId: "b",
    workedSolution:
      "With 'neither ... nor', the verb agrees with the subject closest to the verb ('pulse oximeters', plural), taking 'are'.",
    hint: "Identify which noun sits immediately adjacent to the verb after 'nor'.",
  },
];

export function SectionPreviewShowcase() {
  const [activeSection, setActiveSection] = useState<SectionKey>("SCIENCE");
  const [selectedBySection, setSelectedBySection] = useState<
    Partial<Record<SectionKey, string>>
  >({});
  const [showHint, setShowHint] = useState(false);

  const sample =
    samples.find((item) => item.section === activeSection) ?? samples[0];
  const chosenId = selectedBySection[sample.section];
  const isCorrect = chosenId === sample.correctChoiceId;

  return (
    <div
      className="min-w-0 rounded-2xl border border-[#cfd9d3] bg-[#fffdf8] p-4 shadow-[0_24px_60px_rgba(18,49,54,0.10)] sm:p-6"
      aria-label="Interactive four-section TEAS 7 question preview"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4ebe6] pb-3">
        <div>
          <span className="block text-[11px] font-bold tracking-[0.12em] text-[#116b65] uppercase">
            Try a live TEAS 7 sample
          </span>
          <strong className="mt-0.5 block font-serif text-xl text-[#123136]">
            {sample.tabLabel} practice preview
          </strong>
        </div>
        <span className="rounded-full bg-[#e8f2ee] px-3 py-1 text-[11px] font-bold text-[#116b65]">
          {sample.calculatorNote}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Preview TEAS 7 sections"
        className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
      >
        {samples.map((item) => {
          const active = item.section === sample.section;
          return (
            <button
              key={item.section}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveSection(item.section);
                setShowHint(false);
              }}
              className={`rounded-lg border px-2.5 py-2 text-xs font-bold transition ${
                active
                  ? "border-[#123136] bg-[#123136] text-white"
                  : "border-[#d4ddd7] bg-[#f7faf8] text-[#123136] hover:border-[#85afa6]"
              }`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-[#e2e8e3] bg-[#f9fbf9] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#405b5e]">
          <span>{sample.badge}</span>
          <span>{sample.blueprintSummary}</span>
        </div>

        {sample.stimulusText && (
          <div className="mt-3 rounded-lg border border-[#d6ddd7] bg-white p-3 text-xs leading-5 text-[#123136]">
            {sample.stimulusLabel && (
              <strong className="mb-1 block text-[11px] tracking-wide text-[#116b65] uppercase">
                {sample.stimulusLabel}
              </strong>
            )}
            <p className="m-0">{sample.stimulusText}</p>
          </div>
        )}

        <p className="mt-3 text-sm font-semibold leading-6 text-[#123136]">
          {sample.prompt}
        </p>

        <div className="mt-3 grid gap-2">
          {sample.choices.map((choice) => {
            const selected = chosenId === choice.id;
            const correctChoice = choice.id === sample.correctChoiceId;
            return (
              <button
                key={choice.id}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  setSelectedBySection((prev) => ({
                    ...prev,
                    [sample.section]: choice.id,
                  }))
                }
                className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition ${
                  selected
                    ? correctChoice
                      ? "border-emerald-600 bg-emerald-50 text-emerald-950"
                      : "border-orange-500 bg-orange-50 text-orange-950"
                    : "border-[#d4ddd7] bg-white text-[#123136] hover:border-[#85afa6]"
                }`}
              >
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-md font-bold ${
                    selected
                      ? correctChoice
                        ? "bg-emerald-700 text-white"
                        : "bg-orange-700 text-white"
                      : "bg-[#edf3ef] text-[#405b5e]"
                  }`}
                >
                  {choice.label}
                </span>
                <span className="min-w-0 flex-1 leading-5">{choice.text}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowHint((value) => !value)}
            className="text-xs font-bold text-[#116b65] underline"
          >
            {showHint ? "Hide Socratic hint" : "Need a Socratic hint?"}
          </button>
          <span className="text-[11px] font-medium text-[#405b5e]">
            Example item · full bank inside
          </span>
        </div>

        {showHint && (
          <p className="mt-2 rounded-lg border border-[#b9d4cb] bg-[#edf6f2] p-2.5 text-xs leading-5 text-[#123136]">
            <strong>Tutor hint:</strong> {sample.hint}
          </p>
        )}

        {chosenId && (
          <div
            role="status"
            className={`mt-3 rounded-lg border p-3 text-xs leading-5 ${
              isCorrect
                ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                : "border-orange-300 bg-orange-50 text-orange-950"
            }`}
          >
            <strong className="block">
              {isCorrect ? "Correct reasoning." : "Not quite — here is why:"}
            </strong>
            <span className="mt-1 block">{sample.workedSolution}</span>
          </div>
        )}
      </div>
    </div>
  );
}
