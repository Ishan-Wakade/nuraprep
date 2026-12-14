import { createHash } from "node:crypto";
import { z } from "zod";

import reviewedBank from "@/content/reviewed-math-bank.json";
import type { OriginalityDocument } from "@/lib/questions/originality";
import { reviewedMathBankSnapshotSchema } from "@/lib/questions/reviewed-bank-snapshot";
import { tutorGuidanceSchema } from "@/lib/questions/contracts";
import {
  validateMathVerification,
  validateMisconceptionRules,
  validateQuestionContent,
} from "@/lib/questions/validation";
import {
  TEAS7_SECTION_BLUEPRINTS,
  type TeasExamSection,
} from "@/lib/taxonomy/teas7-sections";
import type { GeneratedCandidate } from "./contracts";
import { generateDeterministicVariantBatch } from "./deterministic-variants";
import { generateEnglishVariants } from "./english-variant-templates";
import { mathVariantScaleTemplates } from "./math-variant-scale-templates";
import {
  getMathDeterministicVariantTemplate,
  mathDeterministicVariantTemplates,
} from "./math-variant-templates";
import { generateReadingVariants } from "./reading-variant-templates";
import { generateScienceVariants } from "./science-variant-templates";

export type CorpusQuestion = Omit<GeneratedCandidate, "verificationSpec"> & {
  verificationSpec?: GeneratedCandidate["verificationSpec"];
  section: TeasExamSection;
  skillCode: string;
  questionId: string;
  versionId: string;
  slug: string;
  provenanceSummary: string;
};

// UUIDv5 in the URL namespace. Staging assigns random database IDs to Math
// variants, so these offline identifiers must never replace published IDs.
function stableId(name: string) {
  const bytes = createHash("sha1")
    .update(Buffer.from("6ba7b8119dad11d180b400c04fd430c8", "hex"))
    .update("https://nuraprep.local/questions/" + name)
    .digest();
  bytes[6] = (bytes[6] & 15) | 80;
  bytes[8] = (bytes[8] & 63) | 128;
  return bytes
    .subarray(0, 16)
    .toString("hex")
    .replace(/^(.{8})(.{4})(.{4})(.{4})(.+)$/, "$1-$2-$3-$4-$5");
}

function identify(
  item: Omit<CorpusQuestion, "questionId" | "versionId">,
): CorpusQuestion {
  return {
    ...item,
    questionId: stableId(item.slug),
    versionId: stableId(item.slug + "/" + JSON.stringify(item)),
  };
}

function mathFoundation(): CorpusQuestion[] {
  const reviewed = reviewedMathBankSnapshotSchema.parse(reviewedBank).questions;
  const result: CorpusQuestion[] = reviewed.map((item) => ({
    ...item,
    section: "MATH",
  }));
  const corpus: OriginalityDocument[] = reviewed.map(
    ({ versionId, content }) => ({ id: versionId, ...content }),
  );
  // Replay the 51 original MVP templates and three supplement batches.
  // The scale templates were registered after the 470-item release.
  const primary = mathDeterministicVariantTemplates.filter(
    (t) => !mathVariantScaleTemplates.includes(t),
  );
  const supplement = [
    "math.percent.discount-tax-sequence",
    "math.ratios.constant-rate",
    "math.statistics.missing-value-from-mean",
  ].map((key) => {
    const template = getMathDeterministicVariantTemplate(key);
    if (!template) throw new Error("Missing Math template " + key);
    return template;
  });
  for (const [seed, templates] of [
    ["mvp-release-v1", primary],
    ["mvp-release-supplement-v1", supplement],
  ] as const) {
    for (const template of templates) {
      const batch = generateDeterministicVariantBatch({
        template,
        batchSeed: `${seed}:${template.key}:v${template.version}`,
        requestedCount: 8,
        maxAttemptsPerItem: 100,
        corpus,
      });
      if (batch.exhaustedSlots)
        throw new Error("Incomplete Math batch " + template.key);
      for (const { candidate, contentHash } of batch.accepted) {
        const { content } = candidate;
        corpus.push({ id: contentHash, ...content });
        // Several distinct tables share a stem. Include their actual data
        // in the offline prompt without changing the release seed or hash.
        const table = content.stimulus;
        const contextualize =
          template.key === "math.statistics.median-frequency-table" &&
          table?.type === "table" &&
          result.some((q) => q.content.prompt === content.prompt);
        result.push(
          identify({
            ...candidate,
            section: "MATH",
            skillCode: template.targetSkillCode,
            content: contextualize
              ? {
                  ...content,
                  prompt: `${table.caption} (value × frequency): ${table.rows.map((row) => row.join(" × ")).join(", ")}. ${content.prompt}`,
                }
              : content,
            slug: `${template.key.replaceAll(".", "-")}-v${template.version}-${contentHash.slice(0, 16)}`,
            provenanceSummary: `Deterministic MVP replay from ${batch.batchId}, content hash ${contentHash}.`,
          }),
        );
      }
    }
  }
  return result;
}

export type SectionDraft = Pick<
  CorpusQuestion,
  "slug" | "skillCode" | "content" | "verificationSpec"
> &
  Partial<
    Pick<
      CorpusQuestion,
      | "difficulty"
      | "difficultyRationale"
      | "estimatedSeconds"
      | "tutorGuidance"
      | "learningObjective"
    >
  >;

function govern(
  section: Exclude<TeasExamSection, "MATH">,
  drafts: SectionDraft[],
) {
  return drafts.map((draft) => {
    const skill = TEAS7_SECTION_BLUEPRINTS[section].skills.find(
      (s) => s.code === draft.skillCode,
    );
    if (!skill) throw new Error("Unknown skill " + draft.skillCode);
    const rules = Object.entries(draft.content.distractorRationales).map(
      ([choiceId, learnerMessage], index) => ({
        kind: "selected_choice" as const,
        id: "distractor-" + index,
        choiceId,
        learnerMessage,
        code: skill.code.replaceAll(".", "_") + "_DISTRACTOR",
      }),
    );
    const difficulty = draft.difficulty ?? "DEVELOPING";
    return identify({
      ...draft,
      section,
      calculatorPolicy: "NOT_ALLOWED",
      learningObjective: draft.learningObjective ?? skill.learningObjective,
      difficulty,
      difficultyRationale:
        draft.difficultyRationale ??
        `Calibrated as ${difficulty} for ${skill.title} on the TEAS 7 blueprint.`,
      estimatedSeconds:
        draft.estimatedSeconds ?? (section === "READING" ? 90 : 60),
      commonMisconceptions: rules.length ? [rules[0].code] : [],
      misconceptionRules: rules,
      tutorGuidance: draft.tutorGuidance ?? null,
      provenanceSummary: `Original NuraPrep deterministic template ${draft.slug}, aligned to ${skill.code} using the public TEAS 7 outline.`,
    });
  });
}

export function generateMultiSectionCorpus(): CorpusQuestion[] {
  return [
    ...mathFoundation(),
    ...govern("SCIENCE", generateScienceVariants()),
    ...govern("READING", generateReadingVariants()),
    ...govern("ENGLISH_LANGUAGE_USAGE", generateEnglishVariants()),
  ];
}

const minimum = {
  READING: 350,
  MATH: 470,
  SCIENCE: 450,
  ENGLISH_LANGUAGE_USAGE: 380,
};
export function auditMultiSectionCorpus(items: CorpusQuestion[]) {
  const errors: string[] = [];
  const ids = new Set<string>(),
    slugs = new Set<string>(),
    prompts = new Set<string>();
  const uuid = z.uuid();
  for (const q of items) {
    const { content, slug } = q;
    for (const id of [q.questionId, q.versionId]) {
      if (!uuid.safeParse(id).success || ids.has(id))
        errors.push(slug + " invalid or duplicate UUID " + id);
      ids.add(id);
    }
    if (!slug.trim() || slugs.has(slug))
      errors.push(slug + " invalid or duplicate slug");
    slugs.add(slug);
    const prompt = content.prompt
      .normalize("NFKC")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
    if (prompts.has(prompt)) errors.push(slug + " duplicate prompt");
    prompts.add(prompt);
    if (
      !TEAS7_SECTION_BLUEPRINTS[q.section]?.skills.some(
        (s) => s.code === q.skillCode,
      )
    )
      errors.push(slug + " invalid skill " + q.skillCode);
    if (
      q.section !== "MATH" &&
      !["NOT_ALLOWED", "NOT_NEEDED"].includes(q.calculatorPolicy)
    )
      errors.push(slug + " invalid calculator policy");
    const validation = validateQuestionContent(content);
    const issues = [
      ...validation.issues,
      ...validateMisconceptionRules(
        content,
        q.commonMisconceptions,
        q.misconceptionRules,
      ),
    ];
    for (const issue of issues)
      if (issue.severity === "error")
        errors.push(slug + " " + issue.code + " " + issue.message);
    if (
      content.questionType === "NUMERIC" &&
      (content.choices !== undefined ||
        Object.keys(content.distractorRationales).length)
    )
      errors.push(slug + " invalid numeric metadata");
    if (q.section !== "MATH" && !q.tutorGuidance)
      errors.push(slug + " missing required tutor guidance");
    if (
      q.tutorGuidance !== null &&
      q.tutorGuidance !== undefined &&
      !tutorGuidanceSchema.safeParse(q.tutorGuidance).success
    )
      errors.push(slug + " invalid tutor guidance");
    if (
      (q.verificationSpec ||
        content.questionType === "NUMERIC" ||
        q.section === "MATH") &&
      !validateMathVerification(content, q.verificationSpec).valid
    )
      errors.push(slug + " invalid mathematical verification");
  }
  const sections = Object.values(TEAS7_SECTION_BLUEPRINTS).map(
    ({ section, skills }) => {
      const rows = items.filter((q) => q.section === section);
      const missing = skills.filter(
        (s) => !rows.some((q) => q.skillCode === s.code),
      );
      if (
        rows.length < minimum[section] ||
        (section === "MATH" && rows.length !== 470)
      )
        errors.push(section + " count " + rows.length);
      if (missing.length)
        errors.push("Missing skills " + missing.map((s) => s.code).join(", "));
      if (section !== "MATH") {
        const difficulties = new Set(rows.map((q) => q.difficulty));
        for (const tier of [
          "FOUNDATIONAL",
          "DEVELOPING",
          "PROFICIENT",
          "ADVANCED",
        ] as const) {
          if (!difficulties.has(tier))
            errors.push(`${section} missing difficulty tier ${tier}`);
        }
      }
      return {
        section,
        questions: rows.length,
        covered: skills.length - missing.length,
        skills: skills.length,
      };
    },
  );
  const covered = sections.reduce((sum, s) => sum + s.covered, 0);
  if (covered !== 42 || items.length < 1650)
    errors.push("Incomplete TEAS 7 corpus");
  return {
    valid: errors.length === 0,
    total: items.length,
    covered,
    sections,
    errors,
  };
}
