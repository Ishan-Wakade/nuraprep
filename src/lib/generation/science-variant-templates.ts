import { cardio } from "./science/anatomy-cardio-resp";
import { digestive } from "./science/anatomy-digestive-renal";
import { nervous } from "./science/anatomy-nervous-endocrine";
import { immune } from "./science/anatomy-immune-msk";
import { biology } from "./science/biology";
import { chemistry } from "./science/chemistry";
import { reasoning } from "./science/scientific-reasoning";
import { concepts } from "./science/concepts";
import { quantitativeScienceVariants } from "./science/quantitative";
import { buildChoiceScience, skills, teach, type Item } from "./science/shared";

export function generateScienceVariants() {
  const items: Item[] = [
    ...concepts,
    ...cardio,
    ...digestive,
    ...nervous,
    ...immune,
    ...biology,
    ...chemistry,
    ...reasoning,
  ];
  return [
    ...items.map(
      (
        [
          skill,
          key,
          level,
          prompt,
          answer,
          explanation,
          a,
          b,
          c,
          question,
          hint,
          reflection,
          stimulus,
        ],
        index,
      ) =>
        teach(
          buildChoiceScience(
            `science-concept-${key}`,
            skills[skill],
            prompt,
            answer,
            explanation,
            [a, b, c],
            index,
            stimulus,
          ),
          [level, question, hint, reflection],
        ),
    ),
    ...quantitativeScienceVariants(),
  ];
}
