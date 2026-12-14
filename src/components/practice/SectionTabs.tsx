import Link from "next/link";
import { publishedSectionCounts } from "@/data/practice";
import {
  TEAS7_SECTION_META,
  type PracticeSection,
} from "@/lib/practice/contracts";

const sectionStyles: Record<
  PracticeSection,
  { active: string; inactive: string; dot: string }
> = {
  READING: {
    active: "border-[#254463] bg-[#254463] text-white",
    inactive: "border-[#b5c7d9] bg-white text-[#254463] hover:border-[#254463]",
    dot: "bg-[#254463]",
  },
  MATH: {
    active: "border-[#116b65] bg-[#116b65] text-white",
    inactive: "border-[#9fc9bd] bg-white text-[#116b65] hover:border-[#116b65]",
    dot: "bg-[#116b65]",
  },
  SCIENCE: {
    active: "border-[#1b5e3f] bg-[#1b5e3f] text-white",
    inactive: "border-[#a3cfb9] bg-white text-[#1b5e3f] hover:border-[#1b5e3f]",
    dot: "bg-[#1b5e3f]",
  },
  ENGLISH_LANGUAGE_USAGE: {
    active: "border-[#7a4522] bg-[#7a4522] text-white",
    inactive: "border-[#d8bea8] bg-white text-[#7a4522] hover:border-[#7a4522]",
    dot: "bg-[#7a4522]",
  },
};

export async function SectionTabs({
  path,
  section,
  counts: providedCounts,
}: {
  path: string;
  section?: PracticeSection;
  counts?: Awaited<ReturnType<typeof publishedSectionCounts>>;
}) {
  const counts = providedCounts ?? (await publishedSectionCounts());
  const options = [
    ...(path === "/practice/test" ? [] : [{ code: undefined, label: "All" }]),
    ...TEAS7_SECTION_META,
  ];
  const countFor = (code?: PracticeSection) =>
    counts.reduce(
      (sum, item) => sum + (!code || item.section === code ? item.count : 0),
      0,
    );
  return (
    <>
      <div
        role="navigation"
        aria-label="Practice sections"
        className="my-5 flex flex-wrap gap-2"
      >
        {options.map(({ code, label }) => {
          const isCurrent = section === code;
          const style = code
            ? isCurrent
              ? sectionStyles[code].active
              : sectionStyles[code].inactive
            : isCurrent
              ? "border-[#15383a] bg-[#15383a] text-white"
              : "border-[#9fc9bd] bg-white text-[#116b65] hover:underline";
          return (
            <Link
              key={label}
              aria-current={isCurrent ? "page" : undefined}
              href={code ? `${path}?section=${code}` : path}
              className={`inline-flex max-w-full items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition ${style}`}
            >
              {code && !isCurrent && (
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${sectionStyles[code].dot}`}
                />
              )}
              <span>
                {label} ({countFor(code)}
                <span className="sr-only"> published questions</span>)
              </span>
            </Link>
          );
        })}
      </div>
      {!countFor(section) && (
        <p className="my-4 rounded-xl bg-amber-50 p-4 text-amber-950">
          Coming soon — publish reviewed questions to unlock
        </p>
      )}
    </>
  );
}
