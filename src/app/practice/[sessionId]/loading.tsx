export default function PracticeSessionLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading practice session"
      className="mx-auto max-w-5xl min-w-0"
    >
      <span className="sr-only">Loading practice session</span>
      <div aria-hidden="true">
        {/* Breadcrumb / heading + timer pill */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="h-4 w-28 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
            <div className="mt-5 h-3.5 w-60 max-w-full rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="mt-3 h-9 w-56 max-w-full rounded-xl bg-[#e6ece7] animate-pulse motion-reduce:animate-none sm:h-10" />
          </div>
          <div className="h-11 w-36 shrink-0 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] px-4 py-2.5 shadow-sm">
            <div className="h-full w-full rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
          </div>
        </div>

        {/* Question navigation dots */}
        <div className="mt-6 flex flex-wrap gap-2">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className={`size-9 rounded-lg border ${
                index === 0
                  ? "border-[#116b65] bg-[#116b65]/30"
                  : "border-[#d6ddd7] bg-[#fffdf8]"
              } animate-pulse motion-reduce:animate-none`}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-4 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="h-3.5 w-48 max-w-full rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="h-3.5 w-44 max-w-full rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e6ece7]">
            <div className="h-full w-1/3 rounded-full bg-[#116b65]/40 animate-pulse motion-reduce:animate-none" />
          </div>
        </div>

        {/* Main question card */}
        <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-8">
          {/* Question badge strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <div className="h-6 w-20 rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
              <div className="h-6 w-32 rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
              <div className="h-6 w-24 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="h-4 w-32 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
          </div>

          {/* Large prompt */}
          <div className="mt-6 max-w-3xl space-y-3">
            <div className="h-6 w-full rounded-lg bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="h-6 w-11/12 rounded-lg bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="h-6 w-3/4 rounded-lg bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
          </div>

          {/* 4 choice boxes */}
          <div className="mt-7 space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-3.5 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-4"
              >
                <div className="size-5 shrink-0 rounded-full border border-[#d6ddd7] bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="h-4 w-4/5 max-w-md rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                </div>
              </div>
            ))}
          </div>

          {/* Submit footer */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#d6ddd7] pt-5">
            <div className="h-4 w-40 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="h-11 w-36 rounded-xl bg-[#116b65]/30 animate-pulse motion-reduce:animate-none" />
          </div>
        </section>
      </div>
    </div>
  );
}
