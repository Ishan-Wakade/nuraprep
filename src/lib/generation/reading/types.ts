import type { strategies } from "./strategies";
import type { SectionDraft } from "../multi-section-corpus";

type Distractor = [choice: string, rationale: string];
type Item = [
  difficulty: NonNullable<SectionDraft["difficulty"]>,
  prompt: string,
  correct: string,
  explanation: string,
  first: Distractor,
  second: Distractor,
  third: Distractor,
];

export type Book = {
  slug: string;
  title: string;
  genre: string;
  paragraphs: string[];
  questions: {
    [S in keyof typeof strategies]: S extends "TONE_PURPOSE" | "VOCAB_CONTEXT"
      ? [...Item, quote: string]
      : [...Item, quote?: string];
  };
};
