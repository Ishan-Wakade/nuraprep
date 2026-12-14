export default function ReviewQueueLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading question review queue"
      className="mx-auto max-w-6xl min-w-0"
    >
      <span className="sr-only">Loading question review queue</span>
      <div aria-hidden="true">
        {/* Heading + summary pill */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1">
            <div className="h-3.5 w-32 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
            <div className="mt-2.5 h-10 w-72 max-w-full rounded-xl bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="mt-3 space-y-2">
              <div className="h-4 w-full max-w-xl rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
              <div className="h-4 w-3/4 max-w-md rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
          <div className="h-9 w-56 max-w-full shrink-0 rounded-full border border-[#d6ddd7] bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
        </div>

        {/* Section filter tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          <div className="h-9 w-28 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-20 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
        </div>

        {/* Stats bar */}
        <section className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="min-w-0 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-4 shadow-sm"
            >
              <div className="h-3 w-20 max-w-full rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
              <div className="mt-2 h-7 w-12 rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
            </div>
          ))}
        </section>

        {/* Filter controls */}
        <div className="mt-7 grid gap-3 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 7 }).map((_, index) => (
            <div key={index} className="min-w-0 space-y-1.5">
              <div className="h-3 w-20 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
              <div className="h-10 w-full rounded-lg border border-[#d6ddd7] bg-[#f4f1e9] animate-pulse motion-reduce:animate-none" />
            </div>
          ))}
          <div className="flex min-w-0 items-end gap-2">
            <div className="h-10 flex-1 rounded-lg bg-[#116b65]/30 animate-pulse motion-reduce:animate-none" />
            <div className="h-10 w-20 shrink-0 rounded-lg border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          </div>
        </div>

        {/* Table / list rows */}
        <section className="mt-6 space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="grid gap-4 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm lg:grid-cols-[minmax(0,1fr)_auto]"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="h-6 w-24 rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                  <div className="h-6 w-20 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                  <div className="h-6 w-28 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                </div>
                <div className="mt-3 h-5 w-full max-w-2xl rounded-lg bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                <div className="mt-2 h-4 w-2/3 max-w-md rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
              </div>
              <div className="flex items-center gap-2 lg:justify-end">
                <div className="h-8 w-24 rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
