export default function ProgressLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading progress and study plan"
      className="mx-auto max-w-5xl min-w-0"
    >
      <span className="sr-only">Loading progress and study plan</span>
      <div aria-hidden="true">
        {/* Back link & header */}
        <div className="h-4 w-28 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
        <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="h-3.5 w-36 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="mt-3 h-10 w-full max-w-xl rounded-xl bg-[#e6ece7] animate-pulse motion-reduce:animate-none sm:h-12" />
          </div>
          <div className="h-10 w-44 shrink-0 rounded-xl bg-[#116b65]/30 animate-pulse motion-reduce:animate-none" />
        </div>

        {/* Section tabs */}
        <div className="my-5 flex flex-wrap gap-2">
          <div className="h-9 w-16 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-20 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-28 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
        </div>

        {/* Summary banner */}
        <section className="mt-8 rounded-3xl bg-[#15383a] p-7 shadow-sm sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div className="min-w-0">
              <div className="h-3.5 w-48 max-w-full rounded-full bg-[#edf3ef]/25 animate-pulse motion-reduce:animate-none" />
              <div className="mt-4 h-12 w-32 rounded-xl bg-[#edf3ef]/25 animate-pulse motion-reduce:animate-none" />
              <div className="mt-4 space-y-2">
                <div className="h-4 w-full max-w-2xl rounded-full bg-[#edf3ef]/15 animate-pulse motion-reduce:animate-none" />
                <div className="h-4 w-4/5 max-w-xl rounded-full bg-[#edf3ef]/15 animate-pulse motion-reduce:animate-none" />
              </div>
            </div>
            <div className="rounded-2xl border border-[#edf3ef]/25 bg-[#edf3ef]/10 p-4">
              <div className="h-3 w-24 rounded-full bg-[#edf3ef]/25 animate-pulse motion-reduce:animate-none" />
              <div className="mt-2 h-6 w-28 rounded-lg bg-[#edf3ef]/25 animate-pulse motion-reduce:animate-none" />
              <div className="mt-2 h-3 w-24 rounded-full bg-[#edf3ef]/15 animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
        </section>

        {/* Metric summary row */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm"
            >
              <div className="h-3 w-28 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
              <div className="mt-3 h-7 w-32 rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
              <div className="mt-2 h-3.5 w-24 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            </div>
          ))}
        </div>

        {/* Domain breakdown cards */}
        <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-6 shadow-sm">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <div className="h-3 w-40 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
              <div className="mt-3 h-8 w-52 max-w-full rounded-lg bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="h-3.5 w-28 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="min-w-0 rounded-xl bg-[#edf3ef] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="h-7 w-44 max-w-full rounded-lg bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
                  <div className="h-6 w-12 shrink-0 rounded-lg bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
                </div>
                <div className="mt-3 h-3.5 w-5/6 rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
              </div>
            ))}
          </div>
        </section>

        {/* Study plan rows */}
        <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-6 shadow-sm">
          <div className="h-3 w-36 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
          <div className="mt-3 h-8 w-64 max-w-full rounded-lg bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
          <div className="mt-5 grid gap-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="min-w-0 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-5"
              >
                <div className="h-3 w-20 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
                <div className="mt-2 h-7 w-56 max-w-full rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                <div className="mt-3 h-4 w-full max-w-2xl rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                <div className="mt-4 flex flex-wrap gap-3">
                  <div className="h-9 w-28 rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                  <div className="h-9 w-24 rounded-lg bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
