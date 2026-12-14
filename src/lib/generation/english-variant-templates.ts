import type { SectionDraft } from "./multi-section-corpus";
import { toEnglishVariant } from "./english/exercise";
import {
  spellingExercises,
  spellingExercisesExtension,
} from "./english/spelling-mechanics";
import {
  punctuationExercises,
  punctuationExercisesExtension,
} from "./english/punctuation-clauses";
import {
  agreementExercises,
  agreementExercisesExtension,
} from "./english/agreement-grammar";
import {
  sentenceExercises,
  sentenceExercisesExtension,
} from "./english/sentence-structure";
import { toneExercises, toneExercisesExtension } from "./english/clarity-tone";
import {
  writingProcessExercises,
  writingProcessExercisesExtension,
} from "./english/writing-process";
import {
  contextVocabExercises,
  contextVocabExercisesExtension,
} from "./english/context-vocabulary";
import {
  morphologyExercises,
  morphologyExercisesExtension,
} from "./english/morphology-roots";
import {
  precisionStyleExercises,
  precisionStyleExercisesExtension,
} from "./english/precision-style";

const legacyBySkill = [
  ["SPELLING_MECHANICS", spellingExercises],
  ["PUNCTUATION_CLAUSES", punctuationExercises],
  ["AGREEMENT_GRAMMAR", agreementExercises],
  ["SENTENCE_STRUCTURE", sentenceExercises],
  ["CLARITY_TONE", toneExercises],
  ["WRITING_PROCESS", writingProcessExercises],
  ["CONTEXT_VOCABULARY", contextVocabExercises],
  ["MORPHOLOGY_ROOTS", morphologyExercises],
  ["PRECISION_STYLE", precisionStyleExercises],
] as const;

const extensions = {
  SPELLING_MECHANICS: spellingExercisesExtension,
  PUNCTUATION_CLAUSES: punctuationExercisesExtension,
  AGREEMENT_GRAMMAR: agreementExercisesExtension,
  SENTENCE_STRUCTURE: sentenceExercisesExtension,
  CLARITY_TONE: toneExercisesExtension,
  WRITING_PROCESS: writingProcessExercisesExtension,
  CONTEXT_VOCABULARY: contextVocabExercisesExtension,
  MORPHOLOGY_ROOTS: morphologyExercisesExtension,
  PRECISION_STYLE: precisionStyleExercisesExtension,
};

export function generateEnglishVariants(): SectionDraft[] {
  return legacyBySkill.flatMap(([skill, exercises]) =>
    [...exercises(), ...extensions[skill]].map((item, index) =>
      toEnglishVariant(skill, index, item),
    ),
  );
}
