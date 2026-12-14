import Link from "next/link";
import { publishedSectionCounts } from "@/data/practice";
import {
  TEAS7_SECTION_META,
  type PracticeSection,
} from "@/lib/practice/contracts";

export async function SectionTabs({
  path,
  section,
}: {
  path: string;
  section?: PracticeSection;
}) {
  const counts = await publishedSectionCounts();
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
        {options.map(({ code, label }) => (
          <Link
            key={label}
            aria-current={section === code ? "page" : undefined}
            href={code ? `${path}?section=${code}` : path}
            className={`max-w-full rounded-xl border px-3 py-2 text-sm font-bold ${section === code ? "border-[#15383a] bg-[#15383a] text-white" : "border-[#9fc9bd] bg-white text-[#116b65] hover:underline"}`}
          >
            {label} ({countFor(code)}
            <span className="sr-only"> published questions</span>)
          </Link>
        ))}
      </div>
      {!countFor(section) && (
        <p className="my-4 rounded-xl bg-amber-50 p-4 text-amber-950">
          Coming soon — publish reviewed questions to unlock
        </p>
      )}
    </>
  );
}
